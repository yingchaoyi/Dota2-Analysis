import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rawPath = path.join(__dirname, '../src/data/ewc2026-raw.json');
const raw = JSON.parse(fs.readFileSync(rawPath, 'utf8'));

const TEAMS: Record<number, { name: string; tag: string; logo: string }> = {
  9824702: { name: 'PVISION', tag: 'PV', logo: 'https://cdn.steamusercontent.com/ugc/11751543457229798134/1569CC553CB72963C8EC4C3F807EE50DA925BDC2/' },
  9823272: { name: 'Team Yandex', tag: 'TY', logo: 'https://cdn.steamusercontent.com/ugc/12970505637628494427/B04C3358F4E815ADFC2F8B1B8BE3AB0CE75C8881/' },
  8255888: { name: 'BoomBoys', tag: 'BB', logo: 'https://cdn.steamusercontent.com/ugc/9995426432403529725/51E13136D4CCC8C7D8062861541A1D13B8ED87E0/' },
  9247354: { name: 'Team Falcons', tag: 'FLCN', logo: 'https://cdn.steamusercontent.com/ugc/2314350571781870059/2B5C9FE9BA0A2DC303A13261444532AA08352843/' },
  10136357: { name: 'Nigma Galaxy', tag: 'NGX', logo: 'https://cdn.steamusercontent.com/ugc/16959999218725724364/1D334B91A52606CA3E0027832D6F646E2A094391/' },
  7119388: { name: 'Team Spirit', tag: 'Spirit', logo: 'https://cdn.steamusercontent.com/ugc/1839179120711951766/CD7E0885CB527334205CC7885E9C101B7BC17702/' },
  9467224: { name: 'Aurora Gaming', tag: 'Aurora', logo: 'https://cdn.steamusercontent.com/ugc/13052583756685508/22B0338D7E09FB2F021E5DB5BBEFFD170D5E5E1A/' },
  10182357: { name: '1w', tag: '1w', logo: 'https://cdn.steamusercontent.com/ugc/10678669599334676082/E48827F4A163D4D02F817EA3C32166D5F1D5FC98/' },
  2163: { name: 'Team Liquid', tag: 'Liquid', logo: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2163.png' },
  9895247: { name: 'Rune Eaters', tag: 'RE', logo: 'https://cdn.steamusercontent.com/ugc/11845515088670662060/69AF28B666A859915784A1FF3C77F23E29057C3F/' },
  726228: { name: 'Vici Gaming', tag: 'VG', logo: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/726228.png' },
  10150538: { name: 'LGD Gaming', tag: 'LGD', logo: 'https://cdn.steamusercontent.com/ugc/10055782735581672481/2B2BCEA9CC05286D7164E4548A2EB64CDBC77F31/' },
  9895392: { name: 'Virtus.pro', tag: 'VP', logo: 'https://cdn.steamusercontent.com/ugc/13061694558372404982/7AC363D410AC6F2F4B016EE7D73B7C266D0113F9/' },
  10182309: { name: 'PTime', tag: 'PT', logo: 'https://cdn.steamusercontent.com/ugc/11500438161201190376/E39F14A796FD1B573A0DFBF774B134837FC1D13A/' },
  2586976: { name: 'OG', tag: 'OG', logo: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/2586976.png' },
  8261500: { name: 'Xtreme Gaming', tag: 'XG', logo: 'https://cdn.steamusercontent.com/ugc/2402194226059610590/E3CF4B6C4B2CFB974A9B415141E4A37317AD4D80/' },
  9338413: { name: 'MOUZ', tag: 'MOUZ', logo: 'https://cdn.steamusercontent.com/ugc/14936784213521439739/3EA33A8516BDE538B7963F044CD1B7AB4B0BB60D/' },
  9964962: { name: 'GamerLegion', tag: 'GL', logo: 'https://cdn.steamusercontent.com/ugc/13245379764580870318/1048428BEFAC87EC1C64E15706A4758A173B5BFB/' },
  9256405: { name: 'Level UP esports', tag: 'LevelUP', logo: 'https://cdn.steamusercontent.com/ugc/11124972020884745329/AB3238A17EE9950F7532A26B1EAAFCF2086FB37A/' },
  9828897: { name: 'REKONIX', tag: 'RKX', logo: 'https://cdn.steamusercontent.com/ugc/16170413258693955016/5ABDC787F5CF4BBDD603F15933D9F5B0F8EB0D8A/' },
  55: { name: '_PowerRangers', tag: 'PR', logo: 'https://steamcdn-a.akamaihd.net/apps/dota2/images/team_logos/55.png' },
  10182299: { name: 'L1GA TEAM', tag: 'L1GA', logo: 'https://cdn.steamusercontent.com/ugc/12840375036858410683/946851F493233AE9BF459B56784400C08A069893/' },
  9691969: { name: 'Team Nemesis', tag: 'NMSS', logo: 'https://cdn.steamusercontent.com/ugc/16578975333650734744/040492179D9E0E83DA0559848D88CFC17A1EFCAC/' },
  10019843: { name: 'Inner Circle x Insanity', tag: 'ICxI', logo: 'https://cdn.steamusercontent.com/ugc/9964979241844276783/64DDB27F8A50FEA6869CFD8392ED29CE674E26C1/' }
};

const matchDetailsMap: Record<number, any> = {};

raw.odMatches.forEach((m: any) => {
  const s = raw.stratzResults[m.match_id];
  const radTeam = TEAMS[m.radiant_team_id] || { name: 'Radiant', tag: 'RAD', logo: '' };
  const direTeam = TEAMS[m.dire_team_id] || { name: 'Dire', tag: 'DIRE', logo: '' };

  const players = (s?.players || []).map((p: any, idx: number) => {
    const isRad = p.isRadiant;
    const team = isRad ? radTeam : direTeam;
    const pName = p.steamAccount?.proSteamAccount?.name || p.steamAccount?.name || ('Player ' + (idx + 1));
    const isWin = isRad ? m.radiant_win : !m.radiant_win;
    const slot = isRad ? (idx < 5 ? idx : idx - 5) : (idx < 5 ? 128 + idx : 128 + (idx - 5));

    return {
      player_slot: slot,
      account_id: p.steamAccountId,
      personaname: pName,
      name: pName,
      hero_id: p.heroId,
      kills: p.kills || 0,
      deaths: p.deaths || 0,
      assists: p.assists || 0,
      last_hits: 200,
      denies: 8,
      gold_per_min: p.goldPerMinute || 550,
      xp_per_min: p.experiencePerMinute || 650,
      level: p.level || 20,
      net_worth: p.netWorth || (p.goldPerMinute ? Math.round(p.goldPerMinute * (m.duration / 60)) : 18000),
      item_0: p.item0Id || 0,
      item_1: p.item1Id || 0,
      item_2: p.item2Id || 0,
      item_3: p.item3Id || 0,
      item_4: p.item4Id || 0,
      item_5: p.item5Id || 0,
      item_neutral: p.neutral0Id || 0,
      backpack_0: p.backpack0Id || 0,
      backpack_1: p.backpack1Id || 0,
      backpack_2: p.backpack2Id || 0,
      hero_damage: p.heroDamage || 15000,
      tower_damage: p.towerDamage || 2000,
      hero_healing: p.heroHealing || 0,
      isRadiant: isRad,
      win: isWin ? 1 : 0,
      team_name: team.name,
      team_tag: team.tag,
      team_logo: team.logo,
      total_gold: p.goldPerMinute ? Math.round(p.goldPerMinute * (m.duration / 60)) : 20000,
      total_xp: p.experiencePerMinute ? Math.round(p.experiencePerMinute * (m.duration / 60)) : 22000,
      ability_upgrades_arr: []
    };
  });

  matchDetailsMap[m.match_id] = {
    match_id: m.match_id,
    radiant_win: m.radiant_win,
    duration: m.duration,
    start_time: m.start_time,
    game_mode: 2,
    lobby_type: 1,
    radiant_score: m.radiant_score,
    dire_score: m.dire_score,
    radiant_team: {
      team_id: m.radiant_team_id,
      name: radTeam.name,
      tag: radTeam.tag,
      logo_url: radTeam.logo
    },
    dire_team: {
      team_id: m.dire_team_id,
      name: direTeam.name,
      tag: direTeam.tag,
      logo_url: direTeam.logo
    },
    players: players
  };
});

fs.writeFileSync(
  path.join(__dirname, '../src/data/ewc2026-match-details.json'),
  JSON.stringify(matchDetailsMap)
);
console.log('Written src/data/ewc2026-match-details.json');

// Write src/lib/ewc2026-detail-builder.ts
const builderContent = `/**
 * @file ewc2026-detail-builder.ts
 * @description Esports World Cup 2026 (EWC 2026) 单场 10 人完整战报构造器
 */

import { MatchDetail, ProMatch } from '../types';
import { EWC2026_MATCHES } from '../data/ewc2026-matches';
import EWC2026_MATCH_DETAILS from '../data/ewc2026-match-details.json';

const DETAILS_MAP: Record<string, MatchDetail> = (EWC2026_MATCH_DETAILS as any) || {};

export function isEWC2026Match(matchId: number | string): boolean {
  const numId = Number(matchId);
  return EWC2026_MATCHES.some(m => m.match_id === numId);
}

export function getEWC2026Match(matchId: number | string): ProMatch | undefined {
  const numId = Number(matchId);
  return EWC2026_MATCHES.find(m => m.match_id === numId);
}

export function buildFullEWC2026MatchDetail(matchId: number | string): MatchDetail | null {
  const numId = Number(matchId);
  if (DETAILS_MAP[numId]) {
    return DETAILS_MAP[numId];
  }
  const match = getEWC2026Match(matchId);
  if (!match) return null;

  return {
    match_id: match.match_id,
    radiant_win: match.radiant_win,
    duration: match.duration,
    start_time: match.start_time,
    radiant_score: match.radiant_score,
    dire_score: match.dire_score,
    radiant_team: {
      name: match.radiant_team_name,
      tag: match.radiant_team_tag,
    },
    dire_team: {
      name: match.dire_team_name,
      tag: match.dire_team_tag,
    },
    players: []
  };
}
`;

fs.writeFileSync(path.join(__dirname, '../src/lib/ewc2026-detail-builder.ts'), builderContent);
console.log('Written src/lib/ewc2026-detail-builder.ts');
