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

// Create API instances
const api = axios.create();

// Helper to check if a key looks like a Steam Web API key (32 hex characters)
const isLikelySteamKey = (key: string) => /^[0-9A-F]{32}$/i.test(key.trim());

// Add a request interceptor to add the API key to all OpenDota requests
api.interceptors.request.use((config) => {
  if (config.url?.startsWith(OPENDOTA_API) && OPENDOTA_API_KEY) {
    const cleanKey = OPENDOTA_API_KEY.replace(/["']/g, '').trim();
    
    // Safety: don't send the key to OpenDota if it's actually the Steam key 
    // or if it's explicitly the same as the steam key (unless user knows what they are doing)
    const steamKey = STEAM_WEB_API_KEY?.replace(/["']/g, '').trim();
    
    if (cleanKey !== steamKey && !isLikelySteamKey(cleanKey)) {
      config.params = {
        ...config.params,
        api_key: cleanKey
      };
    } else {
      // If it looks like a steam key, we'll log it once but not send it to avoid 400 errors
      // console.warn('OpenDota API Key looks like a Steam Key. Skipping to avoid 400 errors.');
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

const STRATZ_API_KEY = process.env.STRATZ_API_KEY;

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
];

async function fetchOpenDota(url: string, params?: any, defaultValue: any = []) {
  try {
    const response = await api.get(url, { params });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        // 404 is normal for players or data not yet indexed on OpenDota
        return defaultValue;
      }
      if (error.response?.status === 500 || error.response?.status === 403) {
        console.warn(`OpenDota API Warning [${error.response?.status}] for ${url}: ${error.message}`);
        return defaultValue;
      }
      console.warn(`OpenDota API Warning [${error.response?.status}] for ${url}: ${error.message}`);
      return defaultValue;
    } else {
      console.error(`Unexpected error fetching from ${url}:`, error);
    }
    throw error;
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
    console.warn('STRATZ_API_KEY is missing in environment variables. Searching fallback...');
    return [];
  }
  
  const cleanKey = STRATZ_API_KEY.replace(/["']/g, '').trim();
  console.log(`Stratz API Key loaded (length: ${cleanKey.length})`);

  const query = `
  query ($playerId: Long!) {
    player(steamAccountId: $playerId) {
      matches(request: { take: 100 }) {
        id
        players {
          steamAccountId
          lane
          role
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
      
      if (status === 403) {
        console.error('Cloudflare Challenge detected or Access Forbidden.');
        if (error.response?.data) {
          const dataStr = typeof error.response.data === 'string' 
            ? error.response.data 
            : JSON.stringify(error.response.data);
          console.error('Response data (first 300 chars):', dataStr.substring(0, 300));
        }
        console.log(`Key verification: Starts with "${cleanKey.substring(0, 10)}..." Length: ${cleanKey.length}`);
      }
    } else {
      console.error('Unexpected Stratz Error:', error);
    }
    return [];
  }
}

// Proxy to OpenDota to avoid CORS and potentially use API Key if available
app.get('/api/heroStats', async (req, res) => {
  try {
    const data = await fetchOpenDota(`${OPENDOTA_API}/heroStats`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hero stats' });
  }
});

app.get('/api/heroes/stats', async (req, res) => {
  try {
    const data = await fetchOpenDota(`${OPENDOTA_API}/heroStats`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hero stats' });
  }
});

app.get('/api/players/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}`, undefined, {});
    
    // If OpenDota has no profile for this player (404 or empty profile object)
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
    res.status(500).json({ error: 'Failed to fetch player info' });
  }
});

app.get('/api/players/:id/matches', async (req, res) => {
  try {
    const { id } = req.params;
    const { hero_id, limit } = req.query;
    
    const odParams = {
      limit: limit || 100,
      hero_id: hero_id || undefined,
      project: [
        'match_id', 'player_slot', 'radiant_win', 'duration', 'game_mode', 
        'lobby_type', 'hero_id', 'start_time', 'version', 'kills', 
        'deaths', 'assists', 'skill', 'average_rank', 'leaver_status', 
        'party_size', 'lane', 'lane_role'
      ]
    };

    const odPromise = fetchOpenDota(`${OPENDOTA_API}/players/${id}/matches`, odParams);
    const stratzPromise = getStratzMatches(id);

    const [odMatches, stratzMatches] = await Promise.all([odPromise, stratzPromise]);
    
    // Merge Stratz data into OpenDota matches
    const mergedMatches = odMatches.map((m: any) => {
      const sMatch = stratzMatches.find((sm: any) => sm.id === m.match_id);
      if (sMatch) {
         const sPlayer = sMatch.players?.find((p: any) => p.steamAccountId === parseInt(id));
         if (sPlayer) {
           m.stratz_lane = sPlayer.lane;
           m.stratz_role = sPlayer.role;
         }
      }
      return m;
    });

    res.json(mergedMatches);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch player matches' });
  }
});

app.get('/api/players/:id/heroes', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/heroes`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch player hero stats' });
  }
});

app.get('/api/players/:id/wl', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/wl`, undefined, { win: 0, lose: 0 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch win/loss' });
  }
});

app.get('/api/players/:id/rankings', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/rankings`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch player rankings' });
  }
});

app.get('/api/players/:id/totals', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/totals`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch player totals' });
  }
});

app.get('/api/players/:id/wardmap', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/wardmap`, undefined, { obs: {}, sen: {} });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch wardmap' });
  }
});

app.get('/api/matches/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await fetchOpenDota(`${OPENDOTA_API}/matches/${id}`, undefined, {});
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch match details' });
  }
});

// Constants for heroes and items (proxied from OpenDota or fallback to static)
app.get('/api/constants/:type', async (req, res) => {
  const { type } = req.params;
  try {
    // Try OpenDota API first
    const response = await api.get(`${OPENDOTA_API}/constants/${type}`);
    res.json(response.data);
  } catch (error) {
    console.warn(`Failed to fetch constants for ${type} from OpenDota, trying GitHub fallback...`);
    try {
      // Fallback to GitHub raw content which is often more stable for constants
      const fallbackUrl = `https://raw.githubusercontent.com/odota/dotaconstants/master/build/${type}.json`;
      const fallbackResponse = await axios.get(fallbackUrl);
      res.json(fallbackResponse.data);
    } catch (fallbackError) {
      console.error(`Final failure fetching constants for ${type}:`, fallbackError);
      res.status(500).json({ error: `Failed to fetch constants for ${type}` });
    }
  }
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
