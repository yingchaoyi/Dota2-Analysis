import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Base configuration
const OPENDOTA_API = 'https://api.opendota.com/api';
const STRATZ_API = 'https://api.stratz.com/graphql';

const OPENDOTA_API_KEY = process.env.OPENDOTA_API_KEY;
const STEAM_WEB_API_KEY = process.env.STEAM_WEB_API_KEY;
const STRATZ_API_KEY = process.env.STRATZ_API_KEY;

// Memory cache for constants and stats
const memoryCache = new Map<string, { data: any; expiresAt: number }>();

function getCache<T>(key: string): T | null {
  const cached = memoryCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data as T;
  }
  return null;
}

function setCache(key: string, data: any, ttlMs: number = 60 * 60 * 1000) {
  memoryCache.set(key, { data, expiresAt: Date.now() + ttlMs });
}

function serializeParams(params?: any): string {
  if (!params) return '';
  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      value.forEach(v => searchParams.append(key, String(v)));
    } else if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  }
  return searchParams.toString();
}

// Create API instances with reasonable timeouts
const api = axios.create({
  timeout: 8000,
  paramsSerializer: (params) => serializeParams(params),
});

// Helper to check if a key looks like a Steam Web API key (32 hex characters)
const isLikelySteamKey = (key: string) => /^[0-9A-F]{32}$/i.test(key.trim());

// Add a request interceptor to add the API key to all OpenDota requests
api.interceptors.request.use((config) => {
  if (config.url?.startsWith(OPENDOTA_API) && OPENDOTA_API_KEY) {
    const cleanKey = OPENDOTA_API_KEY.replace(/["']/g, '').trim();
    
    // Safety: don't send the key to OpenDota if it's actually the Steam key 
    const steamKey = STEAM_WEB_API_KEY?.replace(/["']/g, '').trim();
    
    if (cleanKey !== steamKey && !isLikelySteamKey(cleanKey)) {
      config.params = {
        ...config.params,
        api_key: cleanKey
      };
    }
  }
  
  // Basic headers
  config.headers['User-Agent'] = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
  config.headers['Accept'] = 'application/json';
  config.headers['Content-Type'] = 'application/json';
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor to handle invalid API keys automatically
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If we got a 400 error from OpenDota specifically about the API key format
    if (
      error.response?.status === 400 && 
      originalRequest.url?.startsWith(OPENDOTA_API) && 
      error.response?.data?.error === 'Invalid API key format' &&
      !originalRequest._retry
    ) {
      console.warn('OpenDota rejected the API key. Retrying without it...');
      originalRequest._retry = true;
      
      // Remove the api_key from params
      if (originalRequest.params?.api_key) {
        delete originalRequest.params.api_key;
      }
      
      return api(originalRequest);
    }
    
    return Promise.reject(error);
  }
);

// Simplified instance for Stratz
const stratzClient = axios.create({
  baseURL: STRATZ_API,
  timeout: 10000,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36',
    'Origin': 'https://stratz.com',
    'Referer': 'https://stratz.com/',
  }
});

const FRIENDS = [
  { id: '172306454', name: '比卡超' },
  { id: '140158584', name: '忙哥' },
  { id: '136905764', name: '学妹' },
  { id: '203128028', name: '阮祯' },
  { id: '256924165', name: '刘邦' },
  { id: '127737687', name: '蔡老板' },
  { id: '332882599', name: '社长' },
  { id: '192373602', name: '盖哥' },
  { id: '139964979', name: '小烨' },
  { id: '151521331', name: '迷拟Q' },
  { id: '814487126', name: '小刘' },
  { id: '173946017', name: '鲍老师' },
  { id: '179574321', name: '猫猫头' },
  { id: '772672869', name: '垚子' },
];

async function fetchOpenDota(url: string, params?: any, defaultValue: any = []) {
  try {
    const response = await api.get(url, { params });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      if (status === 404) {
        return defaultValue;
      }
      if (status && status >= 500) {
        console.warn(`OpenDota API Warning [${status}] for ${url} (upstream server issue)`);
        return defaultValue;
      }
      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        console.warn(`OpenDota API Timeout for ${url}`);
        return defaultValue;
      }
      console.warn(`OpenDota API Warning [${status || error.code}] for ${url}`);
      return defaultValue;
    } else {
      console.error(`Unexpected error fetching from ${url}:`, error);
    }
    return defaultValue;
  }
}

// API Routes
app.get('/api/friends', (req, res) => {
  res.json(FRIENDS);
});

async function getStratzPlayerProfile(playerId: string) {
  if (!STRATZ_API_KEY) return null;
  const cleanKey = STRATZ_API_KEY.replace(/["']/g, '').trim();
  const query = `
  query ($playerId: Long!) {
    player(steamAccountId: $playerId) {
      steamAccountId
      steamAccount {
        id
        name
        avatar
        profileUrl
        seasonRank
      }
    }
  }
  `;

  try {
    const response = await stratzClient.post('', 
      { query, variables: { playerId: parseInt(playerId) } },
      { 
        headers: { 
          'Authorization': `Bearer ${cleanKey}`
        } 
      }
    );
    const steamAccount = response.data?.data?.player?.steamAccount;
    if (steamAccount) {
      return {
        profile: {
          account_id: parseInt(playerId),
          personaname: steamAccount.name || '',
          avatarfull: steamAccount.avatar || '',
          profileurl: steamAccount.profileUrl || `https://steamcommunity.com/profiles/${BigInt(playerId) + 76561197960265728n}`,
        },
        rank_tier: steamAccount.seasonRank || null,
      };
    }
  } catch (error) {
    // Non-critical fallback failure
  }
  return null;
}

async function getStratzMatches(playerId: string) {
  if (!STRATZ_API_KEY) {
    return [];
  }
  
  const cleanKey = STRATZ_API_KEY.replace(/["']/g, '').trim();

  const query = `
  query ($playerId: Long!) {
    player(steamAccountId: $playerId) {
      matches(request: { take: 100 }) {
        id
        didRadiantWin
        durationSeconds
        startDateTime
        gameMode
        lobbyType
        players {
          steamAccountId
          isRadiant
          isVictory
          kills
          deaths
          assists
          lane
          role
          heroId
          goldPerMinute
          experiencePerMinute
          numLastHits
          numDenies
          heroDamage
          towerDamage
          heroHealing
          hero {
            id
            name
          }
        }
      }
    }
  }
  `;

  try {
    const response = await stratzClient.post('', 
      { query, variables: { playerId: parseInt(playerId) } },
      { 
        headers: { 
          'Authorization': `Bearer ${cleanKey}`
        } 
      }
    );
    
    if (response.data?.errors) {
      console.error('Stratz GraphQL Errors:', JSON.stringify(response.data.errors, null, 2));
    }
    
    return response.data?.data?.player?.matches || [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      console.error(`Stratz API Error [${status}]:`, error.message);
    } else {
      console.error('Unexpected Stratz Error:', error);
    }
    return [];
  }
}

// Proxy to OpenDota to avoid CORS and potentially use API Key if available
app.get(['/api/heroStats', '/api/heroes/stats'], async (req, res) => {
  const cached = getCache('heroStats');
  if (cached) {
    return res.json(cached);
  }

  try {
    let data = await fetchOpenDota(`${OPENDOTA_API}/heroStats`, undefined, null);
    if (!data || !Array.isArray(data) || data.length === 0) {
      // Fallback to GitHub dotaconstants
      const fallbackUrl = 'https://raw.githubusercontent.com/odota/dotaconstants/master/build/hero_stats.json';
      const fallbackRes = await axios.get(fallbackUrl, { timeout: 6000 });
      data = Object.values(fallbackRes.data || {});
    }

    if (data && Array.isArray(data) && data.length > 0) {
      setCache('heroStats', data, 2 * 60 * 60 * 1000); // 2 hours
      return res.json(data);
    }
    res.json(data || []);
  } catch (error) {
    res.json([]);
  }
});

app.get('/api/players/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}`, undefined, {});
    
    // If OpenDota has no profile for this player (404, 522, or empty profile object)
    if (!data || !data.profile || Object.keys(data).length === 0) {
      // Trigger OpenDota refresh in the background so it queues player parsing
      api.post(`${OPENDOTA_API}/players/${id}/refresh`).catch(() => {});

      // Try Stratz fallback for player info
      const stratzProfile = await getStratzPlayerProfile(id);
      if (stratzProfile) {
        data = stratzProfile;
      } else {
        const friend = FRIENDS.find(f => f.id === id);
        data = {
          profile: {
            account_id: parseInt(id),
            personaname: friend?.name || id,
            avatarfull: '',
            profileurl: `https://steamcommunity.com/profiles/${BigInt(id) + 76561197960265728n}`,
          },
          rank_tier: null
        };
      }
    }
    res.json(data);
  } catch (error) {
    const friend = FRIENDS.find(f => f.id === req.params.id);
    res.json({
      profile: {
        account_id: parseInt(req.params.id),
        personaname: friend?.name || req.params.id,
        avatarfull: '',
        profileurl: `https://steamcommunity.com/profiles/${BigInt(req.params.id) + 76561197960265728n}`,
      },
      rank_tier: null
    });
  }
});

app.get('/api/players/:id/matches', async (req, res) => {
  try {
    const { id } = req.params;
    const { hero_id, limit } = req.query;
    
    const odParams = {
      limit: limit || (hero_id ? 500 : 100),
      hero_id: hero_id || undefined,
      project: [
        'match_id', 'player_slot', 'radiant_win', 'duration', 'game_mode', 
        'lobby_type', 'hero_id', 'start_time', 'version', 'kills', 
        'deaths', 'assists', 'skill', 'average_rank', 'leaver_status', 
        'party_size', 'lane', 'lane_role', 'hero_variant',
        'gold_per_min', 'xp_per_min', 'last_hits', 'denies', 
        'hero_damage', 'tower_damage', 'hero_healing'
      ]
    };

    const odPromise = fetchOpenDota(`${OPENDOTA_API}/players/${id}/matches`, odParams, []);
    const stratzPromise = getStratzMatches(id);

    const [odMatches, stratzMatches] = await Promise.all([odPromise, stratzPromise]);
    
    // If OpenDota returned matches, merge Stratz data
    if (Array.isArray(odMatches) && odMatches.length > 0) {
      const mergedMatches = odMatches.map((m: any) => {
        const sMatch = stratzMatches.find((sm: any) => sm.id === m.match_id);
        if (sMatch) {
           const sPlayer = sMatch.players?.find((p: any) => p.steamAccountId === parseInt(id));
           if (sPlayer) {
             m.stratz_lane = sPlayer.lane;
             m.stratz_role = sPlayer.role;
             if (m.gold_per_min == null && sPlayer.goldPerMinute != null) m.gold_per_min = sPlayer.goldPerMinute;
             if (m.xp_per_min == null && sPlayer.experiencePerMinute != null) m.xp_per_min = sPlayer.experiencePerMinute;
             if (m.last_hits == null && sPlayer.numLastHits != null) m.last_hits = sPlayer.numLastHits;
             if (m.denies == null && sPlayer.numDenies != null) m.denies = sPlayer.numDenies;
             if (m.hero_damage == null && sPlayer.heroDamage != null) m.hero_damage = sPlayer.heroDamage;
             if (m.tower_damage == null && sPlayer.towerDamage != null) m.tower_damage = sPlayer.towerDamage;
             if (m.hero_healing == null && sPlayer.heroHealing != null) m.hero_healing = sPlayer.heroHealing;
           }
        }
        return m;
      });
      return res.json(mergedMatches);
    }

    // Fallback: If OpenDota matches is empty or 522'd, transform Stratz matches
    if (Array.isArray(stratzMatches) && stratzMatches.length > 0) {
      const filteredStratz = hero_id 
        ? stratzMatches.filter((sm: any) => {
            const p = sm.players?.find((pl: any) => pl.steamAccountId === parseInt(id));
            return (p?.heroId || p?.hero?.id) === parseInt(hero_id as string);
          })
        : stratzMatches;

      const mappedStratzMatches = filteredStratz.map((sm: any) => {
        const player = sm.players?.find((p: any) => p.steamAccountId === parseInt(id));
        const isRadiant = player?.isRadiant ?? false;
        return {
          match_id: sm.id,
          player_slot: isRadiant ? 0 : 128,
          radiant_win: sm.didRadiantWin,
          duration: sm.durationSeconds || 0,
          game_mode: sm.gameMode || 22,
          lobby_type: sm.lobbyType || 7,
          hero_id: player?.heroId || player?.hero?.id || 0,
          start_time: sm.startDateTime || 0,
          version: null,
          kills: player?.kills || 0,
          deaths: player?.deaths || 0,
          assists: player?.assists || 0,
          gold_per_min: player?.goldPerMinute || 0,
          xp_per_min: player?.experiencePerMinute || 0,
          last_hits: player?.numLastHits || 0,
          denies: player?.numDenies || 0,
          hero_damage: player?.heroDamage || 0,
          tower_damage: player?.towerDamage || 0,
          hero_healing: player?.heroHealing || 0,
          skill: null,
          average_rank: null,
          leaver_status: 0,
          party_size: null,
          lane: null,
          lane_role: null,
          stratz_lane: player?.lane,
          stratz_role: player?.role
        };
      });
      return res.json(mappedStratzMatches);
    }

    res.json([]);
  } catch (error) {
    res.json([]);
  }
});

app.get('/api/players/:id/heroes', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/heroes`, undefined, []);
    res.json(data);
  } catch (error) {
    res.json([]);
  }
});

app.get('/api/players/:id/wl', async (req, res) => {
  try {
    const { id } = req.params;
    const { hero_id } = req.query;
    const params: any = {};
    if (hero_id) params.hero_id = hero_id;

    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/wl`, Object.keys(params).length > 0 ? params : undefined, null);
    if (data && typeof data === 'object' && ('win' in data || 'lose' in data)) {
      if (data.win > 0 || data.lose > 0) {
        return res.json(data);
      }
    }
    
    // Stratz calculation fallback if OpenDota returned 0/0 or 522
    const stratzMatches = await getStratzMatches(id);
    if (stratzMatches && stratzMatches.length > 0) {
      let win = 0;
      let lose = 0;
      for (const sm of stratzMatches) {
        const player = sm.players?.find((p: any) => p.steamAccountId === parseInt(id));
        if (player) {
          if (hero_id && (player.heroId || player.hero?.id) !== parseInt(hero_id as string)) {
            continue;
          }
          if (player.isVictory) win++;
          else lose++;
        }
      }
      if (win > 0 || lose > 0) {
        return res.json({ win, lose });
      }
    }

    res.json(data || { win: 0, lose: 0 });
  } catch (error) {
    res.json({ win: 0, lose: 0 });
  }
});

app.get('/api/players/:id/rankings', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/rankings`, undefined, []);
    res.json(data);
  } catch (error) {
    res.json([]);
  }
});

app.get('/api/players/:id/totals', async (req, res) => {
  try {
    const { id } = req.params;
    const { hero_id } = req.query;
    const params: any = {};
    if (hero_id) params.hero_id = hero_id;

    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/totals`, Object.keys(params).length > 0 ? params : undefined, []);
    res.json(data);
  } catch (error) {
    res.json([]);
  }
});

app.get('/api/players/:id/wardmap', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/wardmap`, undefined, { obs: {}, sen: {} });
    res.json(data);
  } catch (error) {
    res.json({ obs: {}, sen: {} });
  }
});

app.get('/api/matches/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/matches/${id}`, undefined, {});
    res.json(data);
  } catch (error) {
    res.json({});
  }
});

// Constants for heroes and items (proxied from GitHub/OpenDota and cached)
app.get('/api/constants/:type', async (req, res) => {
  const { type } = req.params;
  const cacheKey = `constants_${type}`;
  const cached = getCache(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  // 1. Fetch from GitHub dotaconstants CDN/Raw directly (fast & highly reliable)
  try {
    const fallbackUrl = `https://raw.githubusercontent.com/odota/dotaconstants/master/build/${type}.json`;
    const response = await axios.get(fallbackUrl, { timeout: 6000 });
    if (response.data) {
      setCache(cacheKey, response.data, 24 * 60 * 60 * 1000); // 24 hours
      return res.json(response.data);
    }
  } catch (gitErr) {
    // Try OpenDota as secondary fallback
  }

  // 2. Try OpenDota API
  try {
    const response = await api.get(`${OPENDOTA_API}/constants/${type}`);
    if (response.data) {
      setCache(cacheKey, response.data, 24 * 60 * 60 * 1000);
      return res.json(response.data);
    }
  } catch (odErr) {
    // Neither succeeded
  }

  res.json({});
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
