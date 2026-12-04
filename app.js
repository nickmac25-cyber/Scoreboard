/****************************************************************************
 * 1. STATE, CONSTANTS & TEAM DIRECTORY
 ****************************************************************************/
const STORAGE_KEYS = {
  PROFILES: 'gameplan_users_v1',
  ACTIVE_USER: 'gameplan_active_user_v1',
  PREFS: 'gameplan_prefs_v4',
  BETS: 'gameplan_bets_v3',
  CACHE: 'gameplan_cache_v4',
};

const CACHE_TTL_MS = 90 * 1000;
const TEAMS_CACHE_TTL_MS = 12 * 3600 * 1000;

const LEAGUES = ['NFL', 'NBA', 'NHL', 'NCAAF', 'NCAAM', 'MLB', 'EPL'];

const LEAGUE_META = {
  NFL: { title: 'NFL', subtitle: 'National Football League', path: 'football/nfl', logoFolder: 'nfl' },
  NBA: { title: 'NBA', subtitle: 'National Basketball Association', path: 'basketball/nba', logoFolder: 'nba' },
  NHL: { title: 'NHL', subtitle: 'National Hockey League', path: 'hockey/nhl', logoFolder: 'nhl' },
  NCAAF: { title: 'NCAAF', subtitle: 'College Football FBS', path: 'football/college-football', logoFolder: 'ncaa' },
  NCAAM: { title: 'NCAAM', subtitle: "Men's College Basketball", path: 'basketball/mens-college-basketball', logoFolder: 'ncaa' },
  MLB: { title: 'MLB', subtitle: 'Major League Baseball', path: 'baseball/mlb', logoFolder: 'mlb' },
  EPL: { title: 'EPL', subtitle: 'Premier League', path: 'soccer/eng.1', logoFolder: 'soccer' },
};

const ESPN_ENDPOINTS = {
  NFL: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard',
    standings: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/standings',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/football/leagues/nfl/events',
  },
  NBA: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard',
    standings: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/standings',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/events',
  },
  NHL: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard',
    standings: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/standings',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/hockey/leagues/nhl/events',
  },
  NCAAF: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?groups=80',
    standings: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/standings',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams?groups=80&limit=140',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/football/leagues/college-football/events',
  },
  NCAAM: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?groups=50',
    standings: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/standings',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/teams?groups=50&limit=200',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/basketball/leagues/mens-college-basketball/events',
  },
  MLB: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard',
    standings: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/standings',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/baseball/leagues/mlb/events',
  },
  EPL: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard',
    standings: 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/standings',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/teams?limit=30',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/soccer/leagues/eng.1/events',
  },
};

const TEAM_ABBR_ALIASES = {
  NJD: ['NJD', 'NJ'],
  NJ: ['NJD', 'NJ'],
  LAK: ['LAK', 'LA'],
  SJS: ['SJS', 'SJ'],
  TBL: ['TBL', 'TB'],
  WSH: ['WSH', 'WAS'],
  WAS: ['WSH', 'WAS'],
  JAC: ['JAC', 'JAX'],
  JAX: ['JAC', 'JAX'],
  UTAH: ['UTAH', 'UTA'],
  UTA: ['UTAH', 'UTA'],
  GS: ['GS', 'GSW'],
  GSW: ['GS', 'GSW'],
  SA: ['SA', 'SAS'],
  SAS: ['SA', 'SAS'],
  NO: ['NO', 'NOP'],
  NOP: ['NO', 'NOP'],
  NY: ['NY', 'NYK'],
  NYK: ['NY', 'NYK'],
};

function teamAbbrMatches(abbrA, abbrB) {
  const a = String(abbrA || '').toUpperCase();
  const b = String(abbrB || '').toUpperCase();
  if (!a || !b) return false;
  if (a === b) return true;
  const aliasesA = TEAM_ABBR_ALIASES[a] || [a];
  return aliasesA.includes(b);
}

const TEAM_DIRECTORY = {
  NFL: [
    { abbr: 'NYG', name: 'New York Giants', color: '#0B2265', radio: 'WFAN 660 AM / 101.9 FM', espnId: '19' },
    { abbr: 'NYJ', name: 'New York Jets', color: '#125740', radio: 'WAXQ Q104.3 FM', espnId: '20' },
    { abbr: 'DAL', name: 'Dallas Cowboys', color: '#003594', radio: '105.3 The Fan', espnId: '6' },
    { abbr: 'PHI', name: 'Philadelphia Eagles', color: '#004C54', radio: 'SportsRadio 94WIP', espnId: '21' },
    { abbr: 'BUF', name: 'Buffalo Bills', color: '#00338D', radio: 'WGR 550 AM', espnId: '2' },
    { abbr: 'KC', name: 'Kansas City Chiefs', color: '#E31837', radio: '96.5 The Fan', espnId: '12' },
    { abbr: 'BAL', name: 'Baltimore Ravens', color: '#241773', radio: '98 Rock / WBAL', espnId: '33' },
    { abbr: 'SF', name: 'San Francisco 49ers', color: '#AA0000', radio: 'KNBR 680 AM', espnId: '25' },
    { abbr: 'DET', name: 'Detroit Lions', color: '#0076B6', radio: '97.1 The Ticket', espnId: '8' },
    { abbr: 'MIA', name: 'Miami Dolphins', color: '#008E97', radio: 'BIG 105.9 FM', espnId: '15' },
    { abbr: 'GB', name: 'Green Bay Packers', color: '#203731', radio: 'WTMJ 620 AM', espnId: '9' },
    { abbr: 'CIN', name: 'Cincinnati Bengals', color: '#FB4F14', radio: 'WLW 700 AM', espnId: '4' },
    { abbr: 'SEA', name: 'Seattle Seahawks', color: '#002244', radio: 'Seattle Sports 710 AM', espnId: '26' },
    { abbr: 'LAC', name: 'Los Angeles Chargers', color: '#0080C6', radio: 'ALT 98.7 FM', espnId: '24' },
  ],
  NBA: [
    { abbr: 'NY', name: 'New York Knicks', color: '#006BB6', radio: 'ESPN NY 880 AM', espnId: '18' },
    { abbr: 'BKN', name: 'Brooklyn Nets', color: '#000000', radio: 'WFAN 660 AM', espnId: '17' },
    { abbr: 'BOS', name: 'Boston Celtics', color: '#007A33', radio: '98.5 The Sports Hub', espnId: '2' },
    { abbr: 'LAL', name: 'Los Angeles Lakers', color: '#552583', radio: 'ESPN LA 710 AM', espnId: '13' },
    { abbr: 'GS', name: 'Golden State Warriors', color: '#1D428A', radio: '95.7 The Game', espnId: '9' },
    { abbr: 'DEN', name: 'Denver Nuggets', color: '#0E2240', radio: 'Altitude Sports Radio', espnId: '7' },
    { abbr: 'OKC', name: 'Oklahoma City Thunder', color: '#007AC1', radio: 'WWLS 98.1 FM', espnId: '25' },
    { abbr: 'MIL', name: 'Milwaukee Bucks', color: '#00471B', radio: 'WTMJ 620 AM', espnId: '15' },
    { abbr: 'PHI', name: 'Philadelphia 76ers', color: '#006BB6', radio: '97.5 The Fanatic', espnId: '20' },
    { abbr: 'CLE', name: 'Cleveland Cavaliers', color: '#860038', radio: 'WTAM 1100', espnId: '5' },
  ],
  NHL: [
    { abbr: 'NJD', name: 'New Jersey Devils', color: '#CE1126', radio: 'Devils Hockey Network', espnId: '1' },
    { abbr: 'NYR', name: 'New York Rangers', color: '#0038A8', radio: 'ESPN NY 880 AM', espnId: '13' },
    { abbr: 'NYI', name: 'New York Islanders', color: '#00539B', radio: 'WRHU 88.7 FM', espnId: '12' },
    { abbr: 'COL', name: 'Colorado Avalanche', color: '#6F263D', radio: 'Altitude 92.5 FM', espnId: '17' },
    { abbr: 'EDM', name: 'Edmonton Oilers', color: '#041E42', radio: '880 CHED', espnId: '6' },
    { abbr: 'FLA', name: 'Florida Panthers', color: '#041E42', radio: '560 WQAM', espnId: '26' },
    { abbr: 'BOS', name: 'Boston Bruins', color: '#FFB81C', radio: '98.5 The Sports Hub', espnId: '1' },
    { abbr: 'TOR', name: 'Toronto Maple Leafs', color: '#00205B', radio: 'Sportsnet 590', espnId: '21' },
    { abbr: 'CAR', name: 'Carolina Hurricanes', color: '#CC0000', radio: '99.9 The Fan', espnId: '7' },
    { abbr: 'VGK', name: 'Vegas Golden Knights', color: '#B4975A', radio: 'FOX Sports LV 98.9', espnId: '37' },
  ],
  NCAAF: [
    { abbr: 'OSU', name: 'Ohio State Buckeyes', color: '#BB0000', radio: 'WBNS 97.1 The Fan', espnId: '194' },
    { abbr: 'MICH', name: 'Michigan Wolverines', color: '#00274C', radio: 'WWJ 950 AM', espnId: '130' },
    { abbr: 'UGA', name: 'Georgia Bulldogs', color: '#BA0C2F', radio: 'WSB 750 AM', espnId: '61' },
    { abbr: 'ALA', name: 'Alabama Crimson Tide', color: '#9E1B32', radio: 'Crimson Tide Network', espnId: '333' },
    { abbr: 'TEX', name: 'Texas Longhorns', color: '#BF5700', radio: 'KVET 98.1 FM', espnId: '251' },
    { abbr: 'ORE', name: 'Oregon Ducks', color: '#154733', radio: 'Oregon Sports Net', espnId: '2483' },
    { abbr: 'PSU', name: 'Penn State Nittany Lions', color: '#041E42', radio: 'Penn State Network', espnId: '213' },
    { abbr: 'ND', name: 'Notre Dame Fighting Irish', color: '#0C2340', radio: 'WSBT 960 AM', espnId: '87' },
    { abbr: 'RUTG', name: 'Rutgers Scarlet Knights', color: '#CC0033', radio: 'WCTC 1450 AM', espnId: '164' },
  ],
  NCAAM: [
    { abbr: 'CONN', name: 'UConn Huskies', color: '#000E2F', radio: 'UConn Sports Network', espnId: '41' },
    { abbr: 'DUKE', name: 'Duke Blue Devils', color: '#003087', radio: 'Blue Devil Sports Net', espnId: '150' },
    { abbr: 'KU', name: 'Kansas Jayhawks', color: '#0051BA', radio: 'Jayhawk Radio Network', espnId: '2305' },
    { abbr: 'UNC', name: 'North Carolina Tar Heels', color: '#7BAFD4', radio: 'Tar Heel Sports Net', espnId: '153' },
    { abbr: 'HOU', name: 'Houston Cougars', color: '#C8102E', radio: 'KPRC 950 AM', espnId: '248' },
    { abbr: 'AUB', name: 'Auburn Tigers', color: '#0C2340', radio: 'Auburn Sports Net', espnId: '2' },
    { abbr: 'TENN', name: 'Tennessee Volunteers', color: '#FF8200', radio: 'Vol Network', espnId: '2633' },
    { abbr: 'RUTG', name: 'Rutgers Scarlet Knights', color: '#CC0033', radio: 'WCTC 1450 AM', espnId: '164' },
  ],
  MLB: [
    { abbr: 'NYY', name: 'New York Yankees', color: '#003087', radio: 'WFAN 660 AM', espnId: '10' },
    { abbr: 'NYM', name: 'New York Mets', color: '#002D72', radio: 'WHSQ 880 AM', espnId: '21' },
    { abbr: 'LAD', name: 'Los Angeles Dodgers', color: '#005A9C', radio: 'AM 570 KLAC', espnId: '19' },
    { abbr: 'ATL', name: 'Atlanta Braves', color: '#CE1141', radio: '680 The Fan', espnId: '15' },
    { abbr: 'PHI', name: 'Philadelphia Phillies', color: '#E81828', radio: 'SportsRadio 94WIP', espnId: '22' },
    { abbr: 'HOU', name: 'Houston Astros', color: '#002D62', radio: 'SportsTalk 790 AM', espnId: '18' },
    { abbr: 'BAL', name: 'Baltimore Orioles', color: '#DF4601', radio: '98 Rock / WBAL', espnId: '1' },
  ],
  EPL: [
    { abbr: 'ARS', name: 'Arsenal', color: '#EF0107', radio: 'talkSPORT / BBC Radio 5', espnId: '359' },
    { abbr: 'LIV', name: 'Liverpool', color: '#C8102E', radio: 'BBC Radio Merseyside', espnId: '364' },
    { abbr: 'MCI', name: 'Manchester City', color: '#6CABDD', radio: 'BBC Radio Manchester', espnId: '382' },
    { abbr: 'CHE', name: 'Chelsea', color: '#034694', radio: 'BBC Radio London', espnId: '363' },
  ],
};

const DEFAULT_FAVORITES = [
  { sport: 'NFL', abbr: 'NYG', name: 'New York Giants', espnId: '19' },
  { sport: 'NFL', abbr: 'NYJ', name: 'New York Jets', espnId: '20' },
  { sport: 'NBA', abbr: 'NY', name: 'New York Knicks', espnId: '18' },
  { sport: 'NHL', abbr: 'NJD', name: 'New Jersey Devils', espnId: '1' },
];

const POWER_CONFERENCES = ['SEC', 'Big Ten', 'Big 12', 'ACC', 'Big East', 'Pac-12', 'Notre Dame'];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, ' ')
    .replace(/'/g, "\\'")
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getTeamMeta(sport, abbr) {
  const list = TEAM_DIRECTORY[sport] || [];
  return list.find(t => teamAbbrMatches(t.abbr, abbr)) || null;
}

function getTeamLogoUrl(sport, abbr, explicitLogo = '', teamId = '') {
  if (explicitLogo && explicitLogo.startsWith('http')) return explicitLogo;
  const meta = getTeamMeta(sport, abbr);
  const id = teamId || meta?.espnId;
  if ((sport === 'NCAAF' || sport === 'NCAAM') && id) {
    return `https://a.espncdn.com/i/teamlogos/ncaa/500/${id}.png`;
  }
  if (sport === 'EPL' && id) {
    return `https://a.espncdn.com/i/teamlogos/soccer/500/${id}.png`;
  }
  const folder = LEAGUE_META[sport]?.logoFolder || 'nfl';
  const cleanAbbr = String(abbr || 'tbd').toLowerCase();
  return `https://a.espncdn.com/i/teamlogos/${folder}/500/${cleanAbbr}.png`;
}

function getTeamFlagshipRadio(sport, abbr, teamName = '') {
  const meta = getTeamMeta(sport, abbr);
  if (meta?.radio) return meta.radio;
  return `${teamName || abbr} Radio`;
}

function buildLogoFallbackSvg(abbr, color = '#1e293b') {
  const clean = String(abbr || 'TM').slice(0, 4).toUpperCase().replace(/[^A-Z0-9]/g, '') || 'TM';
  const safeColor = /^#[0-9a-fA-F]{3,8}$/.test(String(color)) ? color : '#1e293b';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="${safeColor}"/><rect x="2" y="2" width="60" height="60" rx="30" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2.5"/><text x="32" y="38" font-family="system-ui,-apple-system,sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle" letter-spacing="-0.5">${clean}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function renderTeamLogo(sport, teamObj, sizeClass = 'w-7 h-7') {
  const abbr = typeof teamObj === 'string' ? teamObj : (teamObj?.abbr || 'TBD');
  const explicitLogo = typeof teamObj === 'object' ? (teamObj?.logo || '') : '';
  const teamId = typeof teamObj === 'object' ? (teamObj?.id || teamObj?.espnId || '') : '';
  const meta = getTeamMeta(sport, abbr);
  const color = (typeof teamObj === 'object' && teamObj?.color) ? teamObj.color : (meta?.color || '#1e293b');
  const url = getTeamLogoUrl(sport, abbr, explicitLogo, teamId);
  const fallback = buildLogoFallbackSvg(abbr, color);
  return `<img src="${escapeHtml(url)}" alt="${escapeHtml(abbr)}" loading="lazy" referrerpolicy="no-referrer" data-fallback="${fallback}" onerror="this.onerror=null;this.src=this.dataset.fallback;" class="${sizeClass} object-contain shrink-0 select-none rounded-full bg-[#090c12] p-0.5" />`;
}

function getWeatherLabel(weather, isIndoor = false) {
  if (isIndoor) return 'Indoor';
  const cond = String(weather?.condition || '').toLowerCase();
  if (cond.includes('snow') || cond.includes('flurr') || cond.includes('blizzard')) return `${weather.temp}° Snow`;
  if (cond.includes('rain') || cond.includes('shower') || cond.includes('storm') || (weather?.precip || 0) >= 40) return `${weather.temp}° Rain`;
  if ((weather?.wind || 0) >= 14 || cond.includes('wind')) return `${weather.temp}° · ${weather.wind}mph`;
  return `${weather.temp}° · ${weather.wind}mph`;
}

/****************************************************************************
 * 2. APPLICATION STATE & LOCALSTORAGE PERSISTENCE
 ****************************************************************************/
let appState = {
  activeMainView: 'scoreboard',
  sportFilter: 'ALL',
  edgesSportFilter: 'ALL',
  standingsSport: 'NFL',
  newsSportFilter: 'ALL',
  dateFilter: 'today',
  recOnly: false,
  top25Only: false,
  betFilter: 'ALL',
  activeGameCenterId: null,
  activeGameCenterTab: 'gamecast',
  boxscoreTeamSide: 'away',
  rawFetchedGames: [],
  games: [],
  newsArticles: [],
  standingsMap: {},
  standingsTables: { NFL: [], NBA: [], NHL: [], NCAAF: [], NCAAM: [], MLB: [], EPL: [] },
  users: [],
  activeUserId: null,
  editingUserId: null,
  pendingImportedProfiles: null,
  draggedSportIdx: null,
  prefs: {
    sportOrder: [...LEAGUES],
    favorites: [...DEFAULT_FAVORITES],
    strictLiveOnly: false,
    unitSize: 100,
    density: 'full',
  },
  bets: [],
  sportChartInstance: null,
  momentumChartInstance: null,
  isInitialLoading: true,
  livePollTimer: null,
};

function sanitizeSportOrder(order) {
  const valid = [];
  if (Array.isArray(order)) {
    for (const s of order) {
      const upper = String(s || '').toUpperCase();
      if (LEAGUES.includes(upper) && !valid.includes(upper)) {
        valid.push(upper);
      }
    }
  }
  for (const s of LEAGUES) {
    if (!valid.includes(s)) valid.push(s);
  }
  return valid;
}

function getOrderedSports() {
  return sanitizeSportOrder(appState.prefs?.sportOrder);
}

function getActiveUser() {
  return appState.users.find(u => u.id === appState.activeUserId) || appState.users[0] || null;
}

function buildDefaultDemoBets() {
  return [
    { id: 'bet-demo-1', date: '2026-12-01', sport: 'NBA', matchup: 'BOS @ NY', market: 'Spread', selection: 'NY +3.5', book: 'ESPN BET', odds: -110, units: 1.0, status: 'win', rationale: 'Boston on second night of back-to-back; Knicks 11-3 at MSG' },
    { id: 'bet-demo-2', date: '2026-12-01', sport: 'NHL', matchup: 'NYR @ NJD', market: 'Player Spotlight', selection: 'Jack Hughes Over 3.5 SOG', book: 'DK', odds: -115, units: 1.0, status: 'win', rationale: 'Top power-play unit vs bottom-third penalty kill' },
    { id: 'bet-demo-3', date: '2026-11-30', sport: 'NFL', matchup: 'BUF @ NYJ', market: 'Total', selection: 'UNDER 43.5', book: 'FD', odds: -110, units: 1.25, status: 'pending', rationale: '19 mph MetLife crosswinds suppress deep passing and favor ground control' },
  ];
}

function normalizeUserProfile(rawUser, idx = 0) {
  const prefs = rawUser?.prefs || {};
  return {
    id: String(rawUser?.id || `user-${Date.now()}-${idx}`),
    name: String(rawUser?.name || `User ${idx + 1}`).trim().slice(0, 28) || `User ${idx + 1}`,
    prefs: {
      sportOrder: sanitizeSportOrder(prefs.sportOrder),
      favorites: Array.isArray(prefs.favorites) ? prefs.favorites.map(f => ({ ...f })) : [],
      strictLiveOnly: Boolean(prefs.strictLiveOnly),
      unitSize: Math.max(1, parseFloat(prefs.unitSize) || 100),
      density: prefs.density === 'compact' ? 'compact' : 'full',
    },
    bets: Array.isArray(rawUser?.bets) ? rawUser.bets.map(b => ({ ...b })) : [],
  };
}

function syncActiveUserToAppState() {
  const user = getActiveUser();
  if (!user) return;
  appState.activeUserId = user.id;
  appState.prefs = {
    sportOrder: sanitizeSportOrder(user.prefs.sportOrder),
    favorites: Array.isArray(user.prefs.favorites) ? user.prefs.favorites.map(f => ({ ...f })) : [],
    strictLiveOnly: Boolean(user.prefs.strictLiveOnly),
    unitSize: Math.max(1, parseFloat(user.prefs.unitSize) || 100),
    density: user.prefs.density === 'compact' ? 'compact' : 'full',
  };
  appState.bets = Array.isArray(user.bets) ? user.bets.map(b => ({ ...b })) : [];
}

function saveProfilesToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(appState.users));
    if (appState.activeUserId) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, appState.activeUserId);
    }
  } catch (_e) {}
}

function persistActiveUserProfile() {
  const user = getActiveUser();
  if (user) {
    user.prefs = {
      sportOrder: sanitizeSportOrder(appState.prefs.sportOrder),
      favorites: Array.isArray(appState.prefs.favorites) ? appState.prefs.favorites.map(f => ({ ...f })) : [],
      strictLiveOnly: Boolean(appState.prefs.strictLiveOnly),
      unitSize: Math.max(1, parseFloat(appState.prefs.unitSize) || 100),
      density: appState.prefs.density === 'compact' ? 'compact' : 'full',
    };
    user.bets = Array.isArray(appState.bets) ? appState.bets.map(b => ({ ...b })) : [];
  }
  saveProfilesToStorage();
}

function loadProfiles() {
  let users = [];
  try {
    const rawProfiles = localStorage.getItem(STORAGE_KEYS.PROFILES);
    if (rawProfiles) {
      const parsed = JSON.parse(rawProfiles);
      if (Array.isArray(parsed) && parsed.length > 0) {
        users = parsed.map((u, idx) => normalizeUserProfile(u, idx));
      }
    }
  } catch (_e) {}

  if (users.length === 0) {
    let legacyPrefs = {};
    let legacyBets = null;
    try {
      const rawPrefs = localStorage.getItem(STORAGE_KEYS.PREFS);
      if (rawPrefs) legacyPrefs = JSON.parse(rawPrefs) || {};
    } catch (_e) {}
    try {
      const rawBets = localStorage.getItem(STORAGE_KEYS.BETS);
      if (rawBets) {
        const parsedBets = JSON.parse(rawBets);
        if (Array.isArray(parsedBets)) legacyBets = parsedBets;
      }
    } catch (_e) {}

    const initialFavorites = Array.isArray(legacyPrefs.favorites)
      ? legacyPrefs.favorites
      : [...DEFAULT_FAVORITES];
    const initialBets = legacyBets !== null ? legacyBets : buildDefaultDemoBets();

    users = [
      normalizeUserProfile({
        id: 'user-1',
        name: 'User 1',
        prefs: {
          sportOrder: sanitizeSportOrder(legacyPrefs.sportOrder),
          favorites: initialFavorites,
          strictLiveOnly: Boolean(legacyPrefs.strictLiveOnly),
          unitSize: legacyPrefs.unitSize || 100,
          density: legacyPrefs.density || 'full',
        },
        bets: initialBets,
      }, 0),
    ];
  }

  appState.users = users;
  let storedActiveId = null;
  try {
    storedActiveId = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
  } catch (_e) {}
  const matched = users.find(u => u.id === storedActiveId) || users[0];
  appState.activeUserId = matched.id;
  syncActiveUserToAppState();
  appState.standingsSport = getOrderedSports()[0] || 'NFL';
  saveProfilesToStorage();
}

function persistPrefs() {
  persistActiveUserProfile();
}

function persistBets() {
  persistActiveUserProfile();
  updateHeaderRecordText();
}

function seedDemoBetsIfEmpty(forceToast = false) {
  if (appState.bets.length > 0 && !forceToast) return;
  appState.bets = buildDefaultDemoBets();
  persistBets();
  if (forceToast) {
    renderRecordView();
    showToast('Sample ledger loaded');
  }
}

/****************************************************************************
 * 3. TTL CACHE & RESILIENT NETWORK FETCHING
 ****************************************************************************/
function getCachedResponse(key, ttlMs = CACHE_TTL_MS) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CACHE);
    if (!raw) return null;
    const store = JSON.parse(raw);
    const entry = store[key];
    if (!entry) return null;
    if (Date.now() - entry.ts > ttlMs) return null;
    return entry.data;
  } catch (_e) {
    return null;
  }
}

function setCachedResponse(key, data) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CACHE);
    const store = raw ? JSON.parse(raw) : {};
    store[key] = { ts: Date.now(), data };
    const keys = Object.keys(store);
    if (keys.length > 75) delete store[keys[0]];
    localStorage.setItem(STORAGE_KEYS.CACHE, JSON.stringify(store));
  } catch (_e) {}
}

async function safeFetchJson(url, timeoutMs = 6000, bypassCache = false, ttlMs = CACHE_TTL_MS) {
  if (!bypassCache) {
    const cached = getCachedResponse(url, ttlMs);
    if (cached) return { ok: true, data: cached, fromCache: true };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
    clearTimeout(timer);
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    const json = await res.json();
    setCachedResponse(url, json);
    return { ok: true, data: json, fromCache: false };
  } catch (err) {
    clearTimeout(timer);
    return { ok: false, error: err.name === 'AbortError' ? 'Timeout' : err.message };
  }
}

function formatYYYYMMDD(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

function toLocalIsoDate(dateInput) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (isNaN(d.getTime())) return formatLocalIsoOffset(0);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatLocalIsoOffset(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return toLocalIsoDate(d);
}

function getGameLocalIsoDate(game) {
  if (game.localDate) return game.localDate;
  if (game.startTime) {
    const parsed = toLocalIsoDate(game.startTime);
    if (parsed) return parsed;
  }
  if (game.dateBucket === 'yesterday') return formatLocalIsoOffset(-1);
  if (game.dateBucket === 'today') return formatLocalIsoOffset(0);
  return formatLocalIsoOffset(1);
}

/****************************************************************************
 * 4. FALLBACK SAMPLE SLATE (ONLY USED IF LIVE FEED IS EMPTY / OFFLINE)
 ****************************************************************************/
function buildSampleSlate() {
  const now = new Date();
  const tmrw = new Date(now.getTime() + 24 * 3600 * 1000);
  const yest = new Date(now.getTime() - 24 * 3600 * 1000);

  return [
    {
      id: 'sample-nba-nyk',
      sport: 'NBA',
      dateBucket: 'today',
      state: 'in',
      statusText: 'Q3 04:18',
      clock: '04:18',
      period: 3,
      situation: 'Knicks on 11-2 run · Jalen Brunson 26 PTS',
      venue: 'Madison Square Garden · New York, NY',
      isIndoor: true,
      weather: { temp: 70, wind: 0, precip: 0, condition: 'Indoor Arena' },
      broadcast: 'ESPN',
      radio: 'ESPN NY 880 AM · 98.5 The Sports Hub',
      startTime: now.toISOString(),
      away: { id: '2', abbr: 'BOS', name: 'Boston Celtics', shortName: 'Celtics', score: 82, record: '16-5', homeRoadSplit: '7-3 Road', streak: 'W2', rank: null, conference: 'Eastern', ppg: 118.4, papg: 109.8, linescores: [28, 29, 25, '-'] },
      home: { id: '18', abbr: 'NY', name: 'New York Knicks', shortName: 'Knicks', score: 86, record: '14-7', homeRoadSplit: '9-2 Home', streak: 'W4', rank: null, conference: 'Eastern', ppg: 116.2, papg: 107.1, linescores: [26, 30, 30, '-'] },
      leaders: [
        { cat: 'PTS', player: 'Jalen Brunson (NY)', stat: '26 PTS, 7 AST' },
        { cat: 'PTS', player: 'Jayson Tatum (BOS)', stat: '24 PTS, 8 REB' },
      ],
      scoringPlays: [
        { period: 'Q1 04:12', team: 'BOS', text: 'Jayson Tatum 26-foot three point jumper', awayScore: 18, homeScore: 15 },
        { period: 'Q2 01:08', team: 'NY', text: 'Jalen Brunson driving floater', awayScore: 54, homeScore: 56 },
        { period: 'Q3 05:22', team: 'NY', text: 'Karl-Anthony Towns 25-foot three pointer', awayScore: 76, homeScore: 81 },
      ],
      recentPlays: [
        { period: 'Q3 04:18', team: 'NY', text: 'Mikal Bridges steals pass from Derrick White; Knicks transition layup' },
        { period: 'Q3 04:41', team: 'BOS', text: 'Jaylen Brown misses 19-foot pullup jumper' },
      ],
      teamStats: [
        { label: 'Field Goal %', away: '45.8%', home: '51.2%' },
        { label: '3-Point %', away: '34.4%', home: '41.7%' },
        { label: 'Rebounds', away: '31', home: '36' },
        { label: 'Turnovers', away: '11', home: '6' },
      ],
      boxscorePlayers: [
        {
          teamAbbr: 'NY',
          category: 'Starters & Leaders',
          labels: ['MIN', 'FG', '3PT', 'REB', 'AST', 'PTS'],
          rows: [
            { name: 'Jalen Brunson', pos: 'PG', stats: ['29', '10-18', '3-6', '3', '7', '26'] },
            { name: 'Karl-Anthony Towns', pos: 'C', stats: ['28', '8-14', '3-5', '11', '3', '21'] },
            { name: 'Mikal Bridges', pos: 'SF', stats: ['30', '6-11', '2-5', '4', '3', '15'] },
          ],
        },
        {
          teamAbbr: 'BOS',
          category: 'Starters & Leaders',
          labels: ['MIN', 'FG', '3PT', 'REB', 'AST', 'PTS'],
          rows: [
            { name: 'Jayson Tatum', pos: 'SF', stats: ['30', '8-19', '3-9', '8', '4', '24'] },
            { name: 'Jaylen Brown', pos: 'SG', stats: ['28', '7-16', '1-5', '4', '3', '18'] },
          ],
        },
      ],
      injuries: [
        { team: 'BOS', player: 'Kristaps Porzingis', pos: 'C', status: 'Out', note: 'Rest / Back-to-back management' },
      ],
      odds: {
        spreadTeam: 'BOS',
        spread: +2.5,
        total: 224.5,
        hasLiveBookOdds: true,
        books: {
          DK: { spreadAway: -2.5, spreadAwayOdds: -110, spreadHome: +2.5, spreadHomeOdds: -110, total: 224.5, overOdds: -110, underOdds: -110, mlAway: -138, mlHome: +118 },
          FD: { spreadAway: -2.5, spreadAwayOdds: -108, spreadHome: +2.5, spreadHomeOdds: -112, total: 224.5, overOdds: -108, underOdds: -112, mlAway: -136, mlHome: +116 },
          MGM: { spreadAway: -2.5, spreadAwayOdds: -112, spreadHome: +2.5, spreadHomeOdds: -108, total: 225.0, overOdds: -110, underOdds: -110, mlAway: -140, mlHome: +120 },
        },
      },
      isSample: true,
    },
    {
      id: 'sample-nfl-nyg',
      sport: 'NFL',
      dateBucket: 'today',
      state: 'in',
      statusText: 'Q3 06:42',
      clock: '06:42',
      period: 3,
      possessionTeamAbbr: 'NYG',
      yardLine: 66,
      downDistance: '2nd & 6 at DAL 34',
      situation: '2nd & 6 at DAL 34',
      venue: 'MetLife Stadium · East Rutherford, NJ',
      isIndoor: false,
      weather: { temp: 44, wind: 16, precip: 15, condition: 'Breezy & Crisp' },
      broadcast: 'FOX',
      radio: 'WFAN 660 AM · 105.3 The Fan',
      startTime: now.toISOString(),
      away: { id: '6', abbr: 'DAL', name: 'Dallas Cowboys', shortName: 'Cowboys', score: 17, record: '6-5', homeRoadSplit: '3-3 Road', streak: 'L1', rank: null, conference: 'NFC', ppg: 23.4, papg: 24.8, linescores: [7, 10, 0, '-'] },
      home: { id: '19', abbr: 'NYG', name: 'New York Giants', shortName: 'Giants', score: 20, record: '5-6', homeRoadSplit: '3-2 Home', streak: 'W2', rank: null, conference: 'NFC', ppg: 21.8, papg: 20.4, linescores: [3, 14, 3, '-'] },
      leaders: [
        { cat: 'PASS', player: 'Jaxson Dart (NYG)', stat: '214 YDS, 2 TD' },
        { cat: 'RUSH', player: 'Tyrone Tracy Jr. (NYG)', stat: '84 YDS, 5.6 AVG' },
        { cat: 'REC', player: 'Malik Nabers (NYG)', stat: '7 REC, 108 YDS, TD' },
      ],
      scoringPlays: [
        { period: 'Q1 08:14', team: 'DAL', text: 'CeeDee Lamb 18 Yd pass from Dak Prescott', awayScore: 7, homeScore: 0 },
        { period: 'Q2 11:20', team: 'NYG', text: 'Malik Nabers 24 Yd pass from Jaxson Dart', awayScore: 7, homeScore: 10 },
        { period: 'Q2 00:34', team: 'NYG', text: 'Theo Johnson 9 Yd pass from Jaxson Dart', awayScore: 14, homeScore: 17 },
        { period: 'Q3 09:11', team: 'NYG', text: 'Graham Gano 38 Yd Field Goal', awayScore: 14, homeScore: 20 },
      ],
      recentPlays: [
        { period: 'Q3 06:42', team: 'NYG', text: 'Tyrone Tracy Jr. rushes left guard for 4 yards to DAL 34' },
        { period: 'Q3 07:18', team: 'NYG', text: 'Jaxson Dart pass short middle to Malik Nabers for 12 yards' },
      ],
      teamStats: [
        { label: 'Total Yards', away: '278', home: '312' },
        { label: 'Passing Yards', away: '204', home: '214' },
        { label: 'Rushing Yards', away: '74', home: '98' },
        { label: 'Turnovers', away: '1', home: '0' },
        { label: '3rd Down Conv', away: '4/9', home: '6/10' },
      ],
      boxscorePlayers: [
        {
          teamAbbr: 'NYG',
          category: 'Offense',
          labels: ['C/ATT', 'YDS', 'TD', 'INT'],
          rows: [
            { name: 'Jaxson Dart', pos: 'QB', stats: ['18/25', '214', '2', '0'] },
            { name: 'Malik Nabers', pos: 'WR', stats: ['7 REC', '108', '1', '-'] },
            { name: 'Tyrone Tracy Jr.', pos: 'RB', stats: ['15 CAR', '84', '0', '-'] },
          ],
        },
        {
          teamAbbr: 'DAL',
          category: 'Offense',
          labels: ['C/ATT', 'YDS', 'TD', 'INT'],
          rows: [
            { name: 'Dak Prescott', pos: 'QB', stats: ['17/27', '204', '1', '1'] },
            { name: 'CeeDee Lamb', pos: 'WR', stats: ['6 REC', '89', '1', '-'] },
          ],
        },
      ],
      injuries: [
        { team: 'DAL', player: 'Trevon Diggs', pos: 'CB', status: 'Out', note: 'Groin' },
        { team: 'NYG', player: 'Andrew Thomas', pos: 'OT', status: 'Questionable', note: 'Ankle' },
      ],
      odds: {
        spreadTeam: 'DAL',
        spread: +2.5,
        total: 44.5,
        hasLiveBookOdds: true,
        books: {
          DK: { spreadAway: -2.5, spreadAwayOdds: -110, spreadHome: +2.5, spreadHomeOdds: -108, total: 44.5, overOdds: -110, underOdds: -110, mlAway: -142, mlHome: +120 },
          FD: { spreadAway: -2.5, spreadAwayOdds: -108, spreadHome: +2.5, spreadHomeOdds: -112, total: 44.0, overOdds: -112, underOdds: -108, mlAway: -140, mlHome: +118 },
          MGM: { spreadAway: -2.5, spreadAwayOdds: -112, spreadHome: +2.5, spreadHomeOdds: -108, total: 44.5, overOdds: -108, underOdds: -112, mlAway: -140, mlHome: +118 },
        },
      },
      isSample: true,
    },
    {
      id: 'sample-nhl-njd',
      sport: 'NHL',
      dateBucket: 'today',
      state: 'in',
      statusText: '2nd · 08:19',
      clock: '08:19',
      period: 2,
      situation: 'NJD Power Play · Shots: NJD 24 - NYR 19',
      venue: 'Prudential Center · Newark, NJ',
      isIndoor: true,
      weather: { temp: 70, wind: 0, precip: 0, condition: 'Indoor Ice Arena' },
      broadcast: 'MSG · ESPN+',
      radio: 'Devils Hockey Network · ESPN NY 880 AM',
      startTime: now.toISOString(),
      away: { id: '13', abbr: 'NYR', name: 'New York Rangers', shortName: 'Rangers', score: 2, record: '14-8-1', homeRoadSplit: '7-4-0 Road', streak: 'L1', rank: null, conference: 'Eastern', ppg: 3.15, papg: 2.98, linescores: [1, 1, '-'] },
      home: { id: '1', abbr: 'NJD', name: 'New Jersey Devils', shortName: 'Devils', score: 3, record: '16-7-2', homeRoadSplit: '9-3-1 Home', streak: 'W4', rank: null, conference: 'Eastern', ppg: 3.62, papg: 2.51, linescores: [2, 1, '-'] },
      leaders: [
        { cat: 'G/A', player: 'Jack Hughes (NJD)', stat: '1 G, 1 A, 5 SOG' },
        { cat: 'SV', player: 'Jacob Markstrom (NJD)', stat: '17 SV / 19 SA' },
      ],
      scoringPlays: [
        { period: '1st 04:18', team: 'NJD', text: 'Jack Hughes Wrist Shot — Assists: Jesper Bratt, Dougie Hamilton', awayScore: 0, homeScore: 1 },
        { period: '1st 11:52', team: 'NYR', text: 'Artemi Panarin Snap Shot (PP) — Assists: Adam Fox', awayScore: 1, homeScore: 1 },
        { period: '2nd 09:44', team: 'NJD', text: 'Jesper Bratt Slap Shot (PP) — Assists: Jack Hughes', awayScore: 2, homeScore: 3 },
      ],
      teamStats: [
        { label: 'Shots on Goal', away: '19', home: '24' },
        { label: 'Power Play', away: '1/3', home: '1/4' },
        { label: 'Faceoff Win %', away: '48.2%', home: '51.8%' },
      ],
      boxscorePlayers: [
        {
          teamAbbr: 'NJD',
          category: 'Skaters',
          labels: ['G', 'A', 'PTS', 'SOG'],
          rows: [
            { name: 'Jack Hughes', pos: 'C', stats: ['1', '1', '2', '5'] },
            { name: 'Jesper Bratt', pos: 'RW', stats: ['1', '1', '2', '4'] },
          ],
        },
        {
          teamAbbr: 'NYR',
          category: 'Skaters',
          labels: ['G', 'A', 'PTS', 'SOG'],
          rows: [
            { name: 'Artemi Panarin', pos: 'LW', stats: ['1', '0', '1', '4'] },
            { name: 'Adam Fox', pos: 'D', stats: ['0', '1', '1', '2'] },
          ],
        },
      ],
      injuries: [{ team: 'NYR', player: 'Filip Chytil', pos: 'C', status: 'Out', note: 'Upper Body' }],
      odds: {
        spreadTeam: 'NJD',
        spread: -1.5,
        total: 6.5,
        hasLiveBookOdds: true,
        books: {
          DK: { spreadAway: +1.5, spreadAwayOdds: -195, spreadHome: -1.5, spreadHomeOdds: +162, total: 6.5, overOdds: -115, underOdds: -105, mlAway: +114, mlHome: -135 },
          FD: { spreadAway: +1.5, spreadAwayOdds: -190, spreadHome: -1.5, spreadHomeOdds: +168, total: 6.5, overOdds: -110, underOdds: -110, mlAway: +116, mlHome: -138 },
          MGM: { spreadAway: +1.5, spreadAwayOdds: -200, spreadHome: -1.5, spreadHomeOdds: +165, total: 6.5, overOdds: -112, underOdds: -108, mlAway: +112, mlHome: -132 },
        },
      },
      isSample: true,
    },
    {
      id: 'sample-nfl-nyj',
      sport: 'NFL',
      dateBucket: 'tomorrow',
      state: 'pre',
      statusText: tmrw.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
      clock: '',
      period: 0,
      situation: '19 MPH Crosswind Forecast at MetLife Stadium',
      venue: 'MetLife Stadium · East Rutherford, NJ',
      isIndoor: false,
      weather: { temp: 39, wind: 19, precip: 35, condition: 'Gusty Crosswinds' },
      broadcast: 'CBS',
      radio: 'WAXQ Q104.3 FM · WGR 550 AM',
      startTime: tmrw.toISOString(),
      away: { id: '2', abbr: 'BUF', name: 'Buffalo Bills', shortName: 'Bills', score: 0, record: '10-2', homeRoadSplit: '5-1 Road', streak: 'W5', rank: null, conference: 'AFC', ppg: 28.9, papg: 18.7, linescores: [] },
      home: { id: '20', abbr: 'NYJ', name: 'New York Jets', shortName: 'Jets', score: 0, record: '4-8', homeRoadSplit: '3-3 Home', streak: 'L2', rank: null, conference: 'AFC', ppg: 19.6, papg: 22.8, linescores: [] },
      leaders: [],
      scoringPlays: [],
      teamStats: [],
      boxscorePlayers: [],
      injuries: [
        { team: 'NYJ', player: 'C.J. Mosley', pos: 'LB', status: 'Out', note: 'Neck' },
      ],
      odds: {
        spreadTeam: 'BUF',
        spread: +5.5,
        total: 43.5,
        hasLiveBookOdds: true,
        books: {
          DK: { spreadAway: -5.5, spreadAwayOdds: -110, spreadHome: +5.5, spreadHomeOdds: -110, total: 43.5, overOdds: -108, underOdds: -112, mlAway: -245, mlHome: +200 },
          FD: { spreadAway: -5.5, spreadAwayOdds: -108, spreadHome: +5.5, spreadHomeOdds: -112, total: 43.0, overOdds: -110, underOdds: -110, mlAway: -240, mlHome: +196 },
          MGM: { spreadAway: -5.5, spreadAwayOdds: -110, spreadHome: +5.5, spreadHomeOdds: -110, total: 43.5, overOdds: -110, underOdds: -110, mlAway: -250, mlHome: +205 },
        },
      },
      isSample: true,
    },
    {
      id: 'sample-mlb-nyy',
      sport: 'MLB',
      dateBucket: 'yesterday',
      state: 'post',
      statusText: 'Final',
      clock: '',
      period: 9,
      situation: 'Yankees win 6-4 · Aaron Judge 2-run HR',
      venue: 'Yankee Stadium · Bronx, NY',
      isIndoor: false,
      weather: { temp: 64, wind: 8, precip: 0, condition: 'Clear' },
      broadcast: 'YES · MLB.TV',
      radio: 'WFAN 660 AM',
      startTime: yest.toISOString(),
      away: { id: '19', abbr: 'LAD', name: 'Los Angeles Dodgers', shortName: 'Dodgers', score: 4, record: '98-64', homeRoadSplit: '46-35 Road', streak: 'L1', rank: null, conference: 'NL', ppg: 5.18, papg: 4.12, linescores: [0, 1, 0, 2, 0, 0, 1, 0, 0] },
      home: { id: '10', abbr: 'NYY', name: 'New York Yankees', shortName: 'Yankees', score: 6, record: '94-68', homeRoadSplit: '50-31 Home', streak: 'W2', rank: null, conference: 'AL', ppg: 5.04, papg: 4.05, linescores: [2, 0, 1, 0, 2, 0, 1, 0, 'X'] },
      leaders: [
        { cat: 'HR/RBI', player: 'Aaron Judge (NYY)', stat: '2-4, HR, 3 RBI' },
      ],
      scoringPlays: [
        { period: 'Bot 1st', team: 'NYY', text: 'Aaron Judge 2-run homer to right center', awayScore: 0, homeScore: 2 },
        { period: 'Top 4th', team: 'LAD', text: 'Shohei Ohtani doubles, 2 runs score', awayScore: 3, homeScore: 3 },
      ],
      teamStats: [
        { label: 'Hits', away: '8', home: '11' },
        { label: 'Errors', away: '1', home: '0' },
      ],
      boxscorePlayers: [],
      injuries: [],
      odds: {
        spreadTeam: 'NYY',
        spread: -1.5,
        total: 8.5,
        hasLiveBookOdds: true,
        books: {
          DK: { spreadAway: +1.5, spreadAwayOdds: -145, spreadHome: -1.5, spreadHomeOdds: +122, total: 8.5, overOdds: -108, underOdds: -112, mlAway: +105, mlHome: -125 },
          FD: { spreadAway: +1.5, spreadAwayOdds: -142, spreadHome: -1.5, spreadHomeOdds: +120, total: 8.5, overOdds: -110, underOdds: -110, mlAway: +104, mlHome: -122 },
          MGM: { spreadAway: +1.5, spreadAwayOdds: -148, spreadHome: -1.5, spreadHomeOdds: +125, total: 8.5, overOdds: -105, underOdds: -115, mlAway: +106, mlHome: -126 },
        },
      },
      isSample: true,
    },
  ];
}

function ensureFavoriteSpotlightCoverage(gamesList) {
  const result = [...gamesList];
  const samples = buildSampleSlate();
  for (const fav of appState.prefs.favorites) {
    const hasGame = result.some(
      g => g.sport === fav.sport &&
        (teamAbbrMatches(g.away.abbr, fav.abbr) || teamAbbrMatches(g.home.abbr, fav.abbr))
    );
    if (!hasGame) {
      const sampleMatch = samples.find(
        s => s.sport === fav.sport &&
          (teamAbbrMatches(s.away.abbr, fav.abbr) || teamAbbrMatches(s.home.abbr, fav.abbr))
      );
      if (sampleMatch && !result.some(r => r.id === sampleMatch.id)) {
        result.unshift({ ...sampleMatch, localDate: getGameLocalIsoDate(sampleMatch) });
      }
    }
  }
  return result;
}

/****************************************************************************
 * 5. LIVE ESPN INGESTION (SCOREBOARD + STANDINGS + TEAMS + NEWS + SUMMARY)
 ****************************************************************************/
function resolveHomeSpread(rawSpread, detailsStr, homeAbbr, awayAbbr) {
  const parsedSpread = parseFloat(rawSpread);
  const details = String(detailsStr || '').trim();
  const match = details.match(/^([A-Z0-9&'-]+)\s*([+-]?\d+(\.\d+)?)/i);
  if (match) {
    const favAbbr = match[1].toUpperCase();
    const lineVal = parseFloat(match[2]);
    if (!isNaN(lineVal)) {
      if (teamAbbrMatches(favAbbr, homeAbbr)) return lineVal;
      if (teamAbbrMatches(favAbbr, awayAbbr)) return -lineVal;
    }
  }
  return !isNaN(parsedSpread) ? parsedSpread : null;
}

function estimateBaselineMarketLines(sport, home, away) {
  const hfa = sport === 'NHL' ? 0.25 : sport === 'MLB' ? 0.25 : sport === 'EPL' ? 0.35 : sport === 'NBA' || sport === 'NCAAM' ? 2.5 : sport === 'NCAAF' ? 3.0 : 2.0;
  const mult = sport === 'NBA' || sport === 'NCAAM' ? 0.8 : 0.75;
  const homeNet = ((home.ppg || 0) - (home.papg || 0)) * mult;
  const awayNet = ((away.ppg || 0) - (away.papg || 0)) * mult;
  let rankEdge = 0;
  if (sport === 'NCAAF' || sport === 'NCAAM') {
    const hRank = home.rank || 30;
    const aRank = away.rank || 30;
    rankEdge = (aRank - hRank) * 0.35;
  }
  const rawHomeMargin = homeNet - awayNet + hfa + rankEdge;
  const roundedHalf = Math.round(rawHomeMargin * 2) / 2;
  const estHomeSpread = sport === 'NHL' || sport === 'MLB' ? (rawHomeMargin >= 0 ? -1.5 : 1.5) : sport === 'EPL' ? (rawHomeMargin >= 0 ? -0.5 : 0.5) : -roundedHalf;
  const rawTotal = ((home.ppg + away.papg) / 2) + ((away.ppg + home.papg) / 2);
  const estTotal = Math.round(rawTotal * 2) / 2;
  return { estHomeSpread, estTotal };
}

function parseEspnStandings(data, sport) {
  const map = {};
  const divisions = [];
  try {
    const children = data?.children || [];
    const walkGroups = (groups, parentName = '') => {
      for (const g of groups) {
        const divTitle = [parentName, g.name || g.shortName].filter(Boolean).join(' · ');
        if (g.standings?.entries) {
          const rows = [];
          for (const entry of g.standings.entries) {
            const abbr = entry.team?.abbreviation;
            if (!abbr) continue;
            const stats = entry.stats || [];
            const findStat = (names) => {
              const s = stats.find(st => names.includes(st.name) || names.includes(st.abbreviation));
              return s ? parseFloat(s.value) : null;
            };
            const findDisplay = (names) => {
              const s = stats.find(st => names.includes(st.name) || names.includes(st.abbreviation));
              return s ? s.displayValue : null;
            };
            const gamesPlayed = findStat(['gamesPlayed', 'GP']) || 1;
            let ppg = findStat(['avgPointsFor', 'PPG', 'pointsForPerGame']);
            let papg = findStat(['avgPointsAgainst', 'PAPG', 'pointsAgainstPerGame']);
            if (ppg === null) {
              const pf = findStat(['pointsFor', 'PF', 'goalsFor', 'GF', 'runsScored', 'RS']);
              if (pf !== null && gamesPlayed > 0) ppg = +(pf / gamesPlayed).toFixed(2);
            }
            if (papg === null) {
              const pa = findStat(['pointsAgainst', 'PA', 'goalsAgainst', 'GA', 'runsAllowed', 'RA']);
              if (pa !== null && gamesPlayed > 0) papg = +(pa / gamesPlayed).toFixed(2);
            }
            const wins = findStat(['wins', 'W']) ?? 0;
            const losses = findStat(['losses', 'L']) ?? 0;
            const ties = findStat(['ties', 'T', 'otLosses', 'OTL']);
            const record = ties !== null && ties > 0 ? `${wins}-${losses}-${ties}` : `${wins}-${losses}`;
            const pts = findStat(['points', 'PTS']);
            const winPct = findDisplay(['winPercent', 'PCT']) || (gamesPlayed > 0 ? (wins / gamesPlayed).toFixed(3).replace(/^0/, '') : '.000');
            const diff = findDisplay(['pointDifferential', 'DIFF', 'differential']) || (ppg !== null && papg !== null ? `${(ppg - papg) >= 0 ? '+' : ''}${(ppg - papg).toFixed(1)}` : '0.0');
            const streak = findDisplay(['streak']) || '-';
            const l10 = findDisplay(['Last Ten Games', 'L10', 'last10']) || '';

            map[`${sport}:${abbr}`] = { ppg, papg, streak, l10 };
            rows.push({
              id: entry.team?.id || '',
              abbr,
              name: entry.team?.displayName || abbr,
              logo: entry.team?.logos?.[0]?.href || '',
              record,
              pts,
              winPct,
              ppg: ppg !== null ? ppg.toFixed(1) : '-',
              papg: papg !== null ? papg.toFixed(1) : '-',
              diff,
              streak,
              l10,
            });

            // Merge into TEAM_DIRECTORY so Settings dropdown stays comprehensive
            if (TEAM_DIRECTORY[sport] && !TEAM_DIRECTORY[sport].some(t => teamAbbrMatches(t.abbr, abbr))) {
              TEAM_DIRECTORY[sport].push({
                abbr,
                name: entry.team?.displayName || abbr,
                color: entry.team?.color ? `#${entry.team.color}` : '#1e293b',
                espnId: entry.team?.id || '',
                logo: entry.team?.logos?.[0]?.href || '',
              });
            }
          }
          if (rows.length > 0) {
            divisions.push({ title: divTitle || `${sport} Standings`, rows });
          }
        }
        if (g.children) walkGroups(g.children, g.name || parentName);
      }
    };
    walkGroups(children);
  } catch (_e) {}
  return { map, divisions };
}

async function fetchLeagueTeamsDirectory() {
  await Promise.all(
    LEAGUES.map(async (sport) => {
      const url = ESPN_ENDPOINTS[sport]?.teams;
      if (!url) return;
      const res = await safeFetchJson(url, 6000, false, TEAMS_CACHE_TTL_MS);
      const teamsArr = res.data?.sports?.[0]?.leagues?.[0]?.teams || [];
      if (!Array.isArray(teamsArr) || teamsArr.length === 0) return;
      for (const item of teamsArr) {
        const t = item.team;
        if (!t?.abbreviation) continue;
        const existing = TEAM_DIRECTORY[sport].find(x => teamAbbrMatches(x.abbr, t.abbreviation));
        if (existing) {
          existing.espnId = existing.espnId || t.id;
          existing.logo = existing.logo || t.logos?.[0]?.href || '';
          existing.color = existing.color || (t.color ? `#${t.color}` : '#1e293b');
        } else {
          TEAM_DIRECTORY[sport].push({
            abbr: t.abbreviation,
            name: t.displayName || t.shortDisplayName || t.abbreviation,
            color: t.color ? `#${t.color}` : '#1e293b',
            espnId: t.id || '',
            logo: t.logos?.[0]?.href || '',
          });
        }
      }
      TEAM_DIRECTORY[sport].sort((a, b) => a.name.localeCompare(b.name));
    })
  );
  populateTeamDropdown();
}

function getDefaultScoringRates(sport) {
  switch (sport) {
    case 'NBA': return { ppg: 113.5, papg: 113.5 };
    case 'NCAAM': return { ppg: 74.8, papg: 73.2 };
    case 'NHL': return { ppg: 3.12, papg: 3.05 };
    case 'MLB': return { ppg: 4.55, papg: 4.45 };
    case 'NCAAF': return { ppg: 28.5, papg: 25.0 };
    case 'EPL': return { ppg: 1.55, papg: 1.45 };
    default: return { ppg: 22.8, papg: 22.1 };
  }
}

function parseEspnEvent(event, sport, dateBucket) {
  try {
    const comp = event.competitions?.[0];
    if (!comp) return null;
    const competitors = comp.competitors || [];
    const homeComp = competitors.find(c => c.homeAway === 'home') || competitors[0];
    const awayComp = competitors.find(c => c.homeAway === 'away') || competitors[1];
    if (!homeComp || !awayComp) return null;

    const statusType = comp.status?.type || event.status?.type || {};
    const state = statusType.state || 'pre';
    const statusText = statusType.shortDetail || statusType.detail || 'Scheduled';

    const defaults = getDefaultScoringRates(sport);

    const extractTeam = (c) => {
      const abbr = c.team?.abbreviation || 'TBD';
      const stKey = `${sport}:${abbr}`;
      const stData = appState.standingsMap[stKey] || {};
      const records = c.records || [];
      const overallRec = records.find(r => r.type === 'total' || r.name === 'overall')?.summary || records[0]?.summary || '0-0';
      const splitRec = records.find(r => r.type === (c.homeAway === 'home' ? 'home' : 'road'))?.summary || '';

      return {
        id: c.team?.id || '',
        abbr,
        name: c.team?.displayName || abbr,
        shortName: c.team?.shortDisplayName || c.team?.name || abbr,
        logo: c.team?.logo || c.team?.logos?.[0]?.href || '',
        color: c.team?.color ? `#${c.team.color}` : '',
        score: parseInt(c.score || '0', 10) || 0,
        record: overallRec,
        homeRoadSplit: splitRec ? `${splitRec} ${c.homeAway === 'home' ? 'Home' : 'Road'}` : '',
        streak: stData.streak || '',
        l10: stData.l10 || '',
        rank: c.curatedRank?.current && c.curatedRank.current <= 25 ? c.curatedRank.current : null,
        conference: c.team?.conferenceId ? String(c.team.conferenceId) : '',
        ppg: stData.ppg ?? defaults.ppg,
        papg: stData.papg ?? defaults.papg,
        linescores: (c.linescores || []).map(l => l.value ?? '-'),
      };
    };

    const away = extractTeam(awayComp);
    const home = extractTeam(homeComp);

    let situation = '';
    let possessionTeamAbbr = '';
    let yardLine = null;
    let downDistance = '';
    let baseballState = null;

    if (comp.situation) {
      situation = comp.situation.downDistanceText || comp.situation.shortDownDistanceText || comp.situation.lastPlay?.text || '';
      downDistance = comp.situation.downDistanceText || '';
      if (comp.situation.possession) {
        if (String(comp.situation.possession) === String(home.id)) possessionTeamAbbr = home.abbr;
        if (String(comp.situation.possession) === String(away.id)) possessionTeamAbbr = away.abbr;
      }
      if (typeof comp.situation.yardLine === 'number') {
        yardLine = comp.situation.yardLine;
      }
      if (sport === 'MLB' && state === 'in') {
        const outs = comp.situation.outs ?? 0;
        const on1 = Boolean(comp.situation.onFirst);
        const on2 = Boolean(comp.situation.onSecond);
        const on3 = Boolean(comp.situation.onThird);
        const balls = comp.situation.balls ?? 0;
        const strikes = comp.situation.strikes ?? 0;
        baseballState = { outs, on1, on2, on3, balls, strikes };
        const bases = [on1 ? '1B' : '', on2 ? '2B' : '', on3 ? '3B' : ''].filter(Boolean).join('/');
        situation = `${outs} Out${outs === 1 ? '' : 's'}${bases ? ' · Runners: ' + bases : ' · Bases Empty'}`;
      }
    }

    const leaders = [];
    if (Array.isArray(comp.leaders)) {
      for (const cat of comp.leaders.slice(0, 3)) {
        const top = cat.leaders?.[0];
        if (top?.athlete) {
          leaders.push({
            cat: cat.shortDisplayName || cat.abbreviation || 'STAT',
            player: `${top.athlete.shortName || top.athlete.displayName} (${top.team?.abbreviation || ''})`,
            stat: top.displayValue || '',
          });
        }
      }
    }

    const oddsObj = comp.odds?.[0] || {};
    const { estHomeSpread, estTotal } = estimateBaselineMarketLines(sport, home, away);
    const parsedTotal = parseFloat(oddsObj.overUnder);
    const resolvedSpread = resolveHomeSpread(oddsObj.spread, oddsObj.details, home.abbr, away.abbr);
    const hasLiveBookOdds = Boolean((!isNaN(parsedTotal) && parsedTotal > 0) || resolvedSpread !== null);

    const totalLine = (!isNaN(parsedTotal) && parsedTotal > 0) ? parsedTotal : estTotal;
    const homeSpread = resolvedSpread !== null ? resolvedSpread : estHomeSpread;
    const awaySpread = -homeSpread;
    const spreadTeam = homeSpread <= 0 ? home.abbr : away.abbr;
    const mlHome = oddsObj.homeTeamOdds?.moneyLine || (homeSpread < 0 ? -145 : +125);
    const mlAway = oddsObj.awayTeamOdds?.moneyLine || (homeSpread < 0 ? +125 : -145);

    const venueObj = comp.venue || {};
    const isIndoor = Boolean(venueObj.indoor) || ['NBA', 'NHL', 'NCAAM'].includes(sport);
    const w = event.weather || {};
    const weather = {
      temp: w.temperature ?? (isIndoor ? 70 : 54),
      wind: w.windSpeed ?? (isIndoor ? 0 : 7),
      precip: w.precipitation ?? 10,
      condition: w.displayValue || (isIndoor ? 'Indoor Arena' : 'Clear'),
    };

    const tvList = [];
    const radioList = [];
    if (Array.isArray(comp.geoBroadcasts)) {
      for (const gb of comp.geoBroadcasts) {
        const mediaName = gb.media?.shortName || gb.media?.name || '';
        const typeName = (gb.type?.shortName || gb.type?.name || '').toLowerCase();
        if (!mediaName) continue;
        if (typeName.includes('radio') || typeName.includes('audio')) {
          if (!radioList.includes(mediaName)) radioList.push(mediaName);
        } else if (!tvList.includes(mediaName)) {
          tvList.push(mediaName);
        }
      }
    }
    if (tvList.length === 0 && Array.isArray(comp.broadcasts)) {
      for (const b of comp.broadcasts) {
        for (const n of (b.names || [])) {
          if (n && !tvList.includes(n)) tvList.push(n);
        }
      }
    }
    const broadcast = tvList.length ? tvList.join(' · ') : 'ESPN+ / Local TV';
    const radio = radioList.length
      ? radioList.join(' · ')
      : `${getTeamFlagshipRadio(sport, home.abbr, home.name)} / ${getTeamFlagshipRadio(sport, away.abbr, away.name)}`;

    return {
      id: String(event.id),
      sport,
      dateBucket,
      localDate: toLocalIsoDate(event.date || new Date()),
      state,
      statusText,
      clock: comp.status?.displayClock || '',
      period: comp.status?.period || 0,
      situation,
      possessionTeamAbbr,
      yardLine,
      downDistance,
      baseballState,
      venue: venueObj.fullName ? `${venueObj.fullName}${venueObj.address?.city ? ' · ' + venueObj.address.city : ''}` : 'TBD Venue',
      isIndoor,
      weather,
      broadcast,
      radio,
      startTime: event.date || new Date().toISOString(),
      away,
      home,
      leaders,
      scoringPlays: [],
      recentPlays: [],
      winProbabilitySeries: [],
      lastFiveGames: [],
      teamStats: [],
      boxscorePlayers: [],
      injuries: [],
      odds: {
        spreadTeam,
        spread: homeSpread,
        total: totalLine,
        hasLiveBookOdds,
        books: {
          DK: { spreadAway: awaySpread, spreadAwayOdds: -110, spreadHome: homeSpread, spreadHomeOdds: -110, total: totalLine, overOdds: -110, underOdds: -110, mlAway, mlHome },
          FD: { spreadAway: awaySpread, spreadAwayOdds: -108, spreadHome: homeSpread, spreadHomeOdds: -112, total: totalLine, overOdds: -108, underOdds: -112, mlAway: mlAway > 0 ? mlAway + 3 : mlAway - 3, mlHome: mlHome > 0 ? mlHome + 3 : mlHome - 3 },
          MGM: { spreadAway: awaySpread, spreadAwayOdds: -112, spreadHome: homeSpread, spreadHomeOdds: -108, total: totalLine, overOdds: -112, underOdds: -108, mlAway: mlAway > 0 ? mlAway - 2 : mlAway + 2, mlHome: mlHome > 0 ? mlHome - 2 : mlHome + 2 },
        },
      },
      isSample: false,
    };
  } catch (_e) {
    return null;
  }
}

async function hydrateCoreOddsForUpcoming(games) {
  const targets = games.filter(g => !g.isSample && (g.state === 'in' || g.state === 'pre') && !g.odds.hasLiveBookOdds).slice(0, 42);
  if (targets.length === 0) return;
  await Promise.all(targets.map(async (g) => {
    const coreBase = ESPN_ENDPOINTS[g.sport]?.coreOdds;
    if (!coreBase) return;
    const url = `${coreBase}/${g.id}/competitions/${g.id}/odds`;
    const res = await safeFetchJson(url, 4500);
    if (res.ok && Array.isArray(res.data?.items) && res.data.items.length > 0) {
      const item = res.data.items.find(it => it.spread !== undefined || it.overUnder !== undefined || it.details) || res.data.items[0];
      const totalLine = parseFloat(item.overUnder);
      const resolvedSpd = resolveHomeSpread(item.spread, item.details, g.home.abbr, g.away.abbr);
      if (!isNaN(totalLine) && totalLine > 0) g.odds.total = totalLine;
      if (resolvedSpd !== null) g.odds.spread = resolvedSpd;
      if ((!isNaN(totalLine) && totalLine > 0) || resolvedSpd !== null) {
        g.odds.hasLiveBookOdds = true;
      }
      const mlHome = item.homeTeamOdds?.moneyLine ?? g.odds.books.DK.mlHome;
      const mlAway = item.awayTeamOdds?.moneyLine ?? g.odds.books.DK.mlAway;
      const hSpd = g.odds.spread;
      const aSpd = -hSpd;
      const tot = g.odds.total;
      g.odds.books.DK = { spreadAway: aSpd, spreadAwayOdds: -110, spreadHome: hSpd, spreadHomeOdds: -110, total: tot, overOdds: -110, underOdds: -110, mlAway, mlHome };
      g.odds.books.FD = { spreadAway: aSpd, spreadAwayOdds: -108, spreadHome: hSpd, spreadHomeOdds: -112, total: tot, overOdds: -108, underOdds: -112, mlAway: mlAway > 0 ? mlAway + 4 : mlAway - 4, mlHome: mlHome > 0 ? mlHome + 4 : mlHome - 4 };
      g.odds.books.MGM = { spreadAway: aSpd, spreadAwayOdds: -112, spreadHome: hSpd, spreadHomeOdds: -108, total: tot, overOdds: -112, underOdds: -108, mlAway: mlAway > 0 ? mlAway - 2 : mlAway + 2, mlHome: mlHome > 0 ? mlHome - 2 : mlHome + 2 };
    }
  }));
}

async function fetchAllSportsNews(bypassCache = false) {
  const results = await Promise.all(
    LEAGUES.map(sport => safeFetchJson(ESPN_ENDPOINTS[sport].news, 5500, bypassCache).then(res => ({ sport, res })))
  );
  let articles = [];
  for (const item of results) {
    if (item.res.ok && Array.isArray(item.res.data?.articles)) {
      for (const a of item.res.data.articles.slice(0, 7)) {
        const img = a.images?.[0]?.url || '';
        const url = a.links?.web?.href || `https://www.espn.com/${item.sport.toLowerCase()}/`;
        articles.push({
          id: String(a.id || `${item.sport}-${articles.length}`),
          sport: item.sport,
          headline: a.headline || 'Breaking Update',
          description: a.description || '',
          published: a.published || new Date().toISOString(),
          byline: a.byline || 'ESPN Wire',
          image: img,
          url,
        });
      }
    }
  }

  if (articles.length === 0) {
    const nowIso = new Date().toISOString();
    articles = [
      { id: 'news-1', sport: 'NBA', headline: 'Knicks lean on Madison Square Garden defense and Brunson control against Atlantic rivals', description: 'New York holds one of the league top home net ratings as Eastern Conference seeding heats up.', published: nowIso, byline: 'ESPN NBA Wire', image: '', url: 'https://www.espn.com/nba/' },
      { id: 'news-2', sport: 'NHL', headline: 'Devils ride four-game surge behind Jack Hughes and top-ranked power play', description: 'New Jersey continues to pace the Metropolitan Division in high-danger scoring chances at Prudential Center.', published: nowIso, byline: 'ESPN NHL Wire', image: '', url: 'https://www.espn.com/nhl/' },
      { id: 'news-3', sport: 'NFL', headline: 'MetLife wind forecast prompts ground-heavy adjustments for divisional matchups', description: 'Gusts approaching 20 mph put running backs and short-area targets at the center of the game plan.', published: nowIso, byline: 'ESPN NFL Nation', image: '', url: 'https://www.espn.com/nfl/' },
      { id: 'news-4', sport: 'NCAAF', headline: 'Playoff committee evaluates Big Ten and SEC resumes ahead of championship weekend', description: 'Top-ranked contenders headline conference title clashes with first-round byes on the line.', published: nowIso, byline: 'ESPN College Football', image: '', url: 'https://www.espn.com/college-football/' },
    ];
  }

  articles.sort((a, b) => new Date(b.published) - new Date(a.published));
  appState.newsArticles = articles;
  renderNewsView();
}

async function fetchScoreboardDates(dates, forceRefresh) {
  const promises = [];
  for (const sport of LEAGUES) {
    for (const d of dates) {
      const base = ESPN_ENDPOINTS[sport].scoreboard;
      const sep = base.includes('?') ? '&' : '?';
      const url = `${base}${sep}dates=${d.ymd}`;
      promises.push(safeFetchJson(url, 6000, forceRefresh).then(res => ({ sport, bucket: d.bucket, res })));
    }
  }
  const results = await Promise.all(promises);
  const parsedList = [];
  for (const item of results) {
    if (item.res.ok && Array.isArray(item.res.data?.events)) {
      for (const ev of item.res.data.events) {
        const parsed = parseEspnEvent(ev, item.sport, item.bucket);
        if (parsed) parsedList.push(parsed);
      }
    }
  }
  return parsedList;
}

function finalizeGamesList(rawGames) {
  let combined = [...rawGames];
  if (combined.length === 0) {
    combined = buildSampleSlate();
  } else if (!appState.prefs.strictLiveOnly) {
    combined = ensureFavoriteSpotlightCoverage(combined);
  }

  const withDates = combined.map(g => ({ ...g, localDate: getGameLocalIsoDate(g) }));
  const evaluated = withDates.map(g => evaluateExpertMatchupEdge(g, withDates));

  const stateOrder = { in: 0, pre: 1, post: 2 };
  evaluated.sort((a, b) => {
    if (stateOrder[a.state] !== stateOrder[b.state]) {
      return stateOrder[a.state] - stateOrder[b.state];
    }
    return new Date(a.startTime) - new Date(b.startTime);
  });
  return evaluated;
}

function rebuildGamesForActiveUser() {
  if (appState.isInitialLoading) return;
  appState.games = finalizeGamesList(appState.rawFetchedGames || []);
}

async function syncAllData(forceRefresh = false) {
  const syncIcon = document.getElementById('syncIcon');
  if (syncIcon) syncIcon.classList.add('animate-spin');

  // Wave 1: Standings + Yesterday/Today/Tomorrow scoreboards for fast ESPN-like paint
  await Promise.all(
    LEAGUES.map(async (s) => {
      const res = await safeFetchJson(ESPN_ENDPOINTS[s].standings, 5500, forceRefresh);
      if (res.ok) {
        const parsed = parseEspnStandings(res.data, s);
        Object.assign(appState.standingsMap, parsed.map);
        if (parsed.divisions.length > 0) {
          appState.standingsTables[s] = parsed.divisions;
        }
      }
    })
  );

  const wave1Dates = [
    { bucket: 'yesterday', ymd: formatYYYYMMDD(-1) },
    { bucket: 'today', ymd: formatYYYYMMDD(0) },
    { bucket: 'tomorrow', ymd: formatYYYYMMDD(1) },
  ];
  const wave1Games = await fetchScoreboardDates(wave1Dates, forceRefresh);
  const seenIds = new Set();
  const dedupedWave1 = [];
  for (const g of wave1Games) {
    if (!seenIds.has(g.id)) {
      seenIds.add(g.id);
      dedupedWave1.push(g);
    }
  }

  await hydrateCoreOddsForUpcoming(dedupedWave1);
  appState.isInitialLoading = false;
  appState.rawFetchedGames = dedupedWave1;
  appState.games = finalizeGamesList(dedupedWave1);
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const syncEl = document.getElementById('lastSyncText');
  if (syncEl) syncEl.textContent = nowStr;

  renderAll();
  scheduleLivePolling();

  // Wave 2: Days +2..+6 + News + Teams Directory in background
  const wave2Dates = [2, 3, 4, 5, 6].map(offset => ({ bucket: 'upcoming', ymd: formatYYYYMMDD(offset) }));
  Promise.all([
    fetchScoreboardDates(wave2Dates, forceRefresh),
    fetchAllSportsNews(forceRefresh),
    fetchLeagueTeamsDirectory(),
  ]).then(async ([wave2Games]) => {
    const merged = [...dedupedWave1];
    for (const g of wave2Games) {
      if (!seenIds.has(g.id)) {
        seenIds.add(g.id);
        merged.push(g);
      }
    }
    await hydrateCoreOddsForUpcoming(merged);
    appState.rawFetchedGames = merged;
    appState.games = finalizeGamesList(merged);
    if (syncIcon) syncIcon.classList.remove('animate-spin');
    renderAll();
    if (forceRefresh) showToast('Scores, standings, and matchup edges synced');
  }).catch(() => {
    if (syncIcon) syncIcon.classList.remove('animate-spin');
  });
}

function scheduleLivePolling() {
  if (appState.livePollTimer) clearInterval(appState.livePollTimer);
  const hasLive = appState.games.some(g => g.state === 'in' && !g.isSample);
  if (!hasLive) return;
  appState.livePollTimer = setInterval(async () => {
    const todayRes = await fetchScoreboardDates([{ bucket: 'today', ymd: formatYYYYMMDD(0) }], true);
    if (todayRes.length === 0) return;
    const updatedMap = new Map(todayRes.map(g => [g.id, g]));
    const baseRaw = appState.rawFetchedGames.length > 0 ? appState.rawFetchedGames : appState.games.filter(g => !g.isSample);
    const nextRaw = baseRaw.map(g => updatedMap.get(g.id) || g);
    appState.rawFetchedGames = nextRaw;
    appState.games = finalizeGamesList(nextRaw);
    const syncEl = document.getElementById('lastSyncText');
    if (syncEl) syncEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    renderAll();
    if (appState.activeGameCenterId) {
      await hydrateGameDetails(appState.activeGameCenterId, true);
    }
  }, 45000);
}

async function hydrateGameDetails(gameId, bypassCache = false) {
  const game = appState.games.find(g => g.id === gameId);
  if (!game || game.isSample) return;
  const endpoint = ESPN_ENDPOINTS[game.sport]?.summary;
  if (!endpoint) return;

  const res = await safeFetchJson(`${endpoint}?event=${gameId}`, 6000, bypassCache);
  if (!res.ok || !res.data) return;

  const data = res.data;

  // Real ESPN Win Probability Series
  if (Array.isArray(data.winprobability) && data.winprobability.length > 0) {
    game.winProbabilitySeries = data.winprobability
      .filter((_, idx, arr) => arr.length <= 24 || idx % Math.ceil(arr.length / 24) === 0 || idx === arr.length - 1)
      .map((wp, idx) => ({
        label: `#${idx + 1}`,
        homeProb: Math.round((wp.homeWinPercentage || 0.5) * 100),
      }));
  }

  // Real ESPN Matchup Predictor
  if (data.predictor?.homeTeam?.gameProjection) {
    game.espnPredictorHome = Math.round(parseFloat(data.predictor.homeTeam.gameProjection));
  }

  // Scoring Plays
  if (Array.isArray(data.scoringPlays) && data.scoringPlays.length > 0) {
    game.scoringPlays = data.scoringPlays.map(sp => ({
      period: sp.period?.displayValue || sp.clock?.displayValue ? `${sp.period?.displayValue || ''} ${sp.clock?.displayValue || ''}`.trim() : 'Score',
      team: sp.team?.abbreviation || '',
      text: sp.text || sp.type?.text || 'Scoring play',
      awayScore: sp.awayScore ?? '-',
      homeScore: sp.homeScore ?? '-',
    }));
  }

  // Play-by-Play (Drives or Plays)
  const playsOut = [];
  if (Array.isArray(data.drives?.previous) || data.drives?.current) {
    const allDrives = [...(data.drives.previous || [])];
    if (data.drives.current) allDrives.push(data.drives.current);
    for (const drv of allDrives.slice(-3).reverse()) {
      const drvTeam = drv.team?.abbreviation || '';
      for (const pl of (drv.plays || []).slice(-6).reverse()) {
        playsOut.push({
          period: `${pl.period?.displayValue || ''} ${pl.clock?.displayValue || ''}`.trim(),
          team: drvTeam,
          text: pl.text || 'Play',
        });
      }
    }
  } else if (Array.isArray(data.plays) && data.plays.length > 0) {
    for (const pl of data.plays.slice(-15).reverse()) {
      playsOut.push({
        period: `${pl.period?.displayValue || ''} ${pl.clock?.displayValue || ''}`.trim(),
        team: pl.team?.abbreviation || '',
        text: pl.text || pl.type?.text || 'Play',
      });
    }
  }
  if (playsOut.length > 0) game.recentPlays = playsOut.slice(0, 14);

  // Team Stats Comparison
  if (data.boxscore?.teams?.length === 2) {
    const t0 = data.boxscore.teams[0];
    const t1 = data.boxscore.teams[1];
    const awayTeamBox = teamAbbrMatches(t0.team?.abbreviation, game.away.abbr) ? t0 : t1;
    const homeTeamBox = teamAbbrMatches(t0.team?.abbreviation, game.home.abbr) ? t0 : t1;
    const stats = [];
    for (const st of (awayTeamBox.statistics || []).slice(0, 10)) {
      const matchHome = (homeTeamBox.statistics || []).find(h => h.name === st.name);
      stats.push({
        label: st.label || st.name,
        away: st.displayValue || '0',
        home: matchHome?.displayValue || '0',
      });
    }
    if (stats.length > 0) game.teamStats = stats;
  }

  // Full Multi-Category Player Box Scores
  if (Array.isArray(data.boxscore?.players) && data.boxscore.players.length > 0) {
    const playerGroups = [];
    for (const teamBlock of data.boxscore.players) {
      const teamAbbr = teamBlock.team?.abbreviation || '';
      for (const statCat of (teamBlock.statistics || []).slice(0, 4)) {
        if (Array.isArray(statCat.athletes) && statCat.athletes.length > 0) {
          const labels = (statCat.labels || []).slice(0, 6);
          const rows = statCat.athletes.slice(0, 8).map(a => ({
            name: a.athlete?.shortName || a.athlete?.displayName || 'Player',
            pos: a.athlete?.position?.abbreviation || '',
            stats: (a.stats || []).slice(0, 6),
          }));
          playerGroups.push({
            teamAbbr,
            category: statCat.text || statCat.name || 'Players',
            labels,
            rows,
          });
        }
      }
    }
    if (playerGroups.length > 0) game.boxscorePlayers = playerGroups;
  }

  // Last 5 Games Form
  if (Array.isArray(data.lastFiveGames) && data.lastFiveGames.length > 0) {
    game.lastFiveGames = data.lastFiveGames.map(teamBlock => ({
      teamAbbr: teamBlock.team?.abbreviation || '',
      events: (teamBlock.events || []).slice(0, 5).map(ev => ({
        result: ev.gameResult || '',
        score: ev.score || '',
        oppAbbr: ev.opponent?.abbreviation || '',
        atVs: ev.atVs || '',
      })),
    }));
  }

  // Official Injuries
  if (Array.isArray(data.injuries)) {
    const injList = [];
    for (const teamInj of data.injuries) {
      const tAbbr = teamInj.team?.abbreviation || '';
      for (const item of (teamInj.injuries || [])) {
        const st = item.status || 'Questionable';
        if (['Out', 'Doubtful', 'Questionable', 'Day-To-Day'].includes(st)) {
          injList.push({
            team: tAbbr,
            player: item.athlete?.displayName || 'Player',
            pos: item.athlete?.position?.abbreviation || '',
            status: st,
            note: item.details?.type || item.longComment || '',
          });
        }
      }
    }
    if (injList.length > 0) game.injuries = injList;
  }

  // Weather
  if (data.gameInfo?.weather) {
    const gw = data.gameInfo.weather;
    game.weather = {
      temp: gw.temperature ?? game.weather.temp,
      wind: gw.windSpeed ?? game.weather.wind,
      precip: gw.precipitation ?? game.weather.precip,
      condition: gw.displayValue || game.weather.condition,
    };
  }

  // Pickcenter Odds
  if (Array.isArray(data.pickcenter) && data.pickcenter.length > 0) {
    const pc = data.pickcenter[0];
    const totalLine = parseFloat(pc.overUnder) || game.odds.total;
    const resolvedSpd = resolveHomeSpread(pc.spread, pc.details, game.home.abbr, game.away.abbr);
    const spreadVal = resolvedSpd !== null ? resolvedSpd : game.odds.spread;
    const mlHome = pc.homeTeamOdds?.moneyLine ?? game.odds.books.DK.mlHome;
    const mlAway = pc.awayTeamOdds?.moneyLine ?? game.odds.books.DK.mlAway;
    game.odds.total = totalLine;
    game.odds.spread = spreadVal;
    game.odds.hasLiveBookOdds = true;
    game.odds.books.DK = { spreadAway: -spreadVal, spreadAwayOdds: -110, spreadHome: spreadVal, spreadHomeOdds: -110, total: totalLine, overOdds: -110, underOdds: -110, mlAway, mlHome };
    game.odds.books.FD = { spreadAway: -spreadVal, spreadAwayOdds: -108, spreadHome: spreadVal, spreadHomeOdds: -112, total: totalLine, overOdds: -108, underOdds: -112, mlAway: mlAway > 0 ? mlAway + 4 : mlAway - 4, mlHome: mlHome > 0 ? mlHome + 4 : mlHome - 4 };
    game.odds.books.MGM = { spreadAway: -spreadVal, spreadAwayOdds: -112, spreadHome: spreadVal, spreadHomeOdds: -108, total: totalLine, overOdds: -112, underOdds: -108, mlAway: mlAway > 0 ? mlAway - 2 : mlAway + 2, mlHome: mlHome > 0 ? mlHome - 2 : mlHome + 2 };
  }

  evaluateExpertMatchupEdge(game, appState.games);

  if (appState.activeGameCenterId === gameId) {
    renderGameCenterHero(game);
    renderGameCenterBody(game);
  }
}

/****************************************************************************
 * 6. SPORTS EXPERT MATCHUP EDGE ENGINE (NON-SHARP ANALYST PERSPECTIVE)
 ****************************************************************************/
function formatOdds(odds) {
  if (odds === null || odds === undefined || isNaN(odds)) return '-110';
  return odds > 0 ? `+${odds}` : `${odds}`;
}

function formatSpread(val) {
  if (val === 0) return 'PK';
  return val > 0 ? `+${val}` : `${val}`;
}

function parseSplitWinPct(splitStr) {
  const m = String(splitStr || '').match(/(\d+)-(\d+)(?:-(\d+))?/);
  if (!m) return null;
  const w = parseInt(m[1], 10);
  const l = parseInt(m[2], 10);
  const t = m[3] ? parseInt(m[3], 10) : 0;
  const total = w + l + t;
  if (total < 3) return null;
  return { w, l, pct: w / total };
}

function detectRestMismatch(game, allGames) {
  if (!allGames || allGames.length === 0 || (game.sport !== 'NBA' && game.sport !== 'NHL' && game.sport !== 'NCAAM')) {
    return null;
  }
  const gameDate = new Date(game.localDate + 'T12:00:00');
  const prevDate = new Date(gameDate.getTime() - 24 * 3600 * 1000);
  const prevIso = toLocalIsoDate(prevDate);

  const playedYesterday = (teamAbbr) => allGames.some(
    g => g.id !== game.id &&
      g.sport === game.sport &&
      getGameLocalIsoDate(g) === prevIso &&
      (teamAbbrMatches(g.away.abbr, teamAbbr) || teamAbbrMatches(g.home.abbr, teamAbbr))
  );

  const awayB2B = playedYesterday(game.away.abbr);
  const homeB2B = playedYesterday(game.home.abbr);

  if (awayB2B && !homeB2B) {
    return {
      advantagedSide: 'home',
      note: `Rest advantage for ${game.home.shortName}: ${game.away.shortName} is playing on the second night of a back-to-back`,
    };
  }
  if (homeB2B && !awayB2B) {
    return {
      advantagedSide: 'away',
      note: `Rest advantage for ${game.away.shortName}: ${game.home.shortName} is on the second night of a back-to-back`,
    };
  }
  return null;
}

function deriveExpertPlayerSpotlights(game, projectedTotal) {
  const outInjured = new Set((game.injuries || []).filter(i => ['Out', 'Doubtful'].includes(i.status)).map(i => i.player.toLowerCase()));
  const spotlights = [];

  const pushSpotlight = (player, team, market, line, odds, fitLabel, reason) => {
    if (!player || outInjured.has(player.toLowerCase())) return;
    spotlights.push({ player, team, market, line, odds, fitLabel, reason });
  };

  const oppInj = (teamAbbr) => (game.injuries || []).find(i => !teamAbbrMatches(i.team, teamAbbr) && (i.status === 'Out' || i.status === 'Doubtful'));

  for (const l of (game.leaders || [])) {
    const match = l.player.match(/^(.+?)\s*\(([A-Z0-9]+)\)/);
    const pName = match ? match[1].trim() : l.player;
    const pTeam = match ? match[2].trim() : game.home.abbr;
    const numMatch = (l.stat || '').match(/(\d+(\.\d+)?)/);
    const val = numMatch ? parseFloat(numMatch[1]) : 0;
    const oppMissing = oppInj(pTeam);

    if (game.sport === 'NFL' || game.sport === 'NCAAF') {
      if (l.cat.toUpperCase().includes('PASS')) {
        const line = val > 80 ? +(Math.round(val * 0.92) + 0.5) : 234.5;
        const reason = oppMissing
          ? `${oppMissing.team} is missing ${oppMissing.pos} ${oppMissing.player} (${oppMissing.status}), opening coverage seams for ${pName}.`
          : `Strong passing matchup against a defense allowing ${(pTeam === game.home.abbr ? game.away.papg : game.home.papg).toFixed(1)} PPG.`;
        pushSpotlight(pName, pTeam, 'Passing Yards', line, -110, 'Matchup Fit', reason);
      } else if (l.cat.toUpperCase().includes('RUSH')) {
        const line = val > 25 ? +(Math.round(val * 0.88) + 0.5) : 64.5;
        const reason = !game.isIndoor && game.weather.wind >= 14
          ? `${game.weather.wind} mph winds favor leaning on the ground game and steady touches for ${pName}.`
          : `Lead backfield workload (${l.stat}) with a clean rushing matchup.`;
        pushSpotlight(pName, pTeam, 'Rushing Yards', line, -108, 'Game-Plan Fit', reason);
      } else if (l.cat.toUpperCase().includes('REC')) {
        const line = val > 25 ? +(Math.round(val * 0.86) + 0.5) : 68.5;
        const reason = oppMissing && ['CB', 'S', 'DB'].includes(oppMissing.pos)
          ? `Secondary mismatch with ${oppMissing.player} (${oppMissing.status}) out — primary target share favors ${pName}.`
          : `Top pass-catching option (${l.stat}) in a ${game.odds.total}-point total environment.`;
        pushSpotlight(pName, pTeam, 'Receiving Yards', line, +100, 'Target Matchup', reason);
      }
    } else if (game.sport === 'NBA' || game.sport === 'NCAAM') {
      const oppPapg = pTeam === game.home.abbr ? game.away.papg : game.home.papg;
      const line = val >= 15 ? +(Math.round(val * 0.9) + 0.5) : 18.5;
      const reason = oppMissing
        ? `${oppMissing.team} missing ${oppMissing.player} (${oppMissing.pos}) weakens perimeter/paint defense against ${pName}'s usage.`
        : `Faces a defense surrendering ${oppPapg.toFixed(1)} PPG in a ${projectedTotal.toFixed(0)}-point projected pace.`;
      pushSpotlight(pName, pTeam, 'Points', line, -112, 'Usage Matchup', reason);
    } else if (game.sport === 'NHL') {
      pushSpotlight(pName, pTeam, 'Shots on Goal', 3.5, -118, 'Shot Volume', `Top power-play unit and steady top-six ice time (${l.stat}).`);
    } else if (game.sport === 'MLB') {
      if (l.cat.toUpperCase().includes('K') || l.cat.toUpperCase().includes('W')) {
        pushSpotlight(pName, pTeam, 'Pitcher Strikeouts', 5.5, -115, 'Pitching Matchup', `Missing bats effectively (${l.stat}) in this lineup spot.`);
      } else {
        pushSpotlight(pName, pTeam, 'Total Bases', 1.5, +110, 'Hitter Matchup', `Middle-of-the-order power threat (${l.stat}).`);
      }
    }
  }

  return spotlights.slice(0, 3);
}

function evaluateExpertMatchupEdge(game, allGames = []) {
  const { home, away, sport, weather, isIndoor, odds, state } = game;
  const sideReasons = [];
  const totalReasons = [];

  const homeNet = home.ppg - home.papg;
  const awayNet = away.ppg - away.papg;
  const netDiff = homeNet - awayNet; // positive favors home

  const hfa = sport === 'NBA' || sport === 'NCAAM' ? 2.4 : sport === 'NCAAF' ? 2.8 : sport === 'NFL' ? 1.8 : sport === 'EPL' ? 0.3 : 0.22;

  // 1. Offense vs Defense Matchup
  const awayOffVsHomeDef = away.ppg - home.papg;
  const homeOffVsAwayDef = home.ppg - away.papg;
  const mismatchThreshold = sport === 'NBA' ? 4.5 : sport === 'NCAAM' ? 4.0 : sport === 'NFL' || sport === 'NCAAF' ? 3.2 : 0.4;

  if (homeOffVsAwayDef >= mismatchThreshold) {
    sideReasons.push({
      tag: 'Offense vs. Defense',
      side: 'home',
      text: `${home.shortName} scores ${home.ppg.toFixed(1)} per game against ${away.shortName}'s defense allowing ${away.papg.toFixed(1)}.`,
    });
  }
  if (awayOffVsHomeDef >= mismatchThreshold) {
    sideReasons.push({
      tag: 'Offense vs. Defense',
      side: 'away',
      text: `${away.shortName} averages ${away.ppg.toFixed(1)} per game vs. a ${home.shortName} defense giving up ${home.papg.toFixed(1)}.`,
    });
  }
  if (Math.abs(netDiff) >= (sport === 'NBA' ? 5.0 : sport === 'NFL' || sport === 'NCAAF' ? 4.0 : 0.6)) {
    const better = netDiff > 0 ? home : away;
    const margin = netDiff > 0 ? homeNet : awayNet;
    sideReasons.push({
      tag: 'Scoring Margin',
      side: netDiff > 0 ? 'home' : 'away',
      text: `${better.shortName} carries a ${margin >= 0 ? '+' : ''}${margin.toFixed(1)} per-game scoring differential on the season.`,
    });
  }

  // 2. Rest / Back-to-Back Fatigue
  let restAdj = 0;
  const restInfo = detectRestMismatch(game, allGames);
  if (restInfo) {
    restAdj = restInfo.advantagedSide === 'home' ? (sport === 'NBA' ? 3.2 : 0.35) : (sport === 'NBA' ? -3.2 : -0.35);
    sideReasons.push({
      tag: 'Schedule & Rest',
      side: restInfo.advantagedSide,
      text: restInfo.note,
    });
  }

  // 3. Home / Road Splits & Streaks
  let formAdj = 0;
  const homeSplit = parseSplitWinPct(home.homeRoadSplit);
  const awaySplit = parseSplitWinPct(away.homeRoadSplit);
  if (homeSplit && awaySplit && (homeSplit.pct - awaySplit.pct) >= 0.25) {
    formAdj += sport === 'NBA' ? 1.8 : sport === 'NFL' ? 1.0 : 0.15;
    sideReasons.push({
      tag: 'Venue Split',
      side: 'home',
      text: `${home.shortName} is ${home.homeRoadSplit} while ${away.shortName} is ${away.homeRoadSplit}.`,
    });
  } else if (homeSplit && awaySplit && (awaySplit.pct - homeSplit.pct) >= 0.25) {
    formAdj -= sport === 'NBA' ? 1.8 : sport === 'NFL' ? 1.0 : 0.15;
    sideReasons.push({
      tag: 'Venue Split',
      side: 'away',
      text: `${away.shortName} travels well (${away.homeRoadSplit}) against ${home.shortName}'s ${home.homeRoadSplit} mark.`,
    });
  }

  const hStreak = home.streak?.startsWith('W') ? parseInt(home.streak.slice(1), 10) : 0;
  const aStreak = away.streak?.startsWith('W') ? parseInt(away.streak.slice(1), 10) : 0;
  if (hStreak >= 3) {
    formAdj += sport === 'NHL' || sport === 'MLB' ? 0.12 : 1.0;
    sideReasons.push({ tag: 'Current Form', side: 'home', text: `${home.shortName} enters in strong form on a ${home.streak} streak.` });
  }
  if (aStreak >= 3) {
    formAdj -= sport === 'NHL' || sport === 'MLB' ? 0.12 : 1.0;
    sideReasons.push({ tag: 'Current Form', side: 'away', text: `${away.shortName} arrives carrying momentum (${away.streak}).` });
  }

  // 4. Key Injury Mismatches
  let injAdj = 0;
  const highImpactPos = new Set(['QB', 'RB', 'WR', 'CB', 'OT', 'LT', 'DE', 'PG', 'SG', 'SF', 'PF', 'C', 'G', 'SP']);
  const outList = (game.injuries || []).filter(i => i.status === 'Out' || i.status === 'Doubtful');
  for (const inj of outList.slice(0, 3)) {
    const onHome = teamAbbrMatches(inj.team, home.abbr);
    const weight = highImpactPos.has(inj.pos) ? (sport === 'NBA' ? 2.2 : sport === 'NFL' || sport === 'NCAAF' ? 1.6 : 0.25) : 0.7;
    injAdj += onHome ? -weight : weight;
    sideReasons.push({
      tag: 'Injury Impact',
      side: onHome ? 'away' : 'home',
      text: `${inj.team} is without ${inj.pos ? inj.pos + ' ' : ''}${inj.player} (${inj.status}${inj.note ? ' · ' + inj.note : ''}), testing depth against ${onHome ? away.shortName : home.shortName}.`,
    });
  }

  // 5. Weather & Playing Conditions (Totals & Run/Pass script)
  let weatherTotalAdj = 0;
  if (!isIndoor && (sport === 'NFL' || sport === 'NCAAF' || sport === 'MLB')) {
    if (weather.wind >= 14) {
      weatherTotalAdj -= sport === 'MLB' ? 0.65 : 3.2;
      totalReasons.push({
        tag: 'Weather & Wind',
        text: `${weather.wind} mph winds at ${game.venue.split('·')[0].trim()} disrupt deep passing and kicking accuracy, favoring a slower ground-based script.`,
      });
    }
    if (weather.precip >= 40) {
      weatherTotalAdj -= sport === 'MLB' ? 0.4 : 2.0;
      totalReasons.push({
        tag: 'Field Conditions',
        text: `${weather.precip}% precipitation chance slows tempo and increases ball-security focus.`,
      });
    }
  }

  // 6. Projected Margin & Total Calculation
  const projectedHomeMargin = (netDiff * 0.75) + hfa + restAdj + formAdj + injAdj;
  const spreadEdgePts = projectedHomeMargin + odds.spread;
  const sidePickTeam = spreadEdgePts >= 0 ? home : away;
  const sideLineVal = spreadEdgePts >= 0 ? odds.spread : -odds.spread;
  const sidePickLabel = `${sidePickTeam.abbr} ${formatSpread(sideLineVal)}`;

  const expectedTotalRaw = ((home.ppg + away.papg) / 2) + ((away.ppg + home.papg) / 2);
  const projectedTotal = expectedTotalRaw + weatherTotalAdj;
  const totalDiff = projectedTotal - odds.total;
  const ouDirection = totalDiff >= 0 ? 'OVER' : 'UNDER';
  const ouPickLabel = `${ouDirection} ${odds.total}`;

  const totalThreshold = sport === 'NBA' ? 4.0 : sport === 'NCAAM' ? 3.5 : sport === 'NFL' || sport === 'NCAAF' ? 2.5 : 0.35;
  if (Math.abs(totalDiff) >= totalThreshold) {
    totalReasons.unshift({
      tag: 'Pace & Scoring',
      text: `Combined season scoring profiles average ${projectedTotal.toFixed(1)} points vs. the ${odds.total} total — ${ouDirection === 'OVER' ? 'both offenses hold clear scoring lanes' : 'defenses and pace point below the number'}.`,
    });
  } else {
    totalReasons.push({
      tag: 'Scoring Baseline',
      text: `Season averages align near ${projectedTotal.toFixed(1)} total points against the ${odds.total} line.`,
    });
  }

  // Score Strength Tiers in plain expert language (no sharp/EV scores)
  const sideScale = sport === 'NHL' || sport === 'MLB' || sport === 'EPL' ? 12 : sport === 'NBA' || sport === 'NCAAM' ? 2.4 : 3.0;
  const sideStrengthScore = Math.abs(spreadEdgePts) * sideScale + sideReasons.filter(r => r.side === (spreadEdgePts >= 0 ? 'home' : 'away')).length * 3;
  const totalScale = sport === 'NHL' || sport === 'MLB' || sport === 'EPL' ? 14 : sport === 'NBA' || sport === 'NCAAM' ? 2.6 : 3.2;
  const totalStrengthScore = Math.abs(totalDiff) * totalScale + (weatherTotalAdj < 0 && ouDirection === 'UNDER' ? 7 : 0);

  const classifyStrength = (score) => {
    if (score >= 16) return 'Strong Edge';
    if (score >= 9) return 'Solid Lean';
    return 'Slight Lean';
  };

  const sideStrength = classifyStrength(sideStrengthScore);
  const totalStrength = classifyStrength(totalStrengthScore);
  const pickSideTeamSide = spreadEdgePts >= 0 ? 'home' : 'away';

  // Prioritize reasons matching the recommended side
  const matchingSideReasons = sideReasons.filter(r => r.side === pickSideTeamSide);
  const fallbackSideReasons = matchingSideReasons.length > 0 ? matchingSideReasons : sideReasons;

  const isTotalBest = totalStrengthScore > sideStrengthScore && (totalStrength !== 'Slight Lean' || weatherTotalAdj <= -2.0);
  const bestPick = isTotalBest ? ouPickLabel : sidePickLabel;
  const bestMarket = isTotalBest ? 'Total' : 'Spread';
  const bestStrength = isTotalBest ? totalStrength : sideStrength;
  const bestScore = Math.max(sideStrengthScore, totalStrengthScore);
  const bestReasons = isTotalBest ? totalReasons : (fallbackSideReasons.length ? fallbackSideReasons : [{ tag: 'Matchup Profile', text: `${sidePickTeam.shortName} holds the more balanced two-way profile in this spot.` }]);

  // Live / Pre-game Win Probability
  let liveBonus = 0;
  if (state === 'in') {
    const diff = home.score - away.score;
    const mult = sport === 'NHL' || sport === 'MLB' || sport === 'EPL' ? 0.85 : sport === 'NBA' || sport === 'NCAAM' ? 0.16 : 0.25;
    liveBonus = diff * mult;
  } else if (state === 'post') {
    liveBonus = home.score > away.score ? 25 : -25;
  }
  const winScale = sport === 'NHL' || sport === 'MLB' || sport === 'EPL' ? 22 : sport === 'NBA' || sport === 'NCAAM' ? 2.8 : 3.6;
  const homeWinProb = state === 'post'
    ? (home.score > away.score ? 100 : home.score < away.score ? 0 : 50)
    : game.espnPredictorHome && state === 'pre'
      ? game.espnPredictorHome
      : Math.round(Math.min(93, Math.max(7, 50 + (projectedHomeMargin + liveBonus) * winScale)));
  const awayWinProb = 100 - homeWinProb;

  const hasNotableEdge = bestStrength === 'Strong Edge' || bestStrength === 'Solid Lean';

  game.model = {
    homeWinProb,
    awayWinProb,
    sidePickLabel,
    sidePickTeam: sidePickTeam.abbr,
    sideStrength,
    sideReasons: fallbackSideReasons,
    ouPickLabel,
    ouDirection,
    ouStrength: totalStrength,
    totalReasons,
    projectedTotal: +projectedTotal.toFixed(1),
    bestPick,
    bestMarket,
    bestStrength,
    bestScore,
    bestHeadline: bestReasons[0]?.text || `${bestPick} backed by season matchup splits.`,
    bestReasons: bestReasons.slice(0, 4),
    isRecommendedPlay: hasNotableEdge,
    playerSpotlights: deriveExpertPlayerSpotlights(game, projectedTotal),
  };

  return game;
}

/****************************************************************************
 * 7. RENDERING: TICKER, DATE STRIP, SCOREBOARD, EDGES, STANDINGS & NEWS
 ****************************************************************************/
function isFavoriteGame(game) {
  return appState.prefs.favorites.some(
    f => f.sport === game.sport && (teamAbbrMatches(f.abbr, game.away.abbr) || teamAbbrMatches(f.abbr, game.home.abbr))
  );
}

function getPinnedFavoriteMatchups() {
  const matchups = [];
  for (const fav of appState.prefs.favorites) {
    const teamGames = appState.games.filter(
      g => g.sport === fav.sport && (teamAbbrMatches(g.away.abbr, fav.abbr) || teamAbbrMatches(g.home.abbr, fav.abbr))
    );
    if (teamGames.length === 0) continue;
    const liveGame = teamGames.find(g => g.state === 'in');
    const upcomingGames = teamGames.filter(g => g.state === 'pre').sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
    const finalGames = teamGames.filter(g => g.state === 'post').sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
    const chosen = liveGame || upcomingGames[0] || finalGames[0];
    if (chosen) matchups.push({ fav, game: chosen });
  }
  return matchups;
}

function renderAll() {
  renderLiveTicker();
  renderDateStrip();
  renderScoreboard();
  if (appState.activeMainView === 'edges') renderEdgesView();
  if (appState.activeMainView === 'standings') renderStandingsView();
  if (appState.activeMainView === 'news') renderNewsView();
  if (appState.activeMainView === 'record') renderRecordView();
}

function renderLiveTicker() {
  const bar = document.getElementById('liveTickerBar');
  const itemsEl = document.getElementById('liveTickerItems');
  if (!bar || !itemsEl) return;

  const liveGames = appState.games.filter(g => g.state === 'in');
  if (liveGames.length === 0) {
    bar.classList.add('hidden');
    return;
  }

  bar.classList.remove('hidden');
  itemsEl.innerHTML = liveGames.slice(0, 12).map(g => `
    <button onclick="openGameCenter('${g.id}')" class="px-3 py-1 rounded-md bg-[#101520] hover:bg-[#171f30] border border-[#1e2738] flex items-center gap-2.5 text-xs shrink-0 whitespace-nowrap transition">
      <span class="text-[10px] font-bold text-slate-400">${g.sport}</span>
      <span class="font-bold text-white tabular-nums">${g.away.abbr} ${g.away.score} - ${g.home.abbr} ${g.home.score}</span>
      <span class="text-[10px] font-mono text-rose-400 font-semibold">${escapeHtml(g.statusText)}</span>
    </button>
  `).join('');
}

function renderDateStrip() {
  const container = document.getElementById('dateStripContainer');
  if (!container) return;

  const todayIso = formatLocalIsoOffset(0);
  const yestIso = formatLocalIsoOffset(-1);
  const tmrwIso = formatLocalIsoOffset(1);

  const sportFiltered = appState.games.filter(g => {
    if (appState.sportFilter === 'MY_TEAMS') return isFavoriteGame(g);
    if (appState.sportFilter === 'LIVE') return g.state === 'in';
    if (appState.sportFilter !== 'ALL') return g.sport === appState.sportFilter;
    return true;
  });

  const countByDate = {};
  for (const g of sportFiltered) {
    const dKey = getGameLocalIsoDate(g);
    countByDate[dKey] = (countByDate[dKey] || 0) + 1;
  }

  const dayChips = [];
  for (let offset = -1; offset <= 6; offset++) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const iso = toLocalIsoDate(d);
    const count = countByDate[iso] || 0;

    let topLabel = d.toLocaleDateString([], { weekday: 'short' }).toUpperCase();
    const subLabel = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
    if (offset === -1) topLabel = 'YEST';
    if (offset === 0) topLabel = 'TODAY';
    if (offset === 1) topLabel = 'TMRW';

    const isSelected =
      appState.dateFilter === iso ||
      (appState.dateFilter === 'yesterday' && iso === yestIso) ||
      (appState.dateFilter === 'today' && iso === todayIso) ||
      (appState.dateFilter === 'tomorrow' && iso === tmrwIso);

    dayChips.push(`
      <button onclick="setDateFilter('${iso}')" class="px-3 py-1.5 border-b-2 text-center transition shrink-0 whitespace-nowrap flex flex-col items-center leading-tight ${
        isSelected ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
      }">
        <span class="text-[10px] font-bold tracking-wider ${isSelected ? 'text-white' : offset === 0 ? 'text-emerald-400' : 'text-slate-500'}">${topLabel}</span>
        <span class="text-[11px] font-mono font-semibold tabular-nums mt-0.5">${subLabel}${count > 0 ? ` · ${count}` : ''}</span>
      </button>
    `);
  }

  const isAllSelected = appState.dateFilter === 'all';
  const pickerVal = /^\d{4}-\d{2}-\d{2}$/.test(appState.dateFilter) ? appState.dateFilter : todayIso;
  const isCustomDate = /^\d{4}-\d{2}-\d{2}$/.test(appState.dateFilter) &&
    ![-1, 0, 1, 2, 3, 4, 5, 6].some(o => formatLocalIsoOffset(o) === appState.dateFilter);

  container.innerHTML = `
    ${dayChips.join('')}
    <button onclick="setDateFilter('all')" class="px-3 py-1.5 border-b-2 text-xs font-bold transition shrink-0 whitespace-nowrap ${
      isAllSelected ? 'border-rose-500 text-white' : 'border-transparent text-slate-400 hover:text-white'
    }">
      All Dates
    </button>
    <label class="relative cursor-pointer ml-2 px-3 py-1.5 rounded-md text-xs font-semibold transition shrink-0 whitespace-nowrap flex items-center gap-1.5 ${
      isCustomDate ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-[#101520] text-slate-300 hover:text-white border border-[#1e2738]'
    }" title="Pick any calendar date">
      <span>${isCustomDate ? appState.dateFilter : 'Calendar'}</span>
      <input type="date" value="${pickerVal}" onchange="jumpToCalendarDate(this.value)" class="absolute inset-0 opacity-0 w-full h-full cursor-pointer" />
    </label>
  `;
}

function renderScoreboard() {
  const isCompact = appState.prefs.density === 'compact';
  const densityText = document.getElementById('densityBtnText');
  if (densityText) densityText.textContent = isCompact ? 'Edges: Off' : 'Edges: On';

  const loadingEl = document.getElementById('scoreboardLoadingState');
  if (loadingEl) {
    if (appState.isInitialLoading) {
      loadingEl.classList.remove('hidden');
      return;
    }
    loadingEl.classList.add('hidden');
  }

  const pinnedEntries = getPinnedFavoriteMatchups();
  const uniqueFavMap = new Map();
  for (const entry of pinnedEntries) {
    if (!uniqueFavMap.has(entry.game.id)) uniqueFavMap.set(entry.game.id, entry.game);
  }
  const favGames = Array.from(uniqueFavMap.values());
  const favSpotlightSection = document.getElementById('myTeamsSpotlightSection');
  const favGrid = document.getElementById('myTeamsGrid');
  const favMeta = document.getElementById('myTeamsCountMeta');
  if (favMeta) favMeta.textContent = `${favGames.length} ${favGames.length === 1 ? 'game' : 'games'}`;

  if (favGames.length > 0 && appState.sportFilter !== 'LIVE') {
    favSpotlightSection.classList.remove('hidden');
    favGrid.innerHTML = favGames.map(g => renderGameCard(g, true)).join('');
  } else {
    favSpotlightSection.classList.add('hidden');
  }

  let filtered = [...appState.games];

  if (appState.sportFilter === 'MY_TEAMS') {
    filtered = filtered.filter(isFavoriteGame);
  } else if (appState.sportFilter === 'LIVE') {
    filtered = filtered.filter(g => g.state === 'in');
  } else if (appState.sportFilter !== 'ALL') {
    filtered = filtered.filter(g => g.sport === appState.sportFilter);
  }

  if (appState.dateFilter !== 'all') {
    const targetIso =
      appState.dateFilter === 'yesterday' ? formatLocalIsoOffset(-1) :
      appState.dateFilter === 'today' ? formatLocalIsoOffset(0) :
      appState.dateFilter === 'tomorrow' ? formatLocalIsoOffset(1) :
      appState.dateFilter;
    filtered = filtered.filter(g => getGameLocalIsoDate(g) === targetIso);
  }

  if (appState.recOnly) {
    filtered = filtered.filter(g => g.model?.isRecommendedPlay);
  }
  if (appState.top25Only) {
    filtered = filtered.filter(g => g.away.rank !== null || g.home.rank !== null);
  }

  const container = document.getElementById('leagueSectionsContainer');
  const emptyEl = document.getElementById('emptySlateState');

  if (filtered.length === 0) {
    container.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  const orderedSports = getOrderedSports();
  const sectionsHtml = orderedSports.map(sport => {
    const leagueGames = filtered.filter(g => g.sport === sport);
    if (leagueGames.length === 0) return '';
    const meta = LEAGUE_META[sport];
    const liveInLeague = leagueGames.filter(g => g.state === 'in').length;
    return `
      <div class="space-y-3">
        <div class="flex items-baseline justify-between border-b border-[#1b2232] pb-2">
          <div class="flex items-baseline gap-2.5 text-sm">
            <h2 class="font-display text-xl font-bold tracking-wide text-white uppercase">${meta.title}</h2>
            <span class="text-xs text-slate-500 hidden sm:inline">${meta.subtitle}</span>
            <span class="text-xs font-mono text-slate-400 tabular-nums">${leagueGames.length}</span>
          </div>
          ${liveInLeague > 0 ? `<span class="text-xs font-mono font-bold text-rose-400 tabular-nums">${liveInLeague} LIVE</span>` : ''}
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          ${leagueGames.map(g => renderGameCard(g, false)).join('')}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = sectionsHtml;
}

function renderGameCard(game, isSpotlight = false) {
  const isCompact = appState.prefs.density === 'compact';
  const isFav = isFavoriteGame(game);
  const isLive = game.state === 'in';
  const isPost = game.state === 'post';
  const m = game.model;

  const borderClass = isLive
    ? 'border-rose-500/45'
    : isSpotlight || isFav
      ? 'border-amber-500/35'
      : 'border-[#1e2738]';

  const statusHtml = isLive
    ? `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-rose-400 uppercase"><span class="w-1.5 h-1.5 rounded-full bg-rose-500 live-dot"></span>${escapeHtml(game.statusText)}</span>`
    : isPost
      ? `<span class="text-xs font-bold text-slate-300 uppercase">${escapeHtml(game.statusText)}</span>`
      : `<span class="text-xs font-mono font-semibold text-slate-200 tabular-nums">${escapeHtml(game.statusText)}</span>`;

  const awayWon = isPost && game.away.score > game.home.score;
  const homeWon = isPost && game.home.score > game.away.score;
  const awayPoss = isLive && game.possessionTeamAbbr && teamAbbrMatches(game.possessionTeamAbbr, game.away.abbr);
  const homePoss = isLive && game.possessionTeamAbbr && teamAbbrMatches(game.possessionTeamAbbr, game.home.abbr);

  const awaySpreadStr = formatSpread(-game.odds.spread);
  const homeSpreadStr = formatSpread(game.odds.spread);
  const ouStr = `O/U ${game.odds.total}`;

  const footerNote = game.situation
    ? `<span class="truncate text-slate-300">${escapeHtml(game.situation)}</span>`
    : game.leaders.length > 0
      ? `<span class="truncate text-slate-400">${escapeHtml(game.leaders[0].cat)}: <strong class="text-slate-200">${escapeHtml(game.leaders[0].player)}</strong> (${escapeHtml(game.leaders[0].stat)})</span>`
      : `<span class="truncate text-slate-500">${escapeHtml(game.venue.split('·')[0].trim())}</span>`;

  const expertEdgeFooter = !isCompact ? `
    <div class="px-4 py-2.5 bg-[#0c1018] border-t border-[#182030] flex items-center justify-between gap-3 text-xs">
      <div class="min-w-0">
        <div class="flex items-center gap-2 text-[11px] font-semibold">
          <span class="${m.bestStrength === 'Strong Edge' ? 'text-emerald-400' : m.bestStrength === 'Solid Lean' ? 'text-amber-300' : 'text-slate-300'}">${m.bestStrength}</span>
          <span class="text-slate-600">·</span>
          <span class="font-mono font-bold text-white tabular-nums">${escapeHtml(m.bestPick)}</span>
        </div>
        <p class="text-[11px] text-slate-400 truncate mt-0.5">${escapeHtml(m.bestHeadline)}</p>
      </div>
      <button onclick="event.stopPropagation(); openLogPlayModal('${game.sport}', '${escapeAttr(game.away.abbr + ' @ ' + game.home.abbr)}', '${m.bestMarket}', '${escapeAttr(m.bestPick)}', 'ESPN BET', -110, '${escapeAttr(m.bestHeadline)}')" class="px-2.5 py-1 rounded bg-[#171f30] hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 font-bold text-[11px] transition shrink-0 whitespace-nowrap">
        Log
      </button>
    </div>
  ` : '';

  const metaParts = [
    isSpotlight ? game.sport : null,
    getWeatherLabel(game.weather, game.isIndoor),
    game.broadcast.split('·')[0].trim(),
  ].filter(Boolean);

  return `
    <div onclick="openGameCenter('${game.id}')" class="cursor-pointer score-card border ${borderClass} rounded-xl overflow-hidden flex flex-col justify-between">
      <!-- Top Status & Metadata Line (Zero-Pill) -->
      <div class="px-4 py-2 border-b border-[#182030] flex items-center justify-between gap-2 bg-[#0d121c]">
        <div class="flex items-center gap-2 min-w-0">${statusHtml}</div>
        <div class="text-[11px] font-mono text-slate-400 truncate">${escapeHtml(metaParts.join(' · '))}</div>
      </div>

      <!-- Team Matchup Rows -->
      <div class="px-4 py-3 space-y-2.5">
        <!-- Away -->
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            ${renderTeamLogo(game.sport, game.away, 'w-7 h-7')}
            <div class="min-w-0">
              <div class="flex items-baseline gap-1.5">
                ${game.away.rank ? `<span class="text-[11px] font-mono font-bold text-slate-400 tabular-nums">${game.away.rank}</span>` : ''}
                <span class="text-sm font-bold truncate ${awayWon ? 'text-white' : isPost ? 'text-slate-400' : 'text-white'}">${escapeHtml(game.away.shortName || game.away.name)}</span>
                ${awayPoss ? `<span class="text-[10px] font-mono font-bold text-amber-400" title="Possession">●</span>` : ''}
              </div>
              <div class="text-[11px] font-mono text-slate-500 tabular-nums">${escapeHtml(game.away.record)}${game.away.streak ? ` · ${escapeHtml(game.away.streak)}` : ''}</div>
            </div>
          </div>
          <div class="flex items-center gap-3 shrink-0">
            <span class="text-xs font-mono text-slate-400 tabular-nums w-14 text-right">${game.state === 'pre' ? awaySpreadStr : (game.odds.spread < 0 ? '' : awaySpreadStr)}</span>
            <span class="font-display font-extrabold text-2xl tabular-nums w-9 text-right leading-none ${awayWon || isLive ? 'text-white' : 'text-slate-400'}">${game.state === 'pre' ? '—' : game.away.score}</span>
          </div>
        </div>

        <!-- Home -->
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            ${renderTeamLogo(game.sport, game.home, 'w-7 h-7')}
            <div class="min-w-0">
              <div class="flex items-baseline gap-1.5">
                ${game.home.rank ? `<span class="text-[11px] font-mono font-bold text-slate-400 tabular-nums">${game.home.rank}</span>` : ''}
                <span class="text-sm font-bold truncate ${homeWon ? 'text-white' : isPost ? 'text-slate-400' : 'text-white'}">${escapeHtml(game.home.shortName || game.home.name)}</span>
                ${homePoss ? `<span class="text-[10px] font-mono font-bold text-amber-400" title="Possession">●</span>` : ''}
              </div>
              <div class="text-[11px] font-mono text-slate-500 tabular-nums">${escapeHtml(game.home.record)}${game.home.streak ? ` · ${escapeHtml(game.home.streak)}` : ''}</div>
            </div>
          </div>
          <div class="flex items-center gap-3 shrink-0">
            <span class="text-xs font-mono text-slate-400 tabular-nums w-14 text-right">${game.state === 'pre' ? ouStr : (game.odds.spread <= 0 ? homeSpreadStr : ouStr)}</span>
            <span class="font-display font-extrabold text-2xl tabular-nums w-9 text-right leading-none ${homeWon || isLive ? 'text-white' : 'text-slate-400'}">${game.state === 'pre' ? '—' : game.home.score}</span>
          </div>
        </div>
      </div>

      <!-- Situation / Leader Footer -->
      <div class="px-4 py-2 border-t border-[#182030] flex items-center justify-between gap-2 text-xs">
        ${footerNote}
        <span class="text-[11px] font-semibold text-slate-400 shrink-0">Gamecast ›</span>
      </div>

      ${expertEdgeFooter}
    </div>
  `;
}

/****************************************************************************
 * 7B. EXPERT MATCHUP EDGES BOARD
 ****************************************************************************/
function setEdgesSportFilter(sport) {
  appState.edgesSportFilter = sport;
  document.querySelectorAll('.edge-sport-btn').forEach(btn => {
    const s = btn.getAttribute('data-esport');
    btn.className = s === sport
      ? 'edge-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'edge-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
  });
  renderEdgesView();
}

function renderEdgesView() {
  const container = document.getElementById('expertEdgesContainer');
  if (!container) return;

  let candidates = appState.games.filter(g => g.state !== 'post' && g.model);
  if (appState.edgesSportFilter !== 'ALL') {
    candidates = candidates.filter(g => g.sport === appState.edgesSportFilter);
  }

  candidates.sort((a, b) => (b.model?.bestScore || 0) - (a.model?.bestScore || 0));

  const notable = candidates.filter(g => g.model.bestStrength !== 'Slight Lean');
  const displayList = (notable.length >= 3 ? notable : candidates).slice(0, 24);

  if (displayList.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-2">
        <p class="text-sm font-bold text-white">No Upcoming Matchup Edges Available</p>
        <p class="text-xs text-slate-400">Sync live schedules or switch league filters to view upcoming matchups.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = displayList.map(g => {
    const m = g.model;
    const strengthColor = m.bestStrength === 'Strong Edge' ? 'text-emerald-400' : m.bestStrength === 'Solid Lean' ? 'text-amber-300' : 'text-slate-300';
    return `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden flex flex-col justify-between">
        <div class="p-4 sm:p-5 space-y-4">
          <!-- Quiet Unboxed Metadata Line -->
          <div class="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span class="font-semibold text-slate-300">${g.sport} · ${escapeHtml(g.statusText)} · ${escapeHtml(g.broadcast.split('·')[0].trim())}</span>
            <span class="font-bold ${strengthColor}">${m.bestStrength}</span>
          </div>

          <!-- Matchup & Pick Headline -->
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-3 min-w-0">
              <div class="flex items-center -space-x-2 shrink-0">
                ${renderTeamLogo(g.sport, g.away, 'w-8 h-8')}
                ${renderTeamLogo(g.sport, g.home, 'w-8 h-8')}
              </div>
              <div class="min-w-0">
                <h3 class="text-base font-bold text-white truncate">${escapeHtml(g.away.shortName)} @ ${escapeHtml(g.home.shortName)}</h3>
                <p class="text-xs font-mono text-slate-400 tabular-nums">${escapeHtml(g.away.record)} vs ${escapeHtml(g.home.record)} · O/U ${g.odds.total}</p>
              </div>
            </div>
            <div class="text-right shrink-0">
              <p class="text-[11px] font-semibold text-slate-400">Recommended Angle</p>
              <p class="font-display text-2xl font-extrabold text-emerald-400 leading-tight tabular-nums">${escapeHtml(m.bestPick)}</p>
            </div>
          </div>

          <!-- Expert Analytical Factors -->
          <div class="pt-3 border-t border-[#182030] space-y-2">
            ${m.bestReasons.map(r => `
              <div class="text-xs leading-relaxed text-slate-300">
                <span class="font-semibold text-white">${escapeHtml(r.tag)}:</span> ${escapeHtml(r.text)}
              </div>
            `).join('')}
          </div>
        </div>

        <div class="px-4 sm:px-5 py-3 bg-[#0c1018] border-t border-[#182030] flex items-center justify-between gap-3">
          <button onclick="openGameCenter('${g.id}'); switchGameCenterTab('expert');" class="text-xs font-semibold text-slate-300 hover:text-white transition">
            Full Matchup Breakdown ›
          </button>
          <button onclick="openLogPlayModal('${g.sport}', '${escapeAttr(g.away.abbr + ' @ ' + g.home.abbr)}', '${m.bestMarket}', '${escapeAttr(m.bestPick)}', 'ESPN BET', -110, '${escapeAttr(m.bestHeadline)}')" class="px-3.5 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition whitespace-nowrap">
            Log Play
          </button>
        </div>
      </div>
    `;
  }).join('');
}

/****************************************************************************
 * 7C. STANDINGS & TEAM HUB DRAWER
 ****************************************************************************/
function setStandingsSport(sport) {
  appState.standingsSport = sport;
  document.querySelectorAll('.st-sport-btn').forEach(btn => {
    const s = btn.getAttribute('data-stsport');
    btn.className = s === sport
      ? 'st-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'st-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
  });
  renderStandingsView();
}

function renderStandingsView() {
  const container = document.getElementById('standingsContainer');
  if (!container) return;
  const sport = appState.standingsSport;
  const divisions = appState.standingsTables[sport] || [];

  if (divisions.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-2">
        <p class="text-sm font-bold text-white">Standings Syncing for ${sport}</p>
        <p class="text-xs text-slate-400">Standings load directly from ESPN. Click Sync on Scores to refresh.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = divisions.map(div => `
    <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
      <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
        <h3 class="text-xs font-bold text-white">${escapeHtml(div.title)}</h3>
        <span class="text-[11px] font-mono text-slate-400">${sport}</span>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-left font-mono text-xs tabular-nums">
          <thead>
            <tr class="text-[11px] text-slate-400 border-b border-[#1e2738]">
              <th class="py-2 px-3 font-sans font-semibold">Team</th>
              <th class="py-2 px-2 text-center">W-L</th>
              <th class="py-2 px-2 text-center">${sport === 'NHL' || sport === 'EPL' ? 'PTS' : 'PCT'}</th>
              <th class="py-2 px-2 text-center">PPG</th>
              <th class="py-2 px-2 text-center">PAPG</th>
              <th class="py-2 px-2 text-center">DIFF</th>
              <th class="py-2 px-3 text-right">STRK</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#182030]">
            ${div.rows.map(r => {
              const isFav = appState.prefs.favorites.some(f => f.sport === sport && teamAbbrMatches(f.abbr, r.abbr));
              return `
                <tr onclick="openTeamHub('${sport}', '${escapeAttr(r.id)}', '${escapeAttr(r.abbr)}', '${escapeAttr(r.name)}')" class="cursor-pointer ${isFav ? 'bg-amber-500/10' : 'hover:bg-[#141b29]'} transition">
                  <td class="py-2.5 px-3 font-sans font-bold text-white flex items-center gap-2 whitespace-nowrap">
                    ${renderTeamLogo(sport, { abbr: r.abbr, logo: r.logo, id: r.id }, 'w-5 h-5')}
                    <span>${escapeHtml(r.name)}</span>
                  </td>
                  <td class="py-2.5 px-2 text-center text-slate-200 font-semibold">${escapeHtml(r.record)}</td>
                  <td class="py-2.5 px-2 text-center text-slate-300">${(sport === 'NHL' || sport === 'EPL') && r.pts !== null ? r.pts : escapeHtml(r.winPct)}</td>
                  <td class="py-2.5 px-2 text-center text-slate-300">${escapeHtml(r.ppg)}</td>
                  <td class="py-2.5 px-2 text-center text-slate-300">${escapeHtml(r.papg)}</td>
                  <td class="py-2.5 px-2 text-center font-bold ${String(r.diff).startsWith('+') ? 'text-emerald-400' : String(r.diff).startsWith('-') ? 'text-rose-400' : 'text-slate-300'}">${escapeHtml(r.diff)}</td>
                  <td class="py-2.5 px-3 text-right font-semibold ${String(r.streak).startsWith('W') ? 'text-emerald-400' : 'text-slate-400'}">${escapeHtml(r.streak)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `).join('');
}

async function openTeamHub(sport, teamId, abbr, teamName) {
  const modal = document.getElementById('teamHubModal');
  const headerEl = document.getElementById('teamHubHeader');
  const bodyEl = document.getElementById('teamHubBody');
  if (!modal || !headerEl || !bodyEl) return;

  const meta = getTeamMeta(sport, abbr);
  const resolvedId = teamId || meta?.espnId || '';
  const isFav = appState.prefs.favorites.some(f => f.sport === sport && teamAbbrMatches(f.abbr, abbr));

  headerEl.innerHTML = `
    <div class="flex items-center gap-3">
      ${renderTeamLogo(sport, { abbr, id: resolvedId }, 'w-10 h-10')}
      <div class="min-w-0">
        <h3 class="text-base font-bold text-white truncate">${escapeHtml(teamName || abbr)}</h3>
        <p class="text-xs font-mono text-slate-400">${sport} · ${escapeHtml(abbr)}</p>
      </div>
    </div>
  `;

  bodyEl.innerHTML = `<p class="text-xs text-slate-400">Loading team schedule and record...</p>`;
  modal.classList.remove('hidden');

  const path = LEAGUE_META[sport]?.path;
  let teamData = null;
  let scheduleEvents = [];
  if (path && resolvedId) {
    const [tRes, sRes] = await Promise.all([
      safeFetchJson(`https://site.api.espn.com/apis/site/v2/sports/${path}/teams/${resolvedId}`, 5500),
      safeFetchJson(`https://site.api.espn.com/apis/site/v2/sports/${path}/teams/${resolvedId}/schedule`, 5500),
    ]);
    if (tRes.ok) teamData = tRes.data?.team;
    if (sRes.ok && Array.isArray(sRes.data?.events)) scheduleEvents = sRes.data.events;
  }

  const recordSummary = teamData?.record?.items?.[0]?.summary || '';
  const standingSummary = teamData?.standingSummary || '';

  const recentGames = scheduleEvents
    .filter(ev => ev.competitions?.[0]?.status?.type?.state === 'post')
    .slice(-5)
    .reverse();

  const upcomingGames = scheduleEvents
    .filter(ev => ev.competitions?.[0]?.status?.type?.state !== 'post')
    .slice(0, 6);

  const renderSchedRow = (ev) => {
    const comp = ev.competitions?.[0];
    const awayC = comp?.competitors?.find(c => c.homeAway === 'away');
    const homeC = comp?.competitors?.find(c => c.homeAway === 'home');
    const dt = new Date(ev.date).toLocaleDateString([], { month: 'short', day: 'numeric' });
    const status = comp?.status?.type?.shortDetail || '';
    const isPost = comp?.status?.type?.state === 'post';
    return `
      <div class="py-2.5 flex items-center justify-between gap-2 text-xs border-b border-[#182030] last:border-0">
        <div class="min-w-0">
          <p class="font-semibold text-white truncate">${escapeHtml(awayC?.team?.abbreviation || '')} @ ${escapeHtml(homeC?.team?.abbreviation || '')}</p>
          <p class="text-[11px] font-mono text-slate-400">${dt} · ${escapeHtml(status)}</p>
        </div>
        ${isPost ? `<span class="font-mono font-bold text-slate-200 tabular-nums">${awayC?.score?.displayValue || awayC?.score || 0}-${homeC?.score?.displayValue || homeC?.score || 0}</span>` : ''}
      </div>
    `;
  };

  bodyEl.innerHTML = `
    <div class="flex items-center justify-between gap-3 pb-4 border-b border-[#1e2738]">
      <div class="space-y-0.5 text-xs">
        <p class="font-bold text-white">${escapeHtml(recordSummary || 'Season Record')}</p>
        <p class="text-slate-400">${escapeHtml(standingSummary || `${sport} Team Overview`)}</p>
      </div>
      <button onclick="toggleFavoriteFromHub('${sport}', '${escapeAttr(abbr)}', '${escapeAttr(teamName || abbr)}', '${escapeAttr(resolvedId)}')" class="px-3.5 py-2 rounded-lg text-xs font-bold transition whitespace-nowrap ${
        isFav ? 'bg-[#171f30] text-amber-300 border border-amber-500/35' : 'bg-white text-slate-950'
      }">
        ${isFav ? 'Pinned in My Teams' : '+ Pin to My Teams'}
      </button>
    </div>

    ${upcomingGames.length > 0 ? `
      <div class="space-y-2">
        <h4 class="text-xs font-bold text-slate-300">Upcoming Schedule</h4>
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl px-4 py-1">
          ${upcomingGames.map(renderSchedRow).join('')}
        </div>
      </div>
    ` : ''}

    ${recentGames.length > 0 ? `
      <div class="space-y-2">
        <h4 class="text-xs font-bold text-slate-300">Recent Results</h4>
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl px-4 py-1">
          ${recentGames.map(renderSchedRow).join('')}
        </div>
      </div>
    ` : ''}
  `;
}

function closeTeamHub() {
  const modal = document.getElementById('teamHubModal');
  if (modal) modal.classList.add('hidden');
}

function toggleFavoriteFromHub(sport, abbr, name, espnId) {
  const idx = appState.prefs.favorites.findIndex(f => f.sport === sport && teamAbbrMatches(f.abbr, abbr));
  if (idx >= 0) {
    appState.prefs.favorites.splice(idx, 1);
    showToast(`Removed ${name} from My Teams`);
  } else {
    appState.prefs.favorites.push({ sport, abbr, name, espnId });
    showToast(`Pinned ${name} to My Teams`);
  }
  persistPrefs();
  rebuildGamesForActiveUser();
  openTeamHub(sport, espnId, abbr, name);
  renderAll();
}

/****************************************************************************
 * 8. ESPN GAMECAST DRAWER
 ****************************************************************************/
function openGameCenter(gameId) {
  const game = appState.games.find(g => g.id === gameId);
  if (!game) return;
  appState.activeGameCenterId = gameId;
  appState.activeGameCenterTab = 'gamecast';
  appState.boxscoreTeamSide = 'away';

  renderGameCenterHero(game);
  switchGameCenterTab('gamecast');
  document.getElementById('gameCenterModal').classList.remove('hidden');

  hydrateGameDetails(gameId);
}

function renderGameCenterHero(game) {
  const m = game.model;
  document.getElementById('gcHeaderTitle').innerHTML = `
    <p class="text-xs text-slate-400 truncate">${escapeHtml(game.sport)} · ${escapeHtml(game.venue)}</p>
    <h3 class="text-base sm:text-lg font-bold text-white truncate mt-0.5">${escapeHtml(game.away.name)} @ ${escapeHtml(game.home.name)}</h3>
    <p class="text-xs text-slate-400 mt-0.5 truncate">${escapeHtml(game.broadcast)} · ${escapeHtml(getWeatherLabel(game.weather, game.isIndoor))}</p>
  `;

  document.getElementById('gcHeroScoreboard').innerHTML = `
    <div class="grid grid-cols-3 items-center text-center gap-2">
      <button onclick="openTeamHub('${game.sport}', '${escapeAttr(game.away.id)}', '${escapeAttr(game.away.abbr)}', '${escapeAttr(game.away.name)}')" class="flex flex-col items-center hover:opacity-90 transition">
        ${renderTeamLogo(game.sport, game.away, 'w-12 h-12 mb-1.5')}
        <span class="font-display text-2xl font-extrabold text-white leading-none">${escapeHtml(game.away.abbr)}</span>
        <span class="text-[11px] font-mono text-slate-400 tabular-nums mt-0.5">${escapeHtml(game.away.record)}</span>
        <span class="font-display text-4xl font-extrabold text-white mt-1 tabular-nums leading-none">${game.state === 'pre' ? '—' : game.away.score}</span>
      </button>
      <div class="space-y-1">
        <span class="text-xs font-bold ${game.state === 'in' ? 'text-rose-400' : 'text-slate-200'}">${escapeHtml(game.statusText)}</span>
        <p class="text-xs font-mono text-slate-300 tabular-nums">Line: ${escapeHtml(game.home.abbr)} ${formatSpread(game.odds.spread)}</p>
        <p class="text-xs font-mono text-slate-400 tabular-nums">O/U: ${game.odds.total}</p>
        <p class="text-[11px] font-semibold text-emerald-400">Edge: ${escapeHtml(m.bestPick)}</p>
      </div>
      <button onclick="openTeamHub('${game.sport}', '${escapeAttr(game.home.id)}', '${escapeAttr(game.home.abbr)}', '${escapeAttr(game.home.name)}')" class="flex flex-col items-center hover:opacity-90 transition">
        ${renderTeamLogo(game.sport, game.home, 'w-12 h-12 mb-1.5')}
        <span class="font-display text-2xl font-extrabold text-white leading-none">${escapeHtml(game.home.abbr)}</span>
        <span class="text-[11px] font-mono text-slate-400 tabular-nums mt-0.5">${escapeHtml(game.home.record)}</span>
        <span class="font-display text-4xl font-extrabold text-white mt-1 tabular-nums leading-none">${game.state === 'pre' ? '—' : game.home.score}</span>
      </button>
    </div>
  `;
}

function closeGameCenter() {
  appState.activeGameCenterId = null;
  document.getElementById('gameCenterModal').classList.add('hidden');
}

function switchGameCenterTab(tabName) {
  appState.activeGameCenterTab = tabName;
  ['gamecast', 'boxscore', 'expert', 'injuries'].forEach(t => {
    const btn = document.getElementById(`gcTabBtn-${t}`);
    if (!btn) return;
    btn.className = t === tabName
      ? 'gc-tab-btn py-3 text-xs font-bold border-b-2 border-rose-500 text-white whitespace-nowrap shrink-0'
      : 'gc-tab-btn py-3 text-xs font-semibold border-b-2 border-transparent text-slate-400 hover:text-white whitespace-nowrap shrink-0';
  });
  const game = appState.games.find(g => g.id === appState.activeGameCenterId);
  if (game) renderGameCenterBody(game);
}

function setBoxscoreSide(side) {
  appState.boxscoreTeamSide = side;
  const game = appState.games.find(g => g.id === appState.activeGameCenterId);
  if (game) renderGameCenterBody(game);
}

function renderLiveFieldOrDiamondVisual(game) {
  if (game.state !== 'in') return '';

  if ((game.sport === 'NFL' || game.sport === 'NCAAF') && game.downDistance) {
    const posPct = typeof game.yardLine === 'number' ? Math.min(95, Math.max(5, game.yardLine)) : 50;
    return `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-2.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-white">${escapeHtml(game.downDistance)}</span>
          ${game.possessionTeamAbbr ? `<span class="font-mono font-bold text-amber-400">${escapeHtml(game.possessionTeamAbbr)} Ball</span>` : ''}
        </div>
        <div class="relative h-7 rounded-md bg-emerald-950/70 border border-emerald-800/40 overflow-hidden flex items-center">
          <div class="absolute inset-y-0 left-0 w-[10%] bg-slate-900/70 border-r border-white/20 flex items-center justify-center text-[9px] font-mono text-slate-400">${escapeHtml(game.away.abbr)}</div>
          <div class="absolute inset-y-0 right-0 w-[10%] bg-slate-900/70 border-l border-white/20 flex items-center justify-center text-[9px] font-mono text-slate-400">${escapeHtml(game.home.abbr)}</div>
          <div class="w-full flex justify-between px-[12%] pointer-events-none">
            <span class="h-7 w-px bg-white/10"></span>
            <span class="h-7 w-px bg-white/10"></span>
            <span class="h-7 w-px bg-white/20"></span>
            <span class="h-7 w-px bg-white/10"></span>
            <span class="h-7 w-px bg-white/10"></span>
          </div>
          <div class="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-amber-400 border-2 border-white shadow" style="left: calc(${10 + posPct * 0.8}% - 6px);"></div>
        </div>
      </div>
    `;
  }

  if (game.sport === 'MLB' && game.baseballState) {
    const b = game.baseballState;
    return `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 flex items-center justify-between gap-4">
        <div class="space-y-1 text-xs">
          <p class="font-bold text-white">${escapeHtml(game.statusText)}</p>
          <p class="font-mono text-slate-300 tabular-nums">${b.balls}-${b.strikes} Count · ${b.outs} Out${b.outs === 1 ? '' : 's'}</p>
        </div>
        <svg viewBox="0 0 64 64" class="w-14 h-14 shrink-0">
          <rect x="26" y="8" width="12" height="12" transform="rotate(45 32 14)" fill="${b.on2 ? '#f59e0b' : '#1e2738'}" stroke="#475569" stroke-width="1.5" />
          <rect x="42" y="24" width="12" height="12" transform="rotate(45 48 30)" fill="${b.on1 ? '#f59e0b' : '#1e2738'}" stroke="#475569" stroke-width="1.5" />
          <rect x="10" y="24" width="12" height="12" transform="rotate(45 16 30)" fill="${b.on3 ? '#f59e0b' : '#1e2738'}" stroke="#475569" stroke-width="1.5" />
          <polygon points="32,54 27,49 27,44 37,44 37,49" fill="#334155" />
        </svg>
      </div>
    `;
  }

  return '';
}

function renderGameMomentumChart(game) {
  const ctx = document.getElementById('gameMomentumChart');
  if (!ctx || typeof Chart === 'undefined') return;
  if (appState.momentumChartInstance) appState.momentumChartInstance.destroy();

  const m = game.model;
  let labels = [];
  let homeSeries = [];

  if (Array.isArray(game.winProbabilitySeries) && game.winProbabilitySeries.length > 1) {
    labels = game.winProbabilitySeries.map(p => p.label);
    homeSeries = game.winProbabilitySeries.map(p => p.homeProb);
  } else if (Array.isArray(game.scoringPlays) && game.scoringPlays.length > 0) {
    labels = ['Start'];
    homeSeries = [50];
    game.scoringPlays.forEach((sp, idx) => {
      labels.push(sp.period || `#${idx + 1}`);
      const aSc = parseFloat(sp.awayScore) || 0;
      const hSc = parseFloat(sp.homeScore) || 0;
      const scale = game.sport === 'NHL' || game.sport === 'MLB' ? 11 : game.sport === 'NBA' || game.sport === 'NCAAM' ? 1.8 : 2.6;
      homeSeries.push(Math.min(96, Math.max(4, Math.round(50 + (hSc - aSc) * scale))));
    });
  } else {
    labels = ['Pregame', 'Projected'];
    homeSeries = [50, m.homeWinProb];
  }

  appState.momentumChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: `${game.home.abbr} Win %`,
        data: homeSeries,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.14)',
        borderWidth: 2,
        tension: 0.28,
        fill: true,
        pointRadius: 2.5,
        pointBackgroundColor: '#10b981',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 10 }, maxTicksLimit: 6 } },
        y: { min: 0, max: 100, grid: { color: '#1b2232' }, ticks: { color: '#64748b', font: { size: 10 }, callback: v => `${v}%` } },
      },
    },
  });
}

function renderGameCenterBody(game) {
  const container = document.getElementById('gcBodyContent');
  const tab = appState.activeGameCenterTab;
  const m = game.model;

  if (tab === 'gamecast') {
    const periods = Math.max(
      game.away.linescores?.length || 0,
      game.home.linescores?.length || 0,
      game.sport === 'NHL' ? 3 : game.sport === 'MLB' ? 9 : game.sport === 'NCAAM' || game.sport === 'EPL' ? 2 : 4
    );
    const periodHeaders = Array.from({ length: periods }, (_, i) =>
      game.sport === 'NHL' ? `P${i + 1}` : game.sport === 'MLB' ? `${i + 1}` : game.sport === 'NCAAM' || game.sport === 'EPL' ? `${i + 1}H` : `Q${i + 1}`
    );

    const scoringPlaysHtml = game.scoringPlays && game.scoringPlays.length > 0
      ? `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-bold text-white">Scoring Summary</h4>
            <span class="text-[11px] font-mono text-slate-400 tabular-nums">${game.scoringPlays.length} plays</span>
          </div>
          <div class="divide-y divide-[#182030]">
            ${game.scoringPlays.map(sp => `
              <div class="py-2.5 flex items-start justify-between gap-3 text-xs">
                <div class="flex items-start gap-2.5 min-w-0">
                  ${renderTeamLogo(game.sport, sp.team || game.home.abbr, 'w-6 h-6 mt-0.5')}
                  <div class="min-w-0">
                    <div class="text-[11px] font-mono text-slate-400">${escapeHtml(sp.team)} · ${escapeHtml(sp.period)}</div>
                    <p class="text-slate-200 mt-0.5 leading-snug">${escapeHtml(sp.text)}</p>
                  </div>
                </div>
                <span class="font-mono font-bold text-xs text-emerald-400 shrink-0 tabular-nums">${sp.awayScore}-${sp.homeScore}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    const playByPlayHtml = game.recentPlays && game.recentPlays.length > 0
      ? `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-2.5">
          <h4 class="text-xs font-bold text-white">Recent Play-by-Play</h4>
          <div class="divide-y divide-[#182030]">
            ${game.recentPlays.map(pl => `
              <div class="py-2 flex items-start gap-2.5 text-xs">
                ${pl.team ? renderTeamLogo(game.sport, pl.team, 'w-5 h-5 mt-0.5') : ''}
                <div class="min-w-0">
                  <span class="text-[11px] font-mono text-slate-400">${escapeHtml(pl.period)}</span>
                  <p class="text-slate-200 leading-snug mt-0.5">${escapeHtml(pl.text)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    container.innerHTML = `
      ${renderLiveFieldOrDiamondVisual(game)}

      <!-- Win Probability -->
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-2.5">
        <div class="flex items-center justify-between text-xs">
          <h4 class="font-bold text-white">Win Probability</h4>
          <div class="flex items-center gap-3 font-mono tabular-nums">
            <span class="text-blue-400 font-semibold">${escapeHtml(game.away.abbr)} ${m.awayWinProb}%</span>
            <span class="text-emerald-400 font-semibold">${escapeHtml(game.home.abbr)} ${m.homeWinProb}%</span>
          </div>
        </div>
        <div class="h-28 w-full">
          <canvas id="gameMomentumChart"></canvas>
        </div>
      </div>

      <!-- Line Score -->
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 overflow-x-auto">
        <h4 class="text-xs font-bold text-white mb-3">Line Score</h4>
        <table class="w-full text-center font-mono text-xs tabular-nums">
          <thead>
            <tr class="text-slate-400 border-b border-[#1e2738]">
              <th class="text-left pb-2 font-sans font-semibold">Team</th>
              ${periodHeaders.map(h => `<th class="pb-2 px-2">${h}</th>`).join('')}
              <th class="pb-2 pl-3 text-right text-white font-bold">T</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#182030]">
            <tr>
              <td class="py-2.5 text-left font-sans font-bold text-white flex items-center gap-2">${renderTeamLogo(game.sport, game.away, 'w-5 h-5')}<span>${escapeHtml(game.away.abbr)}</span></td>
              ${periodHeaders.map((_, idx) => `<td class="py-2.5 px-2 text-slate-300">${game.away.linescores?.[idx] ?? '-'}</td>`).join('')}
              <td class="py-2.5 pl-3 text-right font-bold text-white">${game.state === 'pre' ? '-' : game.away.score}</td>
            </tr>
            <tr>
              <td class="py-2.5 text-left font-sans font-bold text-white flex items-center gap-2">${renderTeamLogo(game.sport, game.home, 'w-5 h-5')}<span>${escapeHtml(game.home.abbr)}</span></td>
              ${periodHeaders.map((_, idx) => `<td class="py-2.5 px-2 text-slate-300">${game.home.linescores?.[idx] ?? '-'}</td>`).join('')}
              <td class="py-2.5 pl-3 text-right font-bold text-white">${game.state === 'pre' ? '-' : game.home.score}</td>
            </tr>
          </tbody>
        </table>
      </div>

      ${playByPlayHtml}
      ${scoringPlaysHtml}
    `;
    renderGameMomentumChart(game);
  } else if (tab === 'boxscore') {
    const statsRows = game.teamStats.length > 0
      ? game.teamStats
      : [
          { label: 'Points / Goals Avg', away: game.away.ppg.toFixed(1), home: game.home.ppg.toFixed(1) },
          { label: 'Allowed Avg', away: game.away.papg.toFixed(1), home: game.home.papg.toFixed(1) },
        ];

    const renderSplitStatBar = (s) => {
      const aNum = parseFloat(String(s.away).replace(/[^0-9.]/g, ''));
      const hNum = parseFloat(String(s.home).replace(/[^0-9.]/g, ''));
      let aPct = 50;
      let hPct = 50;
      if (!isNaN(aNum) && !isNaN(hNum) && (aNum + hNum) > 0) {
        aPct = Math.round((aNum / (aNum + hNum)) * 100);
        hPct = 100 - aPct;
      }
      return `
        <div class="space-y-1.5 py-2 border-b border-[#182030] last:border-0">
          <div class="flex items-center justify-between text-xs tabular-nums">
            <span class="font-mono font-bold text-blue-300 w-1/4">${escapeHtml(s.away)}</span>
            <span class="text-slate-400 font-medium text-center flex-1">${escapeHtml(s.label)}</span>
            <span class="font-mono font-bold text-emerald-300 w-1/4 text-right">${escapeHtml(s.home)}</span>
          </div>
          <div class="w-full h-1.5 bg-[#090c12] rounded-full overflow-hidden flex gap-0.5">
            <div class="h-full bg-blue-500 rounded-l-full" style="width: ${aPct}%"></div>
            <div class="h-full bg-emerald-400 rounded-r-full" style="width: ${hPct}%"></div>
          </div>
        </div>
      `;
    };

    const sideAbbr = appState.boxscoreTeamSide === 'away' ? game.away.abbr : game.home.abbr;
    const teamPlayerTables = (game.boxscorePlayers || []).filter(pg => teamAbbrMatches(pg.teamAbbr, sideAbbr));
    const displayTables = teamPlayerTables.length > 0 ? teamPlayerTables : (game.boxscorePlayers || []);

    container.innerHTML = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-2">
        <div class="flex items-center justify-between mb-1">
          <h4 class="text-xs font-bold text-white">Team Stats</h4>
          <span class="text-xs font-mono text-slate-400">${escapeHtml(game.away.abbr)} vs ${escapeHtml(game.home.abbr)}</span>
        </div>
        <div>${statsRows.map(renderSplitStatBar).join('')}</div>
      </div>

      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-bold text-white">Player Box Score</h4>
          <div class="flex items-center gap-1 p-1 bg-[#101520] border border-[#1e2738] rounded-lg">
            <button onclick="setBoxscoreSide('away')" class="px-3 py-1 rounded text-xs font-bold transition ${appState.boxscoreTeamSide === 'away' ? 'bg-white text-slate-950' : 'text-slate-400 hover:text-white'}">${escapeHtml(game.away.abbr)}</button>
            <button onclick="setBoxscoreSide('home')" class="px-3 py-1 rounded text-xs font-bold transition ${appState.boxscoreTeamSide === 'home' ? 'bg-white text-slate-950' : 'text-slate-400 hover:text-white'}">${escapeHtml(game.home.abbr)}</button>
          </div>
        </div>

        ${displayTables.length === 0
          ? `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-5 text-xs text-slate-400">Player box scores populate once the game begins.</div>`
          : displayTables.map(pg => `
              <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 overflow-x-auto">
                <div class="flex items-center gap-2 mb-2.5">
                  ${renderTeamLogo(game.sport, pg.teamAbbr, 'w-5 h-5')}
                  <h5 class="text-xs font-bold text-white">${escapeHtml(pg.teamAbbr)} · ${escapeHtml(pg.category)}</h5>
                </div>
                <table class="w-full text-left font-mono text-xs tabular-nums">
                  <thead>
                    <tr class="text-slate-400 border-b border-[#1e2738]">
                      <th class="pb-2 font-sans font-semibold">Player</th>
                      ${pg.labels.map(lbl => `<th class="pb-2 text-right pl-2">${escapeHtml(lbl)}</th>`).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#182030] text-slate-200">
                    ${pg.rows.map(r => `
                      <tr>
                        <td class="py-2 font-sans font-semibold text-white whitespace-nowrap">${escapeHtml(r.name)} <span class="text-[11px] text-slate-400">${escapeHtml(r.pos)}</span></td>
                        ${r.stats.map(st => `<td class="py-2 text-right pl-2">${escapeHtml(st)}</td>`).join('')}
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            `).join('')
        }
      </div>

      ${game.leaders.length > 0 ? `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-2">
          <h4 class="text-xs font-bold text-white">Game &amp; Season Leaders</h4>
          <div class="divide-y divide-[#182030]">
            ${game.leaders.map(l => `
              <div class="py-2 flex items-center justify-between text-xs">
                <span class="font-semibold text-white">${escapeHtml(l.player)}</span>
                <span class="font-mono text-emerald-400 font-semibold">${escapeHtml(l.cat)}: ${escapeHtml(l.stat)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;
  } else if (tab === 'expert') {
    const b = game.odds.books;
    const spotlights = m.playerSpotlights || [];

    container.innerHTML = `
      <!-- Sports Expert Matchup Thesis -->
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-4">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-bold text-white">Sports Expert Matchup Breakdown</h4>
          <span class="text-xs font-mono text-slate-400 tabular-nums">Projected Total: ${m.projectedTotal}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="p-3.5 rounded-lg bg-[#0c1018] border border-[#182030] flex items-center justify-between gap-2">
            <div>
              <p class="text-[11px] font-semibold text-slate-400">Side Angle · ${m.sideStrength}</p>
              <p class="text-sm font-bold text-white mt-0.5 font-mono tabular-nums">${escapeHtml(m.sidePickLabel)}</p>
            </div>
            <button onclick="openLogPlayModal('${game.sport}', '${escapeAttr(game.away.abbr + ' @ ' + game.home.abbr)}', 'Spread', '${escapeAttr(m.sidePickLabel)}', 'ESPN BET', -110, '${escapeAttr(m.sideReasons[0]?.text || '')}')" class="px-3 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shrink-0">Log</button>
          </div>
          <div class="p-3.5 rounded-lg bg-[#0c1018] border border-[#182030] flex items-center justify-between gap-2">
            <div>
              <p class="text-[11px] font-semibold text-slate-400">Total Angle · ${m.ouStrength}</p>
              <p class="text-sm font-bold text-white mt-0.5 font-mono tabular-nums">${escapeHtml(m.ouPickLabel)}</p>
            </div>
            <button onclick="openLogPlayModal('${game.sport}', '${escapeAttr(game.away.abbr + ' @ ' + game.home.abbr)}', 'Total', '${escapeAttr(m.ouPickLabel)}', 'ESPN BET', -110, '${escapeAttr(m.totalReasons[0]?.text || '')}')" class="px-3 py-1.5 rounded bg-[#171f30] hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 text-xs font-bold shrink-0">Log</button>
          </div>
        </div>

        <div class="space-y-2.5 pt-2 border-t border-[#182030]">
          <p class="text-xs font-semibold text-slate-300">Why the Matchup Points Here</p>
          ${[...m.sideReasons, ...m.totalReasons].slice(0, 5).map(r => `
            <div class="text-xs text-slate-300 leading-relaxed">
              <span class="font-semibold text-white">${escapeHtml(r.tag)}:</span> ${escapeHtml(r.text)}
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Player Matchup Spotlights -->
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-bold text-white">Player Matchup Spotlights</h4>
          <span class="text-[11px] text-slate-400">Based on lineup, pace &amp; injuries</span>
        </div>
        ${spotlights.length === 0
          ? `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 text-xs text-slate-400">Player matchup spotlights appear once game leaders and lineups are active.</div>`
          : spotlights.map(sp => {
              const selText = `${sp.player} Over ${sp.line} ${sp.market}`;
              return `
                <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 flex items-start justify-between gap-3">
                  <div class="space-y-1">
                    <div class="text-[11px] font-semibold text-emerald-400">${escapeHtml(sp.fitLabel)} · ${escapeHtml(sp.team)}</div>
                    <h5 class="text-sm font-bold text-white">${escapeHtml(selText)}</h5>
                    <p class="text-xs text-slate-400 leading-relaxed">${escapeHtml(sp.reason)}</p>
                  </div>
                  <button onclick="openLogPlayModal('${game.sport}', '${escapeAttr(game.away.abbr + ' @ ' + game.home.abbr)}', 'Player Prop', '${escapeAttr(selText)}', 'ESPN BET', ${sp.odds}, '${escapeAttr(sp.reason)}')" class="px-3 py-1.5 rounded-lg bg-[#171f30] hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 text-xs font-bold shrink-0 transition tabular-nums">
                    Log (${formatOdds(sp.odds)})
                  </button>
                </div>
              `;
            }).join('')
        }
      </div>

      <!-- Game Lines Reference -->
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 overflow-x-auto">
        <h4 class="text-xs font-bold text-white mb-3">Posted Game Lines</h4>
        <table class="w-full text-left font-mono text-xs tabular-nums">
          <thead>
            <tr class="text-[11px] text-slate-400 border-b border-[#1e2738]">
              <th class="pb-2 font-sans font-semibold">Market</th>
              <th class="pb-2 text-center">DraftKings</th>
              <th class="pb-2 text-center">FanDuel</th>
              <th class="pb-2 text-center">BetMGM</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#182030]">
            <tr>
              <td class="py-2 font-sans font-semibold text-white">${escapeHtml(game.away.abbr)} Spread</td>
              <td class="py-2 text-center text-slate-200">${formatSpread(b.DK.spreadAway)} (${formatOdds(b.DK.spreadAwayOdds)})</td>
              <td class="py-2 text-center text-slate-200">${formatSpread(b.FD.spreadAway)} (${formatOdds(b.FD.spreadAwayOdds)})</td>
              <td class="py-2 text-center text-slate-200">${formatSpread(b.MGM.spreadAway)} (${formatOdds(b.MGM.spreadAwayOdds)})</td>
            </tr>
            <tr>
              <td class="py-2 font-sans font-semibold text-white">${escapeHtml(game.home.abbr)} Spread</td>
              <td class="py-2 text-center text-slate-200">${formatSpread(b.DK.spreadHome)} (${formatOdds(b.DK.spreadHomeOdds)})</td>
              <td class="py-2 text-center text-slate-200">${formatSpread(b.FD.spreadHome)} (${formatOdds(b.FD.spreadHomeOdds)})</td>
              <td class="py-2 text-center text-slate-200">${formatSpread(b.MGM.spreadHome)} (${formatOdds(b.MGM.spreadHomeOdds)})</td>
            </tr>
            <tr>
              <td class="py-2 font-sans font-semibold text-slate-300">Total (O/U)</td>
              <td class="py-2 text-center text-slate-200">${b.DK.total}</td>
              <td class="py-2 text-center text-slate-200">${b.FD.total}</td>
              <td class="py-2 text-center text-slate-200">${b.MGM.total}</td>
            </tr>
            <tr>
              <td class="py-2 font-sans font-semibold text-slate-300">Moneyline</td>
              <td class="py-2 text-center text-slate-200">${formatOdds(b.DK.mlAway)} / ${formatOdds(b.DK.mlHome)}</td>
              <td class="py-2 text-center text-slate-200">${formatOdds(b.FD.mlAway)} / ${formatOdds(b.FD.mlHome)}</td>
              <td class="py-2 text-center text-slate-200">${formatOdds(b.MGM.mlAway)} / ${formatOdds(b.MGM.mlHome)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  } else if (tab === 'injuries') {
    const l5Html = game.lastFiveGames && game.lastFiveGames.length > 0
      ? `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-3">
          <h4 class="text-xs font-bold text-white">Recent Form (Last 5 Games)</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            ${game.lastFiveGames.map(tb => `
              <div class="space-y-1.5">
                <p class="text-xs font-bold text-slate-200">${escapeHtml(tb.teamAbbr)}</p>
                <div class="divide-y divide-[#182030]">
                  ${tb.events.map(ev => `
                    <div class="py-1.5 flex items-center justify-between text-xs font-mono tabular-nums">
                      <span class="${ev.result === 'W' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}">${escapeHtml(ev.result)} ${escapeHtml(ev.atVs)} ${escapeHtml(ev.oppAbbr)}</span>
                      <span class="text-slate-300">${escapeHtml(ev.score)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    container.innerHTML = `
      ${l5Html}

      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-3">
        <h4 class="text-xs font-bold text-white">Broadcast &amp; Venue Information</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <p class="text-slate-400">TV &amp; Streaming</p>
            <p class="font-bold text-white mt-0.5">${escapeHtml(game.broadcast)}</p>
          </div>
          <div>
            <p class="text-slate-400">Radio Coverage</p>
            <p class="font-semibold text-slate-200 mt-0.5">${escapeHtml(game.radio)}</p>
          </div>
          <div>
            <p class="text-slate-400">Stadium</p>
            <p class="font-semibold text-slate-200 mt-0.5">${escapeHtml(game.venue)}</p>
          </div>
          <div>
            <p class="text-slate-400">Weather</p>
            <p class="font-mono font-semibold text-slate-200 mt-0.5">${game.isIndoor ? 'Indoor Arena' : `${game.weather.temp}°F · Wind ${game.weather.wind} mph · ${escapeHtml(game.weather.condition)}`}</p>
          </div>
        </div>
      </div>

      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 space-y-3">
        <h4 class="text-xs font-bold text-white">Official Injury Report</h4>
        ${game.injuries.length === 0
          ? '<p class="text-xs text-slate-400">No active injury designations reported.</p>'
          : `<div class="divide-y divide-[#182030]">
              ${game.injuries.map(inj => `
                <div class="py-2.5 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span class="font-bold text-white">${escapeHtml(inj.player)}</span>
                    <span class="text-slate-400 ml-1">${escapeHtml(inj.team)}${inj.pos ? ' · ' + escapeHtml(inj.pos) : ''}</span>
                    ${inj.note ? `<p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(inj.note)}</p>` : ''}
                  </div>
                  <span class="font-bold text-[11px] ${inj.status === 'Out' ? 'text-rose-400' : inj.status === 'Doubtful' ? 'text-amber-300' : 'text-slate-300'}">${escapeHtml(inj.status)}</span>
                </div>
              `).join('')}
            </div>`
        }
      </div>
    `;
  }
}

/****************************************************************************
 * 9. NAVIGATION, SEARCH, FILTERS, SETTINGS & NEWS VIEW
 ****************************************************************************/
function openSearchModal() {
  const modal = document.getElementById('universalSearchModal');
  const input = document.getElementById('universalSearchInput');
  if (!modal || !input) return;
  modal.classList.remove('hidden');
  input.value = '';
  renderUniversalSearchResults('');
  setTimeout(() => input.focus(), 40);
}

function closeSearchModal() {
  const modal = document.getElementById('universalSearchModal');
  if (modal) modal.classList.add('hidden');
}

function renderUniversalSearchResults(query) {
  const container = document.getElementById('universalSearchResults');
  if (!container) return;
  const q = String(query || '').trim().toLowerCase();

  const matchingGames = appState.games.filter(g => {
    if (!q) return true;
    const hay = `${g.sport} ${g.away.name} ${g.away.abbr} ${g.home.name} ${g.home.abbr} ${g.broadcast} ${g.venue} ${(g.leaders || []).map(l => l.player).join(' ')}`.toLowerCase();
    return hay.includes(q);
  }).slice(0, 6);

  const matchingNews = appState.newsArticles.filter(a => {
    if (!q) return false;
    return `${a.sport} ${a.headline} ${a.description}`.toLowerCase().includes(q);
  }).slice(0, 4);

  let html = `
    <div class="space-y-1.5">
      <p class="text-[11px] font-bold text-slate-400 px-1">${q ? 'Matching Games' : 'Featured Matchups'}</p>
      ${matchingGames.length === 0
        ? '<p class="text-slate-500 px-1 py-2">No matching games found.</p>'
        : matchingGames.map(g => `
            <button onclick="closeSearchModal(); openGameCenter('${g.id}')" class="w-full text-left p-2.5 rounded-lg bg-[#0b0f17] hover:bg-[#171f30] border border-[#182030] flex items-center justify-between gap-2 transition">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-[11px] font-mono text-slate-400">${g.sport}</span>
                <span class="font-bold text-white truncate">${escapeHtml(g.away.abbr)} @ ${escapeHtml(g.home.abbr)}</span>
                <span class="text-slate-400 truncate">${escapeHtml(g.statusText)}</span>
              </div>
              <span class="font-mono text-emerald-400 font-bold shrink-0">${escapeHtml(g.model?.bestPick || '')}</span>
            </button>
          `).join('')
      }
    </div>
  `;

  if (matchingNews.length > 0) {
    html += `
      <div class="space-y-1.5 pt-2 border-t border-[#1e2738]">
        <p class="text-[11px] font-bold text-slate-400 px-1">Headlines</p>
        ${matchingNews.map(a => `
          <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="block p-2.5 rounded-lg bg-[#0b0f17] hover:bg-[#171f30] border border-[#182030] transition">
            <span class="text-[11px] font-semibold text-emerald-400">${escapeHtml(a.sport)}</span>
            <p class="font-bold text-white mt-0.5">${escapeHtml(a.headline)}</p>
          </a>
        `).join('')}
      </div>
    `;
  }

  container.innerHTML = html;
}

document.addEventListener('keydown', (e) => {
  if ((e.key === '/' || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
    e.preventDefault();
    openSearchModal();
  } else if (e.key === 'Escape') {
    closeSearchModal();
    closeGameCenter();
    closeTeamHub();
    closeSettingsDrawer();
    closeLogPlayModal();
  }
});

function switchMainView(viewName) {
  appState.activeMainView = viewName;
  const views = {
    scoreboard: document.getElementById('scoreboardView'),
    edges: document.getElementById('edgesView'),
    standings: document.getElementById('standingsView'),
    news: document.getElementById('newsView'),
    record: document.getElementById('recordView'),
  };
  const btns = {
    scoreboard: document.getElementById('navScoreboardBtn'),
    edges: document.getElementById('navEdgesBtn'),
    standings: document.getElementById('navStandingsBtn'),
    news: document.getElementById('navNewsBtn'),
    record: document.getElementById('navRecordBtn'),
  };

  Object.keys(views).forEach(k => {
    if (!views[k] || !btns[k]) return;
    if (k === viewName) {
      views[k].classList.remove('hidden');
      btns[k].classList.add('border-rose-500', 'text-white', 'font-bold');
      btns[k].classList.remove('border-transparent', 'text-slate-400', 'font-semibold');
    } else {
      views[k].classList.add('hidden');
      btns[k].classList.remove('border-rose-500', 'text-white', 'font-bold');
      btns[k].classList.add('border-transparent', 'text-slate-400', 'font-semibold');
    }
  });

  if (viewName === 'edges') renderEdgesView();
  if (viewName === 'standings') renderStandingsView();
  if (viewName === 'news') renderNewsView();
  if (viewName === 'record') renderRecordView();

  document.querySelectorAll('.mob-nav-btn').forEach(btn => {
    if (btn.id === `mobTab-${viewName}`) {
      btn.className = 'mob-nav-btn min-h-[44px] flex flex-col items-center justify-center py-1 rounded-md text-white font-bold';
    } else {
      btn.className = 'mob-nav-btn min-h-[44px] flex flex-col items-center justify-center py-1 rounded-md text-slate-400 font-semibold';
    }
  });
}

function setNewsSportFilter(sport) {
  appState.newsSportFilter = sport;
  document.querySelectorAll('.news-sport-btn').forEach(btn => {
    const s = btn.getAttribute('data-nsport');
    btn.className = s === sport
      ? 'news-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'news-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] transition whitespace-nowrap shrink-0';
  });
  renderNewsView();
}

function renderNewsView() {
  const heroSlot = document.getElementById('newsHeroSlot');
  const grid = document.getElementById('newsFeedGrid');
  if (!grid || !heroSlot) return;

  let items = [...appState.newsArticles];
  if (appState.newsSportFilter === 'MY_TEAMS') {
    items = items.filter(a => {
      const text = `${a.headline} ${a.description}`.toLowerCase();
      return appState.prefs.favorites.some(f =>
        f.sport === a.sport && (text.includes(f.name.toLowerCase()) || text.includes(f.name.split(' ').pop().toLowerCase()))
      );
    });
  } else if (appState.newsSportFilter !== 'ALL') {
    items = items.filter(a => a.sport === appState.newsSportFilter);
  }

  if (items.length === 0) {
    heroSlot.innerHTML = '';
    grid.innerHTML = `<div class="col-span-full bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center text-xs text-slate-400">No headlines match this filter right now. Switch to All Wire to view all stories.</div>`;
    return;
  }

  const lead = items[0];
  const rest = items.slice(1);
  const leadTime = new Date(lead.published).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  heroSlot.innerHTML = `
    <a href="${lead.url}" target="_blank" rel="noopener noreferrer" class="score-card rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch group">
      ${lead.image ? `<div class="lg:col-span-5 h-52 lg:h-auto overflow-hidden bg-[#090c12]"><img src="${lead.image}" alt="${escapeHtml(lead.headline)}" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none'" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" /></div>` : ''}
      <div class="${lead.image ? 'lg:col-span-7' : 'lg:col-span-12'} p-5 sm:p-6 flex flex-col justify-between gap-4">
        <div class="space-y-2">
          <div class="text-xs font-mono text-slate-400">${escapeHtml(lead.sport)} · ${leadTime}</div>
          <h3 class="font-display text-2xl sm:text-3xl font-extrabold text-white group-hover:text-emerald-300 transition leading-tight" style="text-wrap: balance;">${escapeHtml(lead.headline)}</h3>
          <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(lead.description)}</p>
        </div>
        <div class="pt-3 border-t border-[#182030] flex items-center justify-between text-xs text-slate-400">
          <span>${escapeHtml(lead.byline)}</span>
          <span class="text-emerald-400 font-bold">Read Story ›</span>
        </div>
      </div>
    </a>
  `;

  grid.innerHTML = rest.map(a => {
    const timeAgo = new Date(a.published).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    return `
      <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="score-card rounded-xl overflow-hidden flex flex-col justify-between transition group">
        ${a.image ? `<div class="h-40 w-full overflow-hidden bg-[#090c12]"><img src="${a.image}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display='none'" class="w-full h-full object-cover group-hover:scale-105 transition duration-300" /></div>` : ''}
        <div class="p-4 flex-1 flex flex-col justify-between gap-3">
          <div class="space-y-1.5">
            <div class="text-[11px] font-mono text-slate-400">${escapeHtml(a.sport)} · ${timeAgo}</div>
            <h3 class="text-sm font-bold text-white group-hover:text-emerald-300 transition leading-snug">${escapeHtml(a.headline)}</h3>
            <p class="text-xs text-slate-400 line-clamp-3 leading-relaxed">${escapeHtml(a.description)}</p>
          </div>
          <div class="pt-2 border-t border-[#182030] flex items-center justify-between text-xs text-slate-400">
            <span class="truncate">${escapeHtml(a.byline)}</span>
            <span class="text-emerald-400 font-semibold shrink-0">Read ›</span>
          </div>
        </div>
      </a>
    `;
  }).join('');
}

function setSportFilter(sport) {
  appState.sportFilter = sport;
  document.querySelectorAll('.sport-tab').forEach(btn => {
    const s = btn.getAttribute('data-sport');
    btn.className = s === sport
      ? 'sport-tab min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition bg-white text-slate-950'
      : `sport-tab min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition ${s === 'MY_TEAMS' ? 'text-amber-300' : s === 'LIVE' ? 'text-rose-400' : 'text-slate-300'} hover:bg-[#171f30]`;
  });
  renderDateStrip();
  renderScoreboard();
}

function setDateFilter(dateBucket) {
  appState.dateFilter = dateBucket;
  renderDateStrip();
  renderScoreboard();
}

async function jumpToCalendarDate(isoDate) {
  if (!isoDate) return;
  appState.dateFilter = isoDate;
  renderDateStrip();

  const alreadyLoaded = appState.games.some(g => getGameLocalIsoDate(g) === isoDate);
  if (!alreadyLoaded) {
    const ymd = isoDate.replace(/-/g, '');
    showToast(`Loading schedule for ${isoDate}...`);
    const fetched = await fetchScoreboardDates([{ bucket: 'upcoming', ymd }], false);
    const existingIds = new Set(appState.games.map(g => g.id));
    let added = 0;
    const rawCurrent = [...appState.games];
    for (const g of fetched) {
      if (!existingIds.has(g.id)) {
        g.localDate = isoDate;
        rawCurrent.push(g);
        existingIds.add(g.id);
        added++;
      }
    }
    if (added > 0) {
      appState.rawFetchedGames = rawCurrent.filter(g => !g.isSample);
      appState.games = finalizeGamesList(appState.rawFetchedGames);
      showToast(`Loaded ${added} games for ${isoDate}`);
    }
  }
  renderDateStrip();
  renderScoreboard();
}

function toggleFilterFlag(flagName) {
  appState[flagName] = !appState[flagName];
  const map = { recOnly: 'toggleRecOnly', top25Only: 'toggleTop25' };
  const btn = document.getElementById(map[flagName]);
  if (btn) {
    btn.className = appState[flagName]
      ? 'min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 transition whitespace-nowrap shrink-0'
      : 'min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
  }
  renderScoreboard();
}

function resetFilters() {
  appState.sportFilter = 'ALL';
  appState.dateFilter = 'all';
  appState.recOnly = false;
  appState.top25Only = false;
  setSportFilter('ALL');
  ['toggleRecOnly', 'toggleTop25'].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.className = 'min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
  });
  renderDateStrip();
  renderScoreboard();
}

function toggleDensityMode() {
  appState.prefs.density = appState.prefs.density === 'compact' ? 'full' : 'compact';
  persistPrefs();
  renderScoreboard();
  showToast(appState.prefs.density === 'compact' ? 'Clean Scoreboard View' : 'Expert Edges Shown');
}

function renderScoreboardSportTabs() {
  const el = document.getElementById('scoreboardSportTabs');
  if (!el) return;
  const sports = getOrderedSports();
  const items = [
    { key: 'ALL', label: 'All' },
    { key: 'MY_TEAMS', label: 'My Teams' },
    { key: 'LIVE', label: 'Live' },
    ...sports.map(s => ({ key: s, label: s })),
  ];
  el.innerHTML = items.map(it => {
    const active = appState.sportFilter === it.key;
    const cls = active
      ? 'sport-tab min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 transition bg-white text-slate-950'
      : `sport-tab min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition ${it.key === 'MY_TEAMS' ? 'text-amber-300' : it.key === 'LIVE' ? 'text-rose-400' : 'text-slate-300'} hover:bg-[#171f30]`;
    return `<button data-sport="${it.key}" onclick="setSportFilter('${it.key}')" class="${cls}">${it.label}</button>`;
  }).join('');
}

function renderEdgesSportTabs() {
  const el = document.getElementById('edgesSportTabs');
  if (!el) return;
  const sports = getOrderedSports();
  const items = [{ key: 'ALL', label: 'All Leagues' }, ...sports.map(s => ({ key: s, label: s }))];
  el.innerHTML = items.map(it => {
    const active = appState.edgesSportFilter === it.key;
    const cls = active
      ? 'edge-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'edge-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
    return `<button data-esport="${it.key}" onclick="setEdgesSportFilter('${it.key}')" class="${cls}">${it.label}</button>`;
  }).join('');
}

function renderStandingsSportTabs() {
  const el = document.getElementById('standingsSportTabs');
  if (!el) return;
  const sports = getOrderedSports();
  if (!sports.includes(appState.standingsSport)) {
    appState.standingsSport = sports[0] || 'NFL';
  }
  el.innerHTML = sports.map(s => {
    const active = appState.standingsSport === s;
    const cls = active
      ? 'st-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'st-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
    return `<button data-stsport="${s}" onclick="setStandingsSport('${s}')" class="${cls}">${s}</button>`;
  }).join('');
}

function renderNewsSportTabs() {
  const el = document.getElementById('newsSportTabs');
  if (!el) return;
  const sports = getOrderedSports();
  const items = [
    { key: 'ALL', label: 'All Wire' },
    { key: 'MY_TEAMS', label: 'My Teams' },
    ...sports.map(s => ({ key: s, label: s })),
  ];
  el.innerHTML = items.map(it => {
    const active = appState.newsSportFilter === it.key;
    const cls = active
      ? 'news-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'news-sport-btn min-h-[36px] px-3 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] transition whitespace-nowrap shrink-0';
    return `<button data-nsport="${it.key}" onclick="setNewsSportFilter('${it.key}')" class="${cls}">${it.label}</button>`;
  }).join('');
}

function renderSportTabsAllViews() {
  renderScoreboardSportTabs();
  renderEdgesSportTabs();
  renderStandingsSportTabs();
  renderNewsSportTabs();
}

function populateSportSelects() {
  const sports = getOrderedSports();
  const favSportEl = document.getElementById('favSportSelect');
  if (favSportEl) {
    const prev = favSportEl.value;
    favSportEl.innerHTML = sports.map(s => `<option value="${s}">${s}</option>`).join('');
    favSportEl.value = sports.includes(prev) ? prev : sports[0];
  }
  const lpSportEl = document.getElementById('lpSport');
  if (lpSportEl) {
    const prev = lpSportEl.value;
    lpSportEl.innerHTML = sports.map(s => `<option value="${s}">${s}</option>`).join('');
    lpSportEl.value = sports.includes(prev) ? prev : sports[0];
  }
}

function renderHeaderUserSelect() {
  const sel = document.getElementById('headerUserSelect');
  if (!sel) return;
  const opts = appState.users.map(u => {
    const selected = u.id === appState.activeUserId ? 'selected' : '';
    return `<option value="${escapeHtml(u.id)}" ${selected}>${escapeHtml(u.name)}</option>`;
  }).join('');
  sel.innerHTML = `${opts}<option value="__MANAGE_USERS__">+ Manage Users...</option>`;
  sel.value = appState.activeUserId || (appState.users[0]?.id || '');
}

function handleHeaderUserSelect(val) {
  if (val === '__MANAGE_USERS__') {
    const sel = document.getElementById('headerUserSelect');
    if (sel && appState.activeUserId) sel.value = appState.activeUserId;
    openSettingsDrawer('users');
    return;
  }
  switchUserProfile(val);
}

function switchUserProfile(userId) {
  const target = appState.users.find(u => u.id === userId);
  if (!target) return;
  if (target.id === appState.activeUserId) {
    renderHeaderUserSelect();
    return;
  }
  persistActiveUserProfile();
  appState.activeUserId = target.id;
  appState.editingUserId = null;
  syncActiveUserToAppState();
  appState.standingsSport = getOrderedSports()[0] || 'NFL';
  saveProfilesToStorage();

  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();

  const settingsModal = document.getElementById('settingsModal');
  if (settingsModal && !settingsModal.classList.contains('hidden')) {
    document.getElementById('strictLiveOnlyInput').checked = Boolean(appState.prefs.strictLiveOnly);
    document.getElementById('unitSizeInput').value = appState.prefs.unitSize || 100;
    document.getElementById('defaultDensitySelect').value = appState.prefs.density || 'full';
    renderSettingsUsers();
    renderSettingsSportOrder();
    renderSettingsFavorites();
  }
  showToast(`Switched to ${target.name}`);
}

function createNewUserProfile() {
  const input = document.getElementById('newUserNameInput');
  if (!input) return;
  const rawName = input.value.trim();
  const nextIdx = appState.users.length + 1;
  const name = (rawName || `User ${nextIdx}`).slice(0, 28);
  persistActiveUserProfile();
  const newUser = normalizeUserProfile({
    id: `user-${Date.now()}`,
    name,
    prefs: {
      sportOrder: [...LEAGUES],
      favorites: [],
      strictLiveOnly: false,
      unitSize: 100,
      density: 'full',
    },
    bets: [],
  }, appState.users.length);

  appState.users.push(newUser);
  input.value = '';
  appState.activeUserId = newUser.id;
  appState.editingUserId = null;
  syncActiveUserToAppState();
  appState.standingsSport = getOrderedSports()[0] || 'NFL';
  saveProfilesToStorage();

  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  renderSettingsUsers();
  renderSettingsSportOrder();
  renderSettingsFavorites();
  document.getElementById('strictLiveOnlyInput').checked = false;
  document.getElementById('unitSizeInput').value = 100;
  document.getElementById('defaultDensitySelect').value = 'full';
  showToast(`Created user: ${newUser.name}`);
}

function startRenameUserProfile(userId) {
  appState.editingUserId = userId;
  renderSettingsUsers();
  const inp = document.getElementById(`renameUserInput-${userId}`);
  if (inp) {
    inp.focus();
    inp.select();
  }
}

function cancelRenameUserProfile() {
  appState.editingUserId = null;
  renderSettingsUsers();
}

function saveRenameUserProfile(userId) {
  const inp = document.getElementById(`renameUserInput-${userId}`);
  const user = appState.users.find(u => u.id === userId);
  if (!user || !inp) return;
  const cleanName = inp.value.trim().slice(0, 28);
  if (!cleanName) {
    showToast('Enter a user name');
    return;
  }
  user.name = cleanName;
  appState.editingUserId = null;
  saveProfilesToStorage();
  renderHeaderUserSelect();
  renderSettingsUsers();
  if (appState.activeMainView === 'record') renderRecordView();
  showToast(`Renamed to ${cleanName}`);
}

function deleteUserProfile(userId) {
  if (appState.users.length <= 1) return;
  const idx = appState.users.findIndex(u => u.id === userId);
  if (idx < 0) return;
  const removed = appState.users[idx];
  appState.users.splice(idx, 1);
  if (appState.activeUserId === userId) {
    appState.activeUserId = appState.users[0].id;
    syncActiveUserToAppState();
    appState.standingsSport = getOrderedSports()[0] || 'NFL';
  }
  appState.editingUserId = null;
  saveProfilesToStorage();

  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  renderSettingsUsers();
  renderSettingsSportOrder();
  renderSettingsFavorites();
  showToast(`Deleted user ${removed.name}`);
}

function renderSettingsUsers() {
  const el = document.getElementById('settingsUsersList');
  if (!el) return;
  el.innerHTML = appState.users.map(u => {
    const isActive = u.id === appState.activeUserId;
    const isEditing = u.id === appState.editingUserId;
    const favCount = isActive ? appState.prefs.favorites.length : (u.prefs?.favorites?.length || 0);
    const betsArr = isActive ? appState.bets : (u.bets || []);
    const w = betsArr.filter(b => b.status === 'win').length;
    const l = betsArr.filter(b => b.status === 'loss').length;
    const p = betsArr.filter(b => b.status === 'push').length;

    if (isEditing) {
      return `
        <div class="p-2.5 rounded-lg bg-[#101520] border border-emerald-500/50 flex items-center gap-2">
          <input id="renameUserInput-${escapeHtml(u.id)}" type="text" maxlength="28" value="${escapeHtml(u.name)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveRenameUserProfile('${escapeAttr(u.id)}');}else if(event.key==='Escape'){cancelRenameUserProfile();}" class="flex-1 bg-[#090c12] border border-[#28334a] rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500" />
          <button onclick="saveRenameUserProfile('${escapeAttr(u.id)}')" class="px-2.5 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shrink-0">Save</button>
          <button onclick="cancelRenameUserProfile()" class="px-2.5 py-1.5 rounded-md bg-[#171f30] text-slate-300 text-xs font-semibold shrink-0">Cancel</button>
        </div>
      `;
    }

    return `
      <div class="p-2.5 rounded-lg border flex items-center justify-between gap-2 transition ${isActive ? 'bg-[#141b29] border-emerald-500/50' : 'bg-[#101520] border-[#1e2738] hover:border-[#2d3b55]'}">
        <button onclick="switchUserProfile('${escapeAttr(u.id)}')" class="flex-1 min-w-0 text-left">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-white truncate">${escapeHtml(u.name)}</span>
            ${isActive ? '<span class="text-[10px] font-mono font-bold text-emerald-400">Active</span>' : ''}
          </div>
          <p class="text-[11px] font-mono text-slate-400 tabular-nums mt-0.5">${favCount} ${favCount === 1 ? 'team' : 'teams'} · ${w}-${l}-${p} record</p>
        </button>
        <div class="flex items-center gap-1.5 shrink-0">
          ${!isActive ? `<button onclick="switchUserProfile('${escapeAttr(u.id)}')" class="px-2.5 py-1 rounded bg-white text-slate-950 text-[11px] font-bold">Use</button>` : ''}
          <button onclick="startRenameUserProfile('${escapeAttr(u.id)}')" class="px-2 py-1 rounded bg-[#171f30] hover:bg-[#222d44] text-slate-300 text-[11px] font-semibold">Rename</button>
          ${appState.users.length > 1 ? `<button onclick="deleteUserProfile('${escapeAttr(u.id)}')" class="px-2 py-1 rounded bg-[#171f30] hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 text-[11px] font-bold" aria-label="Delete user">✕</button>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function renderSettingsSportOrder() {
  const el = document.getElementById('settingsSportOrderList');
  if (!el) return;
  const sports = getOrderedSports();
  el.innerHTML = sports.map((sport, idx) => {
    const meta = LEAGUE_META[sport] || { title: sport, subtitle: '' };
    return `
      <div
        draggable="true"
        ondragstart="handleSportDragStart(${idx})"
        ondragover="handleSportDragOver(event)"
        ondrop="handleSportDrop(${idx})"
        ondragend="handleSportDragEnd()"
        class="sport-order-row px-3 py-2 rounded-lg bg-[#101520] border border-[#1e2738] hover:border-[#2d3b55] flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing select-none transition"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-slate-500 font-mono text-xs leading-none" title="Drag to reorder">⋮⋮</span>
          <span class="w-4 text-[11px] font-mono text-slate-500 tabular-nums">${idx + 1}.</span>
          <span class="text-xs font-bold text-white">${escapeHtml(meta.title)}</span>
          <span class="text-[11px] text-slate-400 truncate">${escapeHtml(meta.subtitle)}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button type="button" onclick="moveSportOrder(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="px-2 py-1 rounded bg-[#171f30] hover:bg-[#222d44] disabled:opacity-30 disabled:pointer-events-none text-slate-200 text-xs font-mono font-bold" aria-label="Move ${sport} up">↑</button>
          <button type="button" onclick="moveSportOrder(${idx}, 1)" ${idx === sports.length - 1 ? 'disabled' : ''} class="px-2 py-1 rounded bg-[#171f30] hover:bg-[#222d44] disabled:opacity-30 disabled:pointer-events-none text-slate-200 text-xs font-mono font-bold" aria-label="Move ${sport} down">↓</button>
        </div>
      </div>
    `;
  }).join('');
}

function applyNewSportOrder(nextOrder) {
  appState.prefs.sportOrder = sanitizeSportOrder(nextOrder);
  persistActiveUserProfile();
  renderSettingsSportOrder();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  renderAll();
}

function moveSportOrder(idx, delta) {
  const sports = [...getOrderedSports()];
  const targetIdx = idx + delta;
  if (targetIdx < 0 || targetIdx >= sports.length) return;
  const [moved] = sports.splice(idx, 1);
  sports.splice(targetIdx, 0, moved);
  applyNewSportOrder(sports);
}

function handleSportDragStart(idx) {
  appState.draggedSportIdx = idx;
}

function handleSportDragOver(e) {
  e.preventDefault();
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
}

function handleSportDrop(targetIdx) {
  const fromIdx = appState.draggedSportIdx;
  appState.draggedSportIdx = null;
  if (fromIdx === null || fromIdx === undefined || fromIdx === targetIdx) return;
  const sports = [...getOrderedSports()];
  if (fromIdx < 0 || fromIdx >= sports.length || targetIdx < 0 || targetIdx >= sports.length) return;
  const [moved] = sports.splice(fromIdx, 1);
  sports.splice(targetIdx, 0, moved);
  applyNewSportOrder(sports);
}

function handleSportDragEnd() {
  appState.draggedSportIdx = null;
}

function resetSportOrder() {
  applyNewSportOrder([...LEAGUES]);
  showToast('Sports order reset to default');
}

function exportProfilesBackup() {
  persistActiveUserProfile();
  const payload = {
    format: 'gameplan-profiles-v1',
    exportedAt: new Date().toISOString(),
    activeUserId: appState.activeUserId,
    users: appState.users,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gameplan-profiles-${formatLocalIsoOffset(0)}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Exported ${appState.users.length} user ${appState.users.length === 1 ? 'profile' : 'profiles'}`);
}

function triggerProfilesImport() {
  const input = document.getElementById('importProfilesFileInput');
  if (!input) return;
  input.value = '';
  input.click();
}

function normalizeImportedBet(rawBet, idx) {
  if (!rawBet || typeof rawBet !== 'object') return null;
  const sport = LEAGUES.includes(String(rawBet.sport || '').toUpperCase())
    ? String(rawBet.sport).toUpperCase()
    : 'NFL';
  const status = ['win', 'loss', 'push', 'pending'].includes(rawBet.status) ? rawBet.status : 'pending';
  return {
    id: String(rawBet.id || `bet-imp-${Date.now()}-${idx}`),
    date: String(rawBet.date || formatLocalIsoOffset(0)),
    sport,
    matchup: String(rawBet.matchup || '').trim() || 'Matchup',
    market: String(rawBet.market || 'Spread'),
    selection: String(rawBet.selection || '').trim() || 'Selection',
    book: String(rawBet.book || 'ESPN BET'),
    odds: Number.isFinite(Number(rawBet.odds)) ? parseInt(rawBet.odds, 10) : -110,
    units: Math.max(0.01, parseFloat(rawBet.units) || 1.0),
    status,
    rationale: String(rawBet.rationale || ''),
  };
}

function handleProfilesFileSelected(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ''));
      let rawList = [];
      let importedActiveId = null;
      if (Array.isArray(parsed?.users)) {
        rawList = parsed.users;
        importedActiveId = parsed.activeUserId || null;
      } else if (Array.isArray(parsed)) {
        rawList = parsed;
      } else if (parsed && typeof parsed === 'object' && (parsed.prefs || parsed.bets || parsed.name)) {
        rawList = [parsed];
        importedActiveId = parsed.id || null;
      }

      const normalized = rawList
        .filter(u => u && typeof u === 'object')
        .map((u, idx) => {
          const norm = normalizeUserProfile(u, idx);
          norm.bets = (Array.isArray(u.bets) ? u.bets : [])
            .map((b, bIdx) => normalizeImportedBet(b, bIdx))
            .filter(Boolean);
          return norm;
        });

      if (normalized.length === 0) {
        showToast('No valid user profiles found in JSON file');
        return;
      }

      appState.pendingImportedProfiles = {
        users: normalized,
        activeUserId: importedActiveId || normalized[0].id,
      };
      renderImportConfirmBar();
    } catch (_e) {
      showToast('Invalid JSON backup file');
    }
  };
  reader.onerror = () => showToast('Failed to read backup file');
  reader.readAsText(file);
}

function renderImportConfirmBar() {
  const bar = document.getElementById('importProfilesConfirmBar');
  if (!bar) return;
  const pending = appState.pendingImportedProfiles;
  if (!pending || !pending.users?.length) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }
  const count = pending.users.length;
  const totalPicks = pending.users.reduce((sum, u) => sum + (u.bets?.length || 0), 0);
  bar.classList.remove('hidden');
  bar.innerHTML = `
    <div class="text-xs text-slate-200">
      Ready to import <strong class="text-white">${count} ${count === 1 ? 'profile' : 'profiles'}</strong>
      <span class="text-slate-400 font-mono">(${totalPicks} logged ${totalPicks === 1 ? 'play' : 'plays'})</span>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <button type="button" onclick="applyImportedProfiles('merge')" class="px-3 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0">
        Merge Users
      </button>
      <button type="button" onclick="applyImportedProfiles('replace')" class="px-3 py-1.5 rounded-md bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0">
        Replace All
      </button>
      <button type="button" onclick="cancelImportedProfiles()" class="px-3 py-1.5 rounded-md bg-[#171f30] hover:bg-[#222d44] text-slate-300 text-xs font-semibold whitespace-nowrap shrink-0">
        Cancel
      </button>
    </div>
  `;
}

function cancelImportedProfiles() {
  appState.pendingImportedProfiles = null;
  renderImportConfirmBar();
}

function applyImportedProfiles(mode) {
  const pending = appState.pendingImportedProfiles;
  if (!pending || !pending.users?.length) return;

  let nextActiveId = appState.activeUserId;
  if (mode === 'replace') {
    const usedIds = new Set();
    const cleanUsers = pending.users.map((u, idx) => {
      let id = u.id;
      while (usedIds.has(id)) id = `user-${Date.now()}-${idx}`;
      usedIds.add(id);
      return { ...u, id };
    });
    appState.users = cleanUsers;
    const matchedActive = cleanUsers.find(u => u.id === pending.activeUserId) || cleanUsers[0];
    nextActiveId = matchedActive.id;
  } else {
    const existingIds = new Set(appState.users.map(u => u.id));
    let firstAddedId = null;
    for (let idx = 0; idx < pending.users.length; idx++) {
      const u = pending.users[idx];
      let nextId = u.id;
      if (existingIds.has(nextId)) {
        nextId = `user-${Date.now()}-${idx}`;
      }
      existingIds.add(nextId);
      const cloned = { ...u, id: nextId };
      appState.users.push(cloned);
      if (!firstAddedId) firstAddedId = nextId;
    }
    if (firstAddedId) nextActiveId = firstAddedId;
  }

  appState.activeUserId = nextActiveId;
  appState.editingUserId = null;
  appState.pendingImportedProfiles = null;
  syncActiveUserToAppState();
  appState.standingsSport = getOrderedSports()[0] || 'NFL';
  saveProfilesToStorage();

  renderImportConfirmBar();
  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  renderSettingsUsers();
  renderSettingsSportOrder();
  renderSettingsFavorites();
  document.getElementById('strictLiveOnlyInput').checked = Boolean(appState.prefs.strictLiveOnly);
  document.getElementById('unitSizeInput').value = appState.prefs.unitSize || 100;
  document.getElementById('defaultDensitySelect').value = appState.prefs.density || 'full';
  showToast(`Imported ${pending.users.length} user ${pending.users.length === 1 ? 'profile' : 'profiles'}`);
}

function openSettingsDrawer(focusSection = null) {
  document.getElementById('strictLiveOnlyInput').checked = Boolean(appState.prefs.strictLiveOnly);
  document.getElementById('unitSizeInput').value = appState.prefs.unitSize || 100;
  document.getElementById('defaultDensitySelect').value = appState.prefs.density || 'full';
  appState.editingUserId = null;
  appState.pendingImportedProfiles = null;
  renderImportConfirmBar();
  renderSettingsUsers();
  renderSettingsSportOrder();
  populateSportSelects();
  renderSettingsFavorites();
  populateTeamDropdown();
  document.getElementById('settingsModal').classList.remove('hidden');

  if (focusSection === 'order') {
    const orderEl = document.getElementById('settingsSportOrderSection');
    if (orderEl) setTimeout(() => orderEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
  } else if (focusSection === 'users') {
    const bodyEl = document.getElementById('settingsDrawerBody');
    if (bodyEl) bodyEl.scrollTop = 0;
  }
}

function closeSettingsDrawer() {
  appState.editingUserId = null;
  appState.pendingImportedProfiles = null;
  renderImportConfirmBar();
  document.getElementById('settingsModal').classList.add('hidden');
}

function renderSettingsFavorites() {
  const container = document.getElementById('settingsFavList');
  if (!container) return;
  if (appState.prefs.favorites.length === 0) {
    container.innerHTML = '<p class="text-xs text-slate-400">No favorite teams pinned for this user yet.</p>';
    return;
  }
  container.innerHTML = appState.prefs.favorites.map((fav, idx) => `
    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#101520] border border-[#1e2738] text-xs">
      ${renderTeamLogo(fav.sport, { abbr: fav.abbr, id: fav.espnId }, 'w-4 h-4')}
      <span class="font-bold text-white">${escapeHtml(fav.name)}</span>
      <span class="font-mono text-slate-400">${fav.sport}</span>
      <button onclick="removeFavoriteTeam(${idx})" class="ml-1 text-slate-400 hover:text-rose-400 font-bold" aria-label="Remove">✕</button>
    </div>
  `).join('');
}

function populateTeamDropdown() {
  const sportEl = document.getElementById('favSportSelect');
  const select = document.getElementById('favTeamSelect');
  if (!sportEl || !select) return;
  const sport = sportEl.value || getOrderedSports()[0] || 'NFL';
  const teams = TEAM_DIRECTORY[sport] || [];
  select.innerHTML = teams.map(t => `<option value="${escapeHtml(t.abbr)}">${escapeHtml(t.name)} (${escapeHtml(t.abbr)})</option>`).join('');
}

function addSelectedFavoriteTeam() {
  const sport = document.getElementById('favSportSelect').value;
  const abbr = document.getElementById('favTeamSelect').value;
  const meta = getTeamMeta(sport, abbr);
  if (!meta) return;
  const exists = appState.prefs.favorites.some(f => f.sport === sport && teamAbbrMatches(f.abbr, abbr));
  if (!exists) {
    appState.prefs.favorites.push({ sport, abbr: meta.abbr, name: meta.name, espnId: meta.espnId || '' });
    persistPrefs();
    renderSettingsUsers();
    renderSettingsFavorites();
    rebuildGamesForActiveUser();
    renderAll();
    showToast(`Pinned ${meta.name}`);
  }
}

function removeFavoriteTeam(idx) {
  appState.prefs.favorites.splice(idx, 1);
  persistPrefs();
  renderSettingsUsers();
  renderSettingsFavorites();
  rebuildGamesForActiveUser();
  renderAll();
}

function saveSettings() {
  appState.prefs.strictLiveOnly = document.getElementById('strictLiveOnlyInput').checked;
  appState.prefs.unitSize = Math.max(1, parseFloat(document.getElementById('unitSizeInput').value) || 100);
  appState.prefs.density = document.getElementById('defaultDensitySelect').value;
  persistPrefs();
  closeSettingsDrawer();
  rebuildGamesForActiveUser();
  renderAll();
  showToast('Settings saved');
}

function clearApiCacheAndSync() {
  try { localStorage.removeItem(STORAGE_KEYS.CACHE); } catch (_e) {}
  closeSettingsDrawer();
  syncAllData(true);
}

function showToast(msg) {
  const banner = document.getElementById('toastBanner');
  document.getElementById('toastMessage').textContent = msg;
  banner.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => banner.classList.add('hidden'), 2600);
}

/****************************************************************************
 * 10. PICK LEDGER ("MY RECORD") & CHART.JS ANALYTICS
 ****************************************************************************/
function calculateBetNetUnits(bet) {
  if (bet.status === 'pending' || bet.status === 'push') return 0;
  if (bet.status === 'loss') return -bet.units;
  const odds = Number(bet.odds) || -110;
  if (odds > 0) return +(bet.units * (odds / 100)).toFixed(2);
  return +(bet.units * (100 / Math.abs(odds))).toFixed(2);
}

function updateHeaderRecordText() {
  const wins = appState.bets.filter(b => b.status === 'win').length;
  const losses = appState.bets.filter(b => b.status === 'loss').length;
  const el = document.getElementById('headerRecordText');
  if (el) el.textContent = `${wins}-${losses}`;
}

function openLogPlayModal(sport = null, matchup = '', market = 'Spread', selection = '', book = 'ESPN BET', odds = -110, rationale = '') {
  populateSportSelects();
  document.getElementById('lpSport').value = sport || getOrderedSports()[0] || 'NFL';
  document.getElementById('lpMatchup').value = matchup;
  document.getElementById('lpMarket').value = market;
  document.getElementById('lpSelection').value = selection;
  document.getElementById('lpBook').value = book;
  document.getElementById('lpOdds').value = odds;
  document.getElementById('lpUnits').value = 1.0;
  document.getElementById('lpRationale').value = rationale;
  document.getElementById('logPlayModal').classList.remove('hidden');
}

function closeLogPlayModal() {
  document.getElementById('logPlayModal').classList.add('hidden');
}

function submitLoggedPlay(e) {
  e.preventDefault();
  const bet = {
    id: 'bet-' + Date.now(),
    date: formatLocalIsoOffset(0),
    sport: document.getElementById('lpSport').value,
    matchup: document.getElementById('lpMatchup').value.trim(),
    market: document.getElementById('lpMarket').value,
    selection: document.getElementById('lpSelection').value.trim(),
    book: document.getElementById('lpBook').value,
    odds: parseInt(document.getElementById('lpOdds').value, 10) || -110,
    units: parseFloat(document.getElementById('lpUnits').value) || 1.0,
    status: 'pending',
    rationale: document.getElementById('lpRationale').value.trim(),
  };
  appState.bets.unshift(bet);
  persistBets();
  closeLogPlayModal();
  if (appState.activeMainView === 'record') renderRecordView();
  showToast(`Logged: ${bet.selection}`);
}

function updateBetStatus(betId, newStatus) {
  const b = appState.bets.find(x => x.id === betId);
  if (!b) return;
  b.status = newStatus;
  persistBets();
  renderRecordView();
}

function deleteBet(betId) {
  appState.bets = appState.bets.filter(x => x.id !== betId);
  persistBets();
  renderRecordView();
}

function setBetFilter(filter) {
  appState.betFilter = filter;
  document.querySelectorAll('.bet-filter-btn').forEach(btn => {
    const f = btn.getAttribute('data-bfilter');
    btn.className = f === filter
      ? 'bet-filter-btn px-3 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950'
      : 'bet-filter-btn px-3 py-1.5 rounded-md text-xs font-semibold bg-[#171f30] text-slate-300';
  });
  renderRecordView();
}

function renderRecordView() {
  const activeUser = getActiveUser();
  const profileNameEl = document.getElementById('recordProfileName');
  if (profileNameEl) profileNameEl.textContent = activeUser?.name || 'User 1';

  const unitSize = appState.prefs.unitSize || 100;
  document.getElementById('unitSizeDisplay').textContent = `$${unitSize}`;

  const chartMetaEl = document.getElementById('recordChartLeaguesMeta');
  if (chartMetaEl) chartMetaEl.textContent = getOrderedSports().join(' · ');

  let netUnits = 0;
  let pendingUnits = 0;
  let stakedSettled = 0;
  let wins = 0;
  let losses = 0;
  let pushes = 0;

  const sportUnits = { NFL: 0, NBA: 0, NHL: 0, NCAAF: 0, NCAAM: 0, MLB: 0, EPL: 0 };
  const marketStats = {};

  for (const b of appState.bets) {
    const net = calculateBetNetUnits(b);
    netUnits += net;
    if (b.status === 'pending') pendingUnits += b.units;
    if (b.status === 'win') { wins++; stakedSettled += b.units; }
    if (b.status === 'loss') { losses++; stakedSettled += b.units; }
    if (b.status === 'push') pushes++;
    if (Object.prototype.hasOwnProperty.call(sportUnits, b.sport)) sportUnits[b.sport] += net;

    if (!marketStats[b.market]) marketStats[b.market] = { w: 0, l: 0, units: 0 };
    if (b.status === 'win') marketStats[b.market].w++;
    if (b.status === 'loss') marketStats[b.market].l++;
    marketStats[b.market].units += net;
  }

  const netProfit = Math.round(netUnits * unitSize);
  const decisions = wins + losses;
  const winRate = decisions > 0 ? ((wins / decisions) * 100).toFixed(1) : '0.0';
  const roi = stakedSettled > 0 ? ((netUnits / stakedSettled) * 100).toFixed(1) : '0.0';

  const nuEl = document.getElementById('kpiNetUnits');
  nuEl.textContent = `${netUnits >= 0 ? '+' : ''}${netUnits.toFixed(2)}u`;
  nuEl.className = `text-2xl sm:text-3xl font-bold font-mono tabular-nums mt-1 ${netUnits >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;

  const npEl = document.getElementById('kpiNetProfit');
  npEl.textContent = `${netProfit >= 0 ? '+$' : '-$'}${Math.abs(netProfit).toLocaleString()}`;
  npEl.className = `text-2xl sm:text-3xl font-bold font-mono tabular-nums mt-1 ${netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;

  document.getElementById('kpiPendingUnits').textContent = `${pendingUnits.toFixed(2)}u pending`;
  document.getElementById('kpiRoi').textContent = `ROI: ${roi}%`;
  document.getElementById('kpiWinRate').textContent = `${winRate}%`;
  document.getElementById('kpiRecordWLP').textContent = `${wins}-${losses}-${pushes}`;
  document.getElementById('kpiTotalBets').textContent = `${appState.bets.length} logged plays`;

  const mSplitEl = document.getElementById('marketSplitBreakdown');
  const mEntries = Object.entries(marketStats);
  mSplitEl.innerHTML = mEntries.length === 0
    ? '<p class="text-slate-400">No plays logged yet.</p>'
    : mEntries.map(([mkt, st]) => `
        <div class="flex items-center justify-between py-2 border-b border-[#182030] last:border-0">
          <div>
            <p class="font-semibold text-white">${escapeHtml(mkt)}</p>
            <p class="text-[11px] font-mono text-slate-400 tabular-nums">${st.w}-${st.l}</p>
          </div>
          <span class="font-mono font-bold tabular-nums ${st.units >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${st.units >= 0 ? '+' : ''}${st.units.toFixed(2)}u</span>
        </div>
      `).join('');

  const tbody = document.getElementById('betHistoryTableBody');
  const visibleBets = appState.betFilter === 'ALL'
    ? appState.bets
    : appState.bets.filter(b => b.status === appState.betFilter);

  tbody.innerHTML = visibleBets.length === 0
    ? `<tr><td colspan="7" class="py-8 text-center text-slate-400">No plays in this filter.</td></tr>`
    : visibleBets.map(b => {
        const net = calculateBetNetUnits(b);
        const statusText = b.status === 'win'
          ? '<span class="text-emerald-400 font-bold">Win</span>'
          : b.status === 'loss'
            ? '<span class="text-rose-400 font-bold">Loss</span>'
            : b.status === 'push'
              ? '<span class="text-slate-300 font-bold">Push</span>'
              : '<span class="text-amber-300 font-bold">Pending</span>';

        return `
          <tr class="hover:bg-[#141b29]">
            <td class="py-3 px-4">
              <p class="font-bold text-white">${escapeHtml(b.sport)} · ${escapeHtml(b.matchup)}</p>
              <p class="text-[11px] font-mono text-slate-500">${escapeHtml(b.date)}</p>
            </td>
            <td class="py-3 px-4">
              <p class="font-bold text-white">${escapeHtml(b.selection)}</p>
              ${b.rationale ? `<p class="text-[11px] text-slate-400 mt-0.5 max-w-xs truncate">${escapeHtml(b.rationale)}</p>` : ''}
            </td>
            <td class="py-3 px-4 font-mono tabular-nums">
              <span class="text-slate-300">${escapeHtml(b.book)}</span>
              <span class="text-slate-400 ml-1">${formatOdds(b.odds)}</span>
            </td>
            <td class="py-3 px-4 font-mono font-bold text-white tabular-nums">${b.units.toFixed(2)}u</td>
            <td class="py-3 px-4">${statusText}</td>
            <td class="py-3 px-4 text-right font-mono font-bold tabular-nums ${net > 0 ? 'text-emerald-400' : net < 0 ? 'text-rose-400' : 'text-slate-400'}">
              ${b.status === 'pending' ? '—' : `${net >= 0 ? '+' : ''}${net.toFixed(2)}u`}
            </td>
            <td class="py-3 px-4 text-right whitespace-nowrap">
              <button onclick="updateBetStatus('${b.id}', 'win')" class="px-2 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 font-bold text-[11px]" title="Grade Win">W</button>
              <button onclick="updateBetStatus('${b.id}', 'loss')" class="px-2 py-1 rounded bg-rose-500/15 hover:bg-rose-500 hover:text-white text-rose-400 font-bold text-[11px]" title="Grade Loss">L</button>
              <button onclick="updateBetStatus('${b.id}', 'push')" class="px-2 py-1 rounded bg-slate-700/50 hover:bg-slate-600 text-slate-300 font-bold text-[11px]" title="Grade Push">P</button>
              <button onclick="deleteBet('${b.id}')" class="ml-1 px-1.5 py-1 text-slate-500 hover:text-rose-400 text-[11px]" title="Delete">✕</button>
            </td>
          </tr>
        `;
      }).join('');

  renderSportPerformanceChart(sportUnits);
}

function renderSportPerformanceChart(sportUnits) {
  const ctx = document.getElementById('sportPerformanceChart');
  if (!ctx || typeof Chart === 'undefined') return;
  if (appState.sportChartInstance) appState.sportChartInstance.destroy();
  const labels = getOrderedSports();
  const values = labels.map(l => +(sportUnits[l] || 0).toFixed(2));
  appState.sportChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Net Units',
        data: values,
        backgroundColor: values.map(v => v >= 0 ? 'rgba(16, 185, 129, 0.75)' : 'rgba(244, 63, 94, 0.75)'),
        borderColor: values.map(v => v >= 0 ? '#10b981' : '#f43f5e'),
        borderWidth: 1.5,
        borderRadius: 6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { weight: 'bold' } } },
        y: { grid: { color: '#1b2232' }, ticks: { color: '#94a3b8' } },
      },
    },
  });
}

/****************************************************************************
 * 11. INITIALIZATION BOOTSTRAP
 ****************************************************************************/
window.addEventListener('DOMContentLoaded', () => {
  loadProfiles();
  renderHeaderUserSelect();
  renderSportTabsAllViews();
  updateHeaderRecordText();
  populateSportSelects();
  populateTeamDropdown();
  const newUserInput = document.getElementById('newUserNameInput');
  if (newUserInput) {
    newUserInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        createNewUserProfile();
      }
    });
  }
  syncAllData(false);
});
