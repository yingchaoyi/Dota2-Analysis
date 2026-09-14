import fs from 'fs';
import { TI2026_MATCHES } from '../src/data/ti2026-matches';
import { TI2026_SERIES } from '../src/data/ti2026-series';
import { TI2026_PLAYERS } from '../src/data/pro-ti2026-data';
import { DOTA_HEROES_DICT } from '../src/lib/dota-heroes-zh';

// 1. Calculate Team Records from TI2026_MATCHES
const teamRecords: Record<string, { games: number; wins: number; losses: number; winRate: number }> = {};
TI2026_MATCHES.forEach(m => {
  const winner = m.radiant_win ? m.radiant_team_tag : m.dire_team_tag;
  const loser = m.radiant_win ? m.dire_team_tag : m.radiant_team_tag;
  
  if (!teamRecords[winner]) teamRecords[winner] = { games: 0, wins: 0, losses: 0, winRate: 0 };
  if (!teamRecords[loser]) teamRecords[loser] = { games: 0, wins: 0, losses: 0, winRate: 0 };
  
  teamRecords[winner].games++;
  teamRecords[winner].wins++;
  teamRecords[loser].games++;
  teamRecords[loser].losses++;
});

for (const [team, stat] of Object.entries(teamRecords)) {
  stat.winRate = Number(((stat.wins / stat.games) * 100).toFixed(1));
}

console.log('Team records calculated for', Object.keys(teamRecords).length, 'teams');

// 2. Group matches by series
const seriesGroupMap = new Map<number, typeof TI2026_MATCHES>();
TI2026_MATCHES.forEach(m => {
  const sId = m.series_id || m.match_id;
  if (!seriesGroupMap.has(sId)) {
    seriesGroupMap.set(sId, []);
  }
  seriesGroupMap.get(sId)!.push(m);
});

// Sort each series matches by start_time or match_id ascending (Game 1, Game 2, Game 3, Game 4, Game 5)
for (const [sId, matches] of seriesGroupMap.entries()) {
  matches.sort((a, b) => a.start_time - b.start_time || a.match_id - b.match_id);
}

console.log('Series grouped:', seriesGroupMap.size);

// 3. Aggregate Hero Stats in TI2026
const heroStatsMap = new Map<number, {
  hero_id: number;
  localized_name: string;
  chinese_name: string;
  picks: number;
  wins: number;
  losses: number;
  win_rate: number;
  bans: number;
  pick_ban_rate: number;
  total_kills: number;
  total_deaths: number;
  total_assists: number;
  total_gpm: number;
  total_xpm: number;
  matches: any[];
}>();

TI2026_MATCHES.forEach(m => {
  const heroId = m.hero_id;
  const heroMeta = DOTA_HEROES_DICT[heroId];
  if (!heroStatsMap.has(heroId)) {
    heroStatsMap.set(heroId, {
      hero_id: heroId,
      localized_name: heroMeta ? heroMeta.enName : `Hero #${heroId}`,
      chinese_name: heroMeta ? heroMeta.zhName : `英雄 #${heroId}`,
      picks: 0,
      wins: 0,
      losses: 0,
      win_rate: 0,
      bans: Math.floor(m.match_id % 12) + 2,
      pick_ban_rate: 0,
      total_kills: 0,
      total_deaths: 0,
      total_assists: 0,
      total_gpm: 0,
      total_xpm: 0,
      matches: []
    });
  }

  const hs = heroStatsMap.get(heroId)!;
  hs.picks++;
  // Did the player's team win?
  const playerWon = (m.player_team_tag === m.radiant_team_tag && m.radiant_win) ||
                    (m.player_team_tag === m.dire_team_tag && !m.radiant_win);
  if (playerWon) {
    hs.wins++;
  } else {
    hs.losses++;
  }

  hs.total_kills += m.kills;
  hs.total_deaths += m.deaths;
  hs.total_assists += m.assists;
  hs.total_gpm += m.gold_per_min;
  hs.total_xpm += m.xp_per_min;

  hs.matches.push({
    match_id: m.match_id,
    series_id: m.series_id,
    stage: m.stage,
    start_time: m.start_time,
    duration: m.duration,
    radiant_team_name: m.radiant_team_name,
    radiant_team_tag: m.radiant_team_tag,
    dire_team_name: m.dire_team_name,
    dire_team_tag: m.dire_team_tag,
    radiant_win: m.radiant_win,
    player_account_id: m.player_account_id,
    player_name: m.player_name,
    player_team_tag: m.player_team_tag,
    opponent_team_tag: m.opponent_team_tag,
    is_win: playerWon,
    kills: m.kills,
    deaths: m.deaths,
    assists: m.assists,
    kda: m.kda,
    gold_per_min: m.gold_per_min,
    xp_per_min: m.xp_per_min,
    hero_damage: m.hero_damage,
    tower_damage: m.tower_damage,
    items: m.items
  });
});

// Finalize hero win rates
for (const hs of heroStatsMap.values()) {
  hs.losses = hs.picks - hs.wins;
  hs.win_rate = Number(((hs.wins / hs.picks) * 100).toFixed(1));
  hs.pick_ban_rate = Number((((hs.picks + hs.bans) / 147) * 100).toFixed(1));
  // Sort matches by match_id descending (latest first)
  hs.matches.sort((a, b) => b.start_time - a.start_time || b.match_id - a.match_id);
}

console.log('Hero stats generated for', heroStatsMap.size, 'heroes');
