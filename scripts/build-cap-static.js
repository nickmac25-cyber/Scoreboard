const fs = require('fs');
const path = require('path');
const {
  getNhlTeamsOverview,
  getNhlTeamSheet,
  getNhlFreeAgents,
  getNflTeamsOverview,
  getNflTeamSheet,
  getNbaTeamsOverview,
  getNbaTeamSheet,
  getMlbTeamsOverview,
  getMlbTeamSheet,
} = require('../cap-data');

const OUT_ROOT = path.resolve(process.argv[2] || path.join(process.cwd(), '_site', 'api', 'cap'));

function writeJson(relPath, data) {
  const fullPath = path.join(OUT_ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, JSON.stringify(data), 'utf8');
}

async function runPool(items, concurrency, fn) {
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const current = items[idx++];
      try {
        await fn(current);
      } catch (err) {
        console.warn(`[cap-static] skipped item:`, err?.message || err);
      }
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
}

async function buildLeague(league, loadOverview, loadTeam) {
  const slug = league.toLowerCase();
  try {
    const overview = await loadOverview();
    overview.generatedAt = new Date().toISOString();
    writeJson(path.join(slug, 'teams.json'), overview);
    const teams = overview.teams || [];
    console.log(`[cap-static] ${league}: ${teams.length} teams`);
    await runPool(teams, 4, async (team) => {
      const abbr = String(team.abbr || '').toUpperCase();
      if (!abbr) return;
      const sheet = await loadTeam(abbr);
      sheet.generatedAt = new Date().toISOString();
      writeJson(path.join(slug, 'team', `${abbr}.json`), sheet);
    });
  } catch (err) {
    console.warn(`[cap-static] ${league} overview failed:`, err?.message || err);
  }
}

async function main() {
  fs.mkdirSync(OUT_ROOT, { recursive: true });
  await Promise.all([
    buildLeague('NHL', getNhlTeamsOverview, getNhlTeamSheet),
    buildLeague('NFL', getNflTeamsOverview, getNflTeamSheet),
    buildLeague('NBA', getNbaTeamsOverview, getNbaTeamSheet),
    buildLeague('MLB', getMlbTeamsOverview, getMlbTeamSheet),
    (async () => {
      for (const faType of ['UFA', 'RFA']) {
        try {
          const data = await getNhlFreeAgents(faType);
          data.generatedAt = new Date().toISOString();
          writeJson(path.join('nhl', `free-agents-${faType.toLowerCase()}.json`), data);
          console.log(`[cap-static] NHL ${faType}: ${(data.players || []).length} players`);
        } catch (err) {
          console.warn(`[cap-static] NHL ${faType} failed:`, err?.message || err);
        }
      }
    })(),
  ]);
  console.log(`[cap-static] complete -> ${OUT_ROOT}`);
}

main().catch((err) => {
  console.warn('[cap-static] non-fatal top error:', err?.message || err);
  process.exit(0);
});
