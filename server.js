const express = require('express');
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
} = require('./cap-data');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

/* ==================== SALARY CAP API ROUTES ==================== */
app.get('/api/cap/nhl/teams', async (_req, res) => {
  try {
    res.json(await getNhlTeamsOverview());
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load NHL salary cap data' });
  }
});

app.get('/api/cap/nhl/team/:abbr', async (req, res) => {
  try {
    res.json(await getNhlTeamSheet(req.params.abbr));
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load NHL team cap sheet' });
  }
});

app.get('/api/cap/nhl/free-agents', async (req, res) => {
  try {
    res.json(await getNhlFreeAgents(req.query.type));
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load NHL free agents' });
  }
});

app.get('/api/cap/nfl/teams', async (_req, res) => {
  try {
    res.json(await getNflTeamsOverview());
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load NFL salary cap data' });
  }
});

app.get('/api/cap/nfl/team/:abbr', async (req, res) => {
  try {
    res.json(await getNflTeamSheet(req.params.abbr));
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load NFL team cap sheet' });
  }
});

app.get('/api/cap/nba/teams', async (_req, res) => {
  try {
    res.json(await getNbaTeamsOverview());
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load NBA salary cap data' });
  }
});

app.get('/api/cap/nba/team/:abbr', async (req, res) => {
  try {
    res.json(await getNbaTeamSheet(req.params.abbr));
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load NBA team cap sheet' });
  }
});

app.get('/api/cap/mlb/teams', async (_req, res) => {
  try {
    res.json(await getMlbTeamsOverview());
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load MLB payroll data' });
  }
});

app.get('/api/cap/mlb/team/:abbr', async (req, res) => {
  try {
    res.json(await getMlbTeamSheet(req.params.abbr));
  } catch (err) {
    res.status(502).json({ error: err.message || 'Failed to load MLB team payroll' });
  }
});

app.use(express.static(path.join(__dirname)));

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`GamePlan server listening at http://${HOST}:${PORT}`);
});
