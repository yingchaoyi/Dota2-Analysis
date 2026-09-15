/**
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
