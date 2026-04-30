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

// Create API instances
const api = axios.create({
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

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

// API Routes
app.get('/api/friends', (req, res) => {
  // Hardcoded friends list as requested
  const friends = [
    { id: '172306454', name: '比卡超' },
    { id: '140158584', name: '忙哥' },
    { id: '136905764', name: '学妹' },
    { id: '203128028', name: '阮祯' },
    { id: '256924165', name: '刘邦' },
    { id: '127737687', name: '蔡老板' },
    { id: '332882599', name: '社长' },
    { id: '192373602', name: '盖哥' },
  ];
  res.json(friends);
});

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
    const response = await api.get(`${OPENDOTA_API}/heroStats`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching hero stats:', error);
    res.status(500).json({ error: 'Failed to fetch hero stats' });
  }
});

app.get('/api/heroes/stats', async (req, res) => {
  try {
    const response = await api.get(`${OPENDOTA_API}/heroStats`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching hero stats:', error);
    res.status(500).json({ error: 'Failed to fetch hero stats' });
  }
});

app.get('/api/players/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.get(`${OPENDOTA_API}/players/${id}`);
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching player ${req.params.id}:`, error);
    res.status(500).json({ error: 'Failed to fetch player info' });
  }
});

app.get('/api/players/:id/matches', async (req, res) => {
  try {
    const { id } = req.params;
    const { hero_id, limit } = req.query;
    
    // Fetch from OpenDota (Parallelizing requests)
    const odPromise = api.get(`${OPENDOTA_API}/players/${id}/matches`, {
      params: {
        limit: limit || 100,
        hero_id: hero_id || undefined,
        project: [
          'match_id', 'player_slot', 'radiant_win', 'duration', 'game_mode', 
          'lobby_type', 'hero_id', 'start_time', 'version', 'kills', 
          'deaths', 'assists', 'skill', 'average_rank', 'leaver_status', 
          'party_size', 'lane', 'lane_role'
        ]
      }
    });

    const stratzPromise = getStratzMatches(id);

    const [odResponse, stratzMatches] = await Promise.all([odPromise, stratzPromise]);
    
    const odMatches = odResponse.data;
    
    // Merge Stratz data into OpenDota matches
    const mergedMatches = odMatches.map((m: any) => {
      const sMatch = stratzMatches.find((sm: any) => sm.id === m.match_id);
      if (sMatch) {
         // Find current player in Stratz players array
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
    console.error(`Error fetching matches for ${req.params.id}:`, error);
    res.status(500).json({ error: 'Failed to fetch player matches' });
  }
});

app.get('/api/players/:id/heroes', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.get(`${OPENDOTA_API}/players/${id}/heroes`);
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching player heroes for ${req.params.id}:`, error);
    res.status(500).json({ error: 'Failed to fetch player hero stats' });
  }
});

app.get('/api/players/:id/wl', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.get(`${OPENDOTA_API}/players/${id}/wl`);
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching wl for ${req.params.id}:`, error);
    res.status(500).json({ error: 'Failed to fetch win/loss' });
  }
});

app.get('/api/players/:id/rankings', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.get(`${OPENDOTA_API}/players/${id}/rankings`);
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching rankings for ${req.params.id}:`, error);
    res.status(500).json({ error: 'Failed to fetch player rankings' });
  }
});

app.get('/api/players/:id/totals', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.get(`${OPENDOTA_API}/players/${id}/totals`);
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching totals for ${req.params.id}:`, error);
    res.status(500).json({ error: 'Failed to fetch player totals' });
  }
});

app.get('/api/players/:id/wardmap', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.get(`${OPENDOTA_API}/players/${id}/wardmap`);
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching wardmap for ${req.params.id}:`, error);
    res.status(500).json({ error: 'Failed to fetch wardmap' });
  }
});

app.get('/api/matches/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.get(`${OPENDOTA_API}/matches/${id}`);
    res.json(response.data);
  } catch (error) {
    console.error(`Error fetching match ${req.params.id}:`, error);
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
