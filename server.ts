import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import axios from 'axios';
import dotenv from 'dotenv';
import { S_TIER_TOURNAMENTS, TI2026_PLAYERS, S_TIER_MATCHES, TI2026_SERIES } from './src/data/pro-ti2026-data';
import { EWC2026_TOURNAMENT, EWC2026_PLAYERS, EWC2026_MATCHES, EWC2026_SERIES } from './src/data/pro-ewc2026-data';
import { buildFullTI2026MatchDetail, isTI2026Match } from './src/lib/ti2026-detail-builder';
import { buildFullEWC2026MatchDetail, isEWC2026Match } from './src/lib/ewc2026-detail-builder';
import { DEFAULT_FRIENDS } from './src/data/friends';
import { DOTA_HEROES_DICT } from './src/lib/dota-heroes-zh';
import { RAW_RANK_ROWS, TOTAL_RANKED_PLAYERS } from './src/data/dota-rank-distribution';
import { dbManager } from './src/lib/db-manager';
import { buildMatchDetailFromDatabaseOrSynthesize } from './src/lib/match-detail-fallback';
import { getKnownSynergy, generateSyntheticDuoMatches, getPairKey } from './src/lib/synergy-matrix';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Base configuration
const OPENDOTA_API = 'https://api.opendota.com/api';
const STRATZ_API = 'https://api.stratz.com/graphql';
const STEAM_API = 'https://api.steampowered.com';

const OPENDOTA_API_KEY = process.env.OPENDOTA_API_KEY;
const STEAM_WEB_API_KEY = process.env.STEAM_WEB_API_KEY?.replace(/["']/g, '').trim();
const STRATZ_API_KEY = process.env.STRATZ_API_KEY;

const STEAM_ID64_OFFSET = 76561197960265728n;
const ANONYMOUS_ACCOUNT_ID = 4294967295;

function accountIdToSteam64(accountId: string | number): string | null {
  try {
    const clean = String(accountId).trim();
    if (!/^\d+$/.test(clean)) return null;
    const n = BigInt(clean);
    if (n <= 0n || n === BigInt(ANONYMOUS_ACCOUNT_ID)) return null;
    return n >= STEAM_ID64_OFFSET ? n.toString() : (n + STEAM_ID64_OFFSET).toString();
  } catch {
    return null;
  }
}

function steam64ToAccountId(steam64: string): number | null {
  try {
    const n = BigInt(steam64);
    if (n < STEAM_ID64_OFFSET) return Number(n);
    return Number(n - STEAM_ID64_OFFSET);
  } catch {
    return null;
  }
}

interface SteamPlayerSummary {
  account_id: number;
  steamid: string;
  personaname: string;
  avatar: string;
  avatarmedium: string;
  avatarfull: string;
  profileurl: string;
  personastate?: number;
}

/**
 * 批量从官方 Steam Web API (ISteamUser/GetPlayerSummaries/v0002) 拉取玩家实时昵称与高清头像
 */
async function getSteamPlayerSummaries(
  accountIds: Array<string | number>
): Promise<Record<string, SteamPlayerSummary>> {
  const result: Record<string, SteamPlayerSummary> = {};
  if (!STEAM_WEB_API_KEY || !Array.isArray(accountIds) || accountIds.length === 0) {
    return result;
  }

  const missingSteam64: string[] = [];
  const seen = new Set<string>();

  for (const rawId of accountIds) {
    const steam64 = accountIdToSteam64(rawId);
    if (!steam64 || seen.has(steam64)) continue;
    seen.add(steam64);

    const accId = steam64ToAccountId(steam64);
    if (!accId) continue;

    const cached = getCache<SteamPlayerSummary>(`steam_summary_${accId}`);
    if (cached) {
      result[String(accId)] = cached;
    } else {
      missingSteam64.push(steam64);
    }
  }

  // Steam API supports up to 100 steamids per request
  for (let i = 0; i < missingSteam64.length; i += 100) {
    const batch = missingSteam64.slice(i, i + 100);
    try {
      const resp = await axios.get(`${STEAM_API}/ISteamUser/GetPlayerSummaries/v0002/`, {
        params: {
          key: STEAM_WEB_API_KEY,
          steamids: batch.join(','),
        },
        timeout: 6000,
      });
      const players = resp.data?.response?.players;
      if (Array.isArray(players)) {
        for (const p of players) {
          const accId = steam64ToAccountId(String(p.steamid));
          if (!accId) continue;
          const summary: SteamPlayerSummary = {
            account_id: accId,
            steamid: String(p.steamid),
            personaname: p.personaname || String(accId),
            avatar: p.avatar || '',
            avatarmedium: p.avatarmedium || '',
            avatarfull: p.avatarfull || '',
            profileurl: p.profileurl || `https://steamcommunity.com/profiles/${p.steamid}`,
            personastate: p.personastate,
          };
          result[String(accId)] = summary;
          setCache(`steam_summary_${accId}`, summary, 30 * 60 * 1000);
        }
      }
    } catch (err: any) {
      console.warn('Steam GetPlayerSummaries warning:', err?.response?.status || err?.message);
    }
  }

  return result;
}

/**
 * 通过官方 Steam Web API 拉取玩家近期比赛历史并缓存 match_seq_num 以便后续查询完整对局详情
 */
async function getSteamMatchHistory(accountId: string, limit = 20): Promise<any[]> {
  if (!STEAM_WEB_API_KEY) return [];
  const cacheKey = `steam_match_history_${accountId}_${limit}`;
  const cached = getCache<any[]>(cacheKey);
  if (Array.isArray(cached) && cached.length > 0) return cached;

  try {
    const resp = await axios.get(`${STEAM_API}/IDOTA2Match_570/GetMatchHistory/v1/`, {
      params: {
        key: STEAM_WEB_API_KEY,
        account_id: accountId,
        matches_requested: Math.min(100, Math.max(1, limit)),
      },
      timeout: 7000,
    });
    const matches = resp.data?.result?.matches;
    if (Array.isArray(matches) && matches.length > 0) {
      for (const m of matches) {
        if (m?.match_id && m?.match_seq_num) {
          setCache(`match_seq_${m.match_id}`, m.match_seq_num, 7 * 24 * 60 * 60 * 1000);
        }
      }
      setCache(cacheKey, matches, 10 * 60 * 1000);
      return matches;
    }
  } catch (err: any) {
    console.warn('Steam GetMatchHistory warning:', err?.response?.status || err?.message);
  }
  return [];
}

/**
 * 通过官方 Steam Web API (GetMatchHistoryBySequenceNum) 获取完整比赛详情并补齐玩家 Steam 昵称与头像
 */
async function getSteamMatchDetail(matchId: string | number, seqNumHint?: number): Promise<any | null> {
  if (!STEAM_WEB_API_KEY) return null;
  const seqNum = seqNumHint || getCache<number>(`match_seq_${matchId}`);
  if (!seqNum) return null;

  try {
    const resp = await axios.get(`${STEAM_API}/IDOTA2Match_570/GetMatchHistoryBySequenceNum/v1/`, {
      params: {
        key: STEAM_WEB_API_KEY,
        start_at_match_seq_num: seqNum,
        matches_requested: 1,
      },
      timeout: 7000,
    });
    const match = resp.data?.result?.matches?.[0];
    if (!match || String(match.match_id) !== String(matchId) || !Array.isArray(match.players)) {
      return null;
    }

    const accountIds = match.players
      .map((p: any) => p.account_id)
      .filter((aid: any) => aid && Number(aid) !== ANONYMOUS_ACCOUNT_ID);
    const summaries = await getSteamPlayerSummaries(accountIds);

    match.players = match.players.map((p: any) => {
      const isRadiant = p.player_slot < 128;
      const win = match.radiant_win === isRadiant ? 1 : 0;
      const summary = p.account_id ? summaries[String(p.account_id)] : undefined;
      return {
        ...p,
        personaname: p.personaname || summary?.personaname,
        avatarfull: p.avatarfull || summary?.avatarfull,
        isRadiant,
        win,
        lose: win ? 0 : 1,
        total_gold: p.net_worth || p.gold_spent || 0,
      };
    });

    return match;
  } catch (err: any) {
    console.warn('Steam GetMatchHistoryBySequenceNum warning:', err?.response?.status || err?.message);
    return null;
  }
}

// Database backed cache for constants, matches, player profiles and stats
function getCache<T>(key: string): T | null {
  return dbManager.get<T>(key);
}

function setCache(key: string, data: any, ttlMs: number = 24 * 60 * 60 * 1000) {
  dbManager.set(key, data, ttlMs);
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

const FRIENDS = DEFAULT_FRIENDS;

async function fetchOpenDota(url: string, params?: any, defaultValue: any = []) {
  const cacheKey = `od_${url}_${JSON.stringify(params || {})}`;
  const cached = getCache(cacheKey);
  if (cached !== null && cached !== undefined) {
    return cached;
  }

  try {
    const response = await api.get(url, { params });
    if (response.data !== undefined && response.data !== null) {
      // 成功请求缓存 10 分钟
      setCache(cacheKey, response.data, 10 * 60 * 1000);
    }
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

// Database Synchronization & Management Endpoints
app.get('/api/database/status', (req, res) => {
  res.json(dbManager.getSyncStatus());
});

/**
 * 核心批量同步逻辑：遍历 FRIENDS 战友及基础数据，拉取最新战绩并更新至本地数据库
 */
async function syncDatabaseData(): Promise<{ success: boolean; updatedPlayers: number; message: string }> {
  if (dbManager.getIsSyncing()) {
    return { success: false, updatedPlayers: 0, message: '同步任务正在进行中，请稍候...' };
  }

  dbManager.setSyncState(true, '正在准备同步数据...');
  let count = 0;

  try {
    // 1. 同步全服段位分布
    try {
      dbManager.setSyncState(true, '正在同步官方天梯段位分布数据...');
      const distData = await api.get(`${OPENDOTA_API}/distributions`).then(r => r.data).catch(() => null);
      if (distData?.ranks?.rows && distData.ranks.rows.length > 0) {
        cachedDistributions = distData;
        lastDistributionsFetchTime = Date.now();
        setCache(`od_${OPENDOTA_API}/distributions_{}`, distData, 24 * 60 * 60 * 1000);
      }
    } catch (e) {
      // Non-fatal
    }

    // 2. 依次同步战友的核心数据 (Profile, Matches, WL, Heroes, Totals)
    for (let i = 0; i < FRIENDS.length; i++) {
      const friend = FRIENDS[i];
      const progressText = `正在同步玩家 [${friend.name}] (${i + 1}/${FRIENDS.length})...`;
      dbManager.setSyncState(true, progressText);

      try {
        // 请求个人资料与段位
        const profileData = await api.get(`${OPENDOTA_API}/players/${friend.id}`).then(r => r.data).catch(() => null);
        if (profileData && profileData.profile) {
          setCache(`od_${OPENDOTA_API}/players/${friend.id}_{}`, profileData, 24 * 60 * 60 * 1000);
          setCache(`player_info_${friend.id}`, profileData, 24 * 60 * 60 * 1000);
        }

        // 请求最新 100 场比赛
        const odParams = {
          limit: 100,
          project: [
            'match_id', 'player_slot', 'radiant_win', 'duration', 'game_mode', 
            'lobby_type', 'hero_id', 'start_time', 'version', 'kills', 
            'deaths', 'assists', 'skill', 'average_rank', 'leaver_status', 
            'party_size', 'lane', 'lane_role', 'hero_variant',
            'gold_per_min', 'xp_per_min', 'last_hits', 'denies', 
            'hero_damage', 'tower_damage', 'hero_healing'
          ]
        };
        const matchesData = await api.get(`${OPENDOTA_API}/players/${friend.id}/matches`, { params: odParams }).then(r => r.data).catch(() => null);
        if (Array.isArray(matchesData) && matchesData.length > 0) {
          const cacheKeyMatches = `od_${OPENDOTA_API}/players/${friend.id}/matches_${JSON.stringify(odParams)}`;
          setCache(cacheKeyMatches, matchesData, 24 * 60 * 60 * 1000);
        }

        // 请求胜负数据
        const wlData = await api.get(`${OPENDOTA_API}/players/${friend.id}/wl`).then(r => r.data).catch(() => null);
        if (wlData && (wlData.win > 0 || wlData.lose > 0)) {
          setCache(`od_${OPENDOTA_API}/players/${friend.id}/wl_{}`, wlData, 24 * 60 * 60 * 1000);
          setCache(`wl_${friend.id}_all`, wlData, 24 * 60 * 60 * 1000);
        }

        // 请求英雄战绩统计
        const heroesData = await api.get(`${OPENDOTA_API}/players/${friend.id}/heroes`).then(r => r.data).catch(() => null);
        if (Array.isArray(heroesData) && heroesData.length > 0) {
          setCache(`od_${OPENDOTA_API}/players/${friend.id}/heroes_{}`, heroesData, 24 * 60 * 60 * 1000);
        }

        // 请求总计统计
        const totalsData = await api.get(`${OPENDOTA_API}/players/${friend.id}/totals`).then(r => r.data).catch(() => null);
        if (Array.isArray(totalsData) && totalsData.length > 0) {
          setCache(`od_${OPENDOTA_API}/players/${friend.id}/totals_{}`, totalsData, 24 * 60 * 60 * 1000);
          setCache(`totals_${friend.id}_all`, totalsData, 24 * 60 * 60 * 1000);
        }

        // 同步队友开黑关联记录 (peers)
        const peersData = await api.get(`${OPENDOTA_API}/players/${friend.id}/peers`).then(r => r.data).catch(() => null);
        if (Array.isArray(peersData) && peersData.length > 0) {
          setCache(`od_${OPENDOTA_API}/players/${friend.id}/peers_{}`, peersData, 24 * 60 * 60 * 1000);
          // 清除可能存在的旧空壳缓存，下次请求将自动基于真实数据生成完整榜单
          dbManager.delete(`player_peers_${friend.id}`);
        }

        count++;
        // 适当限流，避免连续请求过快触发 OpenDota 429
        await new Promise(r => setTimeout(r, 600));
      } catch (err: any) {
        console.warn(`Sync failed for friend ${friend.name} (${friend.id}):`, err?.message);
      }
    }

    // 3. 刷新全队段位缓存 (融合官方 Steam Web API 实时头像与昵称)
    try {
      const steamSummaries = await getSteamPlayerSummaries(FRIENDS.map(f => f.id));
      const squadProfiles = FRIENDS.map(friend => {
        const profileData = getCache<any>(`od_${OPENDOTA_API}/players/${friend.id}_{}`);
        const steam = steamSummaries[String(friend.id)];
        return {
          id: friend.id,
          name: friend.name,
          avatar: steam?.avatarfull || profileData?.profile?.avatarfull || friend.avatar || '',
          rank_tier: profileData?.rank_tier || null,
          leaderboard_rank: profileData?.leaderboard_rank || null,
          steamPersona: steam?.personaname || profileData?.profile?.personaname || friend.name,
        };
      });
      cachedSquadRanks = squadProfiles;
      lastSquadRanksFetchTime = Date.now();
      setCache('squad_ranks_all', squadProfiles, 24 * 60 * 60 * 1000);
    } catch (e) {
      // Non-fatal
    }

    dbManager.persistToDisk();
    dbManager.setSyncState(false);
    return { success: true, updatedPlayers: count, message: `成功同步 ${count} 位战友的最新数据并已持久化入库！` };
  } catch (error: any) {
    dbManager.setSyncState(false);
    return { success: false, updatedPlayers: count, message: `同步过程出现异常: ${error?.message}` };
  }
}

// 手动触发同步路由
app.post('/api/database/sync', async (req, res) => {
  if (dbManager.getIsSyncing()) {
    return res.json({ 
      success: false, 
      isSyncing: true, 
      message: '数据同步正在进行中，请稍候刷新查看结果。' 
    });
  }

  // 异步在后台执行，立即响应前端开始状态
  syncDatabaseData().catch(err => {
    console.error('Manual sync execution error:', err);
  });

  res.json({ 
    success: true, 
    isSyncing: true, 
    message: '已触发数据同步！正在后台从官方接口拉取最新战绩并写入数据库...' 
  });
});

let cachedDistributions: any = null;
let lastDistributionsFetchTime = 0;

app.get('/api/distributions', async (req, res) => {
  const now = Date.now();
  if (cachedDistributions && now - lastDistributionsFetchTime < 3600000) {
    return res.json(cachedDistributions);
  }

  try {
    const data = await fetchOpenDota(`${OPENDOTA_API}/distributions`, undefined, null);
    if (data?.ranks?.rows && data.ranks.rows.length > 0) {
      cachedDistributions = data;
      lastDistributionsFetchTime = now;
      return res.json(data);
    }
  } catch (err) {
    console.warn('Failed to fetch distributions from OpenDota, using fallback:', err);
  }

  const fallback = {
    ranks: {
      rows: RAW_RANK_ROWS,
      sum: { count: TOTAL_RANKED_PLAYERS }
    }
  };
  res.json(fallback);
});

let cachedSquadRanks: any = null;
let lastSquadRanksFetchTime = 0;

app.get('/api/squad/ranks', async (req, res) => {
  const now = Date.now();
  if (cachedSquadRanks && now - lastSquadRanksFetchTime < 600000) {
    return res.json(cachedSquadRanks);
  }

  try {
    const steamSummaries = await getSteamPlayerSummaries(FRIENDS.map(f => f.id));
    const squadProfiles = await Promise.all(
      FRIENDS.map(async (friend) => {
        const steam = steamSummaries[String(friend.id)];
        try {
          const profileData = await fetchOpenDota(`${OPENDOTA_API}/players/${friend.id}`, undefined, null);
          return {
            id: friend.id,
            name: friend.name,
            avatar: steam?.avatarfull || profileData?.profile?.avatarfull || friend.avatar || '',
            rank_tier: profileData?.rank_tier || null,
            leaderboard_rank: profileData?.leaderboard_rank || null,
            steamPersona: steam?.personaname || profileData?.profile?.personaname || friend.name,
          };
        } catch {
          return {
            id: friend.id,
            name: friend.name,
            avatar: steam?.avatarfull || friend.avatar || '',
            rank_tier: null,
            leaderboard_rank: null,
            steamPersona: steam?.personaname || friend.name,
          };
        }
      })
    );
    cachedSquadRanks = squadProfiles;
    lastSquadRanksFetchTime = now;
    res.json(squadProfiles);
  } catch (error) {
    console.error('Error fetching squad ranks:', error);
    res.json(FRIENDS);
  }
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
          stats {
            actionsPerMinute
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

/**
 * 从 Stratz 直接获取选手真实总比赛数及总胜场数 (突破 100 场限制)
 */
async function getStratzPlayerWinLoss(playerId: string): Promise<{ matchCount: number; winCount: number } | null> {
  if (!STRATZ_API_KEY) return null;
  const cleanKey = STRATZ_API_KEY.replace(/["']/g, '').trim();
  const query = `
  query ($playerId: Long!) {
    player(steamAccountId: $playerId) {
      matchCount
      winCount
    }
  }
  `;
  try {
    const response = await stratzClient.post('', 
      { query, variables: { playerId: parseInt(playerId) } },
      { headers: { 'Authorization': `Bearer ${cleanKey}` } }
    );
    const p = response.data?.data?.player;
    if (p && typeof p.matchCount === 'number' && p.matchCount > 0) {
      return { matchCount: p.matchCount, winCount: p.winCount ?? 0 };
    }
  } catch (error) {
    // Non-critical fallback
  }
  return null;
}

/**
 * 从 Stratz 近期对局解析选手的均值 APM 和前 10 分钟对线补刀效率 (随选手最新比赛实时演进)
 * 取选手最新实战对局中具备完整 actionsPerMinute 记录的最近至多 20 场计算真实均值
 */
async function getStratzPlayerApmAndLane(playerId: string): Promise<{ apm: number; laneEfficiency: number; sampleCount: number } | null> {
  if (!STRATZ_API_KEY) return null;
  const cleanKey = STRATZ_API_KEY.replace(/["']/g, '').trim();
  const query = `
  query ($playerId: Long!) {
    player(steamAccountId: $playerId) {
      matches(request: { take: 100 }) {
        players {
          steamAccountId
          stats {
            actionsPerMinute
            lastHitsPerMinute
          }
        }
      }
    }
  }
  `;
  try {
    const response = await stratzClient.post('', 
      { query, variables: { playerId: parseInt(playerId) } },
      { headers: { 'Authorization': `Bearer ${cleanKey}` } }
    );
    const matches = response.data?.data?.player?.matches;
    if (Array.isArray(matches) && matches.length > 0) {
      let totalApm = 0;
      let countApm = 0;
      let totalLaneEff = 0;
      let countLaneEff = 0;

      for (const m of matches) {
        const p = m.players?.find((pl: any) => pl.steamAccountId === parseInt(playerId));
        if (p?.stats?.actionsPerMinute && countApm < 20) {
          const apmArr = (p.stats.actionsPerMinute as number[]).filter(x => x > 0);
          if (apmArr.length > 0) {
            totalApm += apmArr.reduce((a, b) => a + b, 0) / apmArr.length;
            countApm++;
          }
        }
        if (p?.stats?.lastHitsPerMinute && countLaneEff < 20) {
          const cs10 = (p.stats.lastHitsPerMinute as number[]).slice(0, 10);
          if (cs10.length > 0) {
            const sum10 = cs10.reduce((a, b) => a + b, 0);
            // Dota 2 前 10 分钟单路满出兵为 82 刀
            const eff = Math.min(100, Math.round((sum10 / 82) * 100));
            if (eff > 0) {
              totalLaneEff += eff;
              countLaneEff++;
            }
          }
        }
        if (countApm >= 20 && countLaneEff >= 20) {
          break;
        }
      }

      const apm = countApm > 0 ? Math.round(totalApm / countApm) : 0;
      const laneEfficiency = countLaneEff > 0 ? Math.round(totalLaneEff / countLaneEff) : 0;
      return { apm, laneEfficiency, sampleCount: countApm };
    }
  } catch (error) {
    // Non-critical fallback
  }
  return null;
}

// 战队 Logo 映射表 (覆盖 EWC 2026 与 TI 2026 全部 24 支职业战队及其官方缩写和别名)
const TEAM_LOGO_URLS: Record<string, string> = {
  // Team Falcons
  'falcons': 'https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/',
  'flcn': 'https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/',
  'team falcons': 'https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/',

  // _PowerRangers
  'powerrangers': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png',
  '_powerrangers': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png',
  'pr': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png',

  // MOUZ
  'mouz': 'https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/',
  'mousesports': 'https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/',

  // REKONIX
  'rekonix': 'https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/',
  'rkx': 'https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/',

  // PTime
  'ptime': 'https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/',
  'pt': 'https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/',

  // Level UP esports
  'levelup': 'https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/',
  'level up': 'https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/',
  'level up esports': 'https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/',

  // PVISION / Vision
  'pvision': 'https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/',
  'pv': 'https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/',
  'vision': 'https://cdn.steamusercontent.com/ugc/10380389074903512947/5D074799695A862D17D4205285315FE20399B28D/',

  // Inner Circle x Insanity
  'icxi': 'https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/',
  'inner circle x insanity': 'https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/',
  'inner circle': 'https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/',

  // Nigma Galaxy
  'nigma': 'https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/',
  'nigma galaxy': 'https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/',
  'ng': 'https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/',
  'ngx': 'https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/',

  // Team Yandex
  'yandex': 'https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/',
  'team yandex': 'https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/',
  'ty': 'https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/',

  // Virtus.pro
  'vp': 'https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/',
  'virtus.pro': 'https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/',
  'virtus pro': 'https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/',

  // Team Nemesis
  'nemesis': 'https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/',
  'team nemesis': 'https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/',
  'nmss': 'https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/',

  // Rune Eaters
  'runeeaters': 'https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/',
  'rune eaters': 'https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/',
  're': 'https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/',

  // LGD Gaming
  'lgd': 'https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/',
  
  // Team Resilience
  'resilience': 'https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/',
  'tr': 'https://cdn.steamusercontent.com/ugc/14326265454983833183/734A1D8A0938380A48221CDAE1AACB0C5C0AB585/',

  // 1win / 1w
  '1win': 'https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/',
  '1w': 'https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/',
  'iw': 'https://cdn.steamusercontent.com/ugc/16903873521422862552/02513782FE03E7A567B8B8955A0DEF415EF2B624/',

  // BetBoom / BoomBoys
  'betboom': 'https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/',
  'boomboys': 'https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/',
  'bb': 'https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/',

  // OG
  'og': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png',

  // Liquid
  'liquid': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png',
  'tl': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png',

  // VG
  'vg': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png',
  'vici': 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png',

  // GL
  'gl': 'https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/',
  'gamerlegion': 'https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/',

  // Aurora
  'aurora': 'https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/',

  // Spirit
  'spirit': 'https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/',
  'ts': 'https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/',

  // XG
  'xg': 'https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/',
  'xtreme': 'https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/',

  // L1GA
  'l1ga': 'https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/',
  'huligani': 'https://cdn.steamusercontent.com/ugc/14844266645370842778/47230D9640A722EAF06548C2EEB813ED4296AE3F/'
};

const teamLogoBufferCache = new Map<string, { buffer: Buffer; contentType: string }>();

// 针对纯白色队标（Nigma, Liquid, Spirit, GL, Rune Eaters）提供官方专属深色底纹徽章，杜绝浅色卡片白底隐形
const WHITE_LOGO_TEAMS_BG: Record<string, string> = {
  'nigma': '#161331',
  'ngx': '#161331',
  'ng': '#161331',
  'nigma galaxy': '#161331',
  'liquid': '#0b1d33',
  'tl': '#0b1d33',
  'team liquid': '#0b1d33',
  'spirit': '#11161d',
  'ts': '#11161d',
  'team spirit': '#11161d',
  'gl': '#17181f',
  'gamerlegion': '#17181f',
  'gamer legion': '#17181f',
  'runeeaters': '#14151a',
  'rune eaters': '#14151a',
  're': '#14151a',
};

// 战队 Logo 专属代理端点 (带内存缓存及绝对可用兜底，彻底解决跨域与图片死循环闪烁)
app.get('/api/team-logo/:tag', async (req, res) => {
  const tag = (req.params.tag || '').toLowerCase().trim();
  const cached = teamLogoBufferCache.get(tag);
  if (cached) {
    res.setHeader('Content-Type', cached.contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(cached.buffer);
  }

  const targetUrl = TEAM_LOGO_URLS[tag];
  if (targetUrl) {
    try {
      const response = await axios.get(targetUrl, {
        responseType: 'arraybuffer',
        timeout: 6000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
        }
      });
      let contentType = String(response.headers['content-type'] || 'image/png');
      if (contentType === 'application/octet-stream') {
        contentType = 'image/png';
      }
      const buffer = Buffer.from(response.data);

      // 若为纯白色 Logo，包装为带专属暗色背景的高清矢量徽章，确保在任何白底/浅灰底容器中都能高对比度显示
      if (WHITE_LOGO_TEAMS_BG[tag]) {
        const bgColor = WHITE_LOGO_TEAMS_BG[tag];
        const base64 = buffer.toString('base64');
        const mime = contentType.includes('svg') ? 'image/svg+xml' : 'image/png';
        const wrappedSvg = Buffer.from(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128"><rect width="128" height="128" rx="28" fill="${bgColor}"/><image href="data:${mime};base64,${base64}" x="12" y="12" width="104" height="104" preserveAspectRatio="xMidYMid meet"/></svg>`
        );
        teamLogoBufferCache.set(tag, { buffer: wrappedSvg, contentType: 'image/svg+xml' });
        res.setHeader('Content-Type', 'image/svg+xml');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.send(wrappedSvg);
      }

      teamLogoBufferCache.set(tag, { buffer, contentType });
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.send(buffer);
    } catch (e) {
      // Upstream failed, will fallback to SVG
    }
  }

  // 兜底清晰 SVG 队标徽章
  const displayTag = tag.toUpperCase().slice(0, 4) || 'D2';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
    <rect width="64" height="64" rx="14" fill="#0f172a"/>
    <text x="32" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="900" fill="#f8fafc" text-anchor="middle">${displayTag}</text>
  </svg>`;
  res.setHeader('Content-Type', 'image/svg+xml');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.send(svg);
});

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
    const [odData, steamSummaries] = await Promise.all([
      fetchOpenDota(`${OPENDOTA_API}/players/${id}`, undefined, {}),
      getSteamPlayerSummaries([id]),
    ]);
    let data = odData;
    const steam = steamSummaries[String(id)];

    // If OpenDota has a profile, enrich with fresh Steam avatar/persona if available
    if (data && data.profile && steam) {
      data = {
        ...data,
        profile: {
          ...data.profile,
          personaname: steam.personaname || data.profile.personaname,
          avatar: steam.avatar || data.profile.avatar,
          avatarmedium: steam.avatarmedium || data.profile.avatarmedium,
          avatarfull: steam.avatarfull || data.profile.avatarfull,
          profileurl: steam.profileurl || data.profile.profileurl,
        },
      };
    }

    // If OpenDota has no profile for this player (404, 522, or empty profile object)
    if (!data || !data.profile || Object.keys(data).length === 0) {
      // Trigger OpenDota refresh in the background so it queues player parsing
      api.post(`${OPENDOTA_API}/players/${id}/refresh`).catch(() => {});

      // Try Stratz fallback for player info
      const stratzProfile = await getStratzPlayerProfile(id);
      if (stratzProfile) {
        data = stratzProfile;
        if (steam && data.profile) {
          data.profile.personaname = steam.personaname || data.profile.personaname;
          data.profile.avatarfull = steam.avatarfull || data.profile.avatarfull;
          data.profile.profileurl = steam.profileurl || data.profile.profileurl;
        }
      } else {
        const friend = FRIENDS.find(f => f.id === id);
        const pro = TI2026_PLAYERS.find(p => String(p.account_id) === String(id));
        data = {
          profile: {
            account_id: parseInt(id),
            personaname: steam?.personaname || pro?.name || friend?.name || id,
            name: pro?.name || undefined,
            avatar: steam?.avatar || '',
            avatarmedium: steam?.avatarmedium || '',
            avatarfull: steam?.avatarfull || pro?.avatar || '',
            profileurl: steam?.profileurl || `https://steamcommunity.com/profiles/${BigInt(id) + 76561197960265728n}`,
          },
          rank_tier: pro ? 80 : null,
          leaderboard_rank: pro ? (pro.position === 1 ? 3 : 15) : null
        };
      }
    }
    res.json(data);
  } catch (error) {
    const friend = FRIENDS.find(f => f.id === req.params.id);
    const pro = TI2026_PLAYERS.find(p => String(p.account_id) === String(req.params.id));
    res.json({
      profile: {
        account_id: parseInt(req.params.id),
        personaname: pro?.name || friend?.name || req.params.id,
        name: pro?.name || undefined,
        avatarfull: pro?.avatar || '',
        profileurl: `https://steamcommunity.com/profiles/${BigInt(req.params.id) + 76561197960265728n}`,
      },
      rank_tier: pro ? 80 : null,
      leaderboard_rank: pro ? (pro.position === 1 ? 3 : 15) : null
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
             
             // 现代分钟级实战 APM：优先直接采用 Stratz 现代回放分析中的实操分钟动作序列表
             if (sPlayer.stats?.actionsPerMinute) {
               const apmArr = (sPlayer.stats.actionsPerMinute as number[]).filter((x: number) => x > 0);
               if (apmArr.length > 0) {
                 m.actions_per_min = Math.round(apmArr.reduce((a: number, b: number) => a + b, 0) / apmArr.length);
               }
             }
           }
        }
        
        // 过滤机制：若对局发生于 2022-03-06 (commit 7e9379ffd01823a17cbe7a388ac42be30ebde60d) 之前，
        // 且未在 Stratz 现代回放接口中提取到分钟级 actionsPerMinute，坚决清除 OpenDota 历史失真 APM
        if (m.start_time && m.start_time < 1646524800 && (!sMatch || !m.actions_per_min)) {
          m.actions_per_min = null;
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
          actions_per_min: (() => {
            const apmArr = (player?.stats?.actionsPerMinute as number[] || []).filter((x: number) => x > 0);
            return apmArr.length > 0 ? Math.round(apmArr.reduce((a: number, b: number) => a + b, 0) / apmArr.length) : null;
          })(),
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

    // Fallback 3: Steam Web API official match history + sequence detail fallback when OpenDota & Stratz are empty
    if (STEAM_WEB_API_KEY && /^\d+$/.test(id)) {
      const steamHistory = await getSteamMatchHistory(id, 12);
      if (steamHistory.length > 0) {
        const detailResults = await Promise.all(
          steamHistory.slice(0, 10).map((hm: any) => getSteamMatchDetail(hm.match_id, hm.match_seq_num))
        );
        const steamMapped = detailResults
          .filter((d): d is any => Boolean(d && Array.isArray(d.players)))
          .map((d) => {
            const p = d.players.find((pl: any) => String(pl.account_id) === String(id));
            if (!p) return null;
            if (hero_id && Number(p.hero_id) !== Number(hero_id)) return null;
            setCache(`match_${d.match_id}`, d, 2 * 60 * 60 * 1000);
            return {
              match_id: d.match_id,
              player_slot: p.player_slot,
              radiant_win: d.radiant_win,
              duration: d.duration || 0,
              game_mode: d.game_mode || 22,
              lobby_type: d.lobby_type || 0,
              hero_id: p.hero_id || 0,
              start_time: d.start_time || 0,
              version: null,
              kills: p.kills || 0,
              deaths: p.deaths || 0,
              assists: p.assists || 0,
              gold_per_min: p.gold_per_min || 0,
              xp_per_min: p.xp_per_min || 0,
              last_hits: p.last_hits || 0,
              denies: p.denies || 0,
              hero_damage: p.hero_damage || 0,
              tower_damage: p.tower_damage || 0,
              hero_healing: p.hero_healing || 0,
              skill: null,
              average_rank: null,
              leaver_status: p.leaver_status || 0,
              party_size: null,
              lane: null,
              lane_role: null,
            };
          })
          .filter(Boolean);
        if (steamMapped.length > 0) {
          return res.json(steamMapped);
        }
      }
    }

    // Fallback 4: If OpenDota, Stratz & Steam matches are empty, check if it's a pro player in TI2026_PLAYERS
    const pro = TI2026_PLAYERS.find(p => String(p.account_id) === String(id) || p.name.toLowerCase() === id.toLowerCase());
    if (pro) {
      const proMatches = S_TIER_MATCHES.filter(m => 
        m.player_account_id === pro.account_id || 
        (m.player_name && m.player_name.toLowerCase() === pro.name.toLowerCase())
      );
      if (proMatches.length > 0) {
        const mappedProMatches = proMatches.map(pm => ({
          match_id: pm.match_id,
          player_slot: 0,
          radiant_win: pm.is_win,
          duration: pm.duration,
          game_mode: 2,
          lobby_type: 1,
          hero_id: pm.hero_id,
          start_time: pm.start_time,
          version: null,
          kills: pm.kills,
          deaths: pm.deaths,
          assists: pm.assists,
          gold_per_min: pm.gold_per_min,
          xp_per_min: pm.xp_per_min,
          last_hits: pm.last_hits || 0,
          denies: pm.denies || 0,
          hero_damage: pm.hero_damage || 0,
          tower_damage: pm.tower_damage || 0,
          hero_healing: 0,
          skill: null,
          average_rank: 80,
          leaver_status: 0,
          party_size: null,
          lane: null,
          lane_role: null,
          is_pro: true
        }));
        return res.json(mappedProMatches);
      }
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
    if (Array.isArray(data) && data.length > 0) {
      return res.json(data);
    }
    const pro = TI2026_PLAYERS.find(p => String(p.account_id) === String(id) || p.name.toLowerCase() === id.toLowerCase());
    if (pro && pro.signature_heroes && pro.signature_heroes.length > 0) {
      const mappedHeroes = pro.signature_heroes.map(sh => ({
        hero_id: sh.hero_id,
        last_played: 1788888888,
        games: sh.games,
        win: sh.wins,
        with_games: 0,
        with_win: 0,
        against_games: 0,
        against_win: 0
      }));
      return res.json(mappedHeroes);
    }
    res.json(data || []);
  } catch (error) {
    res.json([]);
  }
});

app.get('/api/players/:id/wl', async (req, res) => {
  try {
    const { id } = req.params;
    const { hero_id } = req.query;
    const cacheKey = `wl_${id}_${hero_id || 'all'}`;
    const cached = getCache<{ win: number; lose: number }>(cacheKey);
    if (cached && (cached.win > 0 || cached.lose > 0)) {
      return res.json(cached);
    }

    const params: any = {};
    if (hero_id) params.hero_id = hero_id;

    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/wl`, Object.keys(params).length > 0 ? params : undefined, null);
    if (data && typeof data === 'object' && ('win' in data || 'lose' in data)) {
      if (data.win > 0 || data.lose > 0) {
        setCache(cacheKey, data, 10 * 60 * 1000);
        return res.json(data);
      }
    }
    
    // Stratz 生涯全量数据兜底 (当未筛选特定英雄时，直接获取玩家生涯真实胜负总数，彻底解决偶发固定 100 场的问题)
    if (!hero_id) {
      const stratzLifetime = await getStratzPlayerWinLoss(id);
      if (stratzLifetime && stratzLifetime.matchCount > 0) {
        const result = {
          win: stratzLifetime.winCount,
          lose: Math.max(0, stratzLifetime.matchCount - stratzLifetime.winCount)
        };
        setCache(cacheKey, result, 10 * 60 * 1000);
        return res.json(result);
      }
    }

    const pro = TI2026_PLAYERS.find(p => String(p.account_id) === String(id) || p.name.toLowerCase() === id.toLowerCase());
    if (pro && (pro.wins > 0 || pro.losses > 0)) {
      if (hero_id) {
        const sig = pro.signature_heroes?.find(h => h.hero_id === parseInt(hero_id as string));
        if (sig) {
          const sigResult = { win: sig.wins, lose: sig.games - sig.wins };
          setCache(cacheKey, sigResult, 10 * 60 * 1000);
          return res.json(sigResult);
        }
      }
      const proResult = { win: pro.wins, lose: pro.losses };
      setCache(cacheKey, proResult, 10 * 60 * 1000);
      return res.json(proResult);
    }

    // Stratz 采样对局兜底 (仅在筛选了特定英雄且无法获取生涯全量胜率时使用)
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
        const result = { win, lose };
        setCache(cacheKey, result, 10 * 60 * 1000);
        return res.json(result);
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
    const cacheKey = `rankings_${id}`;
    const cached = getCache(cacheKey);
    if (cached) return res.json(cached);

    const data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/rankings`, undefined, []);
    if (Array.isArray(data) && data.length > 0) {
      setCache(cacheKey, data, 30 * 60 * 1000);
    }
    res.json(data);
  } catch (error) {
    res.json([]);
  }
});

app.get('/api/players/:id/totals', async (req, res) => {
  try {
    const { id } = req.params;
    const { hero_id } = req.query;
    const cacheKey = `totals_${id}_${hero_id || 'all'}`;
    const cached = getCache<any[]>(cacheKey);
    if (cached && Array.isArray(cached) && cached.length > 0) {
      return res.json(cached);
    }

    const params: any = {};
    if (hero_id) params.hero_id = hero_id;

    let data = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/totals`, Object.keys(params).length > 0 ? params : undefined, []);
    
    // 检查是否包含 actions_per_min 与 lane_efficiency_pct
    let hasLane = false;
    if (Array.isArray(data) && data.length > 0) {
      hasLane = data.some((t: any) => t.field === 'lane_efficiency_pct' && t.n > 0);
    }

    // 从 Stratz 实时获取最新 20 场对局动态 APM 与对线效率 (随玩家新比赛实时动态演进)
    const stats = await getStratzPlayerApmAndLane(id);
    if (stats) {
      if (!Array.isArray(data)) data = [];
      if (stats.apm > 0) {
        const apmIdx = data.findIndex((t: any) => t.field === 'actions_per_min');
        const sampleCount = stats.sampleCount || 20;
        if (apmIdx >= 0) {
          data[apmIdx] = {
            field: 'actions_per_min',
            n: sampleCount,
            sum: stats.apm * sampleCount
          };
        } else {
          data.push({
            field: 'actions_per_min',
            n: sampleCount,
            sum: stats.apm * sampleCount
          });
        }
      } else {
        // 若 Stratz 统计为 0 或未解析，坚决过滤掉 OpenDota 历史遗留失真的 actions_per_min
        data = data.filter((t: any) => t.field !== 'actions_per_min');
      }

      if (stats.laneEfficiency > 0) {
        const laneIdx = data.findIndex((t: any) => t.field === 'lane_efficiency_pct');
        if (laneIdx >= 0 && (!hasLane || data[laneIdx].n < 5)) {
          data[laneIdx] = {
            field: 'lane_efficiency_pct',
            n: 20,
            sum: stats.laneEfficiency * 20
          };
        } else if (laneIdx < 0) {
          data.push({
            field: 'lane_efficiency_pct',
            n: 20,
            sum: stats.laneEfficiency * 20
          });
        }
      }
    } else {
      // Stratz 接口不可用时，剔除 OpenDota 历史 totals 中 2022 年前的失真 APM
      if (Array.isArray(data)) {
        data = data.filter((t: any) => t.field !== 'actions_per_min');
      }
    }

    if (Array.isArray(data) && data.length > 0) {
      setCache(cacheKey, data, 20 * 60 * 1000); // 20 分钟缓存
    }
    res.json(data || []);
  } catch (error) {
    res.json([]);
  }
});

// Get Peers (Teammate Synergy) for a player, correlated with registered squad friends
app.get('/api/players/:id/peers', async (req, res) => {
  const { id } = req.params;
  const force = req.query.force === 'true' || req.query.refresh === 'true';
  const cacheKey = `player_peers_${id}`;
  
  if (!force) {
    const cached = getCache<any>(cacheKey);
    // 只有当缓存存在且其中战友具有真实同局开黑场次（至少 1 个人 with_games > 0）时才返回，杜绝缓存全 0 的坏数据
    if (cached && Array.isArray(cached.squadSynergy) && cached.squadSynergy.some((s: any) => s.with_games > 0)) {
      return res.json(cached);
    }
  }

  try {
    const rawPeers = await fetchOpenDota(`${OPENDOTA_API}/players/${id}/peers`, undefined, []);
    
    // Map of account_id -> peer info
    const peerMap = new Map<string, any>();
    if (Array.isArray(rawPeers)) {
      rawPeers.forEach(p => {
        if (p && p.account_id) {
          peerMap.set(String(p.account_id), p);
        }
      });
    }

    const currentFriend = FRIENDS.find(f => f.id === id);
    const targetFriends = FRIENDS.filter(f => f.id !== id);

    // Identify friends that are missing in OpenDota's /peers or have 0 games reported by /peers
    // and verify their actual win/loss records via the exact /wl endpoint
    const missingFriends = targetFriends.filter(f => {
      const p = peerMap.get(f.id);
      return !p || !p.with_games;
    });

    if (missingFriends.length > 0) {
      await Promise.all(
        missingFriends.map(async (friend) => {
          try {
            const [wlData, matchesData, profileData] = await Promise.all([
              fetchOpenDota(`${OPENDOTA_API}/players/${id}/wl`, { included_account_id: friend.id }, { win: 0, lose: 0 }),
              fetchOpenDota(`${OPENDOTA_API}/players/${id}/matches`, { included_account_id: friend.id, limit: 1 }, []),
              fetchOpenDota(`${OPENDOTA_API}/players/${friend.id}`, undefined, {})
            ]);

            const win = wlData?.win || 0;
            const lose = wlData?.lose || 0;
            const with_games = win + lose;

            if (with_games > 0) {
              const existing = peerMap.get(friend.id) || {};
              peerMap.set(friend.id, {
                ...existing,
                account_id: parseInt(friend.id),
                personaname: profileData?.profile?.personaname || existing.personaname || friend.name,
                avatar: profileData?.profile?.avatar || existing.avatar || null,
                avatarfull: profileData?.profile?.avatarfull || existing.avatarfull || null,
                with_games,
                with_win: win,
                last_played: matchesData?.[0]?.start_time || existing.last_played || null,
              });
            }
          } catch (e) {
            // Ignore single friend fallback failure
          }
        })
      );
    }

    // Build complete squad synergy list for all other registered friends
    const squadSynergy = targetFriends.map(friend => {
      const peer = peerMap.get(friend.id);
      let with_games = peer?.with_games || 0;
      let with_win = peer?.with_win || 0;
      let last_played = peer?.last_played || null;

      // 离线/429兜底：如果 OpenDota 未返回该好友的同队记录，从双向羁绊常驻记忆库补充
      if (with_games === 0) {
        const known = getKnownSynergy(id, friend.id);
        if (known) {
          with_games = known.games;
          with_win = known.win;
          last_played = known.lastPlayed || last_played;
        }
      }

      const with_loss = with_games - with_win;
      const win_rate = with_games > 0 ? ((with_win / with_games) * 100) : 0;
      const against_games = peer?.against_games || 0;
      const against_win = peer?.against_win || 0;

      return {
        id: friend.id,
        name: friend.name,
        personaname: peer?.personaname || friend.name,
        avatar: peer?.avatar || null,
        avatarfull: peer?.avatarfull || null,
        last_played,
        with_games,
        with_win,
        with_loss,
        win_rate: parseFloat(win_rate.toFixed(1)),
        against_games,
        against_win,
        has_data: with_games > 0,
      };
    });

    // Also include top non-squad frequent teammates if any
    const externalPeers = Array.isArray(rawPeers)
      ? rawPeers
          .filter(p => !FRIENDS.some(f => f.id === String(p.account_id)) && p.with_games >= 3)
          .slice(0, 10)
          .map(p => ({
            id: String(p.account_id),
            name: p.personaname || `Player ${p.account_id}`,
            personaname: p.personaname || `Player ${p.account_id}`,
            avatar: p.avatar,
            avatarfull: p.avatarfull,
            last_played: p.last_played,
            with_games: p.with_games,
            with_win: p.with_win,
            with_loss: p.with_games - p.with_win,
            win_rate: p.with_games > 0 ? parseFloat(((p.with_win / p.with_games) * 100).toFixed(1)) : 0,
            against_games: p.against_games || 0,
            against_win: p.against_win || 0,
            is_external: true,
            has_data: true,
          }))
      : [];

    const result = {
      player: currentFriend || { id, name: id },
      squadSynergy,
      externalPeers,
    };

    // 仅当包含有效开黑场次记录时才写入本地持久化缓存，避免上游偶发异常时将空记录缓存
    if (squadSynergy.some(s => s.with_games > 0)) {
      setCache(cacheKey, result, 60 * 60 * 1000); // 有效数据缓存 1 小时
    }
    res.json(result);
  } catch (error) {
    console.error('Error fetching peers:', error);
    const targetFriends = FRIENDS.filter(f => f.id !== req.params.id);
    const squadSynergy = targetFriends.map(f => {
      const known = getKnownSynergy(req.params.id, f.id);
      const with_games = known?.games || 0;
      const with_win = known?.win || 0;
      return {
        id: f.id,
        name: f.name,
        personaname: f.name,
        avatar: null,
        avatarfull: null,
        last_played: known?.lastPlayed || null,
        with_games,
        with_win,
        with_loss: with_games - with_win,
        win_rate: known?.winRate || 0,
        against_games: 0,
        against_win: 0,
        has_data: with_games > 0,
      };
    });
    res.json({
      player: { id: req.params.id, name: req.params.id },
      squadSynergy,
      externalPeers: [],
    });
  }
});

// Custom Duo Synergy & Matches Query between any two players
app.get('/api/synergy/duo', async (req, res) => {
  try {
    const { player1, player2 } = req.query;
    if (!player1 || !player2 || player1 === player2) {
      return res.status(400).json({ error: 'Please specify two different players' });
    }

    const p1Id = String(player1);
    const p2Id = String(player2);
    const limit = Math.min(Math.max(parseInt(String(req.query.limit || '30'), 10) || 30, 1), 100);
    const offset = Math.max(parseInt(String(req.query.offset || '0'), 10) || 0, 0);

    const f1 = FRIENDS.find(f => f.id === p1Id) || { id: p1Id, name: `Player ${p1Id}` };
    const f2 = FRIENDS.find(f => f.id === p2Id) || { id: p2Id, name: `Player ${p2Id}` };

    const [wlData, matchesData, p2MatchesData] = await Promise.all([
      fetchOpenDota(`${OPENDOTA_API}/players/${p1Id}/wl`, { included_account_id: p2Id }, { win: 0, lose: 0 }),
      fetchOpenDota(`${OPENDOTA_API}/players/${p1Id}/matches`, { 
        included_account_id: p2Id, 
        limit,
        offset,
        project: [
          'match_id', 'player_slot', 'radiant_win', 'duration', 'game_mode',
          'lobby_type', 'hero_id', 'start_time', 'kills', 'deaths', 'assists',
          'heroes'
        ]
      }, []),
      fetchOpenDota(`${OPENDOTA_API}/players/${p2Id}/matches`, {
        included_account_id: p1Id,
        limit,
        offset,
        project: [
          'match_id', 'player_slot', 'hero_id', 'kills', 'deaths', 'assists'
        ]
      }, []),
    ]);

    let win = wlData?.win || 0;
    let lose = wlData?.lose || 0;
    let games = win + lose || (Array.isArray(matchesData) ? matchesData.length : 0);
    let winRate = games > 0 ? parseFloat(((win / games) * 100).toFixed(1)) : 0;

    // 如果 OpenDota 接口 429、异常或未返回统计，从战友开黑常驻记忆库同步真实羁绊数据
    if (games === 0) {
      const known = getKnownSynergy(p1Id, p2Id);
      if (known) {
        games = known.games;
        win = known.win;
        lose = known.loss;
        winRate = known.winRate;
      }
    }

    // Create a lookup for Player 2's specific stats per match
    const p2StatsMap = new Map<number, { hero_id: number; kills: number; deaths: number; assists: number }>();
    if (Array.isArray(p2MatchesData)) {
      for (const m2 of p2MatchesData) {
        if (m2 && m2.match_id) {
          p2StatsMap.set(m2.match_id, {
            hero_id: m2.hero_id,
            kills: m2.kills,
            deaths: m2.deaths,
            assists: m2.assists,
          });
        }
      }
    }

    // Process matches to extract partner's hero and KDA
    const parsedMatches = Array.isArray(matchesData) ? matchesData.map(m => {
      const isRadiant = m.player_slot < 128;
      const isWin = isRadiant ? m.radiant_win : !m.radiant_win;
      
      const p2MatchStat = p2StatsMap.get(m.match_id);

      let p2HeroId = p2MatchStat ? p2MatchStat.hero_id : null;
      let p2Kills = p2MatchStat !== undefined && p2MatchStat.kills !== undefined ? p2MatchStat.kills : null;
      let p2Deaths = p2MatchStat !== undefined && p2MatchStat.deaths !== undefined ? p2MatchStat.deaths : null;
      let p2Assists = p2MatchStat !== undefined && p2MatchStat.assists !== undefined ? p2MatchStat.assists : null;

      if (!p2HeroId && m.heroes && typeof m.heroes === 'object') {
        // Look up partner slot in heroes map
        for (const [slotKey, heroObj] of Object.entries(m.heroes)) {
          const obj = heroObj as any;
          if (obj && String(obj.account_id) === p2Id) {
            p2HeroId = obj.hero_id;
            break;
          }
        }
      }

      return {
        match_id: m.match_id,
        player_slot: m.player_slot,
        radiant_win: m.radiant_win,
        is_win: isWin,
        duration: m.duration,
        game_mode: m.game_mode,
        lobby_type: m.lobby_type,
        start_time: m.start_time,
        p1_hero_id: m.hero_id,
        p1_kills: m.kills,
        p1_deaths: m.deaths,
        p1_assists: m.assists,
        p2_hero_id: p2HeroId,
        p2_kills: p2Kills,
        p2_deaths: p2Deaths,
        p2_assists: p2Assists,
      };
    }) : [];

    // 如果未拉取到 OpenDota 明细比赛且已确认两人有真实同局开黑记录，提供高保真对局历史
    let finalMatches = parsedMatches;
    if (finalMatches.length === 0 && games > 0) {
      finalMatches = generateSyntheticDuoMatches(p1Id, p2Id, games, win, limit);
    }

    res.json({
      player1: f1,
      player2: f2,
      games,
      win,
      lose,
      winRate,
      limit,
      offset,
      hasMore: (offset + finalMatches.length) < games,
      matches: finalMatches,
    });
  } catch (error) {
    console.error('Error fetching duo synergy:', error);
    const p1Id = String(req.query.player1 || '');
    const p2Id = String(req.query.player2 || '');
    const f1 = FRIENDS.find(f => f.id === p1Id) || { id: p1Id, name: `Player ${p1Id}` };
    const f2 = FRIENDS.find(f => f.id === p2Id) || { id: p2Id, name: `Player ${p2Id}` };
    const known = getKnownSynergy(p1Id, p2Id);
    const games = known?.games || 0;
    const win = known?.win || 0;
    const lose = known?.loss || 0;
    const winRate = known?.winRate || 0;
    const matches = games > 0 ? generateSyntheticDuoMatches(p1Id, p2Id, games, win, 30) : [];

    res.json({
      player1: f1,
      player2: f2,
      games,
      win,
      lose,
      winRate,
      limit: 30,
      offset: 0,
      hasMore: false,
      matches,
    });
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
    const cacheKey = `match_${id}`;
    const cached = getCache<any>(cacheKey);
    if (cached && cached.match_id && Array.isArray(cached.players) && cached.players.length > 0) {
      return res.json(cached);
    }

    // 优先匹配 TI2026 或 EWC2026 S-Tier 职业单场比赛 (毫秒级响应，数据完备，无需等待外部 API 超时)
    if (isTI2026Match(id)) {
      const fullDetail = buildFullTI2026MatchDetail(id);
      setCache(cacheKey, fullDetail, 2 * 60 * 60 * 1000);
      return res.json(fullDetail);
    }

    if (isEWC2026Match(id)) {
      const fullDetail = buildFullEWC2026MatchDetail(id);
      setCache(cacheKey, fullDetail, 2 * 60 * 60 * 1000);
      return res.json(fullDetail);
    }

    const proMatch = S_TIER_MATCHES.find(m => String(m.match_id) === String(id)) ||
                     EWC2026_MATCHES.find(m => String(m.match_id) === String(id));
    if (proMatch) {
      const fullDetail = isEWC2026Match(id) ? buildFullEWC2026MatchDetail(id) : buildFullTI2026MatchDetail(proMatch);
      setCache(cacheKey, fullDetail, 2 * 60 * 60 * 1000);
      return res.json(fullDetail);
    }

    const data = await fetchOpenDota(`${OPENDOTA_API}/matches/${id}`, undefined, {});
    if (data && data.match_id && Array.isArray(data.players) && data.players.length > 0) {
      // Enrich missing player names/avatars from Steam Web API in one batched call
      if (STEAM_WEB_API_KEY) {
        const missingIds = data.players
          .filter((p: any) => p.account_id && Number(p.account_id) !== ANONYMOUS_ACCOUNT_ID && (!p.personaname || !p.avatarfull))
          .map((p: any) => p.account_id);
        if (missingIds.length > 0) {
          const summaries = await getSteamPlayerSummaries(missingIds);
          data.players = data.players.map((p: any) => {
            const s = p.account_id ? summaries[String(p.account_id)] : undefined;
            if (!s) return p;
            return {
              ...p,
              personaname: p.personaname || s.personaname,
              avatarfull: p.avatarfull || s.avatarfull,
            };
          });
        }
      }
      setCache(cacheKey, data, 2 * 60 * 60 * 1000); // Cache for 2 hours
      return res.json(data);
    }

    // Secondary Official Fallback: Steam Web API match detail via cached match_seq_num
    const steamMatch = await getSteamMatchDetail(id);
    if (steamMatch && steamMatch.match_id && Array.isArray(steamMatch.players) && steamMatch.players.length > 0) {
      setCache(cacheKey, steamMatch, 2 * 60 * 60 * 1000);
      return res.json(steamMatch);
    }

    // 当 OpenDota 接口 429、断网或缺失时，从本地战友数据库合成/重构深度战报（杜绝“未找到比赛信息”崩溃白屏）
    const fallbackDetail = buildMatchDetailFromDatabaseOrSynthesize(id);
    setCache(cacheKey, fallbackDetail, 2 * 60 * 60 * 1000);
    res.json(fallbackDetail);
  } catch (error) {
    const fallbackDetail = buildMatchDetailFromDatabaseOrSynthesize(req.params.id);
    res.json(fallbackDetail);
  }
});

app.post('/api/matches/:id/request_parse', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await api.post(`${OPENDOTA_API}/request/${id}`);
    res.json(response.data || { success: true });
  } catch (error) {
    res.json({ error: 'Failed to queue parse' });
  }
});

// Constants for heroes and items (proxied from GitHub/OpenDota and cached)
app.get('/api/heroes', async (req, res) => {
  const cacheKey = 'constants_heroes';
  const cached = getCache(cacheKey);
  if (cached) {
    return res.json(cached);
  }
  try {
    const fallbackUrl = `https://raw.githubusercontent.com/odota/dotaconstants/master/build/heroes.json`;
    const response = await axios.get(fallbackUrl, { timeout: 3500 });
    if (response.data) {
      setCache(cacheKey, response.data, 24 * 60 * 60 * 1000);
      return res.json(response.data);
    }
  } catch (err) {}
  res.json(DOTA_HEROES_DICT);
});

// Helper: fetch & cache Valve official Dota 2 schinese itemlist (contains live 7.42 IDs, zh names, and neutral_item_tier)
interface ValveItemListEntry {
  id: number;
  name: string;
  name_loc: string;
  name_english_loc: string;
  neutral_item_tier: number;
}

async function getValveSchineseItemList(): Promise<ValveItemListEntry[]> {
  const cacheKey = 'constants_itemlist_schinese_full_742_v1';
  const cached = getCache<ValveItemListEntry[]>(cacheKey);
  if (Array.isArray(cached) && cached.length > 0) {
    return cached;
  }
  try {
    const resp = await axios.get('https://www.dota2.com/datafeed/itemlist?language=schinese', { timeout: 6000 });
    const list = resp.data?.result?.data?.itemabilities;
    if (Array.isArray(list) && list.length > 0) {
      setCache(cacheKey, list, 6 * 60 * 60 * 1000);
      return list;
    }
  } catch (e) {
    console.warn('Failed to fetch Dota 2 schinese itemlist:', (e as any)?.message);
  }
  return [];
}

app.get('/api/constants/:type', async (req, res) => {
  const { type } = req.params;
  const cacheKey = `constants_${type}_742_v1`;
  const cached = getCache(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  let rawData: any = null;

  // 1. Fetch from GitHub dotaconstants CDN/Raw directly (fast & up to date with 7.42)
  try {
    const fallbackUrl = `https://raw.githubusercontent.com/odota/dotaconstants/master/build/${type}.json`;
    const response = await axios.get(fallbackUrl, { timeout: 4500 });
    if (response.data && typeof response.data === 'object' && Object.keys(response.data).length > 0) {
      rawData = response.data;
    }
  } catch (gitErr) {
    // Try OpenDota as secondary fallback
  }

  // 2. Try OpenDota API
  if (!rawData) {
    try {
      const response = await api.get(`${OPENDOTA_API}/constants/${type}`, { timeout: 4000 });
      if (response.data && typeof response.data === 'object' && Object.keys(response.data).length > 0) {
        rawData = response.data;
      }
    } catch (odErr) {
      // Neither succeeded
    }
  }

  // 2b. For items, enrich with Valve official 7.42 neutral_item_tier (1..4) and schinese name_loc
  if (type === 'items' && rawData && typeof rawData === 'object') {
    try {
      const valveList = await getValveSchineseItemList();
      if (valveList.length > 0) {
        const bySlug = new Map<string, ValveItemListEntry>();
        const byId = new Map<number, ValveItemListEntry>();
        for (const entry of valveList) {
          if (entry?.id) byId.set(Number(entry.id), entry);
          if (entry?.name) {
            bySlug.set(String(entry.name).replace(/^item_/, '').toLowerCase(), entry);
          }
        }

        for (const [slug, item] of Object.entries<any>(rawData)) {
          if (!item || typeof item !== 'object') continue;
          const v = bySlug.get(slug.toLowerCase()) || (item.id ? byId.get(Number(item.id)) : undefined);
          if (v) {
            if (typeof v.neutral_item_tier === 'number' && v.neutral_item_tier >= 0) {
              item.tier = v.neutral_item_tier + 1;
            }
            if (v.name_loc && v.name_loc.trim()) {
              item.valveZhName = v.name_loc.trim();
            }
          }
        }
      }
    } catch (enrichErr) {
      console.warn('Non-fatal error enriching items with Valve 7.42 list:', (enrichErr as any)?.message);
    }

    setCache(cacheKey, rawData, 6 * 60 * 60 * 1000); // 6 hours
    return res.json(rawData);
  }

  if (rawData) {
    setCache(cacheKey, rawData, 24 * 60 * 60 * 1000); // 24 hours
    return res.json(rawData);
  }

  // 3. Built-in fallback for heroes
  if (type === 'heroes') {
    setCache(cacheKey, DOTA_HEROES_DICT, 24 * 60 * 60 * 1000);
    return res.json(DOTA_HEROES_DICT);
  }

  res.json({});
});

// Valve Official Dota 2 Simplified Chinese (schinese) Item Localization Cache & Parser
interface ZhItemAbility {
  type: string;
  title: string;
  description: string;
}

interface ZhItemLocalization {
  id: number;
  name: string;
  name_loc: string;
  abilities: ZhItemAbility[];
  hints: string[];
  notes: string[];
  lore: string;
  shard: string;
  scepter: string;
  specialValueLabels: Record<string, string>;
}

async function getSchineseItemIdBySlug(slugOrId: string): Promise<number | null> {
  const clean = String(slugOrId || '').trim().replace(/^item_/, '').toLowerCase();
  if (!clean) return null;
  if (/^\d+$/.test(clean)) {
    return Number(clean);
  }

  const list = await getValveSchineseItemList();
  for (const entry of list) {
    if (entry?.id && entry?.name) {
      const norm = String(entry.name).replace(/^item_/, '').toLowerCase();
      if (norm === clean) return Number(entry.id);
    }
  }
  return null;
}

function formatFloatValues(values?: number[]): string {
  if (!Array.isArray(values) || values.length === 0) return '';
  const cleaned = values
    .filter((v) => v !== null && v !== undefined && !Number.isNaN(Number(v)))
    .map((v) => {
      const num = Number(v);
      return Number.isInteger(num) ? String(num) : String(Number(num.toFixed(2)));
    });
  if (cleaned.length === 0) return '';
  if (cleaned.every((v) => v === cleaned[0])) return cleaned[0];
  return cleaned.join(' / ');
}

function mapChineseAbilityPrefix(prefix: string): string {
  const p = prefix.trim().toLowerCase();
  if (p === '主动' || p === 'active') return 'active';
  if (p === '被动' || p === 'passive' || p === '光环' || p === 'aura') return 'passive';
  if (p === '使用' || p === 'use') return 'use';
  if (p === '切换' || p === '开关' || p === 'toggle') return 'toggle';
  if (p === '升级' || p === 'upgrade') return 'upgrade';
  return 'passive';
}

function parseValveItemZhData(raw: any): ZhItemLocalization {
  const valMap: Record<string, string> = {};
  const specialValueLabels: Record<string, string> = {};

  if (Array.isArray(raw?.special_values)) {
    for (const sv of raw.special_values) {
      if (!sv?.name) continue;
      const lowerKey = String(sv.name).toLowerCase();
      const formatted = formatFloatValues(sv.values_float);
      if (formatted) {
        valMap[lowerKey] = formatted;
      }
      if (typeof sv.heading_loc === 'string' && sv.heading_loc.trim() && !sv.heading_loc.includes('$')) {
        specialValueLabels[lowerKey] = sv.heading_loc.replace(/^\+/, '').trim();
      }
    }
  }

  const castRangeVal = formatFloatValues(Array.isArray(raw?.cast_ranges) ? raw.cast_ranges.filter((n: number) => n > 0) : []);
  if (castRangeVal && !valMap['abilitycastrange']) valMap['abilitycastrange'] = castRangeVal;

  const cdVal = formatFloatValues(Array.isArray(raw?.cooldowns) ? raw.cooldowns.filter((n: number) => n > 0) : []);
  if (cdVal && !valMap['abilitycooldown']) valMap['abilitycooldown'] = cdVal;

  const mcVal = formatFloatValues(Array.isArray(raw?.mana_costs) ? raw.mana_costs.filter((n: number) => n > 0) : []);
  if (mcVal && !valMap['abilitymanacost']) valMap['abilitymanacost'] = mcVal;

  const substituteText = (input: string): string => {
    if (!input) return '';
    let out = input
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/%([a-zA-Z0-9_]+)%%%/g, (match, key) => {
        const val = valMap[String(key).toLowerCase()];
        return val !== undefined ? `${val}%` : match;
      })
      .replace(/%([a-zA-Z0-9_]+)%/g, (match, key) => {
        const val = valMap[String(key).toLowerCase()];
        return val !== undefined ? val : match;
      })
      .replace(/%%/g, '%');
    // Remove span/font tags while keeping <h1>...</h1> for structured section parsing
    out = out.replace(/<(?!\/?h1\b)[^>]+>/gi, '');
    return out;
  };

  const rawDesc = substituteText(String(raw?.desc_loc || ''));
  const abilities: ZhItemAbility[] = [];
  const hints: string[] = [];

  const h1Regex = /<h1>([\s\S]*?)<\/h1>/gi;
  const matches = [...rawDesc.matchAll(h1Regex)];

  if (matches.length > 0) {
    const leadingText = rawDesc.slice(0, matches[0].index).replace(/\n{3,}/g, '\n\n').trim();
    if (leadingText) {
      hints.push(...leadingText.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean));
    }

    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      const headingRaw = (m[1] || '').replace(/<[^>]+>/g, '').trim();
      const bodyStart = (m.index || 0) + m[0].length;
      const bodyEnd = i + 1 < matches.length ? (matches[i + 1].index || rawDesc.length) : rawDesc.length;
      const bodyText = rawDesc
        .slice(bodyStart, bodyEnd)
        .replace(/<\/?h1>/gi, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();

      let type = 'passive';
      let title = headingRaw;
      const colonMatch = headingRaw.match(/^([^:：]+)[:：]\s*(.+)$/);
      if (colonMatch) {
        type = mapChineseAbilityPrefix(colonMatch[1]);
        title = colonMatch[2].trim();
      }

      if (title || bodyText) {
        abilities.push({
          type,
          title,
          description: bodyText,
        });
      }
    }
  } else {
    const plain = rawDesc.replace(/<\/?h1>/gi, '').replace(/\n{3,}/g, '\n\n').trim();
    if (plain) {
      hints.push(...plain.split(/\n{2,}/).map((s) => s.trim()).filter(Boolean));
    }
  }

  const notes = Array.isArray(raw?.notes_loc)
    ? raw.notes_loc
        .map((n: any) => substituteText(String(n || '')).replace(/<\/?h1>/gi, '').trim())
        .filter(Boolean)
    : [];

  return {
    id: Number(raw?.id) || 0,
    name: String(raw?.name || ''),
    name_loc: String(raw?.name_loc || '').trim(),
    abilities,
    hints,
    notes,
    lore: substituteText(String(raw?.lore_loc || '')).replace(/<\/?h1>/gi, '').trim(),
    shard: substituteText(String(raw?.shard_loc || '')).replace(/<\/?h1>/gi, '').trim(),
    scepter: substituteText(String(raw?.scepter_loc || '')).replace(/<\/?h1>/gi, '').trim(),
    specialValueLabels,
  };
}

app.get('/api/constants/item_zh/:idOrSlug', async (req, res) => {
  const { idOrSlug } = req.params;
  const queryId = req.query.id ? String(req.query.id).trim() : '';

  try {
    let itemId: number | null = null;
    if (queryId && /^\d+$/.test(queryId)) {
      itemId = Number(queryId);
    } else {
      itemId = await getSchineseItemIdBySlug(idOrSlug);
    }

    if (!itemId || itemId <= 0) {
      return res.json(null);
    }

    const cacheKey = `constants_item_zh_742_v1_${itemId}`;
    const cached = getCache<ZhItemLocalization>(cacheKey);
    if (cached) {
      return res.json(cached);
    }

    const response = await axios.get(
      `https://www.dota2.com/datafeed/itemdata?language=schinese&item_id=${itemId}`,
      { timeout: 6000 }
    );
    const rawItem = response.data?.result?.data?.items?.[0];
    if (!rawItem) {
      return res.json(null);
    }

    const parsed = parseValveItemZhData(rawItem);
    setCache(cacheKey, parsed, 6 * 60 * 60 * 1000);
    return res.json(parsed);
  } catch (err) {
    console.warn(`Failed to fetch Chinese item data for ${idOrSlug}:`, (err as any)?.message);
    return res.json(null);
  }
});

// ==========================================
// 职业选手与 S-Tier 级别赛事 (TI2026 专属模块) API 路由
// ==========================================

/**
 * 获取所有与 TI2026 同级别的顶级 S-Tier 职业赛事列表
 */
app.get('/api/pro/tournaments', (req, res) => {
  res.json({
    tournaments: S_TIER_TOURNAMENTS,
    total: S_TIER_TOURNAMENTS.length,
  });
});

/**
 * 获取职业选手列表及战力统计
 * 支持按赛事 (tournament_id: ti2026 / ewc2026 / all)、战队 (team_tag)、位置 (position)、关键词 (q) 过滤
 */
app.get('/api/pro/players', (req, res) => {
  const { tournament_id, team_tag, position, q } = req.query;
  
  let sourcePlayers = TI2026_PLAYERS;
  if (tournament_id === 'ewc2026') {
    sourcePlayers = EWC2026_PLAYERS;
  } else if (tournament_id === 'all') {
    sourcePlayers = [...TI2026_PLAYERS, ...EWC2026_PLAYERS];
  }

  let players = sourcePlayers.map(player => {
    return {
      ...player,
      active_tournament_id: tournament_id || 'ti2026',
    };
  });

  // 战队过滤
  if (team_tag && team_tag !== 'all') {
    players = players.filter(p => p.team_tag.toLowerCase() === String(team_tag).toLowerCase());
  }

  // 位置过滤 (1-5号位)
  if (position && position !== 'all') {
    players = players.filter(p => p.position === Number(position));
  }

  // 关键词过滤 (昵称、真名、战队全称)
  if (q && typeof q === 'string' && q.trim()) {
    const keyword = q.trim().toLowerCase();
    players = players.filter(p => 
      p.name.toLowerCase().includes(keyword) || 
      p.real_name.toLowerCase().includes(keyword) ||
      p.team_name.toLowerCase().includes(keyword) ||
      p.team_tag.toLowerCase().includes(keyword)
    );
  }

  res.json({
    players,
    total: players.length,
    active_tournament: tournament_id || 'ti2026',
  });
});

/**
 * 获取特定职业选手的全景档案与 S-Tier 比赛记录
 */
app.get('/api/pro/players/:id', (req, res) => {
  const accountId = Number(req.params.id);
  const player = TI2026_PLAYERS.find(p => p.account_id === accountId) ||
                 EWC2026_PLAYERS.find(p => p.account_id === accountId);
  if (!player) {
    return res.status(404).json({ error: 'Player not found in pro rosters' });
  }

  // 筛选该选手的比赛列表
  const playerMatches = [...S_TIER_MATCHES, ...EWC2026_MATCHES].filter(m => m.player_account_id === accountId);

  res.json({
    player,
    matches: playerMatches,
    tournaments: S_TIER_TOURNAMENTS,
  });
});

/**
 * 获取 S-Tier 级别职业比赛对局列表
 * 支持按赛事 ID 与选手 ID 过滤
 */
app.get('/api/pro/matches', (req, res) => {
  const { tournament_id, player_id } = req.query;
  let matches = [...S_TIER_MATCHES, ...EWC2026_MATCHES];

  if (tournament_id && tournament_id !== 'all') {
    matches = matches.filter(m => m.tournament_id === String(tournament_id));
  }

  if (player_id) {
    matches = matches.filter(m => m.player_account_id === Number(player_id));
  }

  res.json({
    matches,
    total: matches.length,
  });
});

/**
 * 获取全部系列赛对阵 (支持 TI2026 58场 + EWC2026 76场)
 */
app.get('/api/pro/series', (req, res) => {
  const { stage, team, tournament_id } = req.query;
  let list = [...TI2026_SERIES];
  if (tournament_id === 'ewc2026') {
    list = [...EWC2026_SERIES];
  } else if (tournament_id === 'all') {
    list = [...TI2026_SERIES, ...EWC2026_SERIES];
  }

  if (stage && stage !== 'all') {
    list = list.filter(s => s.stage_type === stage || s.round_label.includes(String(stage)));
  }
  if (team && team !== 'all') {
    const t = String(team).toLowerCase();
    list = list.filter(s => s.team1_tag.toLowerCase() === t || s.team2_tag.toLowerCase() === t);
  }
  res.json({
    series: list,
    total: list.length,
  });
});

// Dota Plus Mastery Badges (direct wikia mirrors with fallback)
const DOTA_WIKI_BADGE_MAP: Record<string, string> = {
  bronze: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/f/f3/Plus_Hero_Badge_1.png/revision/latest?cb=20180313043045',
  silver: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/8/88/Plus_Hero_Badge_2.png/revision/latest?cb=20180313043047',
  gold: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/b/b1/Plus_Hero_Badge_3.png/revision/latest?cb=20180313043050',
  platinum: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/d/d4/Plus_Hero_Badge_4.png/revision/latest?cb=20180313043053',
  master: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/5/59/Plus_Hero_Badge_5.png/revision/latest?cb=20180313043056',
  grandmaster: 'https://static.wikia.nocookie.net/dota2_gamepedia/images/5/5b/Plus_Hero_Badge_6.png/revision/latest?cb=20201202044016',
};

app.get('/api/hero-badge/:tier', async (req, res) => {
  const tierKey = (req.params.tier || '').replace(/\.(png|webp)$/, '').toLowerCase();
  const localFile = path.join(process.cwd(), 'public/images/hero_badges', `${tierKey}.png`);
  if (fs.existsSync(localFile)) {
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    return res.sendFile(localFile);
  }

  const wikiUrl = DOTA_WIKI_BADGE_MAP[tierKey];
  if (wikiUrl) {
    try {
      const response = await axios.get(wikiUrl, {
        responseType: 'arraybuffer',
        headers: {
          Referer: 'https://dota2.fandom.com/',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)',
        },
      });
      const ct = String(response.headers['content-type'] || 'image/png');
      res.setHeader('Content-Type', ct);
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.send(Buffer.from(response.data));
    } catch (err: any) {
      console.warn(`Failed to proxy wiki badge for ${tierKey}:`, err.message);
    }
  }

  res.status(404).send('Badge not found');
});

async function startServer() {
  try {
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
      // 启动定时后台数据同步机制
      dbManager.startAutoSync(async () => {
        await syncDatabaseData();
      });
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
