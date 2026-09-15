import https from 'https';
import fs from 'fs';
import path from 'path';
import { TI2026_MATCHES } from '../src/data/ti2026-matches';

const OUTPUT_FILE = path.join(process.cwd(), 'src/data/ti2026-real-matches.json');

interface CompactPlayer {
  player_slot: number;
  account_id: number;
  personaname: string;
  hero_id: number;
  kills: number;
  deaths: number;
  assists: number;
  gold_per_min: number;
  xp_per_min: number;
  last_hits: number;
  denies: number;
  hero_damage: number;
  tower_damage: number;
  hero_healing: number;
  level: number;
  item_0: number;
  item_1: number;
  item_2: number;
  item_3: number;
  item_4: number;
  item_5: number;
  backpack_0?: number;
  backpack_1?: number;
  backpack_2?: number;
  item_neutral?: number;
  aghanims_scepter?: number;
  aghanims_shard?: number;
  moonshard?: number;
  gold_t?: number[];
  xp_t?: number[];
  lh_t?: number[];
  dn_t?: number[];
  ability_upgrades_arr?: number[];
}

interface CompactRealMatch {
  match_id: number;
  duration: number;
  start_time: number;
  radiant_win: boolean;
  radiant_score: number;
  dire_score: number;
  radiant_gold_adv?: number[];
  radiant_xp_adv?: number[];
  picks_bans?: any[];
  players: CompactPlayer[];
}

// 读取已有缓存
let cachedMatches: Record<string, CompactRealMatch> = {};
if (fs.existsSync(OUTPUT_FILE)) {
  try {
    cachedMatches = JSON.parse(fs.readFileSync(OUTPUT_FILE, 'utf-8'));
  } catch (e) {
    cachedMatches = {};
  }
}

function fetchMatchFromOpenDota(matchId: number): Promise<any> {
  return new Promise((resolve) => {
    const req = https.get(
      `https://api.opendota.com/api/matches/${matchId}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Dota2Analytics/1.0',
        },
        timeout: 25000,
      },
      (res) => {
        let data = '';
        res.on('data', (c) => (data += c));
        res.on('end', () => {
          if (res.statusCode === 200) {
            try {
              const json = JSON.parse(data);
              if (json.players && json.players.length === 10) {
                return resolve({ ok: true, data: json });
              }
            } catch (e) {}
          }
          resolve({ ok: false, status: res.statusCode });
        });
      }
    );
    req.on('error', (err) => resolve({ ok: false, error: err.message }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ ok: false, error: 'timeout' });
    });
  });
}

function cleanPlayerData(p: any): CompactPlayer {
  return {
    player_slot: p.player_slot,
    account_id: p.account_id || 0,
    personaname: p.personaname || p.name || '',
    hero_id: p.hero_id,
    kills: p.kills ?? 0,
    deaths: p.deaths ?? 0,
    assists: p.assists ?? 0,
    gold_per_min: p.gold_per_min ?? 0,
    xp_per_min: p.xp_per_min ?? 0,
    last_hits: p.last_hits ?? 0,
    denies: p.denies ?? 0,
    hero_damage: p.hero_damage ?? 0,
    tower_damage: p.tower_damage ?? 0,
    hero_healing: p.hero_healing ?? 0,
    level: p.level ?? 25,
    item_0: p.item_0 ?? 0,
    item_1: p.item_1 ?? 0,
    item_2: p.item_2 ?? 0,
    item_3: p.item_3 ?? 0,
    item_4: p.item_4 ?? 0,
    item_5: p.item_5 ?? 0,
    backpack_0: p.backpack_0 ?? 0,
    backpack_1: p.backpack_1 ?? 0,
    backpack_2: p.backpack_2 ?? 0,
    item_neutral: p.item_neutral ?? 0,
    aghanims_scepter: p.aghanims_scepter ?? 0,
    aghanims_shard: p.aghanims_shard ?? 0,
    moonshard: p.moonshard ?? 0,
    gold_t: Array.isArray(p.gold_t) ? p.gold_t : undefined,
    xp_t: Array.isArray(p.xp_t) ? p.xp_t : undefined,
    lh_t: Array.isArray(p.lh_t) ? p.lh_t : undefined,
    dn_t: Array.isArray(p.dn_t) ? p.dn_t : undefined,
    ability_upgrades_arr: Array.isArray(p.ability_upgrades_arr) ? p.ability_upgrades_arr : undefined,
  };
}

async function main() {
  console.log(`Starting fetch for ${TI2026_MATCHES.length} matches...`);
  console.log(`Already cached: ${Object.keys(cachedMatches).length}`);

  let success = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < TI2026_MATCHES.length; i++) {
    const baseMatch = TI2026_MATCHES[i];
    const matchId = baseMatch.match_id;

    if (cachedMatches[matchId]) {
      skipped++;
      continue;
    }

    let retries = 0;
    let fetched = false;

    try {
      while (retries < 3 && !fetched) {
        const res = await fetchMatchFromOpenDota(matchId);
        if (res.ok) {
          const raw = res.data;
          const compact: CompactRealMatch = {
            match_id: matchId,
            duration: raw.duration || baseMatch.duration,
            start_time: raw.start_time || baseMatch.start_time,
            radiant_win: typeof raw.radiant_win === 'boolean' ? raw.radiant_win : baseMatch.radiant_win,
            radiant_score: raw.radiant_score ?? 0,
            dire_score: raw.dire_score ?? 0,
            radiant_gold_adv: raw.radiant_gold_adv,
            radiant_xp_adv: raw.radiant_xp_adv,
            picks_bans: raw.picks_bans,
            players: (raw.players || []).map(cleanPlayerData),
          };

          cachedMatches[matchId] = compact;
          const tempFile = OUTPUT_FILE + '.tmp';
          fs.writeFileSync(tempFile, JSON.stringify(cachedMatches, null, 2), 'utf-8');
          fs.renameSync(tempFile, OUTPUT_FILE);
          console.log(`[${i + 1}/${TI2026_MATCHES.length}] ✓ Match ${matchId} cached. (Total: ${Object.keys(cachedMatches).length})`);
          success++;
          fetched = true;
        } else {
          retries++;
          console.warn(`[${i + 1}/${TI2026_MATCHES.length}] ✗ Match ${matchId} failed (attempt ${retries}/3, status=${res.status || res.error}). Waiting 3s...`);
          await new Promise((r) => setTimeout(r, 3000));
        }
      }
    } catch (loopErr: any) {
      console.error(`Error processing match ${matchId}:`, loopErr.message);
    }

    if (!fetched) {
      failed++;
    }

    // Rate-limit pause (OpenDota limit is 60 req/min)
    await new Promise((r) => setTimeout(r, 1100));
  }

  console.log(`\nFetch completed! Succeeded: ${success}, Skipped: ${skipped}, Failed: ${failed}. Total in cache: ${Object.keys(cachedMatches).length}`);
}

main().catch(console.error);
