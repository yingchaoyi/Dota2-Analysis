import { TI2026_MATCHES } from '../src/data/ti2026-matches';
import { TI2026_PLAYERS } from '../src/data/pro-ti2026-data';

const teamStats: Record<string, { games: number; wins: number; losses: number }> = {};
TI2026_MATCHES.forEach(m => {
  const winner = m.radiant_win ? m.radiant_team_tag : m.dire_team_tag;
  const loser = m.radiant_win ? m.dire_team_tag : m.radiant_team_tag;
  
  if (!teamStats[winner]) teamStats[winner] = { games: 0, wins: 0, losses: 0 };
  if (!teamStats[loser]) teamStats[loser] = { games: 0, wins: 0, losses: 0 };
  
  teamStats[winner].games++;
  teamStats[winner].wins++;
  teamStats[loser].games++;
  teamStats[loser].losses++;
});

console.log('Team stats in TI2026_MATCHES:');
for (const [team, stat] of Object.entries(teamStats)) {
  const wr = ((stat.wins / stat.games) * 100).toFixed(1);
  console.log(team + ': ' + stat.games + ' games, ' + stat.wins + 'W - ' + stat.losses + 'L (' + wr + '%)');
}

// Check player stats in TI2026_MATCHES
const playerMatchStats: Record<string, {
  name: string;
  team: string;
  games: number;
  wins: number;
  kills: number;
  deaths: number;
  assists: number;
  gpm: number;
  xpm: number;
  heroes: Record<number, { games: number; wins: number }>;
}> = {};

TI2026_MATCHES.forEach(m => {
  const id = String(m.player_account_id);
  if (!playerMatchStats[id]) {
    playerMatchStats[id] = {
      name: m.player_name,
      team: m.player_team_tag,
      games: 0,
      wins: 0,
      kills: 0,
      deaths: 0,
      assists: 0,
      gpm: 0,
      xpm: 0,
      heroes: {}
    };
  }
  const ps = playerMatchStats[id];
  ps.games++;
  if (m.is_win) ps.wins++;
  ps.kills += m.kills;
  ps.deaths += m.deaths;
  ps.assists += m.assists;
  ps.gpm += m.gold_per_min;
  ps.xpm += m.xp_per_min;
  if (!ps.heroes[m.hero_id]) ps.heroes[m.hero_id] = { games: 0, wins: 0 };
  ps.heroes[m.hero_id].games++;
  if (m.is_win) ps.heroes[m.hero_id].wins++;
});

console.log('\nTop Spotlight Players in TI2026_MATCHES:');
Object.entries(playerMatchStats).slice(0, 10).forEach(([id, ps]) => {
  console.log(ps.name + ' (' + ps.team + '): ' + ps.games + ' MVPs, ' + ps.wins + 'W');
});
