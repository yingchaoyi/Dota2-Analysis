const fs = require('fs');

const matches = JSON.parse(fs.readFileSync('src/data/ti2026-full-matches.json', 'utf8'));

// Group matches by series_id
const seriesFromMatches = {};
matches.forEach(m => {
  const sid = m.series_id;
  if (!sid) return;
  if (!seriesFromMatches[sid]) {
    seriesFromMatches[sid] = [];
  }
  seriesFromMatches[sid].push(m);
});

console.log('Matches series count:', Object.keys(seriesFromMatches).length);

// Extract all series info from matches
const matchSeriesDetails = [];
for (const [sid, games] of Object.entries(seriesFromMatches)) {
  games.sort((a, b) => a.start_time - b.start_time);
  const first = games[0];
  const t1Tag = first.radiant_team.tag;
  const t1Name = first.radiant_team.name;
  const t2Tag = first.dire_team.tag;
  const t2Name = first.dire_team.name;

  let t1Score = 0;
  let t2Score = 0;

  games.forEach(g => {
    const winnerTag = g.radiant_win ? g.radiant_team.tag : g.dire_team.tag;
    if (winnerTag === t1Tag) t1Score++;
    else t2Score++;
  });

  const winnerTag = t1Score > t2Score ? t1Tag : t2Tag;
  matchSeriesDetails.push({
    series_id: Number(sid),
    stage: first.stage.replace(/·\s*Game\s*\d+/i, '').trim(),
    t1Tag,
    t1Name,
    t1Score,
    t2Tag,
    t2Name,
    t2Score,
    winnerTag,
    gamesCount: games.length,
    date: new Date(first.start_time * 1000).toISOString().split('T')[0]
  });
}

// Sort by date then series_id
matchSeriesDetails.sort((a, b) => a.date.localeCompare(b.date) || a.series_id - b.series_id);

console.log('All series from actual 147 matches:');
matchSeriesDetails.forEach(s => {
  console.log(`${s.series_id} | ${s.date} | ${s.stage} | ${s.t1Tag} ${s.t1Score} : ${s.t2Score} ${s.t2Tag} (Winner: ${s.winnerTag})`);
});
