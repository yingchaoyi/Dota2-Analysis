import axios from 'axios';
import fs from 'fs';
import { TI2026_MATCHES } from '../src/data/ti2026-matches';

async function fetchAllMatches() {
  console.log('Starting to fetch 147 matches...');
  const results: any[] = [];
  const errors: number[] = [];

  for (let i = 0; i < TI2026_MATCHES.length; i++) {
    const m = TI2026_MATCHES[i];
    const matchId = m.match_id;
    try {
      const res = await axios.get(`https://api.opendota.com/api/matches/${matchId}`, {
        timeout: 10000,
        headers: { 'User-Agent': 'Dota2Analytics/1.0' }
      });
      if (res.data && res.data.players && res.data.players.length > 0) {
        results.push({
          match_id: res.data.match_id,
          series_id: m.series_id,
          stage: m.stage,
          start_time: res.data.start_time || m.start_time,
          duration: res.data.duration || m.duration,
          radiant_win: res.data.radiant_win,
          radiant_team: res.data.radiant_team || { name: m.radiant_team_name, tag: m.radiant_team_tag },
          dire_team: res.data.dire_team || { name: m.dire_team_name, tag: m.dire_team_tag },
          radiant_score: res.data.radiant_score,
          dire_score: res.data.dire_score,
          picks_bans: res.data.picks_bans || [],
          players: res.data.players.map((p: any) => ({
            account_id: p.account_id,
            name: p.name || p.personaname,
            personaname: p.personaname,
            hero_id: p.hero_id,
            isRadiant: p.isRadiant,
            win: p.win,
            kills: p.kills,
            deaths: p.deaths,
            assists: p.assists,
            kda: p.kda || ((p.kills + p.assists) / Math.max(1, p.deaths)),
            gold_per_min: p.gold_per_min,
            xp_per_min: p.xp_per_min,
            last_hits: p.last_hits,
            denies: p.denies,
            hero_damage: p.hero_damage,
            tower_damage: p.tower_damage,
            hero_healing: p.hero_healing,
            item_0: p.item_0,
            item_1: p.item_1,
            item_2: p.item_2,
            item_3: p.item_3,
            item_4: p.item_4,
            item_5: p.item_5,
            item_neutral: p.item_neutral,
            net_worth: p.net_worth
          }))
        });
      } else {
        errors.push(matchId);
      }
    } catch (err: any) {
      // If 429, wait a bit
      if (err.response?.status === 429) {
        console.log(`429 at index ${i}, waiting 3s...`);
        await new Promise(r => setTimeout(r, 3000));
        i--; // retry
        continue;
      }
      errors.push(matchId);
    }

    if (i % 15 === 0) {
      console.log(`Progress: ${i + 1}/${TI2026_MATCHES.length}, fetched: ${results.length}, errors: ${errors.length}`);
    }
    // Small delay to be polite to OpenDota API
    await new Promise(r => setTimeout(r, 80));
  }

  console.log(`Finished! Total fetched: ${results.length}, errors: ${errors.length}`);
  fs.writeFileSync('./src/data/ti2026-full-matches.json', JSON.stringify(results, null, 2));
}

fetchAllMatches();
