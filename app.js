/****************************************************************************
 * 1. STATE, CONSTANTS & TEAM DIRECTORY
 ****************************************************************************/
const STORAGE_KEYS = {
  PROFILES: 'gameplan_users_v1',
  ACTIVE_USER: 'gameplan_active_user_v1',
  PREFS: 'gameplan_prefs_v4',
  BETS: 'gameplan_bets_v3',
  CACHE: 'gameplan_cache_v6',
};
const COOKIE_PREFS_KEY = 'gameplan_prefs_cookie_v1';
const IDB_NAME = 'gameplan_db';
const IDB_STORE = 'state';
const IDB_KEY = 'profiles_v1';
const CAP_LEAGUES = ['NHL', 'NBA', 'NFL', 'MLB'];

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
    standings: 'https://site.api.espn.com/apis/v2/sports/football/nfl/standings?level=3',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/football/leagues/nfl/events',
  },
  NBA: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard',
    standings: 'https://site.api.espn.com/apis/v2/sports/basketball/nba/standings?level=3',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/events',
  },
  NHL: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard',
    standings: 'https://site.api.espn.com/apis/v2/sports/hockey/nhl/standings?level=3',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/hockey/leagues/nhl/events',
  },
  NCAAF: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?groups=80',
    standings: 'https://site.api.espn.com/apis/v2/sports/football/college-football/standings?level=3',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/football/college-football/teams?groups=80&limit=140',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/football/leagues/college-football/events',
  },
  NCAAM: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard?groups=50',
    standings: 'https://site.api.espn.com/apis/v2/sports/basketball/mens-college-basketball/standings?level=3',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/teams?groups=50&limit=200',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/basketball/leagues/mens-college-basketball/events',
  },
  MLB: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard',
    standings: 'https://site.api.espn.com/apis/v2/sports/baseball/mlb/standings?level=3',
    summary: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/summary',
    news: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/news',
    teams: 'https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/teams?limit=40',
    coreOdds: 'https://sports.core.api.espn.com/v2/sports/baseball/leagues/mlb/events',
  },
  EPL: {
    scoreboard: 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard',
    standings: 'https://site.api.espn.com/apis/v2/sports/soccer/eng.1/standings?level=3',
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
    { abbr: 'NJD', name: 'New Jersey Devils', color: '#CE1126', radio: 'Devils Hockey Network', espnId: '11' },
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
  { sport: 'NHL', abbr: 'NJD', name: 'New Jersey Devils', espnId: '11' },
];

const POWER_CONFERENCES = ['SEC', 'Big Ten', 'Big 12', 'ACC', 'Big East', 'Pac-12', 'Notre Dame'];

const PROVIDER_CATALOG = [
  { id: 'directv', name: 'DirecTV', shortName: 'DirecTV', category: 'cable', url: 'https://stream.directv.com/', supportsLinearTv: true, exclusiveKeywords: [] },
  { id: 'youtube_tv', name: 'YouTube TV', shortName: 'YouTube TV', category: 'cable', url: 'https://tv.youtube.com/', supportsLinearTv: true, exclusiveKeywords: [] },
  { id: 'hulu_live', name: 'Hulu + Live TV', shortName: 'Hulu Live', category: 'cable', url: 'https://www.hulu.com/live-tv', supportsLinearTv: true, exclusiveKeywords: [] },
  { id: 'fubo', name: 'Fubo', shortName: 'Fubo', category: 'cable', url: 'https://www.fubo.tv/', supportsLinearTv: true, exclusiveKeywords: [] },
  { id: 'sling', name: 'Sling TV', shortName: 'Sling', category: 'cable', url: 'https://watch.sling.com/', supportsLinearTv: true, exclusiveKeywords: [] },
  { id: 'xfinity', name: 'Xfinity Stream', shortName: 'Xfinity', category: 'cable', url: 'https://www.xfinity.com/stream/', supportsLinearTv: true, exclusiveKeywords: [] },
  { id: 'spectrum', name: 'Spectrum TV', shortName: 'Spectrum', category: 'cable', url: 'https://watch.spectrum.net/', supportsLinearTv: true, exclusiveKeywords: [] },
  { id: 'sunday_ticket', name: 'NFL Sunday Ticket', shortName: 'Sunday Ticket', category: 'streaming', url: 'https://tv.youtube.com/', supportsLinearTv: false, exclusiveKeywords: ['sunday ticket'] },
  { id: 'espn_plus', name: 'ESPN+', shortName: 'ESPN+', category: 'streaming', url: 'https://www.espn.com/watch/', supportsLinearTv: false, exclusiveKeywords: ['espn+', 'espn plus'] },
  { id: 'prime_video', name: 'Prime Video', shortName: 'Prime Video', category: 'streaming', url: 'https://www.amazon.com/gp/video/storefront?contentType=sports', supportsLinearTv: false, exclusiveKeywords: ['prime video', 'amazon prime'] },
  { id: 'peacock', name: 'Peacock', shortName: 'Peacock', category: 'streaming', url: 'https://www.peacocktv.com/watch/sports', supportsLinearTv: false, exclusiveKeywords: ['peacock'] },
  { id: 'paramount_plus', name: 'Paramount+', shortName: 'Paramount+', category: 'streaming', url: 'https://www.paramountplus.com/shows/sports/', supportsLinearTv: false, exclusiveKeywords: ['paramount+'] },
  { id: 'max', name: 'Max', shortName: 'Max', category: 'streaming', url: 'https://www.max.com/sports', supportsLinearTv: false, exclusiveKeywords: ['max', 'b/r sports'] },
];

const DEFAULT_STREAMING_PREFS = {
  primaryCableProvider: 'directv',
  enabledProviders: ['directv', 'sunday_ticket', 'espn_plus'],
  customProviders: [],
};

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
  statsSport: 'MLB',
  capSport: 'NHL',
  edgesSportFilter: 'ALL',
  standingsSport: 'NFL',
  newsSportFilter: 'ALL',
  dateFilter: 'today',
  betFilter: 'ALL',
  activeGameCenterId: null,
  activeGameCenterTab: 'gamecast',
  boxscoreTeamSide: 'away',
  rawFetchedGames: [],
  games: [],
  newsArticles: [],
  standingsMap: {},
  standingsTables: { NFL: [], NBA: [], NHL: [], NCAAF: [], NCAAM: [], MLB: [], EPL: [] },
  standingsState: {
    groupBy: 'division',
    statusFilter: 'all',
    searchQuery: '',
    sortBy: {},
  },
  users: [],
  activeUserId: null,
  editingUserId: null,
  pendingImportedProfiles: null,
  confirmingClearHistory: false,
  draggedSportIdx: null,
  prefs: {
    sportOrder: [...LEAGUES],
    hiddenSports: [],
    favorites: [...DEFAULT_FAVORITES],
    strictLiveOnly: false,
    unitSize: 100,
    density: 'full',
    mobileCardMode: 'compressed',
    streamingPrefs: {
      primaryCableProvider: DEFAULT_STREAMING_PREFS.primaryCableProvider,
      enabledProviders: [...DEFAULT_STREAMING_PREFS.enabledProviders],
      customProviders: [],
    },
  },
  bets: [],
  statsState: {
    subView: 'team',
    mlbGroup: 'hitting',
    nflSide: 'offense',
    nflPlayerCat: 'passing',
    nhlPlayerCat: 'skaters',
    season: new Date().getFullYear(),
    selectedTeamId: '',
    searchQuery: '',
    sortBy: {},
    mlbTeams: null,
    mlbTeamStats: {},
    mlbTeamAdv: {},
    mlbPlayerAdv: {},
    mlbLeaders: {},
    mlbRosters: {},
    espnLeaders: {},
    espnRosters: {},
    espnTeamStats: {},
    espnTeamAdv: {},
    espnPlayerAdv: {},
    playerModal: null,
    loadingKey: null,
  },
  capState: {
    subView: 'team',
    faType: 'UFA',
    selectedTeam: {},
    searchQuery: '',
    sortBy: {},
    simExcluded: {},
    cache: {
      nhlTeams: null,
      nhlTeam: {},
      nhlFa: {},
      nflTeams: null,
      nflTeam: {},
      nbaTeams: null,
      nbaTeam: {},
      mlbTeams: null,
      mlbTeam: {},
    },
  },
  sportChartInstance: null,
  momentumChartInstance: null,
  isInitialLoading: true,
  livePollTimer: null,
  isLivePollInFlight: false,
  lastLivePollAt: 0,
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

function sanitizeHiddenSports(hidden) {
  if (!Array.isArray(hidden)) return [];
  const valid = [];
  for (const s of hidden) {
    const upper = String(s || '').toUpperCase();
    if (LEAGUES.includes(upper) && !valid.includes(upper)) {
      valid.push(upper);
    }
  }
  return valid;
}

function isSportHidden(sport) {
  const upper = String(sport || '').toUpperCase();
  return Array.isArray(appState.prefs?.hiddenSports) && appState.prefs.hiddenSports.includes(upper);
}

function getOrderedSports() {
  return sanitizeSportOrder(appState.prefs?.sportOrder);
}

function getVisibleSports() {
  return getOrderedSports().filter(s => !isSportHidden(s));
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

function sanitizeProviderUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return '';
    // Never allow embedded user:password credentials in saved provider URLs
    if (parsed.username || parsed.password) return '';
    return parsed.href;
  } catch (_e) {
    return '';
  }
}

function sanitizeStreamingPrefs(raw) {
  const customProviders = [];
  if (Array.isArray(raw?.customProviders)) {
    const seenIds = new Set(PROVIDER_CATALOG.map(p => p.id));
    for (let i = 0; i < raw.customProviders.length; i++) {
      const cp = raw.customProviders[i];
      if (!cp || typeof cp !== 'object') continue;
      const name = String(cp.name || '').trim().slice(0, 28);
      const url = sanitizeProviderUrl(cp.url);
      if (!name || !url) continue;
      let id = String(cp.id || `custom-${i}`).replace(/[^a-zA-Z0-9_-]/g, '') || `custom-${i}`;
      if (seenIds.has(id)) id = `${id}-${i}`;
      seenIds.add(id);
      customProviders.push({ id, name, shortName: name, category: 'custom', url, supportsLinearTv: true, exclusiveKeywords: [] });
    }
  }

  const allValidIds = new Set([...PROVIDER_CATALOG.map(p => p.id), ...customProviders.map(c => c.id)]);
  const enabledProviders = Array.isArray(raw?.enabledProviders)
    ? Array.from(new Set(raw.enabledProviders.filter(id => allValidIds.has(id))))
    : [...DEFAULT_STREAMING_PREFS.enabledProviders];

  const primaryCandidate = String(raw?.primaryCableProvider || '');
  const primaryCableProvider = allValidIds.has(primaryCandidate)
    ? primaryCandidate
    : DEFAULT_STREAMING_PREFS.primaryCableProvider;

  if (allValidIds.has(primaryCableProvider) && !enabledProviders.includes(primaryCableProvider) && raw?.primaryCableProvider === undefined) {
    enabledProviders.unshift(primaryCableProvider);
  }

  return {
    primaryCableProvider,
    enabledProviders,
    customProviders,
  };
}

function getAllProviders(streamingPrefs = appState.prefs?.streamingPrefs) {
  const sp = sanitizeStreamingPrefs(streamingPrefs);
  return [...PROVIDER_CATALOG, ...sp.customProviders];
}

function resolveWatchStreams(game, streamingPrefs = appState.prefs?.streamingPrefs) {
  const sp = sanitizeStreamingPrefs(streamingPrefs);
  const allProviders = getAllProviders(sp);
  const byId = new Map(allProviders.map(p => [p.id, p]));
  const enabledSet = new Set(sp.enabledProviders);

  const broadcastStr = String(game?.broadcast || 'TBD');
  const tokens = broadcastStr
    .split(/·|,|\/|\|/)
    .map(t => t.trim())
    .filter(Boolean);
  const lowerFull = broadcastStr.toLowerCase();

  const isLinearChannel = (tok) => {
    const t = tok.toLowerCase();
    if (!t || t === 'tbd') return false;
    if (t.includes('espn+') || t.includes('espn plus') || t.includes('prime video') || t.includes('peacock') || t.includes('paramount+')) return false;
    if (t === 'local tv' || t === 'local') return true;
    const linearPatterns = [
      'espn', 'abc', 'fox', 'cbs', 'nbc', 'tnt', 'tbs', 'trutv', 'fs1', 'fs2',
      'nfl network', 'nfln', 'nba tv', 'nbatv', 'nhl network', 'nhln', 'mlb network', 'mlbn',
      'btn', 'big ten', 'sec network', 'secn', 'acc network', 'accn', 'usa', 'cw', 'ion',
      'msg', 'yes', 'sny', 'nesn', 'masn', 'bally', 'fanduel sports', 'marquee', 'altitude', 'space city', 'nbc sports', 'cbssn',
    ];
    return linearPatterns.some(pat => t === pat || t.startsWith(pat + ' ') || t.includes(pat));
  };

  const hasLinearBroadcast = tokens.some(isLinearChannel);
  const matchedExclusives = [];
  for (const p of allProviders) {
    if (p.exclusiveKeywords && p.exclusiveKeywords.some(kw => lowerFull.includes(kw))) {
      matchedExclusives.push(p);
    }
  }

  const primaryCable = byId.get(sp.primaryCableProvider) || byId.get('directv') || PROVIDER_CATALOG[0];
  const cableIsEnabled = enabledSet.has(primaryCable.id);

  // Check if Sunday afternoon NFL game on FOX/CBS for Sunday Ticket option
  let isSundayAfternoonNfl = false;
  if (game?.sport === 'NFL' && (lowerFull.includes('fox') || lowerFull.includes('cbs'))) {
    const startDt = game.startTime ? new Date(game.startTime) : null;
    if (!startDt || startDt.getDay() === 0) {
      isSundayAfternoonNfl = true;
    }
  }

  let primary = null;
  const alternates = [];
  const pushAlt = (prov, note = '') => {
    if (!prov || (primary && prov.id === primary.id)) return;
    if (!alternates.some(a => a.id === prov.id)) {
      alternates.push({ ...prov, note });
    }
  };

  const enabledExclusives = matchedExclusives.filter(p => enabledSet.has(p.id));

  if (matchedExclusives.length > 0 && !hasLinearBroadcast) {
    // Streaming exclusive (e.g. ESPN+, Prime Video, Peacock)
    primary = enabledExclusives[0] || matchedExclusives[0];
    if (cableIsEnabled) {
      pushAlt(primaryCable, 'Check cable guide / simulcast');
    }
  } else if (cableIsEnabled) {
    primary = primaryCable;
  } else if (isSundayAfternoonNfl && enabledSet.has('sunday_ticket')) {
    primary = byId.get('sunday_ticket');
  } else if (enabledExclusives.length > 0) {
    primary = enabledExclusives[0];
  } else {
    const firstEnabled = allProviders.find(p => enabledSet.has(p.id));
    primary = firstEnabled || primaryCable;
  }

  // Populate clean alternate options
  for (const ex of enabledExclusives) {
    pushAlt(ex, 'Streaming option');
  }
  if (isSundayAfternoonNfl && enabledSet.has('sunday_ticket')) {
    pushAlt(byId.get('sunday_ticket'), 'Out-of-market Sunday games');
  }
  for (const cp of sp.customProviders) {
    if (enabledSet.has(cp.id)) {
      pushAlt(cp, 'Custom provider');
    }
  }
  for (const p of allProviders) {
    if (enabledSet.has(p.id) && p.supportsLinearTv && hasLinearBroadcast) {
      pushAlt(p, 'Live TV channel');
    }
  }

  return {
    primary,
    alternates: alternates.slice(0, 4),
    broadcastLabel: broadcastStr,
  };
}

function normalizeUserProfile(rawUser, idx = 0) {
  const prefs = rawUser?.prefs || {};
  return {
    id: String(rawUser?.id || `user-${Date.now()}-${idx}`),
    name: String(rawUser?.name || `User ${idx + 1}`).trim().slice(0, 28) || `User ${idx + 1}`,
    prefs: {
      sportOrder: sanitizeSportOrder(prefs.sportOrder),
      hiddenSports: sanitizeHiddenSports(prefs.hiddenSports),
      favorites: Array.isArray(prefs.favorites) ? prefs.favorites.map(f => ({ ...f })) : [],
      strictLiveOnly: Boolean(prefs.strictLiveOnly),
      unitSize: Math.max(1, parseFloat(prefs.unitSize) || 100),
      density: prefs.density === 'compact' ? 'compact' : 'full',
      mobileCardMode: prefs.mobileCardMode === 'full' ? 'full' : 'compressed',
      streamingPrefs: sanitizeStreamingPrefs(prefs.streamingPrefs),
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
    hiddenSports: sanitizeHiddenSports(user.prefs.hiddenSports),
    favorites: Array.isArray(user.prefs.favorites) ? user.prefs.favorites.map(f => ({ ...f })) : [],
    strictLiveOnly: Boolean(user.prefs.strictLiveOnly),
    unitSize: Math.max(1, parseFloat(user.prefs.unitSize) || 100),
    density: user.prefs.density === 'compact' ? 'compact' : 'full',
    mobileCardMode: user.prefs.mobileCardMode === 'full' ? 'full' : 'compressed',
    streamingPrefs: sanitizeStreamingPrefs(user.prefs.streamingPrefs),
  };
  appState.bets = Array.isArray(user.bets) ? user.bets.map(b => ({ ...b })) : [];
}

function buildCompactCookiePayload(users, activeUserId) {
  const active = (Array.isArray(users) ? users.find(u => u.id === activeUserId) : null) || users?.[0];
  if (!active) return null;
  const sp = sanitizeStreamingPrefs(active.prefs?.streamingPrefs);
  const base = {
    v: 1,
    activeUserId: active.id,
    name: String(active.name || 'User 1').slice(0, 28),
    prefs: {
      sportOrder: sanitizeSportOrder(active.prefs?.sportOrder),
      hiddenSports: sanitizeHiddenSports(active.prefs?.hiddenSports),
      favorites: (active.prefs?.favorites || []).slice(0, 24).map(f => ({
        s: f.sport,
        a: f.abbr,
        n: String(f.name || f.abbr || '').slice(0, 32),
        i: String(f.espnId || ''),
      })),
      strictLiveOnly: Boolean(active.prefs?.strictLiveOnly),
      unitSize: Math.max(1, parseFloat(active.prefs?.unitSize) || 100),
      density: active.prefs?.density === 'compact' ? 'compact' : 'full',
      mobileCardMode: active.prefs?.mobileCardMode === 'full' ? 'full' : 'compressed',
      streamingPrefs: {
        primaryCableProvider: sp.primaryCableProvider,
        enabledProviders: sp.enabledProviders.slice(0, 15),
        customProviders: (sp.customProviders || []).slice(0, 4),
      },
    },
  };
  let encoded = encodeURIComponent(JSON.stringify(base));
  if (encoded.length > 3600) {
    base.prefs.customProviders = [];
    base.prefs.favorites = base.prefs.favorites.slice(0, 12);
    encoded = encodeURIComponent(JSON.stringify(base));
  }
  return encoded.length <= 3800 ? encoded : null;
}

function writeCookiePrefs(users, activeUserId) {
  try {
    const encoded = buildCompactCookiePayload(users, activeUserId);
    if (!encoded) return;
    document.cookie = `${COOKIE_PREFS_KEY}=${encoded}; max-age=31536000; path=/; SameSite=Lax`;
  } catch (_e) {}
}

function readCookiePrefs() {
  try {
    const prefix = `${COOKIE_PREFS_KEY}=`;
    const parts = String(document.cookie || '').split(';');
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        const raw = decodeURIComponent(trimmed.slice(prefix.length));
        const parsed = JSON.parse(raw);
        if (parsed && parsed.prefs) {
          const favs = Array.isArray(parsed.prefs.favorites)
            ? parsed.prefs.favorites.map(f => ({
                sport: f.s || f.sport || 'NFL',
                abbr: f.a || f.abbr || '',
                name: f.n || f.name || f.a || '',
                espnId: f.i || f.espnId || '',
              })).filter(f => f.abbr)
            : [...DEFAULT_FAVORITES];
          return {
            activeUserId: parsed.activeUserId || 'user-1',
            user: normalizeUserProfile({
              id: parsed.activeUserId || 'user-1',
              name: parsed.name || 'User 1',
              prefs: {
                ...parsed.prefs,
                favorites: favs,
              },
              bets: buildDefaultDemoBets(),
            }, 0),
          };
        }
      }
    }
  } catch (_e) {}
  return null;
}

function openGamePlanIdb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IDB open error'));
  });
}

async function writeProfilesToIdb(users, activeUserId) {
  try {
    const db = await openGamePlanIdb();
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put({ users, activeUserId, savedAt: Date.now() }, IDB_KEY);
    tx.oncomplete = () => db.close();
    tx.onerror = () => db.close();
  } catch (_e) {}
}

async function readProfilesFromIdb() {
  try {
    const db = await openGamePlanIdb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(IDB_KEY);
      req.onsuccess = () => {
        db.close();
        resolve(req.result || null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch (_e) {
    return null;
  }
}

function saveProfilesToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(appState.users));
    if (appState.activeUserId) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, appState.activeUserId);
    }
  } catch (_e) {}
  writeCookiePrefs(appState.users, appState.activeUserId);
  writeProfilesToIdb(appState.users, appState.activeUserId);
}

function persistActiveUserProfile() {
  const user = getActiveUser();
  if (user) {
    user.prefs = {
      sportOrder: sanitizeSportOrder(appState.prefs.sportOrder),
      hiddenSports: sanitizeHiddenSports(appState.prefs.hiddenSports),
      favorites: Array.isArray(appState.prefs.favorites) ? appState.prefs.favorites.map(f => ({ ...f })) : [],
      strictLiveOnly: Boolean(appState.prefs.strictLiveOnly),
      unitSize: Math.max(1, parseFloat(appState.prefs.unitSize) || 100),
      density: appState.prefs.density === 'compact' ? 'compact' : 'full',
      mobileCardMode: appState.prefs.mobileCardMode === 'full' ? 'full' : 'compressed',
      streamingPrefs: sanitizeStreamingPrefs(appState.prefs.streamingPrefs),
    };
    user.bets = Array.isArray(appState.bets) ? appState.bets.map(b => ({ ...b })) : [];
  }
  saveProfilesToStorage();
  if (user) {
    window.gamePlanCloud?.scheduleProfileSync?.(user, appState.activeUserId);
  }
}

function syncActiveLeagueSelectionsToVisible() {
  const visible = getVisibleSports();
  if (!visible.includes(appState.standingsSport)) {
    appState.standingsSport = visible[0] || 'NFL';
  }
  if (!visible.includes(appState.statsSport)) {
    appState.statsSport = visible.includes('MLB') ? 'MLB' : (visible[0] || 'NFL');
    appState.statsState.selectedTeamId = '';
  }
  if (!['ALL', 'MY_TEAMS', 'LIVE'].includes(appState.sportFilter) && !visible.includes(appState.sportFilter)) {
    appState.sportFilter = 'ALL';
  }
  if (!['ALL', 'MY_TEAMS'].includes(appState.newsSportFilter) && !visible.includes(appState.newsSportFilter)) {
    appState.newsSportFilter = 'ALL';
  }
}

async function hydrateFromIndexedDbIfDefault() {
  const cloud = window.gamePlanCloud?.getState?.();
  if (cloud?.isSignedIn) return;
  const idbData = await readProfilesFromIdb();
  if (!idbData || !Array.isArray(idbData.users) || idbData.users.length === 0) return;

  appState.users = idbData.users.map((u, idx) => normalizeUserProfile(u, idx));
  const matched = appState.users.find(u => u.id === idbData.activeUserId) || appState.users[0];
  appState.activeUserId = matched.id;
  syncActiveUserToAppState();
  syncActiveLeagueSelectionsToVisible();
  saveProfilesToStorage();

  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  if (appState.activeMainView === 'settings') renderSettingsView();
}

function loadProfiles() {
  let users = [];
  let loadedFromLocalOrCookie = false;
  try {
    const rawProfiles = localStorage.getItem(STORAGE_KEYS.PROFILES);
    if (rawProfiles) {
      const parsed = JSON.parse(rawProfiles);
      if (Array.isArray(parsed) && parsed.length > 0) {
        users = parsed.map((u, idx) => normalizeUserProfile(u, idx));
        loadedFromLocalOrCookie = true;
      }
    }
  } catch (_e) {}

  let storedActiveId = null;
  try {
    storedActiveId = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
  } catch (_e) {}

  if (users.length === 0) {
    const cookieRestore = readCookiePrefs();
    if (cookieRestore && cookieRestore.user) {
      users = [cookieRestore.user];
      storedActiveId = cookieRestore.activeUserId;
      loadedFromLocalOrCookie = true;
    }
  }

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
          hiddenSports: sanitizeHiddenSports(legacyPrefs.hiddenSports),
          favorites: initialFavorites,
          strictLiveOnly: Boolean(legacyPrefs.strictLiveOnly),
          unitSize: legacyPrefs.unitSize || 100,
          density: legacyPrefs.density || 'full',
          mobileCardMode: legacyPrefs.mobileCardMode === 'full' ? 'full' : 'compressed',
          streamingPrefs: sanitizeStreamingPrefs(legacyPrefs.streamingPrefs),
        },
        bets: initialBets,
      }, 0),
    ];
  }

  appState.users = users;
  const matched = users.find(u => u.id === storedActiveId) || users[0];
  appState.activeUserId = matched.id;
  syncActiveUserToAppState();
  syncActiveLeagueSelectionsToVisible();
  saveProfilesToStorage();

  if (navigator.storage?.persist) {
    navigator.storage.persist().catch(() => {});
  }
  if (!loadedFromLocalOrCookie) {
    hydrateFromIndexedDbIfDefault();
  }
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
  for (const bet of appState.bets) {
    window.gamePlanCloud?.createCloudBet?.(appState.activeUserId, bet);
  }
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

async function safeFetchJson(url, timeoutMs = 7000, bypassCache = false, ttlMs = CACHE_TTL_MS) {
  if (!bypassCache) {
    const cached = getCachedResponse(url, ttlMs);
    if (cached) return { ok: true, data: cached, fromCache: true };
  }
  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
      clearTimeout(timer);
      if ((res.status === 503 || res.status === 429) && attempt === 0) {
        await new Promise(r => setTimeout(r, 350));
        continue;
      }
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
      const json = await res.json();
      setCachedResponse(url, json);
      return { ok: true, data: json, fromCache: false };
    } catch (err) {
      clearTimeout(timer);
      if (attempt === 0 && err.name !== 'AbortError') {
        await new Promise(r => setTimeout(r, 250));
        continue;
      }
      return { ok: false, error: err.name === 'AbortError' ? 'Timeout' : err.message };
    }
  }
  return { ok: false, error: 'Failed' };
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

function getDefaultClincherDesc(code, sport) {
  const c = String(code || '').toLowerCase();
  if (c === '*') return 'Clinched Best League Record / #1 Seed';
  if (c === 'z') return 'Clinched Conference / First-Round Bye';
  if (c === 'x') return sport === 'MLB' ? 'Clinched Division' : 'Clinched Division / Playoff Berth';
  if (c === 'y') return sport === 'MLB' ? 'Clinched Wild Card' : 'Clinched Playoff Berth';
  if (c === 'p') return 'Clinched Playoff Berth';
  if (c === 'e') return 'Eliminated from Playoff Contention';
  return '';
}

function parseEspnStandings(data, sport) {
  const map = {};
  const divisions = [];
  try {
    const children = data?.children || [];
    const walkGroups = (groups, parentName = '') => {
      for (const g of groups) {
        const groupName = g.name || g.shortName || '';
        const conferenceName = parentName || groupName || sport;
        const divisionName = parentName ? groupName : groupName;
        const divTitle = [parentName, groupName].filter(Boolean).join(' · ');
        if (g.standings?.entries) {
          const rows = [];
          for (const entry of g.standings.entries) {
            const abbr = entry.team?.abbreviation;
            if (!abbr) continue;
            const stats = entry.stats || [];
            const findStatObj = (names) => stats.find(st => names.includes(st.name) || names.includes(st.abbreviation)) || null;
            const findStat = (names) => {
              const s = findStatObj(names);
              return s ? parseFloat(s.value) : null;
            };
            const findDisplay = (names) => {
              const s = findStatObj(names);
              return s ? s.displayValue : null;
            };
            const wins = findStat(['wins', 'W']) ?? 0;
            const losses = findStat(['losses', 'L']) ?? 0;
            const ties = findStat(['ties', 'T', 'otLosses', 'OTL']);
            const computedGp = wins + losses + (ties ?? 0);
            const gamesPlayed = findStat(['gamesPlayed', 'GP']) || (computedGp > 0 ? computedGp : 1);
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
            const record = ties !== null && ties > 0 ? `${wins}-${losses}-${ties}` : `${wins}-${losses}`;
            const pts = findStat(['points', 'PTS']);
            const winPct = findDisplay(['winPercent', 'leagueWinPercent', 'PCT']) || (gamesPlayed > 0 ? (wins / gamesPlayed).toFixed(3).replace(/^0/, '') : '.000');
            const diff = findDisplay(['pointDifferential', 'DIFF', 'differential']) || (ppg !== null && papg !== null ? `${(ppg - papg) >= 0 ? '+' : ''}${(ppg - papg).toFixed(1)}` : '0.0');
            const streak = findDisplay(['streak']) || '-';
            const l10 = findDisplay(['Last Ten Games', 'L10', 'last10']) || '';
            const seed = findStat(['playoffSeed', 'rank']);
            const gbRaw = findDisplay(['gamesBehind', 'GB']);
            const clincherObj = findStatObj(['clincher']);
            const clincher = clincherObj?.displayValue ? String(clincherObj.displayValue).trim().toLowerCase() : '';
            const clincherDesc = clincherObj?.description || getDefaultClincherDesc(clincher, sport);

            map[`${sport}:${abbr}`] = { ppg, papg, streak, l10 };
            rows.push({
              id: entry.team?.id || '',
              abbr,
              name: entry.team?.displayName || abbr,
              logo: entry.team?.logos?.[0]?.href || '',
              conference: conferenceName,
              division: divisionName,
              wins,
              losses,
              ties: ties ?? 0,
              record,
              pts,
              winPct,
              metric: (sport === 'NHL' || sport === 'EPL') && pts !== null ? pts : winPct,
              gb: gbRaw || '-',
              seed: seed !== null && !Number.isNaN(seed) ? seed : null,
              clincher,
              clincherDesc,
              ppg: ppg !== null ? ppg.toFixed(1) : '-',
              papg: papg !== null ? papg.toFixed(1) : '-',
              diff,
              streak,
              l10: l10 || '-',
            });

            // Merge into TEAM_DIRECTORY so Settings dropdown & Stats rosters stay comprehensive
            if (TEAM_DIRECTORY[sport]) {
              const existingTeam = TEAM_DIRECTORY[sport].find(t => teamAbbrMatches(t.abbr, abbr));
              if (existingTeam) {
                if (!existingTeam.espnId && entry.team?.id) existingTeam.espnId = entry.team.id;
                if (!existingTeam.logo && entry.team?.logos?.[0]?.href) existingTeam.logo = entry.team.logos[0].href;
              } else {
                TEAM_DIRECTORY[sport].push({
                  abbr,
                  name: entry.team?.displayName || abbr,
                  color: entry.team?.color ? `#${entry.team.color}` : '#1e293b',
                  espnId: entry.team?.id || '',
                  logo: entry.team?.logos?.[0]?.href || '',
                });
              }
            }
          }
          if (rows.length > 0) {
            divisions.push({
              title: divTitle || `${sport} Standings`,
              conference: conferenceName,
              division: divisionName,
              rows,
            });
          }
        }
        if (g.children) walkGroups(g.children, groupName || parentName);
      }
    };
    walkGroups(children);
  } catch (_e) {}
  return { map, divisions };
}

async function ensureEspnStandingsLoaded(sport, forceRefresh = false) {
  if (!forceRefresh && Array.isArray(appState.standingsTables[sport]) && appState.standingsTables[sport].length > 0) {
    return appState.standingsTables[sport];
  }
  const url = ESPN_ENDPOINTS[sport]?.standings;
  if (!url) return [];
  const res = await safeFetchJson(url, 6500, forceRefresh, CACHE_TTL_MS);
  if (res.ok && res.data) {
    const parsed = parseEspnStandings(res.data, sport);
    Object.assign(appState.standingsMap, parsed.map);
    if (parsed.divisions.length > 0) {
      appState.standingsTables[sport] = parsed.divisions;
    }
  }
  return appState.standingsTables[sport] || [];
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
      detailsHydrated: false,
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

  appState.isInitialLoading = false;
  appState.rawFetchedGames = dedupedWave1;
  appState.games = finalizeGamesList(dedupedWave1);
  const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const syncEl = document.getElementById('lastSyncText');
  if (syncEl) syncEl.textContent = nowStr;

  renderAll();
  scheduleLivePolling();
  hydrateCoreOddsForUpcoming(dedupedWave1).then(() => {
    appState.games = finalizeGamesList(appState.rawFetchedGames || dedupedWave1);
    renderAll();
  });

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

function getGameCardActionSignature(g) {
  if (!g) return '';
  const topLeader = g.leaders?.[0] ? `${g.leaders[0].cat}|${g.leaders[0].player}|${g.leaders[0].stat}` : '';
  return [
    g.id,
    g.state,
    g.statusText,
    g.away?.score ?? '',
    g.home?.score ?? '',
    g.away?.record ?? '',
    g.home?.record ?? '',
    g.situation || '',
    g.possessionTeamAbbr || '',
    topLeader,
    g.odds?.spread ?? '',
    g.odds?.total ?? '',
    g.broadcast || '',
  ].join('~');
}

function getGameDetailsActionSignature(g) {
  if (!g) return '';
  const lastScoring = g.scoringPlays?.[g.scoringPlays.length - 1];
  const latestPlay = g.recentPlays?.[0];
  const lastWp = g.winProbabilitySeries?.[g.winProbabilitySeries.length - 1];
  return [
    getGameCardActionSignature(g),
    g.scoringPlays?.length || 0,
    lastScoring ? `${lastScoring.period}|${lastScoring.text}|${lastScoring.awayScore}-${lastScoring.homeScore}` : '',
    g.recentPlays?.length || 0,
    latestPlay ? `${latestPlay.period}|${latestPlay.text}` : '',
    JSON.stringify(g.teamStats || []),
    g.boxscorePlayers?.length || 0,
    g.boxscorePlayers?.[0]?.rows?.[0]?.stats?.join(',') || '',
    g.winProbabilitySeries?.length || 0,
    lastWp ? `${lastWp.label}:${lastWp.homeProb}` : '',
    g.injuries?.length || 0,
  ].join('||');
}

function mergeHydratedGameDetails(prevGame, freshGame) {
  if (!prevGame || !freshGame) return freshGame;
  const merged = { ...freshGame };
  const detailKeys = [
    'winProbabilitySeries',
    'espnPredictorHome',
    'scoringPlays',
    'recentPlays',
    'detailsHydrated',
    'teamStats',
    'boxscorePlayers',
    'lastFiveGames',
    'injuries',
  ];
  for (const k of detailKeys) {
    if (prevGame[k] !== undefined && (merged[k] === undefined || (Array.isArray(merged[k]) && merged[k].length === 0) || merged[k] === false)) {
      merged[k] = prevGame[k];
    }
  }
  return merged;
}

function getFilteredScoreboardGames() {
  let filtered = appState.games.filter(g => !isSportHidden(g.sport));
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
  return filtered;
}

function applyScoreboardIncrementalUpdate(changedIds, prevLiveSig) {
  const nextLiveSig = appState.games
    .filter(g => g.state === 'in' && !isSportHidden(g.sport))
    .slice(0, 12)
    .map(g => `${g.id}:${g.away.score}-${g.home.score}:${g.statusText}`)
    .join('|');
  if (nextLiveSig !== prevLiveSig) {
    renderLiveTicker();
  }

  if (appState.activeMainView === 'edges') {
    renderEdgesView();
    return;
  }
  if (appState.activeMainView !== 'scoreboard') return;

  const gameMap = new Map(appState.games.map(g => [g.id, g]));
  const favGrid = document.getElementById('myTeamsGrid');
  const container = document.getElementById('leagueSectionsContainer');
  if (!favGrid || !container) {
    renderDateStrip();
    renderScoreboard();
    return;
  }

  const desiredFavIds = appState.sportFilter === 'LIVE'
    ? []
    : Array.from(new Map(getPinnedFavoriteMatchups().map(e => [e.game.id, e.game])).keys());
  const currentFavEls = Array.from(favGrid.querySelectorAll('[data-game-card]'));
  const currentFavIds = currentFavEls.map(el => el.getAttribute('data-game-card'));

  const visibleSports = getVisibleSports();
  const filtered = getFilteredScoreboardGames();
  const desiredLeagueIds = [];
  const desiredLiveBySport = {};
  for (const sport of visibleSports) {
    const lgGames = filtered.filter(g => g.sport === sport);
    if (lgGames.length === 0) continue;
    desiredLiveBySport[sport] = lgGames.filter(g => g.state === 'in').length;
    for (const g of lgGames) desiredLeagueIds.push(g.id);
  }
  const currentLeagueEls = Array.from(container.querySelectorAll('[data-game-card]'));
  const currentLeagueIds = currentLeagueEls.map(el => el.getAttribute('data-game-card'));

  const sameOrder = (a, b) => a.length === b.length && a.every((v, idx) => v === b[idx]);
  if (!sameOrder(currentFavIds, desiredFavIds) || !sameOrder(currentLeagueIds, desiredLeagueIds)) {
    renderDateStrip();
    renderScoreboard();
    return;
  }

  // Exact same cards & layout: patch only the cards that actually had a new action
  for (const el of currentFavEls) {
    const id = el.getAttribute('data-game-card');
    if (changedIds.has(id) && gameMap.has(id)) {
      el.outerHTML = renderGameCard(gameMap.get(id), true);
    }
  }
  for (const el of currentLeagueEls) {
    const id = el.getAttribute('data-game-card');
    if (changedIds.has(id) && gameMap.has(id)) {
      el.outerHTML = renderGameCard(gameMap.get(id), false);
    }
  }
  for (const sport of Object.keys(desiredLiveBySport)) {
    const badgeEl = container.querySelector(`[data-league-live-badge="${sport}"]`);
    if (badgeEl) {
      const cnt = desiredLiveBySport[sport];
      const nextText = cnt > 0 ? `${cnt} LIVE` : '';
      if (badgeEl.textContent !== nextText) badgeEl.textContent = nextText;
    }
  }
}

async function runLiveScorecardPoll() {
  if (document.hidden || appState.isLivePollInFlight || appState.isInitialLoading) return;
  const todayIso = formatLocalIsoOffset(0);
  const shouldPoll = appState.games.some(g =>
    !g.isSample && (g.state === 'in' || (g.state === 'pre' && getGameLocalIsoDate(g) === todayIso))
  );
  if (!shouldPoll) return;

  appState.isLivePollInFlight = true;
  appState.lastLivePollAt = Date.now();
  try {
    const datesToPoll = [{ bucket: 'today', ymd: formatYYYYMMDD(0) }];
    if (/^\d{4}-\d{2}-\d{2}$/.test(appState.dateFilter) && appState.dateFilter !== todayIso) {
      const hasActiveOnSelectedDate = appState.games.some(g =>
        !g.isSample && getGameLocalIsoDate(g) === appState.dateFilter && (g.state === 'in' || g.state === 'pre')
      );
      if (hasActiveOnSelectedDate) {
        datesToPoll.push({ bucket: 'selected', ymd: appState.dateFilter.replace(/-/g, '') });
      }
    }

    const freshRes = await fetchScoreboardDates(datesToPoll, true);
    if (freshRes.length > 0) {
      const baseRaw = appState.rawFetchedGames.length > 0
        ? appState.rawFetchedGames
        : appState.games.filter(g => !g.isSample);
      const prevRawMap = new Map(baseRaw.map(g => [g.id, g]));
      const updatedMap = new Map();
      for (const fg of freshRes) {
        updatedMap.set(fg.id, mergeHydratedGameDetails(prevRawMap.get(fg.id), fg));
      }

      const nextRaw = baseRaw.map(g => updatedMap.get(g.id) || g);
      for (const [id, fg] of updatedMap.entries()) {
        if (!prevRawMap.has(id)) nextRaw.push(fg);
      }

      const prevGamesMap = new Map(appState.games.map(g => [g.id, g]));
      const prevLiveSig = appState.games
        .filter(g => g.state === 'in' && !isSportHidden(g.sport))
        .slice(0, 12)
        .map(g => `${g.id}:${g.away.score}-${g.home.score}:${g.statusText}`)
        .join('|');

      const nextGames = finalizeGamesList(nextRaw);
      const changedIds = new Set();

      for (const ng of nextGames) {
        const prev = prevGamesMap.get(ng.id);
        if (!prev || getGameCardActionSignature(prev) !== getGameCardActionSignature(ng)) {
          changedIds.add(ng.id);
        }
      }
      const nextGamesIds = new Set(nextGames.map(g => g.id));
      for (const pg of appState.games) {
        if (!nextGamesIds.has(pg.id)) changedIds.add(pg.id);
      }

      // Only update UI when there is an actual new action / change
      if (changedIds.size > 0) {
        appState.rawFetchedGames = nextRaw;
        appState.games = nextGames;
        const syncEl = document.getElementById('lastSyncText');
        if (syncEl) syncEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        applyScoreboardIncrementalUpdate(changedIds, prevLiveSig);
        if (appState.activeGameCenterId && changedIds.has(appState.activeGameCenterId)) {
          const activeGame = nextGames.find(g => g.id === appState.activeGameCenterId);
          if (activeGame) renderGameCenterHero(activeGame);
        }
      }
    }

    if (appState.activeGameCenterId) {
      await hydrateGameDetails(appState.activeGameCenterId, true, true);
    }
  } finally {
    appState.isLivePollInFlight = false;
  }
}

function scheduleLivePolling() {
  if (appState.livePollTimer) clearInterval(appState.livePollTimer);
  const todayIso = formatLocalIsoOffset(0);
  const shouldPoll = appState.games.some(g =>
    !g.isSample && (g.state === 'in' || (g.state === 'pre' && getGameLocalIsoDate(g) === todayIso))
  );
  if (!shouldPoll) return;
  appState.livePollTimer = setInterval(runLiveScorecardPoll, 30000);
}

async function hydrateGameDetails(gameId, bypassCache = false, silentIfUnchanged = false) {
  const game = appState.games.find(g => g.id === gameId);
  if (!game || game.isSample) return;
  const endpoint = ESPN_ENDPOINTS[game.sport]?.summary;
  if (!endpoint) return;

  const beforeSig = silentIfUnchanged ? getGameDetailsActionSignature(game) : '';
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

  const resolveEventTeamAbbr = (teamObj) => {
    if (!teamObj) return '';
    if (teamObj.abbreviation) return teamObj.abbreviation;
    const tid = teamObj.id ? String(teamObj.id) : '';
    if (tid) {
      if (String(game.away?.id) === tid) return game.away.abbr;
      if (String(game.home?.id) === tid) return game.home.abbr;
    }
    return '';
  };

  // Scoring Log (supports ESPN scoringPlays, plays[].scoringPlay, drives, and soccer keyEvents/details)
  const extractedScoring = [];
  if (Array.isArray(data.scoringPlays) && data.scoringPlays.length > 0) {
    for (const sp of data.scoringPlays) {
      extractedScoring.push({
        period: `${sp.period?.displayValue || ''} ${sp.clock?.displayValue || ''}`.trim() || 'Score',
        team: resolveEventTeamAbbr(sp.team),
        text: sp.text || sp.type?.text || 'Scoring play',
        awayScore: sp.awayScore ?? '-',
        homeScore: sp.homeScore ?? '-',
        points: Number(sp.scoreValue) || 0,
      });
    }
  } else if (Array.isArray(data.plays) && data.plays.length > 0) {
    for (const pl of data.plays) {
      if (pl.scoringPlay === true || Number(pl.scoreValue) > 0) {
        extractedScoring.push({
          period: `${pl.period?.displayValue || ''} ${pl.clock?.displayValue || ''}`.trim() || 'Score',
          team: resolveEventTeamAbbr(pl.team),
          text: pl.text || pl.type?.text || 'Scoring play',
          awayScore: pl.awayScore ?? '-',
          homeScore: pl.homeScore ?? '-',
          points: Number(pl.scoreValue) || 0,
        });
      }
    }
  } else if (Array.isArray(data.drives?.previous) || data.drives?.current) {
    const allDrives = [...(data.drives.previous || [])];
    if (data.drives.current) allDrives.push(data.drives.current);
    for (const drv of allDrives) {
      const drvTeam = resolveEventTeamAbbr(drv.team);
      for (const pl of (drv.plays || [])) {
        if (pl.scoringPlay === true) {
          extractedScoring.push({
            period: `${pl.period?.displayValue || ''} ${pl.clock?.displayValue || ''}`.trim() || 'Score',
            team: resolveEventTeamAbbr(pl.team) || drvTeam,
            text: pl.text || 'Scoring play',
            awayScore: pl.awayScore ?? '-',
            homeScore: pl.homeScore ?? '-',
            points: Number(pl.scoreValue) || 0,
          });
        }
      }
    }
  } else {
    const soccerEvents = Array.isArray(data.keyEvents) && data.keyEvents.length > 0
      ? data.keyEvents
      : (data.header?.competitions?.[0]?.details || []);
    for (const ev of soccerEvents) {
      const typeTxt = (ev.type?.text || ev.text || '').toLowerCase();
      if (ev.scoringPlay === true || typeTxt.includes('goal') || typeTxt.includes('penalty')) {
        const scorer = ev.athletesInvolved?.[0]?.displayName || '';
        extractedScoring.push({
          period: ev.clock?.displayValue || `${ev.period?.displayValue || ''}`.trim() || 'Goal',
          team: resolveEventTeamAbbr(ev.team),
          text: ev.text || (scorer ? `Goal — ${scorer}` : 'Goal'),
          awayScore: ev.awayScore ?? '-',
          homeScore: ev.homeScore ?? '-',
          points: 1,
        });
      }
    }
  }
  if (extractedScoring.length > 0) {
    game.scoringPlays = extractedScoring;
  }

  // Play-by-Play (Drives or Plays)
  const playsOut = [];
  if (Array.isArray(data.drives?.previous) || data.drives?.current) {
    const allDrives = [...(data.drives.previous || [])];
    if (data.drives.current) allDrives.push(data.drives.current);
    for (const drv of allDrives.slice(-3).reverse()) {
      const drvTeam = resolveEventTeamAbbr(drv.team);
      for (const pl of (drv.plays || []).slice(-6).reverse()) {
        playsOut.push({
          period: `${pl.period?.displayValue || ''} ${pl.clock?.displayValue || ''}`.trim(),
          team: resolveEventTeamAbbr(pl.team) || drvTeam,
          text: pl.text || 'Play',
        });
      }
    }
  } else if (Array.isArray(data.plays) && data.plays.length > 0) {
    for (const pl of data.plays.slice(-15).reverse()) {
      playsOut.push({
        period: `${pl.period?.displayValue || ''} ${pl.clock?.displayValue || ''}`.trim(),
        team: resolveEventTeamAbbr(pl.team),
        text: pl.text || pl.type?.text || 'Play',
      });
    }
  }
  if (playsOut.length > 0) game.recentPlays = playsOut.slice(0, 14);
  game.detailsHydrated = true;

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

  const afterSig = silentIfUnchanged ? getGameDetailsActionSignature(game) : '';
  if (appState.activeGameCenterId === gameId && (!silentIfUnchanged || beforeSig !== afterSig)) {
    const gcScroll = document.getElementById('gcScrollContainer') || document.getElementById('gcBodyContent');
    const prevScroll = gcScroll ? gcScroll.scrollTop : 0;
    renderGameCenterHero(game);
    renderGameCenterBody(game);
    if (gcScroll && (silentIfUnchanged || prevScroll > 0)) gcScroll.scrollTop = prevScroll;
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
    if (isSportHidden(fav.sport)) continue;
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
  if (appState.activeMainView === 'stats') renderStatsView();
  if (appState.activeMainView === 'edges') renderEdgesView();
  if (appState.activeMainView === 'standings') renderStandingsView();
  if (appState.activeMainView === 'news') renderNewsView();
  if (appState.activeMainView === 'settings') renderSettingsView();
}

function renderLiveTicker() {
  const bar = document.getElementById('liveTickerBar');
  const itemsEl = document.getElementById('liveTickerItems');
  if (!bar || !itemsEl) return;

  const liveGames = appState.games.filter(g => g.state === 'in' && !isSportHidden(g.sport));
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

  const visibleGames = appState.games.filter(g => !isSportHidden(g.sport));
  const sportFiltered = visibleGames.filter(g => {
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

  const useMobileScorebug = appState.prefs.mobileCardMode !== 'full';
  const gridGapClass = useMobileScorebug ? 'gap-2 md:gap-4' : 'gap-4';

  if (favGames.length > 0 && appState.sportFilter !== 'LIVE') {
    favSpotlightSection.classList.remove('hidden');
    favGrid.className = `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ${gridGapClass}`;
    favGrid.innerHTML = favGames.map(g => renderGameCard(g, true)).join('');
  } else {
    favSpotlightSection.classList.add('hidden');
  }

  const visibleSports = getVisibleSports();
  const container = document.getElementById('leagueSectionsContainer');
  const emptyEl = document.getElementById('emptySlateState');
  if (container) {
    container.className = useMobileScorebug ? 'space-y-4 md:space-y-7' : 'space-y-7';
  }

  if (visibleSports.length === 0) {
    container.innerHTML = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-3">
        <h3 class="text-base font-bold text-white">All Sports Are Currently Hidden</h3>
        <p class="text-xs text-slate-400 max-w-md mx-auto">Turn sports back on in Settings to display live scores here. All leagues remain visible in Matchup Edges.</p>
        <button type="button" onclick="switchMainView('settings', 'order')" class="px-4 py-2 rounded-lg bg-white text-slate-950 text-xs font-bold hover:bg-slate-200 transition">Open Settings</button>
      </div>
    `;
    if (emptyEl) emptyEl.classList.add('hidden');
    return;
  }

  let filtered = getFilteredScoreboardGames();

  if (filtered.length === 0) {
    container.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');

  const sectionsHtml = visibleSports.map(sport => {
    const leagueGames = filtered.filter(g => g.sport === sport);
    if (leagueGames.length === 0) return '';
    const meta = LEAGUE_META[sport];
    const liveInLeague = leagueGames.filter(g => g.state === 'in').length;
    return `
      <div data-league-section="${sport}" class="${useMobileScorebug ? 'space-y-2 md:space-y-3' : 'space-y-3'}">
        <div class="flex items-baseline justify-between border-b border-[#1b2232] ${useMobileScorebug ? 'pb-1.5 md:pb-2' : 'pb-2'}">
          <div class="flex items-baseline gap-2.5 text-sm">
            <h2 class="font-display text-lg md:text-xl font-bold tracking-wide text-white uppercase">${meta.title}</h2>
            <span class="text-xs text-slate-500 hidden sm:inline">${meta.subtitle}</span>
            <span class="text-xs font-mono text-slate-400 tabular-nums">${leagueGames.length}</span>
          </div>
          <span data-league-live-badge="${sport}" class="text-xs font-mono font-bold text-rose-400 tabular-nums">${liveInLeague > 0 ? `${liveInLeague} LIVE` : ''}</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 ${gridGapClass}">
          ${leagueGames.map(g => renderGameCard(g, false)).join('')}
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = sectionsHtml;
}

function renderGameCard(game, isSpotlight = false) {
  const isCompact = appState.prefs.density === 'compact';
  const useMobileScorebug = appState.prefs.mobileCardMode !== 'full';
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

  const mobileStatusHtml = isLive
    ? `<span class="inline-flex items-center gap-1 text-[11px] font-bold text-rose-400 uppercase truncate"><span class="w-1.5 h-1.5 rounded-full bg-rose-500 live-dot shrink-0"></span><span class="truncate">${escapeHtml(game.statusText)}</span></span>`
    : isPost
      ? `<span class="text-[11px] font-bold text-slate-300 uppercase truncate">${escapeHtml(game.statusText)}</span>`
      : `<span class="text-[11px] font-mono font-semibold text-slate-200 tabular-nums truncate">${escapeHtml(game.statusText)}</span>`;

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

  const mobileBugNote = game.situation
    ? `<span class="truncate text-slate-300">${escapeHtml(game.situation)}</span>`
    : !isCompact
      ? `<span class="truncate text-slate-400"><strong class="${m.bestStrength === 'Strong Edge' ? 'text-emerald-400' : m.bestStrength === 'Solid Lean' ? 'text-amber-300' : 'text-slate-200'}">${escapeHtml(m.bestPick)}</strong> · ${escapeHtml(m.bestStrength)}</span>`
      : game.leaders.length > 0
        ? `<span class="truncate text-slate-400"><strong class="text-slate-200">${escapeHtml(game.leaders[0].player)}</strong> (${escapeHtml(game.leaders[0].stat)})</span>`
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

  const mobileMetaParts = [
    isSpotlight ? game.sport : null,
    game.broadcast.split('·')[0].trim(),
  ].filter(Boolean);

  const watchResolved = resolveWatchStreams(game);

  const fullCardInnerHtml = `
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
        <div class="flex items-center gap-2 shrink-0 whitespace-nowrap">
          <button type="button" onclick="event.stopPropagation(); openWatchModal('${game.id}')" class="text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition whitespace-nowrap shrink-0">Watch · ${escapeHtml(watchResolved.primary.shortName)}</button>
          <span class="text-slate-600">·</span>
          <span class="text-[11px] font-semibold text-slate-400 shrink-0">Gamecast ›</span>
        </div>
      </div>

      ${expertEdgeFooter}
  `;

  if (!useMobileScorebug) {
    return `
      <div data-game-card="${escapeAttr(game.id)}" data-spotlight="${isSpotlight ? '1' : '0'}" onclick="openGameCenter('${game.id}')" class="cursor-pointer score-card border ${borderClass} rounded-xl overflow-hidden flex flex-col justify-between">
        ${fullCardInnerHtml}
      </div>
    `;
  }

  return `
    <div data-game-card="${escapeAttr(game.id)}" data-spotlight="${isSpotlight ? '1' : '0'}" onclick="openGameCenter('${game.id}')" class="cursor-pointer score-card border ${borderClass} rounded-lg md:rounded-xl overflow-hidden flex flex-col justify-between">
      <!-- Mobile Compressed Scorebug (Default <768px, fits ~4 games per screen) -->
      <div class="flex flex-col md:hidden">
        <div class="px-3 py-1 border-b border-[#182030] flex items-center justify-between gap-2 bg-[#0d121c]">
          <div class="flex items-center gap-1.5 min-w-0">${mobileStatusHtml}</div>
          <div class="text-[10px] font-mono text-slate-400 truncate">${escapeHtml(mobileMetaParts.join(' · '))}</div>
        </div>

        <div class="px-3 py-1.5 space-y-1">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              ${renderTeamLogo(game.sport, game.away, 'w-5 h-5')}
              <div class="flex items-baseline gap-1.5 min-w-0">
                ${game.away.rank ? `<span class="text-[10px] font-mono font-bold text-slate-400 tabular-nums shrink-0">${game.away.rank}</span>` : ''}
                <span class="text-[13px] font-bold truncate ${awayWon ? 'text-white' : isPost ? 'text-slate-400' : 'text-white'}">${escapeHtml(game.away.shortName || game.away.name)}</span>
                <span class="text-[10px] font-mono text-slate-500 tabular-nums shrink-0">${escapeHtml(game.away.record)}</span>
                ${awayPoss ? `<span class="text-[9px] font-mono font-bold text-amber-400 shrink-0" title="Possession">●</span>` : ''}
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-[11px] font-mono text-slate-400 tabular-nums text-right">${game.state === 'pre' ? awaySpreadStr : (game.odds.spread < 0 ? '' : awaySpreadStr)}</span>
              <span class="font-display font-extrabold text-xl tabular-nums w-7 text-right leading-none ${awayWon || isLive ? 'text-white' : 'text-slate-400'}">${game.state === 'pre' ? '—' : game.away.score}</span>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              ${renderTeamLogo(game.sport, game.home, 'w-5 h-5')}
              <div class="flex items-baseline gap-1.5 min-w-0">
                ${game.home.rank ? `<span class="text-[10px] font-mono font-bold text-slate-400 tabular-nums shrink-0">${game.home.rank}</span>` : ''}
                <span class="text-[13px] font-bold truncate ${homeWon ? 'text-white' : isPost ? 'text-slate-400' : 'text-white'}">${escapeHtml(game.home.shortName || game.home.name)}</span>
                <span class="text-[10px] font-mono text-slate-500 tabular-nums shrink-0">${escapeHtml(game.home.record)}</span>
                ${homePoss ? `<span class="text-[9px] font-mono font-bold text-amber-400 shrink-0" title="Possession">●</span>` : ''}
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-[11px] font-mono text-slate-400 tabular-nums text-right">${game.state === 'pre' ? ouStr : (game.odds.spread <= 0 ? homeSpreadStr : ouStr)}</span>
              <span class="font-display font-extrabold text-xl tabular-nums w-7 text-right leading-none ${homeWon || isLive ? 'text-white' : 'text-slate-400'}">${game.state === 'pre' ? '—' : game.home.score}</span>
            </div>
          </div>
        </div>

        <div class="px-3 py-1 bg-[#0c1018] border-t border-[#182030] flex items-center justify-between gap-2 text-[11px]">
          ${mobileBugNote}
          <div class="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
            <button type="button" onclick="event.stopPropagation(); openWatchModal('${game.id}')" class="font-bold text-emerald-400 hover:text-emerald-300 transition whitespace-nowrap shrink-0">Watch · ${escapeHtml(watchResolved.primary.shortName)}</button>
            <span class="text-slate-600">·</span>
            <span class="text-slate-400 font-semibold shrink-0">›</span>
          </div>
        </div>
      </div>

      <!-- Desktop Full Scorecard (>=768px) -->
      <div class="hidden md:flex md:flex-col md:justify-between md:flex-1">
        ${fullCardInnerHtml}
      </div>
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
    const watchResolved = resolveWatchStreams(g);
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
          <div class="flex items-center gap-2.5 min-w-0">
            <button type="button" onclick="openWatchModal('${g.id}')" class="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition whitespace-nowrap shrink-0">
              Watch · ${escapeHtml(watchResolved.primary.shortName)}
            </button>
            <span class="text-slate-600">·</span>
            <button onclick="openGameCenter('${g.id}'); switchGameCenterTab('expert');" class="text-xs font-semibold text-slate-300 hover:text-white transition truncate">
              Full Matchup Breakdown ›
            </button>
          </div>
          <button onclick="openLogPlayModal('${g.sport}', '${escapeAttr(g.away.abbr + ' @ ' + g.home.abbr)}', '${m.bestMarket}', '${escapeAttr(m.bestPick)}', 'ESPN BET', -110, '${escapeAttr(m.bestHeadline)}')" class="px-3.5 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition whitespace-nowrap shrink-0">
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

function setStandingsGroupBy(groupBy) {
  appState.standingsState.groupBy = ['division', 'conference', 'league', 'playoff'].includes(groupBy) ? groupBy : 'division';
  renderStandingsView();
}

function setStandingsStatusFilter(status) {
  appState.standingsState.statusFilter = status || 'all';
  renderStandingsView();
}

function setStandingsSearchQuery(val) {
  appState.standingsState.searchQuery = String(val || '').trim().toLowerCase();
  renderStandingsView();
}

function toggleStandingsSort(tableKey, colKey, defaultDir = 'desc') {
  const current = appState.standingsState.sortBy[tableKey];
  if (current && current.key === colKey) {
    appState.standingsState.sortBy[tableKey] = { key: colKey, dir: current.dir === 'desc' ? 'asc' : 'desc' };
  } else {
    appState.standingsState.sortBy[tableKey] = { key: colKey, dir: defaultDir };
  }
  renderStandingsView();
}

function renderStandingsSortableTh(tableKey, colKey, label, align = 'center', defaultKey = 'metric', defaultDir = 'desc', title = '') {
  const cfg = appState.standingsState.sortBy[tableKey] || { key: defaultKey, dir: defaultDir };
  const isSorted = cfg.key === colKey;
  const arrow = isSorted ? (cfg.dir === 'asc' ? ' ▲' : ' ▼') : '';
  const alignCls = align === 'left' ? 'text-left' : align === 'right' ? 'text-right' : 'text-center';
  return `<th title="${escapeHtml(title || label)}" onclick="toggleStandingsSort('${escapeAttr(tableKey)}', '${escapeAttr(colKey)}', '${defaultDir}')" class="py-2 px-2 ${alignCls} cursor-pointer select-none hover:text-white transition whitespace-nowrap ${isSorted ? 'text-emerald-400 font-bold' : 'text-slate-400'}">${escapeHtml(label)}${arrow}</th>`;
}

function parseStreakSortScore(streakStr) {
  const m = String(streakStr || '').trim().toUpperCase().match(/^([WL])(\d+)$/);
  if (!m) return 0;
  const n = parseInt(m[2], 10) || 0;
  return m[1] === 'W' ? n : -n;
}

function sortStandingsRows(rows, tableKey, defaultKey = 'metric', defaultDir = 'desc') {
  const sortCfg = appState.standingsState.sortBy[tableKey] || { key: defaultKey, dir: defaultDir };
  const dirMult = sortCfg.dir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const key = sortCfg.key;
    if (key === 'streak') {
      const sa = parseStreakSortScore(a.streak);
      const sb = parseStreakSortScore(b.streak);
      if (sa !== sb) return (sa - sb) * dirMult;
    }
    if (key === 'gb') {
      const ga = a.gb === '-' ? 0 : (parseFloat(a.gb) || 0);
      const gb = b.gb === '-' ? 0 : (parseFloat(b.gb) || 0);
      if (ga !== gb) return (ga - gb) * dirMult;
    }
    if (key === 'seed') {
      const sa = a.seed !== null && a.seed !== undefined ? a.seed : 999;
      const sb = b.seed !== null && b.seed !== undefined ? b.seed : 999;
      if (sa !== sb) return (sa - sb) * dirMult;
    }
    const va = parseSortableValue(a[key]);
    const vb = parseSortableValue(b[key]);
    if (va.isMissing && vb.isMissing) return 0;
    if (va.isMissing) return 1;
    if (vb.isMissing) return -1;
    if (!Number.isNaN(va.num) && !Number.isNaN(vb.num)) {
      if (va.num !== vb.num) return (va.num - vb.num) * dirMult;
      return String(a.name || '').localeCompare(String(b.name || ''));
    }
    return va.str.localeCompare(vb.str) * dirMult;
  });
}

function renderClincherSymbol(r) {
  if (!r.clincher) return '';
  const c = r.clincher.toLowerCase();
  const cls =
    c === '*' ? 'text-amber-300' :
    c === 'z' ? 'text-emerald-300' :
    c === 'x' ? 'text-emerald-400' :
    c === 'y' || c === 'p' ? 'text-sky-400' :
    c === 'e' ? 'text-rose-400' :
    'text-slate-400';
  return `<span title="${escapeHtml(r.clincherDesc || c)}" class="font-mono font-bold ${cls} shrink-0">${escapeHtml(c)}-</span>`;
}

function getPlayoffCutoffs(sport, groupTitle, totalRows) {
  if (sport === 'NFL') return { cutoffs: [{ afterIndex: 6, label: 'Playoff Cutoff (Top 7)', color: 'border-emerald-500/50 text-emerald-400' }], maxIn: 7 };
  if (sport === 'NBA') return {
    cutoffs: [
      { afterIndex: 5, label: 'Direct Playoff Cutoff (Top 6)', color: 'border-emerald-500/50 text-emerald-400' },
      { afterIndex: 9, label: 'Play-In Tournament Cutoff (7–10)', color: 'border-amber-500/45 text-amber-300' },
    ],
    maxIn: 10,
  };
  if (sport === 'NHL') return { cutoffs: [{ afterIndex: 7, label: 'Playoff Cutoff (Top 8)', color: 'border-emerald-500/50 text-emerald-400' }], maxIn: 8 };
  if (sport === 'MLB') return { cutoffs: [{ afterIndex: 5, label: 'Postseason Cutoff (Top 6)', color: 'border-emerald-500/50 text-emerald-400' }], maxIn: 6 };
  if (sport === 'EPL') return {
    cutoffs: [
      { afterIndex: 3, label: 'Champions League (Top 4)', color: 'border-emerald-500/50 text-emerald-400' },
      { afterIndex: 4, label: 'Europa League (5th)', color: 'border-sky-500/45 text-sky-400' },
      { afterIndex: Math.max(0, totalRows - 4), label: 'Relegation Zone (18–20)', color: 'border-rose-500/50 text-rose-400' },
    ],
    maxIn: 5,
  };
  if (sport === 'NCAAF' && groupTitle.toLowerCase().includes('league')) {
    return { cutoffs: [{ afterIndex: 11, label: 'College Football Playoff (Top 12)', color: 'border-emerald-500/50 text-emerald-400' }], maxIn: 12 };
  }
  return { cutoffs: [{ afterIndex: 0, label: 'Conference Leader', color: 'border-emerald-500/40 text-emerald-400' }], maxIn: 1 };
}

function isTeamInPlayoffPosition(sport, row, rankIdx) {
  if (row.clincher === 'e') return false;
  if (['*', 'z', 'x', 'y', 'p'].includes(row.clincher)) return true;
  const seed = row.seed || (rankIdx + 1);
  if (sport === 'NFL') return seed <= 7;
  if (sport === 'NBA') return seed <= 10;
  if (sport === 'NHL') return seed <= 8;
  if (sport === 'MLB') return seed <= 6;
  if (sport === 'EPL') return seed <= 5;
  return seed <= 1;
}

function computeGroupGamesBack(sport, rows) {
  if (rows.length === 0) return rows;
  if (sport === 'NHL' || sport === 'EPL') {
    const maxPts = Math.max(...rows.map(r => r.pts ?? 0));
    return rows.map(r => {
      const diffPts = maxPts - (r.pts ?? 0);
      return { ...r, computedGb: diffPts === 0 ? '-' : `${diffPts}` };
    });
  }
  // Leader by win% then wins
  const sortedByLeader = [...rows].sort((a, b) => {
    const pa = parseFloat(a.winPct) || 0;
    const pb = parseFloat(b.winPct) || 0;
    if (pb !== pa) return pb - pa;
    return (b.wins - b.losses) - (a.wins - a.losses);
  });
  const leader = sortedByLeader[0];
  return rows.map(r => {
    const gbVal = ((leader.wins - r.wins) + (r.losses - leader.losses)) / 2;
    return { ...r, computedGb: gbVal <= 0 ? '-' : (Number.isInteger(gbVal) ? String(gbVal) : gbVal.toFixed(1)) };
  });
}

function updateStandingsToolbarUI() {
  const groupBy = appState.standingsState.groupBy;
  ['division', 'conference', 'league', 'playoff'].forEach(mode => {
    const btn = document.getElementById(`stGroupBtn-${mode}`);
    if (!btn) return;
    btn.className = mode === groupBy
      ? 'st-group-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'st-group-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
  });
  const statusEl = document.getElementById('standingsStatusFilter');
  if (statusEl && statusEl.value !== appState.standingsState.statusFilter) {
    statusEl.value = appState.standingsState.statusFilter;
  }
}

async function renderStandingsView() {
  const container = document.getElementById('standingsContainer');
  if (!container) return;
  updateStandingsToolbarUI();

  const visible = getVisibleSports();
  if (visible.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-3">
        <p class="text-sm font-bold text-white">All Sports Are Currently Hidden</p>
        <p class="text-xs text-slate-400">Unhide leagues in Settings to view standings tables.</p>
        <button type="button" onclick="switchMainView('settings', 'order')" class="px-4 py-2 rounded-lg bg-white text-slate-950 text-xs font-bold hover:bg-slate-200 transition">Open Settings</button>
      </div>
    `;
    return;
  }
  const sport = visible.includes(appState.standingsSport) ? appState.standingsSport : visible[0];
  appState.standingsSport = sport;
  let divisions = appState.standingsTables[sport] || [];

  if (divisions.length === 0) {
    container.innerHTML = `
      <div class="col-span-full bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-2">
        <p class="text-sm font-bold text-white">Loading ${sport} Standings...</p>
        <p class="text-xs text-slate-400">Fetching live division and conference tables from ESPN.</p>
      </div>
    `;
    divisions = await ensureEspnStandingsLoaded(sport);
    if (appState.standingsSport !== sport) return;
    if (divisions.length === 0) {
      container.innerHTML = `
        <div class="col-span-full bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-2">
          <p class="text-sm font-bold text-white">Standings Unavailable for ${sport}</p>
          <p class="text-xs text-slate-400">Click Sync on Scores to retry loading live ESPN standings.</p>
        </div>
      `;
      return;
    }
  }

  const groupBy = appState.standingsState.groupBy;
  const statusFilter = appState.standingsState.statusFilter;
  const query = appState.standingsState.searchQuery;
  const allRows = divisions.flatMap(d => d.rows);

  // Build grouped tables based on selected view mode
  let groups = [];
  if (groupBy === 'division') {
    groups = divisions.map(d => {
      const hasExplicitGb = d.rows.some(r => r.gb && r.gb !== '-');
      const divRows = hasExplicitGb ? d.rows : computeGroupGamesBack(sport, d.rows).map(r => ({ ...r, gb: r.computedGb }));
      return {
        title: d.title,
        rows: divRows,
        showSubCol: false,
        isPlayoff: false,
      };
    });
  } else if (groupBy === 'conference' || groupBy === 'playoff') {
    const confMap = new Map();
    for (const r of allRows) {
      const key = r.conference || sport;
      if (!confMap.has(key)) confMap.set(key, []);
      confMap.get(key).push(r);
    }
    groups = Array.from(confMap.entries()).map(([confTitle, rows]) => {
      const withGb = computeGroupGamesBack(sport, rows).map(r => ({ ...r, gb: r.computedGb }));
      return {
        title: groupBy === 'playoff' ? `${confTitle} — Playoff Picture` : confTitle,
        rows: withGb,
        showSubCol: divisions.some(d => d.conference !== d.division),
        subColLabel: 'Div',
        isPlayoff: groupBy === 'playoff',
      };
    });
  } else {
    // Whole League
    const withGb = computeGroupGamesBack(sport, allRows).map(r => ({ ...r, gb: r.computedGb }));
    groups = [{
      title: `${LEAGUE_META[sport]?.subtitle || sport} — Whole League Standings`,
      rows: withGb,
      showSubCol: true,
      subColLabel: 'Conf / Div',
      isPlayoff: false,
    }];
  }

  const isSingleFullWidth = groupBy === 'league' || groups.length === 1;
  container.className = isSingleFullWidth ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 lg:grid-cols-2 gap-4';

  const defaultSortKey = groupBy === 'playoff' && sport !== 'EPL' ? 'seed' : 'metric';
  const defaultSortDir = groupBy === 'playoff' && sport !== 'EPL' ? 'asc' : 'desc';
  const metricLabel = sport === 'NHL' || sport === 'EPL' ? 'PTS' : 'PCT';
  const ppgLabel = sport === 'NHL' || sport === 'EPL' ? 'GF/G' : 'PPG';
  const papgLabel = sport === 'NHL' || sport === 'EPL' ? 'GA/G' : 'PAPG';

  const renderedCards = [];
  for (let gIdx = 0; gIdx < groups.length; gIdx++) {
    const grp = groups[gIdx];
    const tableKey = `${sport}_${groupBy}_${gIdx}`;

    // Sort first so seed/rank indexing reflects true standings order when filtering
    const sorted = sortStandingsRows(grp.rows, tableKey, defaultSortKey, defaultSortDir);

    const filtered = sorted.filter((r, idx) => {
      if (query) {
        const hay = `${r.name} ${r.abbr} ${r.conference} ${r.division}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      if (statusFilter === 'clinched') return ['*', 'z', 'x', 'y', 'p'].includes(r.clincher);
      if (statusFilter === 'eliminated') return r.clincher === 'e';
      if (statusFilter === 'playoff') return isTeamInPlayoffPosition(sport, r, idx);
      return true;
    });

    if (filtered.length === 0) continue;

    const currentSort = appState.standingsState.sortBy[tableKey] || { key: defaultSortKey, dir: defaultSortDir };
    const showCutoffs = grp.isPlayoff && !query && statusFilter === 'all' && currentSort.key === defaultSortKey && currentSort.dir === defaultSortDir;
    const { cutoffs, maxIn } = getPlayoffCutoffs(sport, grp.title, filtered.length);
    const colCount = 11 + (grp.showSubCol ? 1 : 0);

    renderedCards.push(`
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden ${isSingleFullWidth ? 'col-span-full' : ''}">
        <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between gap-2">
          <h3 class="text-xs font-bold text-white truncate">${escapeHtml(grp.title)}</h3>
          <span class="text-[11px] font-mono text-slate-400 shrink-0">${filtered.length} teams</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
            <thead>
              <tr class="text-[11px] bg-[#0c1018] border-b border-[#1e2738]">
                ${grp.isPlayoff ? renderStandingsSortableTh(tableKey, 'seed', 'Seed', 'center', defaultSortKey, 'asc', 'Playoff Seed / Rank') : '<th class="py-2 pl-3 pr-1 text-slate-500 text-center w-7">#</th>'}
                ${renderStandingsSortableTh(tableKey, 'name', 'Team', 'left', defaultSortKey, 'asc')}
                ${grp.showSubCol ? renderStandingsSortableTh(tableKey, 'division', grp.subColLabel, 'left', defaultSortKey, 'asc') : ''}
                ${renderStandingsSortableTh(tableKey, 'wins', 'W', 'center', defaultSortKey, 'desc')}
                ${renderStandingsSortableTh(tableKey, 'losses', 'L', 'center', defaultSortKey, 'asc')}
                ${renderStandingsSortableTh(tableKey, 'metric', metricLabel, 'center', defaultSortKey, 'desc')}
                ${renderStandingsSortableTh(tableKey, 'gb', 'GB', 'center', defaultSortKey, 'asc', 'Games Behind')}
                ${renderStandingsSortableTh(tableKey, 'ppg', ppgLabel, 'center', defaultSortKey, 'desc')}
                ${renderStandingsSortableTh(tableKey, 'papg', papgLabel, 'center', defaultSortKey, 'asc')}
                ${renderStandingsSortableTh(tableKey, 'diff', 'DIFF', 'center', defaultSortKey, 'desc')}
                ${renderStandingsSortableTh(tableKey, 'l10', 'L10', 'center', defaultSortKey, 'desc')}
                ${renderStandingsSortableTh(tableKey, 'streak', 'STRK', 'right', defaultSortKey, 'desc')}
              </tr>
            </thead>
            <tbody class="divide-y divide-[#182030]">
              ${filtered.map((r, i) => {
                const isFav = appState.prefs.favorites.some(f => f.sport === sport && teamAbbrMatches(f.abbr, r.abbr));
                const isElim = r.clincher === 'e';
                const displaySeed = r.seed !== null ? r.seed : (i + 1);
                const inSeedSpot = grp.isPlayoff && !isElim && displaySeed <= maxIn;
                const cutoffAfter = showCutoffs ? cutoffs.find(c => c.afterIndex === i) : null;
                return `
                  <tr onclick="openTeamHub('${sport}', '${escapeAttr(r.id)}', '${escapeAttr(r.abbr)}', '${escapeAttr(r.name)}')" class="cursor-pointer ${isFav ? 'bg-amber-500/10 hover:bg-amber-500/15' : 'hover:bg-[#141b29]'} ${isElim ? 'opacity-70' : ''} transition">
                    <td class="py-2 pl-3 pr-1 text-center font-bold ${inSeedSpot ? 'text-emerald-400' : isElim ? 'text-rose-400' : 'text-slate-500'}">${displaySeed}</td>
                    <td class="py-2 px-2 font-sans font-bold text-white whitespace-nowrap">
                      <div class="flex items-center gap-1.5">
                        ${renderTeamLogo(sport, { abbr: r.abbr, logo: r.logo, id: r.id }, 'w-5 h-5')}
                        ${renderClincherSymbol(r)}
                        <span class="${isElim ? 'text-slate-300' : 'text-white'}">${escapeHtml(r.name)}</span>
                      </div>
                    </td>
                    ${grp.showSubCol ? `<td class="py-2 px-2 text-slate-400 truncate max-w-[140px]">${escapeHtml(groupBy === 'league' && r.conference !== r.division ? `${r.division}` : r.division)}</td>` : ''}
                    <td class="py-2 px-2 text-center text-slate-200 font-semibold">${r.wins}</td>
                    <td class="py-2 px-2 text-center text-slate-300">${r.losses}${r.ties > 0 ? `-${r.ties}` : ''}</td>
                    <td class="py-2 px-2 text-center text-white font-bold">${(sport === 'NHL' || sport === 'EPL') && r.pts !== null ? r.pts : escapeHtml(r.winPct)}</td>
                    <td class="py-2 px-2 text-center text-slate-400">${escapeHtml(r.gb)}</td>
                    <td class="py-2 px-2 text-center text-slate-300">${escapeHtml(r.ppg)}</td>
                    <td class="py-2 px-2 text-center text-slate-300">${escapeHtml(r.papg)}</td>
                    <td class="py-2 px-2 text-center font-bold ${String(r.diff).startsWith('+') ? 'text-emerald-400' : String(r.diff).startsWith('-') ? 'text-rose-400' : 'text-slate-300'}">${escapeHtml(r.diff)}</td>
                    <td class="py-2 px-2 text-center text-slate-400">${escapeHtml(r.l10 || '-')}</td>
                    <td class="py-2 px-2.5 text-right font-semibold ${String(r.streak).startsWith('W') ? 'text-emerald-400' : String(r.streak).startsWith('L') ? 'text-rose-400' : 'text-slate-400'}">${escapeHtml(r.streak)}</td>
                  </tr>
                  ${cutoffAfter ? `
                    <tr class="bg-[#0b0f17] border-y-2 ${cutoffAfter.color}">
                      <td colspan="${colCount}" class="py-1 px-3 text-[10px] font-mono font-bold uppercase tracking-wider text-center">
                        ${escapeHtml(cutoffAfter.label)}
                      </td>
                    </tr>
                  ` : ''}
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `);
  }

  if (renderedCards.length === 0) {
    container.className = 'grid grid-cols-1 gap-4';
    container.innerHTML = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-2">
        <p class="text-sm font-bold text-white">No Teams Match Current Standings Filters</p>
        <p class="text-xs text-slate-400">Clear the search query or switch the playoff status filter back to All Teams.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = renderedCards.join('');
}

async function openTeamHub(sport, teamId, abbr, teamName) {
  const modal = document.getElementById('teamHubModal');
  const headerEl = document.getElementById('teamHubHeader');
  const bodyEl = document.getElementById('teamHubBody');
  if (!modal || !headerEl || !bodyEl) return;

  const wasHidden = modal.classList.contains('hidden');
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
  if (wasHidden) bodyEl.scrollTop = 0;
  syncBodyScrollLock();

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
  syncBodyScrollLock();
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
  const modal = document.getElementById('gameCenterModal');
  if (!game || !modal) return;
  const wasHidden = modal.classList.contains('hidden');
  appState.activeGameCenterId = gameId;
  appState.activeGameCenterTab = 'gamecast';
  appState.boxscoreTeamSide = 'away';
  appState.gcShowAllScores = false;

  renderGameCenterHero(game);
  switchGameCenterTab('gamecast');
  modal.classList.remove('hidden');
  const scrollEl = document.getElementById('gcScrollContainer');
  if (scrollEl && wasHidden) scrollEl.scrollTop = 0;
  syncBodyScrollLock();

  hydrateGameDetails(gameId);
}

function renderGameCenterHero(game) {
  const m = game.model;
  const watchResolved = resolveWatchStreams(game);
  document.getElementById('gcHeaderTitle').innerHTML = `
    <p class="text-xs text-slate-400 truncate">${escapeHtml(game.sport)} · ${escapeHtml(game.venue)}</p>
    <h3 class="text-base sm:text-lg font-bold text-white truncate mt-0.5">${escapeHtml(game.away.name)} @ ${escapeHtml(game.home.name)}</h3>
    <div class="flex items-center gap-2 mt-0.5 text-xs text-slate-400">
      <span class="truncate">${escapeHtml(game.broadcast)} · ${escapeHtml(getWeatherLabel(game.weather, game.isIndoor))}</span>
      <span class="text-slate-600">·</span>
      <button type="button" onclick="openWatchModal('${game.id}')" class="font-bold text-emerald-400 hover:text-emerald-300 transition whitespace-nowrap shrink-0">Watch · ${escapeHtml(watchResolved.primary.shortName)}</button>
    </div>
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
  const modal = document.getElementById('gameCenterModal');
  if (modal) modal.classList.add('hidden');
  syncBodyScrollLock();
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

function toggleGcScoreLogExpanded() {
  appState.gcShowAllScores = !appState.gcShowAllScores;
  const gcScroll = document.getElementById('gcScrollContainer') || document.getElementById('gcBodyContent');
  const prevScroll = gcScroll ? gcScroll.scrollTop : 0;
  const game = appState.games.find(g => g.id === appState.activeGameCenterId);
  if (game) renderGameCenterBody(game);
  if (gcScroll && prevScroll > 0) gcScroll.scrollTop = prevScroll;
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

    const allScores = Array.isArray(game.scoringPlays) ? game.scoringPlays : [];
    const reversedScores = [...allScores].reverse();
    const showAllScores = Boolean(appState.gcShowAllScores);
    const visibleScores = showAllScores ? reversedScores : reversedScores.slice(0, 8);
    const showScoreLogCard = game.state === 'in' || allScores.length > 0;

    const scoreLogHtml = showScoreLogCard
      ? `
        <div class="bg-[#101520] border ${game.state === 'in' ? 'border-rose-500/35' : 'border-[#1e2738]'} rounded-xl p-4 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              ${game.state === 'in' ? '<span class="w-1.5 h-1.5 rounded-full bg-rose-500 live-dot"></span>' : ''}
              <h4 class="text-xs font-bold text-white">Score Log</h4>
            </div>
            <span class="text-[11px] font-mono text-slate-400 tabular-nums">${allScores.length > 0 ? `${allScores.length} ${allScores.length === 1 ? 'score' : 'scores'}` : (game.state === 'in' ? 'Live' : '0 scores')}</span>
          </div>
          ${visibleScores.length > 0 ? `
            <div class="divide-y divide-[#182030]">
              ${visibleScores.map((sp, idx) => `
                <div class="py-2.5 flex items-start justify-between gap-3 text-xs ${idx === 0 && game.state === 'in' ? 'bg-emerald-500/5 -mx-2 px-2 rounded-lg' : ''}">
                  <div class="flex items-start gap-2.5 min-w-0">
                    ${renderTeamLogo(game.sport, sp.team || game.home.abbr, 'w-6 h-6 mt-0.5')}
                    <div class="min-w-0">
                      <div class="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                        <span class="font-bold text-slate-200">${escapeHtml(sp.team || 'SCORE')}</span>
                        <span>·</span>
                        <span>${escapeHtml(sp.period)}</span>
                        ${sp.points > 0 ? `<span class="text-emerald-400 font-bold">+${sp.points}</span>` : ''}
                      </div>
                      <p class="text-slate-200 mt-0.5 leading-snug">${escapeHtml(sp.text)}</p>
                    </div>
                  </div>
                  <div class="text-right shrink-0">
                    <span class="font-mono font-bold text-xs text-emerald-400 tabular-nums">${sp.awayScore}-${sp.homeScore}</span>
                    <div class="text-[10px] font-mono text-slate-500">${escapeHtml(game.away.abbr)}-${escapeHtml(game.home.abbr)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
            ${reversedScores.length > 8 ? `
              <button type="button" onclick="toggleGcScoreLogExpanded()" class="w-full py-2 rounded-lg bg-[#0c1018] hover:bg-[#171f30] border border-[#1e2738] text-[11px] font-semibold text-slate-300 hover:text-white transition">
                ${showAllScores ? 'Show Latest 8 Scores' : `Show All ${reversedScores.length} Scores`}
              </button>
            ` : ''}
          ` : `
            <p class="text-xs text-slate-400 py-1">${!game.detailsHydrated && !game.isSample ? 'Loading live score log...' : 'No scores logged yet — updates live as teams score.'}</p>
          `}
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

      ${scoreLogHtml}
      ${playByPlayHtml}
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
  syncBodyScrollLock();
  input.value = '';
  renderUniversalSearchResults('');
  setTimeout(() => input.focus(), 40);
}

function closeSearchModal() {
  const modal = document.getElementById('universalSearchModal');
  if (modal) modal.classList.add('hidden');
  syncBodyScrollLock();
}

function renderUniversalSearchResults(query) {
  const container = document.getElementById('universalSearchResults');
  if (!container) return;
  const q = String(query || '').trim().toLowerCase();

  const matchingGames = appState.games.filter(g => {
    if (isSportHidden(g.sport)) return false;
    if (!q) return true;
    const hay = `${g.sport} ${g.away.name} ${g.away.abbr} ${g.home.name} ${g.home.abbr} ${g.broadcast} ${g.venue} ${(g.leaders || []).map(l => l.player).join(' ')}`.toLowerCase();
    return hay.includes(q);
  }).slice(0, 6);

  const matchingNews = appState.newsArticles.filter(a => {
    if (isSportHidden(a.sport)) return false;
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
    closeWatchModal();
    closeGameCenter();
    closeTeamHub();
    closePlayerReference();
    closeLogPlayModal();
    closeIosInstallModal();
  }
});

function switchMainView(viewName, focusSection = null) {
  const normalizedView = viewName === 'record' ? 'settings' : viewName;
  const resolvedFocus = focusSection || (viewName === 'record' ? 'record' : null);
  appState.activeMainView = normalizedView;

  const views = {
    scoreboard: document.getElementById('scoreboardView'),
    stats: document.getElementById('statsView'),
    cap: document.getElementById('capView'),
    edges: document.getElementById('edgesView'),
    standings: document.getElementById('standingsView'),
    news: document.getElementById('newsView'),
    settings: document.getElementById('settingsView'),
  };
  const btns = {
    scoreboard: document.getElementById('navScoreboardBtn'),
    stats: document.getElementById('navStatsBtn'),
    cap: document.getElementById('navCapBtn'),
    edges: document.getElementById('navEdgesBtn'),
    standings: document.getElementById('navStandingsBtn'),
    news: document.getElementById('navNewsBtn'),
    settings: document.getElementById('navSettingsBtn'),
  };

  Object.keys(views).forEach(k => {
    if (!views[k] || !btns[k]) return;
    if (k === normalizedView) {
      views[k].classList.remove('hidden');
      btns[k].classList.add('border-rose-500', 'text-white', 'font-bold');
      btns[k].classList.remove('border-transparent', 'text-slate-400', 'font-semibold');
    } else {
      views[k].classList.add('hidden');
      btns[k].classList.remove('border-rose-500', 'text-white', 'font-bold');
      btns[k].classList.add('border-transparent', 'text-slate-400', 'font-semibold');
    }
  });

  if (normalizedView === 'stats') renderStatsView();
  if (normalizedView === 'cap') renderCapView();
  if (normalizedView === 'edges') renderEdgesView();
  if (normalizedView === 'standings') renderStandingsView();
  if (normalizedView === 'news') renderNewsView();
  if (normalizedView === 'settings') {
    renderSettingsView();
    if (resolvedFocus) {
      const sectionIds = {
        cloudSync: 'settingsCloudSyncSection',
        order: 'settingsSportOrderSection',
        favorites: 'settingsFavoritesSection',
        users: 'settingsUsersSection',
        streaming: 'settingsStreamingSection',
        record: 'settingsRecordSection',
        display: 'settingsDisplaySection',
      };
      const targetEl = document.getElementById(sectionIds[resolvedFocus] || '');
      if (targetEl) {
        setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
      }
    }
  }

  document.querySelectorAll('.mob-nav-btn').forEach(btn => {
    if (btn.id === `mobTab-${normalizedView}`) {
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

  let items = appState.newsArticles.filter(a => !isSportHidden(a.sport));
  if (appState.newsSportFilter === 'MY_TEAMS') {
    items = items.filter(a => {
      const text = `${a.headline} ${a.description}`.toLowerCase();
      return appState.prefs.favorites.some(f =>
        !isSportHidden(f.sport) && f.sport === a.sport && (text.includes(f.name.toLowerCase()) || text.includes(f.name.split(' ').pop().toLowerCase()))
      );
    });
  } else if (appState.newsSportFilter !== 'ALL') {
    items = items.filter(a => a.sport === appState.newsSportFilter);
  }

  if (items.length === 0) {
    heroSlot.innerHTML = '';
    grid.innerHTML = `<div class="col-span-full bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center text-xs text-slate-400">No headlines match this filter right now. Switch to All Wire or adjust hidden leagues in Settings.</div>`;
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

function resetFilters() {
  appState.sportFilter = 'ALL';
  appState.dateFilter = 'all';
  setSportFilter('ALL');
  renderDateStrip();
  renderScoreboard();
}

function renderScoreboardSportTabs() {
  const el = document.getElementById('scoreboardSportTabs');
  if (!el) return;
  const sports = getVisibleSports();
  if (!['ALL', 'MY_TEAMS', 'LIVE'].includes(appState.sportFilter) && !sports.includes(appState.sportFilter)) {
    appState.sportFilter = 'ALL';
  }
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

function renderStatsSportTabs() {
  const el = document.getElementById('statsSportTabs');
  if (!el) return;
  const sports = getVisibleSports();
  if (sports.length === 0) {
    el.innerHTML = '';
    return;
  }
  if (!sports.includes(appState.statsSport)) {
    appState.statsSport = sports.includes('MLB') ? 'MLB' : sports[0];
    appState.statsState.selectedTeamId = '';
  }
  el.innerHTML = sports.map(s => {
    const active = appState.statsSport === s;
    const cls = active
      ? 'stats-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'stats-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
    return `<button data-statssport="${s}" onclick="setStatsSport('${s}')" class="${cls}">${s}</button>`;
  }).join('');
}

function renderEdgesSportTabs() {
  const el = document.getElementById('edgesSportTabs');
  if (!el) return;
  // Matchup Edges always displays all ordered sports regardless of hiddenSports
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
  const sports = getVisibleSports();
  if (sports.length === 0) {
    el.innerHTML = '';
    return;
  }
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
  const sports = getVisibleSports();
  if (!['ALL', 'MY_TEAMS'].includes(appState.newsSportFilter) && !sports.includes(appState.newsSportFilter)) {
    appState.newsSportFilter = 'ALL';
  }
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
  renderStatsSportTabs();
  renderCapSportTabs();
  renderEdgesSportTabs();
  renderStandingsSportTabs();
  renderNewsSportTabs();
}

function populateSportSelects() {
  const visible = getVisibleSports();
  const ordered = getOrderedSports();
  const favSportEl = document.getElementById('favSportSelect');
  if (favSportEl) {
    if (visible.length === 0) {
      favSportEl.innerHTML = '<option value="">No visible sports</option>';
      favSportEl.disabled = true;
    } else {
      favSportEl.disabled = false;
      const prev = favSportEl.value;
      favSportEl.innerHTML = visible.map(s => `<option value="${s}">${s}</option>`).join('');
      favSportEl.value = visible.includes(prev) ? prev : visible[0];
    }
  }
  const lpSportEl = document.getElementById('lpSport');
  if (lpSportEl) {
    const prev = lpSportEl.value;
    lpSportEl.innerHTML = ordered.map(s => `<option value="${s}">${s}</option>`).join('');
    lpSportEl.value = ordered.includes(prev) ? prev : ordered[0];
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
    switchMainView('settings', 'users');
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
  appState.confirmingClearHistory = false;
  syncActiveUserToAppState();
  syncActiveLeagueSelectionsToVisible();
  saveProfilesToStorage();
  window.gamePlanCloud?.syncActiveProfileSelection?.(appState.activeUserId);

  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  if (appState.activeMainView === 'settings') {
    renderSettingsView();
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
      hiddenSports: [],
      favorites: [],
      strictLiveOnly: false,
      unitSize: 100,
      density: 'full',
      mobileCardMode: 'compressed',
      streamingPrefs: sanitizeStreamingPrefs(DEFAULT_STREAMING_PREFS),
    },
    bets: [],
  }, appState.users.length);

  appState.users.push(newUser);
  input.value = '';
  appState.activeUserId = newUser.id;
  appState.editingUserId = null;
  appState.confirmingClearHistory = false;
  syncActiveUserToAppState();
  syncActiveLeagueSelectionsToVisible();
  saveProfilesToStorage();
  window.gamePlanCloud?.createCloudProfile?.(newUser, newUser.id);

  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  renderSettingsView();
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
  window.gamePlanCloud?.scheduleProfileSync?.(user, appState.activeUserId);
  renderHeaderUserSelect();
  renderSettingsUsers();
  if (appState.activeMainView === 'settings') renderRecordView();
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
    syncActiveLeagueSelectionsToVisible();
  }
  appState.editingUserId = null;
  appState.confirmingClearHistory = false;
  saveProfilesToStorage();
  window.gamePlanCloud?.deleteCloudProfile?.(userId, appState.activeUserId);

  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  renderSettingsView();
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
        <div class="p-2.5 rounded-lg bg-[#090c12] border border-emerald-500/50 flex items-center gap-2">
          <input id="renameUserInput-${escapeHtml(u.id)}" type="text" maxlength="28" value="${escapeHtml(u.name)}" onkeydown="if(event.key==='Enter'){event.preventDefault();saveRenameUserProfile('${escapeAttr(u.id)}');}else if(event.key==='Escape'){cancelRenameUserProfile();}" class="flex-1 bg-[#101520] border border-[#28334a] rounded-md px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500" />
          <button onclick="saveRenameUserProfile('${escapeAttr(u.id)}')" class="px-2.5 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold shrink-0">Save</button>
          <button onclick="cancelRenameUserProfile()" class="px-2.5 py-1.5 rounded-md bg-[#171f30] text-slate-300 text-xs font-semibold shrink-0">Cancel</button>
        </div>
      `;
    }

    return `
      <div class="p-2.5 rounded-lg border flex items-center justify-between gap-2 transition ${isActive ? 'bg-[#141b29] border-emerald-500/50' : 'bg-[#090c12] border-[#1e2738] hover:border-[#2d3b55]'}">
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
    const hidden = isSportHidden(sport);
    return `
      <div
        draggable="true"
        ondragstart="handleSportDragStart(${idx})"
        ondragover="handleSportDragOver(event)"
        ondrop="handleSportDrop(${idx})"
        ondragend="handleSportDragEnd()"
        class="sport-order-row px-3 py-2 rounded-lg border flex items-center justify-between gap-2.5 cursor-grab active:cursor-grabbing select-none transition ${
          hidden ? 'bg-[#090c12] border-[#182030] opacity-75' : 'bg-[#090c12] border-[#1e2738] hover:border-[#2d3b55]'
        }"
      >
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-slate-500 font-mono text-xs leading-none" title="Drag to reorder">⋮⋮</span>
          <span class="w-4 text-[11px] font-mono text-slate-500 tabular-nums">${idx + 1}.</span>
          <span class="text-xs font-bold ${hidden ? 'text-slate-400 line-through' : 'text-white'}">${escapeHtml(meta.title)}</span>
          <span class="text-[11px] text-slate-400 truncate hidden sm:inline">${escapeHtml(meta.subtitle)}</span>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="toggleSportVisibility('${sport}')" class="px-2.5 py-1 rounded text-[11px] font-bold transition whitespace-nowrap ${
            hidden
              ? 'bg-rose-500/15 hover:bg-emerald-500/20 text-rose-300 hover:text-emerald-300 border border-rose-500/30'
              : 'bg-[#171f30] hover:bg-rose-500/15 text-emerald-400 hover:text-rose-300 border border-[#28334a]'
          }">
            ${hidden ? 'Hidden' : 'Visible'}
          </button>
          <button type="button" onclick="moveSportOrder(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="px-2 py-1 rounded bg-[#171f30] hover:bg-[#222d44] disabled:opacity-30 disabled:pointer-events-none text-slate-200 text-xs font-mono font-bold" aria-label="Move ${sport} up">↑</button>
          <button type="button" onclick="moveSportOrder(${idx}, 1)" ${idx === sports.length - 1 ? 'disabled' : ''} class="px-2 py-1 rounded bg-[#171f30] hover:bg-[#222d44] disabled:opacity-30 disabled:pointer-events-none text-slate-200 text-xs font-mono font-bold" aria-label="Move ${sport} down">↓</button>
        </div>
      </div>
    `;
  }).join('');
}

function toggleSportVisibility(sport) {
  const upper = String(sport || '').toUpperCase();
  if (!LEAGUES.includes(upper)) return;
  const current = sanitizeHiddenSports(appState.prefs.hiddenSports);
  const idx = current.indexOf(upper);
  if (idx >= 0) {
    current.splice(idx, 1);
    showToast(`${upper} is now visible across all tabs`);
  } else {
    current.push(upper);
    showToast(`${upper} hidden everywhere except Matchup Edges`);
  }
  appState.prefs.hiddenSports = sanitizeHiddenSports(current);
  syncActiveLeagueSelectionsToVisible();
  persistActiveUserProfile();
  renderSettingsSportOrder();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  renderAll();
}

function showAllSports() {
  appState.prefs.hiddenSports = [];
  syncActiveLeagueSelectionsToVisible();
  persistActiveUserProfile();
  renderSettingsSportOrder();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  renderAll();
  showToast('All sports are now visible');
}

function applyNewSportOrder(nextOrder) {
  appState.prefs.sportOrder = sanitizeSportOrder(nextOrder);
  syncActiveLeagueSelectionsToVisible();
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
  appState.confirmingClearHistory = false;
  syncActiveUserToAppState();
  syncActiveLeagueSelectionsToVisible();
  saveProfilesToStorage();
  window.gamePlanCloud?.replaceAllCloudProfiles?.(appState.users, appState.activeUserId);

  renderImportConfirmBar();
  renderHeaderUserSelect();
  updateHeaderRecordText();
  renderSportTabsAllViews();
  populateSportSelects();
  populateTeamDropdown();
  rebuildGamesForActiveUser();
  renderAll();
  renderSettingsView();
  showToast(`Imported ${pending.users.length} user ${pending.users.length === 1 ? 'profile' : 'profiles'}`);
}

function openWatchModal(gameId) {
  const game = appState.games.find(g => g.id === gameId);
  const modal = document.getElementById('watchStreamModal');
  const body = document.getElementById('watchModalBody');
  if (!game || !modal || !body) return;

  const resolved = resolveWatchStreams(game);
  const scoreDisplay = game.state === 'pre'
    ? escapeHtml(game.statusText)
    : `${escapeHtml(game.away.abbr)} ${game.away.score} - ${escapeHtml(game.home.abbr)} ${game.home.score} · ${escapeHtml(game.statusText)}`;

  const altsHtml = resolved.alternates.length > 0
    ? `
      <div class="space-y-2 pt-2 border-t border-[#1e2738]">
        <p class="text-[11px] font-semibold text-slate-400">Other Connected Options</p>
        <div class="flex flex-wrap gap-2">
          ${resolved.alternates.map(alt => `
            <a href="${escapeHtml(alt.url)}" target="_blank" rel="noopener noreferrer" onclick="closeWatchModal()" class="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#171f30] hover:bg-[#222d44] border border-[#28334a] text-xs font-semibold text-slate-200 hover:text-white transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
              <span>${escapeHtml(alt.name)}</span>
              <span class="text-slate-400">↗</span>
            </a>
          `).join('')}
        </div>
      </div>
    `
    : '';

  body.innerHTML = `
    <div class="flex items-center justify-between gap-3 pb-3 border-b border-[#1e2738]">
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="flex items-center -space-x-2 shrink-0">
          ${renderTeamLogo(game.sport, game.away, 'w-8 h-8')}
          ${renderTeamLogo(game.sport, game.home, 'w-8 h-8')}
        </div>
        <div class="min-w-0">
          <h4 class="font-display text-xl font-bold text-white truncate leading-tight">${escapeHtml(game.away.shortName)} @ ${escapeHtml(game.home.shortName)}</h4>
          <p class="text-xs font-mono text-slate-400 tabular-nums truncate">${scoreDisplay}</p>
        </div>
      </div>
      <span class="text-xs font-mono text-slate-300 shrink-0">${escapeHtml(game.sport)}</span>
    </div>

    <div class="space-y-2">
      <div class="flex items-center justify-between text-xs">
        <span class="text-slate-400">Broadcast</span>
        <span class="font-mono font-semibold text-white">${escapeHtml(resolved.broadcastLabel)}</span>
      </div>
      <a href="${escapeHtml(resolved.primary.url)}" target="_blank" rel="noopener noreferrer" onclick="closeWatchModal()" class="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition flex items-center justify-center gap-2 whitespace-nowrap">
        <span>Open in ${escapeHtml(resolved.primary.name)}</span>
        <span>↗</span>
      </a>
      <p class="text-[11px] text-slate-400 text-center">Opens official ${escapeHtml(resolved.primary.name)} player using your browser sign-in</p>
    </div>

    ${altsHtml}

    <div class="pt-2 border-t border-[#1e2738] flex items-center justify-between gap-2">
      <button type="button" onclick="closeWatchModal(); switchMainView('settings', 'streaming');" class="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition whitespace-nowrap">
        Change Cable / Stream Providers
      </button>
      <button type="button" onclick="closeWatchModal()" class="px-3 py-1.5 rounded-md bg-[#171f30] hover:bg-[#222d44] text-xs font-semibold text-slate-300 whitespace-nowrap">
        Close
      </button>
    </div>
  `;

  modal.classList.remove('hidden');
  syncBodyScrollLock();
}

function closeWatchModal() {
  const modal = document.getElementById('watchStreamModal');
  if (modal) modal.classList.add('hidden');
  syncBodyScrollLock();
}

function renderSettingsStreamingProviders() {
  const cableSel = document.getElementById('primaryCableSelect');
  const togglesEl = document.getElementById('streamingProviderToggles');
  const customListEl = document.getElementById('customProvidersList');
  if (!cableSel || !togglesEl || !customListEl) return;

  const sp = sanitizeStreamingPrefs(appState.prefs.streamingPrefs);
  appState.prefs.streamingPrefs = sp;
  const allProviders = getAllProviders(sp);
  const cableAndCustom = allProviders.filter(p => p.category === 'cable' || p.category === 'custom');

  cableSel.innerHTML = cableAndCustom.map(p =>
    `<option value="${escapeHtml(p.id)}" ${p.id === sp.primaryCableProvider ? 'selected' : ''}>${escapeHtml(p.name)}</option>`
  ).join('');
  cableSel.value = sp.primaryCableProvider;

  const enabledSet = new Set(sp.enabledProviders);
  togglesEl.innerHTML = allProviders.map(p => {
    const checked = enabledSet.has(p.id) ? 'checked' : '';
    return `
      <label class="px-2.5 py-2 rounded-lg bg-[#090c12] border border-[#1e2738] hover:border-[#2d3b55] flex items-center gap-2 cursor-pointer text-xs">
        <input type="checkbox" ${checked} onchange="toggleStreamingProvider('${escapeAttr(p.id)}', this.checked)" class="w-3.5 h-3.5 accent-emerald-500 rounded shrink-0" />
        <span class="text-slate-200 font-semibold truncate">${escapeHtml(p.name)}</span>
      </label>
    `;
  }).join('');

  if (sp.customProviders.length === 0) {
    customListEl.innerHTML = '';
  } else {
    customListEl.innerHTML = sp.customProviders.map(cp => `
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#090c12] border border-[#1e2738] text-xs">
        <span class="font-bold text-white">${escapeHtml(cp.name)}</span>
        <button type="button" onclick="removeCustomStreamingProvider('${escapeAttr(cp.id)}')" class="text-slate-400 hover:text-rose-400 font-bold" aria-label="Remove provider">✕</button>
      </div>
    `).join('');
  }
}

function updatePrimaryCableProvider(providerId) {
  const sp = sanitizeStreamingPrefs(appState.prefs.streamingPrefs);
  sp.primaryCableProvider = providerId;
  if (!sp.enabledProviders.includes(providerId)) {
    sp.enabledProviders.push(providerId);
  }
  appState.prefs.streamingPrefs = sanitizeStreamingPrefs(sp);
  persistPrefs();
  renderSettingsStreamingProviders();
  renderAll();
  const activeProv = getAllProviders(appState.prefs.streamingPrefs).find(p => p.id === providerId);
  showToast(`Primary TV set to ${activeProv?.name || providerId}`);
}

function toggleStreamingProvider(providerId, checked) {
  const sp = sanitizeStreamingPrefs(appState.prefs.streamingPrefs);
  const set = new Set(sp.enabledProviders);
  if (checked) {
    set.add(providerId);
  } else {
    set.delete(providerId);
  }
  sp.enabledProviders = Array.from(set);
  appState.prefs.streamingPrefs = sanitizeStreamingPrefs(sp);
  persistPrefs();
  renderAll();
}

function addCustomStreamingProvider() {
  const nameInput = document.getElementById('customProviderNameInput');
  const urlInput = document.getElementById('customProviderUrlInput');
  if (!nameInput || !urlInput) return;

  const name = nameInput.value.trim().slice(0, 28);
  const safeUrl = sanitizeProviderUrl(urlInput.value);
  if (!name) {
    showToast('Enter a provider name');
    return;
  }
  if (!safeUrl) {
    showToast('Enter a valid https:// URL without login credentials');
    return;
  }

  const sp = sanitizeStreamingPrefs(appState.prefs.streamingPrefs);
  const customId = `custom-${Date.now()}`;
  sp.customProviders.push({
    id: customId,
    name,
    shortName: name,
    category: 'custom',
    url: safeUrl,
    supportsLinearTv: true,
    exclusiveKeywords: [],
  });
  sp.enabledProviders.push(customId);
  appState.prefs.streamingPrefs = sanitizeStreamingPrefs(sp);
  nameInput.value = '';
  urlInput.value = '';
  persistPrefs();
  renderSettingsStreamingProviders();
  renderAll();
  showToast(`Added provider: ${name}`);
}

function removeCustomStreamingProvider(customId) {
  const sp = sanitizeStreamingPrefs(appState.prefs.streamingPrefs);
  sp.customProviders = sp.customProviders.filter(cp => cp.id !== customId);
  sp.enabledProviders = sp.enabledProviders.filter(id => id !== customId);
  if (sp.primaryCableProvider === customId) {
    sp.primaryCableProvider = DEFAULT_STREAMING_PREFS.primaryCableProvider;
  }
  appState.prefs.streamingPrefs = sanitizeStreamingPrefs(sp);
  persistPrefs();
  renderSettingsStreamingProviders();
  renderAll();
}

function openSettingsDrawer(focusSection = null) {
  switchMainView('settings', focusSection);
}

function closeSettingsDrawer() {
  appState.editingUserId = null;
  appState.pendingImportedProfiles = null;
  appState.confirmingClearHistory = false;
  renderImportConfirmBar();
}

function handleHeaderCloudAuthClick() {
  const cloud = window.gamePlanCloud?.getState?.();
  if (cloud?.isSignedIn) {
    switchMainView('settings', 'cloudSync');
  } else {
    window.gamePlanCloud?.signInWithGoogle?.();
  }
}

function renderCloudSyncUi() {
  const cloud = window.gamePlanCloud?.getState?.() || {
    ready: false,
    isSignedIn: false,
    isSyncing: false,
    lastError: null,
    user: null,
  };

  const hdrBtn = document.getElementById('headerCloudAuthBtn');
  const hdrLabel = document.getElementById('headerCloudAuthLabel');
  if (hdrBtn && hdrLabel) {
    if (cloud.isSignedIn && cloud.user) {
      const firstName = String(cloud.user.displayName || 'Account').split(' ')[0];
      hdrLabel.textContent = firstName;
      hdrBtn.className = 'min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#101520] hover:bg-[#171f30] border border-emerald-500/40 text-xs font-semibold text-white transition flex items-center gap-1.5 whitespace-nowrap shrink-0';
    } else {
      hdrLabel.textContent = 'Sign In';
      hdrBtn.className = 'min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#101520] hover:bg-[#171f30] border border-[#1e2738] text-xs font-semibold text-slate-200 hover:text-white transition flex items-center gap-1.5 whitespace-nowrap shrink-0';
    }
  }

  const subtitleEl = document.getElementById('settingsSyncSubtitle');
  if (subtitleEl) {
    subtitleEl.textContent = cloud.isSignedIn
      ? 'Automatically synced to your Google account across phone and computer'
      : 'Saved automatically on this browser & device · Sign in with Google only if you want cross-device sync';
  }

  const panel = document.getElementById('settingsCloudSyncSection');
  if (!panel) return;

  if (cloud.isSignedIn && cloud.user) {
    const initial = escapeHtml(String(cloud.user.displayName || cloud.user.email || 'U').charAt(0).toUpperCase());
    const avatarHtml = cloud.user.photoURL
      ? `<img src="${escapeHtml(cloud.user.photoURL)}" alt="${escapeHtml(cloud.user.displayName)}" referrerpolicy="no-referrer" class="w-9 h-9 rounded-full object-cover border border-emerald-500/40 shrink-0" />`
      : `<div class="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-sm font-bold text-emerald-300 shrink-0">${initial}</div>`;

    panel.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-3 min-w-0">
          ${avatarHtml}
          <div class="min-w-0">
            <h3 class="text-sm font-bold text-white truncate">Cloud Sync Active · ${escapeHtml(cloud.user.displayName || 'Google Account')}</h3>
            <p class="text-xs text-slate-400 truncate">${escapeHtml(cloud.user.email || '')} · Settings stay synced across your phone and computer and saved locally on this device.</p>
            ${cloud.lastError ? `<p class="text-xs text-rose-400 mt-1">${escapeHtml(cloud.lastError)}</p>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" onclick="window.gamePlanCloud?.syncNow?.()" class="min-h-[38px] px-3.5 py-2 rounded-lg bg-[#090c12] hover:bg-[#171f30] border border-[#28334a] text-xs font-semibold text-white transition whitespace-nowrap">
            ${cloud.isSyncing ? 'Syncing...' : 'Sync Now'}
          </button>
          <button type="button" onclick="window.gamePlanCloud?.signOutUser?.()" class="min-h-[38px] px-3.5 py-2 rounded-lg bg-[#090c12] hover:bg-rose-500/15 border border-[#28334a] hover:border-rose-500/40 text-xs font-semibold text-slate-300 hover:text-rose-300 transition whitespace-nowrap">
            Sign Out
          </button>
        </div>
      </div>
    `;
  } else {
    panel.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1 min-w-0">
          <h3 class="text-sm font-bold text-white">Local Device Save Active · Optional Cloud Sync</h3>
          <p class="text-xs text-slate-400">Your settings, favorite teams, hidden leagues, mobile scorecards, and pick history are <strong class="text-emerald-300">saved automatically on this device/app</strong> (cookie &amp; offline storage) without signing in. Sign in with Google only if you want to sync across your phone and computer.</p>
          ${cloud.lastError ? `<p class="text-xs text-rose-400 pt-0.5">${escapeHtml(cloud.lastError)}</p>` : ''}
        </div>
        <button type="button" onclick="window.gamePlanCloud?.signInWithGoogle?.()" class="min-h-[42px] px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition whitespace-nowrap shrink-0 flex items-center justify-center gap-2">
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"/>
          </svg>
          <span>Sign in with Google</span>
        </button>
      </div>
    `;
  }
}

function renderSettingsView() {
  renderCloudSyncUi();
  renderPwaInstallUi();
  const strictEl = document.getElementById('strictLiveOnlyInput');
  const unitEl = document.getElementById('unitSizeInput');
  const densityEl = document.getElementById('defaultDensitySelect');
  const mobileModeEl = document.getElementById('mobileCardModeSelect');
  if (strictEl) strictEl.checked = Boolean(appState.prefs.strictLiveOnly);
  if (unitEl) unitEl.value = appState.prefs.unitSize || 100;
  if (densityEl) densityEl.value = appState.prefs.density || 'full';
  if (mobileModeEl) mobileModeEl.value = appState.prefs.mobileCardMode === 'full' ? 'full' : 'compressed';

  renderImportConfirmBar();
  renderSettingsUsers();
  renderSettingsSportOrder();
  populateSportSelects();
  renderSettingsFavorites();
  renderSettingsStreamingProviders();
  populateTeamDropdown();
  renderRecordView();
}

function handleInstantSettingsChange() {
  const strictEl = document.getElementById('strictLiveOnlyInput');
  const unitEl = document.getElementById('unitSizeInput');
  const densityEl = document.getElementById('defaultDensitySelect');
  const mobileModeEl = document.getElementById('mobileCardModeSelect');
  if (strictEl) appState.prefs.strictLiveOnly = strictEl.checked;
  if (unitEl) appState.prefs.unitSize = Math.max(1, parseFloat(unitEl.value) || 100);
  if (densityEl) appState.prefs.density = densityEl.value === 'compact' ? 'compact' : 'full';
  if (mobileModeEl) appState.prefs.mobileCardMode = mobileModeEl.value === 'full' ? 'full' : 'compressed';
  persistPrefs();
  rebuildGamesForActiveUser();
  renderAll();
  showToast('Preferences updated');
}

function renderSettingsFavorites() {
  const container = document.getElementById('settingsFavList');
  if (!container) return;
  if (appState.prefs.favorites.length === 0) {
    container.innerHTML = '<p class="text-xs text-slate-400">No favorite teams pinned for this user yet.</p>';
    return;
  }
  container.innerHTML = appState.prefs.favorites.map((fav, idx) => {
    const hidden = isSportHidden(fav.sport);
    return `
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#090c12] border border-[#1e2738] text-xs ${hidden ? 'opacity-60' : ''}">
        ${renderTeamLogo(fav.sport, { abbr: fav.abbr, id: fav.espnId }, 'w-4 h-4')}
        <span class="font-bold text-white">${escapeHtml(fav.name)}</span>
        <span class="font-mono text-slate-400">${fav.sport}${hidden ? ' · Hidden' : ''}</span>
        <button onclick="removeFavoriteTeam(${idx})" class="ml-1 text-slate-400 hover:text-rose-400 font-bold" aria-label="Remove">✕</button>
      </div>
    `;
  }).join('');
}

function populateTeamDropdown() {
  const sportEl = document.getElementById('favSportSelect');
  const select = document.getElementById('favTeamSelect');
  if (!sportEl || !select) return;
  const visible = getVisibleSports();
  if (visible.length === 0) {
    select.innerHTML = '<option value="">Unhide a sport first</option>';
    select.disabled = true;
    return;
  }
  select.disabled = false;
  const sport = visible.includes(sportEl.value) ? sportEl.value : visible[0];
  const teams = TEAM_DIRECTORY[sport] || [];
  select.innerHTML = teams.map(t => `<option value="${escapeHtml(t.abbr)}">${escapeHtml(t.name)} (${escapeHtml(t.abbr)})</option>`).join('');
}

function addSelectedFavoriteTeam() {
  const sportEl = document.getElementById('favSportSelect');
  const teamEl = document.getElementById('favTeamSelect');
  if (!sportEl || !teamEl) return;
  const sport = sportEl.value;
  const abbr = teamEl.value;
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

function clearApiCacheAndSync() {
  try { localStorage.removeItem(STORAGE_KEYS.CACHE); } catch (_e) {}
  appState.statsState.mlbTeamStats = {};
  appState.statsState.mlbTeamAdv = {};
  appState.statsState.mlbPlayerAdv = {};
  appState.statsState.mlbLeaders = {};
  appState.statsState.mlbRosters = {};
  appState.statsState.espnLeaders = {};
  appState.statsState.espnRosters = {};
  appState.statsState.espnTeamStats = {};
  appState.statsState.espnTeamAdv = {};
  appState.statsState.espnPlayerAdv = {};
  appState.capState.cache = {
    nhlTeams: null,
    nhlTeam: {},
    nhlFa: {},
    nflTeams: null,
    nflTeam: {},
    nbaTeams: null,
    nbaTeam: {},
    mlbTeams: null,
    mlbTeam: {},
  };
  syncAllData(true);
  if (appState.activeMainView === 'cap') renderCapView();
}

function showToast(msg) {
  const banner = document.getElementById('toastBanner');
  document.getElementById('toastMessage').textContent = msg;
  banner.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => banner.classList.add('hidden'), 2600);
}

/****************************************************************************
 * 10. PICK LEDGER ("MY RECORD" IN SETTINGS) & CHART.JS ANALYTICS
 ****************************************************************************/
function calculateBetNetUnits(bet) {
  if (bet.status === 'pending' || bet.status === 'push') return 0;
  if (bet.status === 'loss') return -bet.units;
  const odds = Number(bet.odds) || -110;
  if (odds > 0) return +(bet.units * (odds / 100)).toFixed(2);
  return +(bet.units * (100 / Math.abs(odds))).toFixed(2);
}

function updateHeaderRecordText() {
  const el = document.getElementById('headerRecordText');
  if (!el) return;
  const wins = appState.bets.filter(b => b.status === 'win').length;
  const losses = appState.bets.filter(b => b.status === 'loss').length;
  el.textContent = `${wins}-${losses}`;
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
  const modal = document.getElementById('logPlayModal');
  if (modal) modal.classList.remove('hidden');
  syncBodyScrollLock();
}

function closeLogPlayModal() {
  const modal = document.getElementById('logPlayModal');
  if (modal) modal.classList.add('hidden');
  syncBodyScrollLock();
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
  window.gamePlanCloud?.createCloudBet?.(appState.activeUserId, bet);
  closeLogPlayModal();
  if (appState.activeMainView === 'settings') renderRecordView();
  renderSettingsUsers();
  showToast(`Logged: ${bet.selection}`);
}

function updateBetStatus(betId, newStatus) {
  const b = appState.bets.find(x => x.id === betId);
  if (!b) return;
  const previousStatus = b.status;
  b.status = newStatus;
  persistBets();
  window.gamePlanCloud?.updateCloudBetStatus?.(appState.activeUserId, b, previousStatus, newStatus);
  renderRecordView();
  renderSettingsUsers();
}

function deleteBet(betId) {
  appState.bets = appState.bets.filter(x => x.id !== betId);
  persistBets();
  window.gamePlanCloud?.deleteCloudBet?.(appState.activeUserId, betId);
  renderRecordView();
  renderSettingsUsers();
}

function requestClearBetHistory() {
  if (appState.bets.length === 0) {
    showToast('Pick history is already empty');
    return;
  }
  appState.confirmingClearHistory = true;
  const bar = document.getElementById('clearHistoryConfirmBar');
  if (bar) bar.classList.remove('hidden');
}

function cancelClearBetHistory() {
  appState.confirmingClearHistory = false;
  const bar = document.getElementById('clearHistoryConfirmBar');
  if (bar) bar.classList.add('hidden');
}

function confirmClearBetHistory() {
  appState.bets = [];
  appState.confirmingClearHistory = false;
  const bar = document.getElementById('clearHistoryConfirmBar');
  if (bar) bar.classList.add('hidden');
  persistBets();
  window.gamePlanCloud?.clearCloudBets?.(appState.activeUserId);
  renderRecordView();
  renderSettingsUsers();
  showToast('Pick history cleared');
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

  const clearBar = document.getElementById('clearHistoryConfirmBar');
  if (clearBar) {
    if (appState.confirmingClearHistory && appState.bets.length > 0) {
      clearBar.classList.remove('hidden');
    } else {
      clearBar.classList.add('hidden');
    }
  }

  const unitSize = appState.prefs.unitSize || 100;
  const unitDisp = document.getElementById('unitSizeDisplay');
  if (unitDisp) unitDisp.textContent = `$${unitSize}`;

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
  if (nuEl) {
    nuEl.textContent = `${netUnits >= 0 ? '+' : ''}${netUnits.toFixed(2)}u`;
    nuEl.className = `text-2xl sm:text-3xl font-bold font-mono tabular-nums mt-1 ${netUnits >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;
  }

  const npEl = document.getElementById('kpiNetProfit');
  if (npEl) {
    npEl.textContent = `${netProfit >= 0 ? '+$' : '-$'}${Math.abs(netProfit).toLocaleString()}`;
    npEl.className = `text-2xl sm:text-3xl font-bold font-mono tabular-nums mt-1 ${netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`;
  }

  const pendingEl = document.getElementById('kpiPendingUnits');
  if (pendingEl) pendingEl.textContent = `${pendingUnits.toFixed(2)}u pending`;
  const roiEl = document.getElementById('kpiRoi');
  if (roiEl) roiEl.textContent = `ROI: ${roi}%`;
  const wrEl = document.getElementById('kpiWinRate');
  if (wrEl) wrEl.textContent = `${winRate}%`;
  const recEl = document.getElementById('kpiRecordWLP');
  if (recEl) recEl.textContent = `${wins}-${losses}-${pushes}`;
  const totEl = document.getElementById('kpiTotalBets');
  if (totEl) totEl.textContent = `${appState.bets.length} logged plays`;

  const mSplitEl = document.getElementById('marketSplitBreakdown');
  if (mSplitEl) {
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
  }

  const tbody = document.getElementById('betHistoryTableBody');
  if (tbody) {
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
  }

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
 * 11. STATS REFERENCE CENTER (BASEBALL-REFERENCE STYLE + MULTI-SPORT)
 ****************************************************************************/
const MLB_STATS_BASE = 'https://statsapi.mlb.com/api/v1';

function parseSortableValue(val) {
  if (val === null || val === undefined) return { isMissing: true, num: 0, str: '' };
  const str = String(val).trim();
  if (!str || str === '-' || str === '--' || str === '-.---' || str === '.---') {
    return { isMissing: true, num: 0, str: '' };
  }
  // Handle W-L records like "94-68"
  const recMatch = str.match(/^(\d+)-(\d+)(?:-(\d+))?$/);
  if (recMatch) {
    const w = parseInt(recMatch[1], 10);
    const l = parseInt(recMatch[2], 10);
    const t = recMatch[3] ? parseInt(recMatch[3], 10) : 0;
    const tot = w + l + t;
    return { isMissing: false, num: tot > 0 ? w / tot : w, str };
  }
  // Handle numeric values including leading dots (.316), +/- diffs (+42), and % (48.2%)
  const cleaned = str.replace(/[+,%$,]/g, '');
  if (/^-?\d*\.?\d+$/.test(cleaned)) {
    return { isMissing: false, num: parseFloat(cleaned), str };
  }
  return { isMissing: false, num: NaN, str: str.toLowerCase() };
}

function sortStatsRows(rows, tableKey, defaultKey, defaultDir = 'desc') {
  const sortCfg = appState.statsState.sortBy[tableKey] || { key: defaultKey, dir: defaultDir };
  const dirMult = sortCfg.dir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const va = parseSortableValue(a[sortCfg.key]);
    const vb = parseSortableValue(b[sortCfg.key]);
    if (va.isMissing && vb.isMissing) return 0;
    if (va.isMissing) return 1;
    if (vb.isMissing) return -1;
    if (!Number.isNaN(va.num) && !Number.isNaN(vb.num)) {
      if (va.num !== vb.num) return (va.num - vb.num) * dirMult;
      return String(a.name || a.player || '').localeCompare(String(b.name || b.player || ''));
    }
    return va.str.localeCompare(vb.str) * dirMult;
  });
}

function toggleStatsSort(tableKey, colKey, defaultDir = 'desc') {
  const current = appState.statsState.sortBy[tableKey];
  if (current && current.key === colKey) {
    appState.statsState.sortBy[tableKey] = { key: colKey, dir: current.dir === 'desc' ? 'asc' : 'desc' };
  } else {
    appState.statsState.sortBy[tableKey] = { key: colKey, dir: defaultDir };
  }
  renderStatsView();
}

function renderSortableTh(tableKey, colKey, label, align = 'right', defaultKey = '', defaultDir = 'desc', title = '') {
  const cfg = appState.statsState.sortBy[tableKey] || { key: defaultKey, dir: defaultDir };
  const isSorted = cfg.key === colKey;
  const arrow = isSorted ? (cfg.dir === 'asc' ? ' ▲' : ' ▼') : '';
  const alignCls = align === 'left' ? 'text-left' : 'text-right';
  return `<th title="${escapeHtml(title || label)}" onclick="toggleStatsSort('${escapeAttr(tableKey)}', '${escapeAttr(colKey)}', '${defaultDir}')" class="py-2 px-2.5 ${alignCls} cursor-pointer select-none hover:text-white transition whitespace-nowrap ${isSorted ? 'text-emerald-400 font-bold' : 'text-slate-400'}">${escapeHtml(label)}${arrow}</th>`;
}

const ADV_STATS_SPORTS = ['MLB', 'NFL', 'NHL'];

function setStatsSport(sport) {
  appState.statsSport = sport;
  appState.statsState.selectedTeamId = '';
  appState.statsState.searchQuery = '';
  if (!ADV_STATS_SPORTS.includes(sport) && (appState.statsState.subView === 'teamAdv' || appState.statsState.subView === 'playerAdv')) {
    appState.statsState.subView = 'team';
  }
  const searchInp = document.getElementById('statsSearchInput');
  if (searchInp) searchInp.value = '';
  renderStatsSportTabs();
  renderStatsView();
}

function setStatsSubView(subView) {
  appState.statsState.subView = subView;
  renderStatsView();
}

function setMlbStatGroup(group) {
  appState.statsState.mlbGroup = group === 'pitching' ? 'pitching' : 'hitting';
  renderStatsView();
}

function setNflTeamAdvSide(side) {
  appState.statsState.nflSide = side === 'defense' ? 'defense' : 'offense';
  renderStatsView();
}

function handleAdvCategoryChange(val) {
  if (appState.statsSport === 'NFL') {
    appState.statsState.nflPlayerCat = val || 'passing';
  } else if (appState.statsSport === 'NHL') {
    appState.statsState.nhlPlayerCat = val || 'skaters';
  }
  renderStatsView();
}

function handleStatsTeamChange(teamId) {
  appState.statsState.selectedTeamId = teamId;
  renderStatsView();
}

function handleStatsSeasonChange(yearVal) {
  const yr = parseInt(yearVal, 10);
  if (!isNaN(yr)) {
    appState.statsState.season = yr;
    renderStatsView();
  }
}

function handleStatsSearchInput(val) {
  appState.statsState.searchQuery = String(val || '').trim().toLowerCase();
  renderStatsView();
}

function jumpToTeamRoster(sport, teamId) {
  appState.statsSport = sport;
  appState.statsState.subView = 'roster';
  appState.statsState.selectedTeamId = String(teamId || '');
  appState.statsState.searchQuery = '';
  const searchInp = document.getElementById('statsSearchInput');
  if (searchInp) searchInp.value = '';
  renderStatsSportTabs();
  renderStatsView();
}

function updateStatsToolbarControls(sport) {
  const supportsAdv = ADV_STATS_SPORTS.includes(sport);
  if (!supportsAdv && (appState.statsState.subView === 'teamAdv' || appState.statsState.subView === 'playerAdv')) {
    appState.statsState.subView = 'team';
  }
  const subView = appState.statsState.subView;
  ['team', 'teamAdv', 'playerAdv', 'leaders', 'roster'].forEach(sv => {
    const btn = document.getElementById(`statsSubBtn-${sv}`);
    if (!btn) return;
    if ((sv === 'teamAdv' || sv === 'playerAdv') && !supportsAdv) {
      btn.classList.add('hidden');
      return;
    }
    btn.classList.remove('hidden');
    btn.className = sv === subView
      ? 'stats-sub-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'stats-sub-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
  });

  const mlbGroupWrap = document.getElementById('statsMlbGroupToggle');
  if (mlbGroupWrap) {
    if (sport === 'MLB' && (subView === 'team' || subView === 'leaders' || subView === 'teamAdv' || subView === 'playerAdv')) {
      mlbGroupWrap.classList.remove('hidden');
      const hitBtn = document.getElementById('mlbGroupBtn-hitting');
      const pitBtn = document.getElementById('mlbGroupBtn-pitching');
      if (hitBtn && pitBtn) {
        const isHit = appState.statsState.mlbGroup === 'hitting';
        hitBtn.className = isHit
          ? 'px-3 py-1.5 rounded-md text-xs font-bold bg-emerald-500 text-slate-950 transition whitespace-nowrap shrink-0'
          : 'px-3 py-1.5 rounded-md text-xs font-semibold text-slate-300 hover:text-white transition whitespace-nowrap shrink-0';
        pitBtn.className = !isHit
          ? 'px-3 py-1.5 rounded-md text-xs font-bold bg-emerald-500 text-slate-950 transition whitespace-nowrap shrink-0'
          : 'px-3 py-1.5 rounded-md text-xs font-semibold text-slate-300 hover:text-white transition whitespace-nowrap shrink-0';
      }
    } else {
      mlbGroupWrap.classList.add('hidden');
    }
  }

  const nflSideWrap = document.getElementById('statsNflSideToggle');
  if (nflSideWrap) {
    if (sport === 'NFL' && subView === 'teamAdv') {
      nflSideWrap.classList.remove('hidden');
      const offBtn = document.getElementById('nflSideBtn-offense');
      const defBtn = document.getElementById('nflSideBtn-defense');
      if (offBtn && defBtn) {
        const isOff = appState.statsState.nflSide !== 'defense';
        offBtn.className = isOff
          ? 'px-3 py-1.5 rounded-md text-xs font-bold bg-emerald-500 text-slate-950 transition whitespace-nowrap shrink-0'
          : 'px-3 py-1.5 rounded-md text-xs font-semibold text-slate-300 hover:text-white transition whitespace-nowrap shrink-0';
        defBtn.className = !isOff
          ? 'px-3 py-1.5 rounded-md text-xs font-bold bg-emerald-500 text-slate-950 transition whitespace-nowrap shrink-0'
          : 'px-3 py-1.5 rounded-md text-xs font-semibold text-slate-300 hover:text-white transition whitespace-nowrap shrink-0';
      }
    } else {
      nflSideWrap.classList.add('hidden');
    }
  }

  const advCatSel = document.getElementById('statsAdvCategorySelect');
  if (advCatSel) {
    if (subView === 'playerAdv' && (sport === 'NFL' || sport === 'NHL')) {
      advCatSel.classList.remove('hidden');
      if (sport === 'NFL') {
        const opts = [
          { val: 'passing', label: 'Passing Advanced' },
          { val: 'rushing', label: 'Rushing Advanced' },
          { val: 'receiving', label: 'Receiving Advanced' },
          { val: 'defensive', label: 'Defense & Pass Rush' },
        ];
        advCatSel.innerHTML = opts.map(o => `<option value="${o.val}" ${o.val === appState.statsState.nflPlayerCat ? 'selected' : ''}>${o.label}</option>`).join('');
        advCatSel.value = appState.statsState.nflPlayerCat;
      } else {
        const opts = [
          { val: 'skaters', label: 'Skaters Advanced' },
          { val: 'goalies', label: 'Goalies Advanced' },
        ];
        advCatSel.innerHTML = opts.map(o => `<option value="${o.val}" ${o.val === appState.statsState.nhlPlayerCat ? 'selected' : ''}>${o.label}</option>`).join('');
        advCatSel.value = appState.statsState.nhlPlayerCat;
      }
    } else {
      advCatSel.classList.add('hidden');
    }
  }

  const seasonSel = document.getElementById('statsSeasonSelect');
  if (seasonSel) {
    if (sport === 'MLB') {
      seasonSel.classList.remove('hidden');
      const curY = new Date().getFullYear();
      const years = [curY, curY - 1, curY - 2, curY - 3];
      seasonSel.innerHTML = years.map(y => `<option value="${y}" ${y === appState.statsState.season ? 'selected' : ''}>${y} Season</option>`).join('');
      seasonSel.value = String(appState.statsState.season);
    } else {
      seasonSel.classList.add('hidden');
    }
  }

  const teamSel = document.getElementById('statsTeamSelect');
  if (teamSel) {
    if (subView === 'roster') {
      teamSel.classList.remove('hidden');
      if (sport === 'MLB' && Array.isArray(appState.statsState.mlbTeams) && appState.statsState.mlbTeams.length > 0) {
        const teams = [...appState.statsState.mlbTeams].sort((a, b) => a.name.localeCompare(b.name));
        if (!appState.statsState.selectedTeamId || !teams.some(t => String(t.id) === String(appState.statsState.selectedTeamId))) {
          const favMlb = appState.prefs.favorites.find(f => f.sport === 'MLB');
          const favMatch = favMlb ? teams.find(t => teamAbbrMatches(t.abbr, favMlb.abbr)) : null;
          appState.statsState.selectedTeamId = String(favMatch?.id || teams[0].id);
        }
        teamSel.innerHTML = teams.map(t => `<option value="${escapeHtml(t.id)}" ${String(t.id) === String(appState.statsState.selectedTeamId) ? 'selected' : ''}>${escapeHtml(t.name)} (${escapeHtml(t.abbr)})</option>`).join('');
        teamSel.value = String(appState.statsState.selectedTeamId);
      } else {
        const teams = [...(TEAM_DIRECTORY[sport] || [])].sort((a, b) => a.name.localeCompare(b.name));
        const validTeams = teams.filter(t => t.espnId);
        if (!appState.statsState.selectedTeamId || !validTeams.some(t => String(t.espnId) === String(appState.statsState.selectedTeamId))) {
          const favTeam = appState.prefs.favorites.find(f => f.sport === sport);
          const favMatch = favTeam ? validTeams.find(t => teamAbbrMatches(t.abbr, favTeam.abbr)) : null;
          appState.statsState.selectedTeamId = String(favMatch?.espnId || validTeams[0]?.espnId || '');
        }
        teamSel.innerHTML = validTeams.map(t => `<option value="${escapeHtml(t.espnId)}" ${String(t.espnId) === String(appState.statsState.selectedTeamId) ? 'selected' : ''}>${escapeHtml(t.name)} (${escapeHtml(t.abbr)})</option>`).join('');
        teamSel.value = String(appState.statsState.selectedTeamId);
      }
    } else {
      teamSel.classList.add('hidden');
    }
  }
}

async function ensureMlbTeamsLoaded() {
  if (Array.isArray(appState.statsState.mlbTeams) && appState.statsState.mlbTeams.length > 0) {
    return appState.statsState.mlbTeams;
  }
  const res = await safeFetchJson(`${MLB_STATS_BASE}/teams?sportId=1`, 7000, false, TEAMS_CACHE_TTL_MS);
  if (res.ok && Array.isArray(res.data?.teams)) {
    appState.statsState.mlbTeams = res.data.teams.map(t => ({
      id: String(t.id),
      abbr: t.abbreviation || '',
      name: t.name || t.teamName || '',
      league: t.league?.name || '',
      division: t.division?.name || '',
    }));
  } else {
    appState.statsState.mlbTeams = [];
  }
  return appState.statsState.mlbTeams;
}

async function fetchMlbTeamStats(season) {
  if (appState.statsState.mlbTeamStats[season]) {
    return appState.statsState.mlbTeamStats[season];
  }
  await ensureMlbTeamsLoaded();
  const teamMetaMap = new Map((appState.statsState.mlbTeams || []).map(t => [String(t.id), t]));

  const loadForSeason = async (yr) => {
    const [hitRes, pitRes, stdRes] = await Promise.all([
      safeFetchJson(`${MLB_STATS_BASE}/teams/stats?season=${yr}&sportIds=1&group=hitting&stats=season`, 7000, false, 3600000),
      safeFetchJson(`${MLB_STATS_BASE}/teams/stats?season=${yr}&sportIds=1&group=pitching&stats=season`, 7000, false, 3600000),
      safeFetchJson(`${MLB_STATS_BASE}/standings?leagueId=103,104&season=${yr}`, 7000, false, 3600000),
    ]);
    const hitSplits = hitRes.data?.stats?.[0]?.splits || [];
    const pitSplits = pitRes.data?.stats?.[0]?.splits || [];
    const records = stdRes.data?.records || [];
    return { hitSplits, pitSplits, records, yr };
  };

  let fetched = await loadForSeason(season);
  if (fetched.hitSplits.length === 0 && season >= new Date().getFullYear()) {
    const fallbackYr = season - 1;
    const retry = await loadForSeason(fallbackYr);
    if (retry.hitSplits.length > 0) {
      appState.statsState.season = fallbackYr;
      fetched = retry;
    }
  }

  const standingsMap = new Map();
  for (const div of fetched.records) {
    for (const tr of (div.teamRecords || [])) {
      const tid = String(tr.team?.id || '');
      standingsMap.set(tid, {
        w: tr.wins ?? 0,
        l: tr.losses ?? 0,
        pct: tr.winningPercentage || '.000',
        rs: tr.runsScored ?? '-',
        ra: tr.runsAllowed ?? '-',
        rd: tr.runDifferential ?? 0,
      });
    }
  }

  const hitting = fetched.hitSplits.map(sp => {
    const tid = String(sp.team?.id || '');
    const meta = teamMetaMap.get(tid);
    const std = standingsMap.get(tid) || {};
    const st = sp.stat || {};
    return {
      teamId: tid,
      abbr: meta?.abbr || (sp.team?.name || '').slice(0, 3).toUpperCase(),
      name: sp.team?.name || meta?.name || 'Team',
      lg: meta?.league?.includes('American') ? 'AL' : meta?.league?.includes('National') ? 'NL' : '',
      w: std.w ?? '-',
      l: std.l ?? '-',
      pct: std.pct ?? '-',
      g: st.gamesPlayed ?? 0,
      pa: st.plateAppearances ?? 0,
      ab: st.atBats ?? 0,
      r: st.runs ?? 0,
      h: st.hits ?? 0,
      doubles: st.doubles ?? 0,
      triples: st.triples ?? 0,
      hr: st.homeRuns ?? 0,
      rbi: st.rbi ?? 0,
      sb: st.stolenBases ?? 0,
      bb: st.baseOnBalls ?? 0,
      so: st.strikeOuts ?? 0,
      avg: st.avg || '.000',
      obp: st.obp || '.000',
      slg: st.slg || '.000',
      ops: st.ops || '.000',
    };
  });

  const pitching = fetched.pitSplits.map(sp => {
    const tid = String(sp.team?.id || '');
    const meta = teamMetaMap.get(tid);
    const std = standingsMap.get(tid) || {};
    const st = sp.stat || {};
    return {
      teamId: tid,
      abbr: meta?.abbr || (sp.team?.name || '').slice(0, 3).toUpperCase(),
      name: sp.team?.name || meta?.name || 'Team',
      lg: meta?.league?.includes('American') ? 'AL' : meta?.league?.includes('National') ? 'NL' : '',
      w: st.wins ?? std.w ?? 0,
      l: st.losses ?? std.l ?? 0,
      pct: std.pct ?? '-',
      era: st.era || '0.00',
      whip: st.whip || '0.00',
      g: st.gamesPlayed ?? 0,
      sv: st.saves ?? 0,
      ip: st.inningsPitched || '0.0',
      h: st.hits ?? 0,
      r: st.runs ?? 0,
      er: st.earnedRuns ?? 0,
      hr: st.homeRuns ?? 0,
      bb: st.baseOnBalls ?? 0,
      so: st.strikeOuts ?? 0,
      baa: st.avg || '.000',
      k9: st.strikeoutsPer9Inn || '0.00',
    };
  });

  const payload = { season: fetched.yr, hitting, pitching };
  appState.statsState.mlbTeamStats[fetched.yr] = payload;
  return payload;
}

async function fetchMlbLeaders(season) {
  if (appState.statsState.mlbLeaders[season]) {
    return appState.statsState.mlbLeaders[season];
  }
  await ensureMlbTeamsLoaded();
  const teamMetaMap = new Map((appState.statsState.mlbTeams || []).map(t => [String(t.id), t]));

  const cats = [
    'battingAverage', 'homeRuns', 'runsBattedIn', 'onBasePlusSlugging', 'hits', 'stolenBases',
    'earnedRunAverage', 'wins', 'strikeouts', 'whip', 'saves', 'inningsPitched',
  ].join(',');

  const loadForSeason = async (yr) => {
    const url = `${MLB_STATS_BASE}/stats/leaders?leaderCategories=${cats}&season=${yr}&sportId=1&limit=15&hydrate=team,person`;
    const res = await safeFetchJson(url, 7000, false, 3600000);
    return { list: res.data?.leagueLeaders || [], yr };
  };

  let fetched = await loadForSeason(season);
  const hasItems = fetched.list.some(c => Array.isArray(c.leaders) && c.leaders.length > 0);
  if (!hasItems && season >= new Date().getFullYear()) {
    const fallbackYr = season - 1;
    const retry = await loadForSeason(fallbackYr);
    if (retry.list.some(c => Array.isArray(c.leaders) && c.leaders.length > 0)) {
      appState.statsState.season = fallbackYr;
      fetched = retry;
    }
  }

  const labelMap = {
    battingAverage: { title: 'Batting Average (AVG)', group: 'hitting' },
    homeRuns: { title: 'Home Runs (HR)', group: 'hitting' },
    runsBattedIn: { title: 'Runs Batted In (RBI)', group: 'hitting' },
    onBasePlusSlugging: { title: 'On-Base + Slugging (OPS)', group: 'hitting' },
    hits: { title: 'Hits (H)', group: 'hitting' },
    stolenBases: { title: 'Stolen Bases (SB)', group: 'hitting' },
    earnedRunAverage: { title: 'Earned Run Average (ERA)', group: 'pitching' },
    wins: { title: 'Pitching Wins (W)', group: 'pitching' },
    strikeouts: { title: 'Strikeouts (SO)', group: 'pitching' },
    whip: { title: 'WHIP', group: 'pitching' },
    saves: { title: 'Saves (SV)', group: 'pitching' },
    inningsPitched: { title: 'Innings Pitched (IP)', group: 'pitching' },
  };

  const categories = fetched.list
    .filter(c => Array.isArray(c.leaders) && c.leaders.length > 0)
    .map(c => {
      const catKey = c.leaderCategory || '';
      const info = labelMap[catKey] || { title: catKey, group: c.statGroup || 'hitting' };
      return {
        key: catKey,
        title: info.title,
        group: info.group,
        leaders: c.leaders.map((l, i) => {
          const tid = String(l.team?.id || '');
          const meta = teamMetaMap.get(tid);
          return {
            rank: l.rank || i + 1,
            playerId: String(l.person?.id || ''),
            playerName: l.person?.fullName || 'Player',
            teamAbbr: l.team?.abbreviation || meta?.abbr || '',
            teamName: l.team?.name || meta?.name || '',
            value: l.value || '-',
          };
        }),
      };
    });

  const payload = { season: fetched.yr, categories };
  appState.statsState.mlbLeaders[fetched.yr] = payload;
  return payload;
}

async function fetchMlbRoster(teamId, season) {
  const cacheKey = `${teamId}:${season}`;
  if (appState.statsState.mlbRosters[cacheKey]) {
    return appState.statsState.mlbRosters[cacheKey];
  }

  const fetchRosterWithSeason = async (yr, rosterType = 'active') => {
    const url = `${MLB_STATS_BASE}/teams/${teamId}/roster?rosterType=${rosterType}&hydrate=person(stats(group=[hitting,pitching],type=[season],season=${yr}))`;
    const res = await safeFetchJson(url, 7000, false, 3600000);
    return res.data?.roster || [];
  };

  let usedSeason = season;
  let rosterRaw = await fetchRosterWithSeason(usedSeason, 'active');
  if (rosterRaw.length === 0) {
    rosterRaw = await fetchRosterWithSeason(usedSeason, '40Man');
  }
  const hasAnyStats = rosterRaw.some(r =>
    (r.person?.stats || []).some(s => Array.isArray(s.splits) && s.splits.length > 0)
  );
  if (!hasAnyStats && usedSeason >= new Date().getFullYear()) {
    const fallbackYr = usedSeason - 1;
    const retry = await fetchRosterWithSeason(fallbackYr, rosterRaw.length > 0 ? 'active' : '40Man');
    const retryFinal = retry.length > 0 ? retry : await fetchRosterWithSeason(fallbackYr, '40Man');
    if (retryFinal.some(r => (r.person?.stats || []).some(s => s.splits?.length > 0))) {
      usedSeason = fallbackYr;
      appState.statsState.season = fallbackYr;
      rosterRaw = retryFinal;
    }
  }

  const hitters = [];
  const pitchers = [];

  for (const entry of rosterRaw) {
    const p = entry.person || {};
    const posAbbr = entry.position?.abbreviation || p.primaryPosition?.abbreviation || '';
    const posType = entry.position?.type || p.primaryPosition?.type || '';
    const statsArr = p.stats || [];
    const hitSplit = statsArr.find(s => s.group?.displayName === 'hitting')?.splits?.[0]?.stat || null;
    const pitSplit = statsArr.find(s => s.group?.displayName === 'pitching')?.splits?.[0]?.stat || null;
    const bt = `${p.batSide?.code || '-'}/${p.pitchHand?.code || '-'}`;

    if (posType === 'Pitcher' || (pitSplit && !hitSplit)) {
      pitchers.push({
        id: String(p.id || ''),
        name: p.fullName || 'Player',
        jersey: entry.jerseyNumber || '',
        pos: posAbbr || 'P',
        bt,
        age: p.currentAge ?? '-',
        w: pitSplit?.wins ?? '-',
        l: pitSplit?.losses ?? '-',
        era: pitSplit?.era ?? '-',
        g: pitSplit?.gamesPlayed ?? '-',
        gs: pitSplit?.gamesStarted ?? '-',
        sv: pitSplit?.saves ?? '-',
        ip: pitSplit?.inningsPitched ?? '-',
        h: pitSplit?.hits ?? '-',
        er: pitSplit?.earnedRuns ?? '-',
        hr: pitSplit?.homeRuns ?? '-',
        bb: pitSplit?.baseOnBalls ?? '-',
        so: pitSplit?.strikeOuts ?? '-',
        whip: pitSplit?.whip ?? '-',
      });
    } else {
      hitters.push({
        id: String(p.id || ''),
        name: p.fullName || 'Player',
        jersey: entry.jerseyNumber || '',
        pos: posAbbr || 'UTIL',
        bt,
        age: p.currentAge ?? '-',
        g: hitSplit?.gamesPlayed ?? '-',
        pa: hitSplit?.plateAppearances ?? '-',
        ab: hitSplit?.atBats ?? '-',
        r: hitSplit?.runs ?? '-',
        h: hitSplit?.hits ?? '-',
        doubles: hitSplit?.doubles ?? '-',
        hr: hitSplit?.homeRuns ?? '-',
        rbi: hitSplit?.rbi ?? '-',
        bb: hitSplit?.baseOnBalls ?? '-',
        so: hitSplit?.strikeOuts ?? '-',
        sb: hitSplit?.stolenBases ?? '-',
        avg: hitSplit?.avg ?? '-',
        obp: hitSplit?.obp ?? '-',
        slg: hitSplit?.slg ?? '-',
        ops: hitSplit?.ops ?? '-',
      });
    }
  }

  const payload = { season: usedSeason, hitters, pitchers };
  appState.statsState.mlbRosters[cacheKey] = payload;
  appState.statsState.mlbRosters[`${teamId}:${usedSeason}`] = payload;
  return payload;
}

async function fetchEspnLeagueLeaders(sport) {
  if (Array.isArray(appState.statsState.espnLeaders[sport]) && appState.statsState.espnLeaders[sport].length > 0) {
    return appState.statsState.espnLeaders[sport];
  }
  const path = LEAGUE_META[sport]?.path;
  let categories = [];

  if (path) {
    if (sport === 'EPL') {
      const res = await safeFetchJson(`https://site.api.espn.com/apis/site/v2/sports/${path}/statistics`, 7000, false, 1800000);
      const rawStats = res.data?.stats || [];
      if (Array.isArray(rawStats)) {
        categories = rawStats
          .filter(st => Array.isArray(st.leaders) && st.leaders.length > 0)
          .map(st => ({
            key: st.name || st.abbreviation || st.displayName || 'stat',
            title: st.displayName || st.shortDisplayName || st.name || 'Leaders',
            leaders: st.leaders.slice(0, 15).map((l, idx) => ({
              rank: idx + 1,
              playerId: String(l.athlete?.id || ''),
              playerName: l.athlete?.displayName || l.athlete?.shortName || 'Player',
              pos: l.athlete?.position?.abbreviation || '',
              teamAbbr: l.athlete?.team?.abbreviation || l.team?.abbreviation || '',
              value: l.value !== undefined && l.value !== null ? String(l.value) : (l.shortDisplayValue || l.displayValue || '-'),
            })),
          }));
      }
    } else {
      const res = await safeFetchJson(`https://site.api.espn.com/apis/site/v3/sports/${path}/leaders`, 7000, false, 1800000);
      const rawCats = res.data?.leaders?.categories || (Array.isArray(res.data?.leaders) ? res.data.leaders : []);
      if (Array.isArray(rawCats)) {
        categories = rawCats
          .filter(c => Array.isArray(c.leaders) && c.leaders.length > 0)
          .map(c => ({
            key: c.name || c.abbreviation || c.displayName || 'stat',
            title: c.displayName || c.shortDisplayName || c.name || 'Leaders',
            leaders: c.leaders.slice(0, 15).map((l, idx) => ({
              rank: idx + 1,
              playerId: String(l.athlete?.id || ''),
              playerName: l.athlete?.displayName || l.athlete?.shortName || 'Player',
              pos: l.athlete?.position?.abbreviation || '',
              teamAbbr: l.team?.abbreviation || l.teams?.[0]?.abbreviation || l.athlete?.team?.abbreviation || '',
              value: l.displayValue ?? l.value ?? '-',
            })),
          }));
      }
    }
  }

  // Fallback: synthesize game leaders from loaded live/recent games if ESPN league leaders endpoint is off-season empty
  if (categories.length === 0) {
    const catMap = new Map();
    for (const g of appState.games) {
      if (g.sport !== sport) continue;
      for (const l of (g.leaders || [])) {
        const match = String(l.player || '').match(/^(.+?)\s*\(([A-Z0-9]+)\)/);
        const playerName = match ? match[1].trim() : l.player;
        const teamAbbr = match ? match[2].trim() : '';
        const catTitle = l.cat || 'Matchup Leaders';
        if (!catMap.has(catTitle)) catMap.set(catTitle, []);
        const list = catMap.get(catTitle);
        if (!list.some(x => x.playerName === playerName)) {
          list.push({ rank: list.length + 1, playerId: '', playerName, pos: '', teamAbbr, value: l.stat || '-' });
        }
      }
    }
    categories = Array.from(catMap.entries()).map(([title, leaders]) => ({ key: title, title, leaders: leaders.slice(0, 10) }));
  }

  if (categories.length > 0) {
    appState.statsState.espnLeaders[sport] = categories;
  }
  return categories;
}

async function fetchEspnTeamRosterAndStats(sport, teamId) {
  const key = `${sport}:${teamId}`;
  if (appState.statsState.espnRosters[key]) {
    return appState.statsState.espnRosters[key];
  }
  const path = LEAGUE_META[sport]?.path;
  if (!path || !teamId) return { athletes: [], teamStats: [] };

  const [rosterRes, statsRes] = await Promise.all([
    safeFetchJson(`https://site.api.espn.com/apis/site/v2/sports/${path}/teams/${teamId}/roster`, 7000, false, 3600000),
    safeFetchJson(`https://site.api.espn.com/apis/site/v2/sports/${path}/teams/${teamId}/statistics`, 7000, false, 3600000),
  ]);

  const athletes = [];
  const rawGroups = rosterRes.data?.athletes || [];
  for (const grp of rawGroups) {
    const isGroup = Array.isArray(grp.items);
    const items = isGroup ? grp.items : (grp.id ? [grp] : []);
    const unitName = isGroup ? (typeof grp.position === 'string' ? grp.position : (grp.displayName || '')) : '';
    for (const a of items) {
      athletes.push({
        id: String(a.id || ''),
        jersey: a.jersey || '-',
        name: a.fullName || a.displayName || 'Player',
        pos: a.position?.abbreviation || '-',
        unit: unitName || a.position?.parent?.name || a.position?.displayName || a.position?.name || 'Roster',
        age: a.age ?? '-',
        ht: a.displayHeight || '-',
        wt: a.displayWeight || '-',
        exp: a.experience?.years !== undefined ? (a.experience.years === 0 ? 'R' : `${a.experience.years}y`) : (a.experience?.displayValue || '-'),
        status: a.status?.name || 'Active',
      });
    }
  }

  const teamStats = [];
  const statCats = statsRes.data?.results?.stats?.categories || statsRes.data?.splits?.categories || [];
  if (Array.isArray(statCats)) {
    for (const cat of statCats.slice(0, 3)) {
      for (const st of (cat.stats || []).slice(0, 6)) {
        teamStats.push({
          label: st.shortDisplayName || st.displayName || st.name,
          value: st.displayValue ?? '-',
          rank: st.rankDisplayValue || '',
        });
      }
    }
  }

  const payload = { athletes, teamStats };
  appState.statsState.espnRosters[key] = payload;
  return payload;
}

function formatPctRate(val, digits = 1) {
  const n = parseFloat(val);
  if (Number.isNaN(n)) return '-';
  return `${(n * 100).toFixed(digits)}%`;
}

function formatRatio(num, den, digits = 2, asPct = false) {
  const a = parseFloat(num);
  const b = parseFloat(den);
  if (Number.isNaN(a) || Number.isNaN(b) || b <= 0) return '-';
  return asPct ? `${((a / b) * 100).toFixed(digits)}%` : (a / b).toFixed(digits);
}

function formatToiMinutes(seconds) {
  const s = parseFloat(seconds);
  if (Number.isNaN(s) || s <= 0) return '-';
  const mins = Math.floor(s / 60);
  const secs = Math.round(s % 60);
  return `${mins}:${String(secs === 60 ? 59 : secs).padStart(2, '0')}`;
}

async function fetchMlbTeamAdvanced(season) {
  if (appState.statsState.mlbTeamAdv[season]) {
    return appState.statsState.mlbTeamAdv[season];
  }
  await ensureMlbTeamsLoaded();
  const teamMetaMap = new Map((appState.statsState.mlbTeams || []).map(t => [String(t.id), t]));

  const loadForSeason = async (yr) => {
    const [hitRes, pitRes] = await Promise.all([
      safeFetchJson(`${MLB_STATS_BASE}/teams/stats?season=${yr}&sportIds=1&group=hitting&stats=season,seasonAdvanced`, 7500, false, 3600000),
      safeFetchJson(`${MLB_STATS_BASE}/teams/stats?season=${yr}&sportIds=1&group=pitching&stats=season,seasonAdvanced`, 7500, false, 3600000),
    ]);
    const hitStd = hitRes.data?.stats?.find(s => s.type?.displayName === 'season')?.splits || [];
    const hitAdv = hitRes.data?.stats?.find(s => s.type?.displayName === 'seasonAdvanced')?.splits || [];
    const pitStd = pitRes.data?.stats?.find(s => s.type?.displayName === 'season')?.splits || [];
    const pitAdv = pitRes.data?.stats?.find(s => s.type?.displayName === 'seasonAdvanced')?.splits || [];
    return { hitStd, hitAdv, pitStd, pitAdv, yr };
  };

  let fetched = await loadForSeason(season);
  if (fetched.hitAdv.length === 0 && season >= new Date().getFullYear()) {
    const fallbackYr = season - 1;
    const retry = await loadForSeason(fallbackYr);
    if (retry.hitAdv.length > 0) {
      appState.statsState.season = fallbackYr;
      fetched = retry;
    }
  }

  const hitStdMap = new Map(fetched.hitStd.map(sp => [String(sp.team?.id || ''), sp.stat || {}]));
  const pitStdMap = new Map(fetched.pitStd.map(sp => [String(sp.team?.id || ''), sp.stat || {}]));

  const hitting = fetched.hitAdv.map(sp => {
    const tid = String(sp.team?.id || '');
    const meta = teamMetaMap.get(tid);
    const std = hitStdMap.get(tid) || {};
    const st = sp.stat || {};
    return {
      teamId: tid,
      abbr: meta?.abbr || (sp.team?.name || '').slice(0, 3).toUpperCase(),
      name: sp.team?.name || meta?.name || 'Team',
      lg: meta?.league?.includes('American') ? 'AL' : meta?.league?.includes('National') ? 'NL' : '',
      pa: std.plateAppearances ?? '-',
      ops: std.ops || '-',
      babip: st.babip || '-',
      iso: st.iso || '-',
      bbPct: formatPctRate(st.walksPerPlateAppearance, 1),
      kPct: formatPctRate(st.strikeoutsPerPlateAppearance, 1),
      bbK: st.walksPerStrikeout || '-',
      hrPa: formatPctRate(st.homeRunsPerPlateAppearance, 1),
      pPa: st.pitchesPerPlateAppearance ? parseFloat(st.pitchesPerPlateAppearance).toFixed(2) : '-',
      whiffPct: formatRatio(st.swingAndMisses, st.totalSwings, 1, true),
      gbFb: formatRatio(st.groundOuts, st.flyOuts, 2, false),
      xbh: st.extraBaseHits ?? '-',
      tb: st.totalBases ?? '-',
      gidp: st.gidp ?? '-',
      lob: st.leftOnBase ?? '-',
    };
  });

  const pitching = fetched.pitAdv.map(sp => {
    const tid = String(sp.team?.id || '');
    const meta = teamMetaMap.get(tid);
    const std = pitStdMap.get(tid) || {};
    const st = sp.stat || {};
    return {
      teamId: tid,
      abbr: meta?.abbr || (sp.team?.name || '').slice(0, 3).toUpperCase(),
      name: sp.team?.name || meta?.name || 'Team',
      lg: meta?.league?.includes('American') ? 'AL' : meta?.league?.includes('National') ? 'NL' : '',
      era: std.era || '-',
      whip: std.whip || '-',
      k9: st.strikeoutsPer9 || '-',
      bb9: st.baseOnBallsPer9 || '-',
      hr9: st.homeRunsPer9 || '-',
      h9: st.hitsPer9 || '-',
      kBb: st.strikesoutsToWalks || '-',
      kBbPct: formatPctRate(st.strikeoutsMinusWalksPercentage, 1),
      whiffPct: formatPctRate(st.whiffPercentage, 1),
      strikePct: formatPctRate(st.strikePercentage, 1),
      flyPct: formatPctRate(st.flyBallPercentage, 1),
      pIp: st.pitchesPerInning ? parseFloat(st.pitchesPerInning).toFixed(1) : '-',
      babip: st.babip || '-',
      oppOps: st.ops || '-',
      qs: st.qualityStarts ?? '-',
    };
  });

  const payload = { season: fetched.yr, hitting, pitching };
  appState.statsState.mlbTeamAdv[fetched.yr] = payload;
  return payload;
}

async function fetchMlbPlayerAdvanced(season, group) {
  const key = `${season}:${group}`;
  if (appState.statsState.mlbPlayerAdv[key]) {
    return appState.statsState.mlbPlayerAdv[key];
  }
  await ensureMlbTeamsLoaded();
  const teamMetaMap = new Map((appState.statsState.mlbTeams || []).map(t => [String(t.id), t]));

  const loadForSeason = async (yr) => {
    const url = `${MLB_STATS_BASE}/stats?stats=season,seasonAdvanced&group=${group}&sportIds=1&season=${yr}&limit=150`;
    const res = await safeFetchJson(url, 8000, false, 3600000);
    const stdSplits = res.data?.stats?.find(s => s.type?.displayName === 'season')?.splits || [];
    const advSplits = res.data?.stats?.find(s => s.type?.displayName === 'seasonAdvanced')?.splits || [];
    return { stdSplits, advSplits, yr };
  };

  let fetched = await loadForSeason(season);
  if (fetched.advSplits.length === 0 && season >= new Date().getFullYear()) {
    const fallbackYr = season - 1;
    const retry = await loadForSeason(fallbackYr);
    if (retry.advSplits.length > 0) {
      appState.statsState.season = fallbackYr;
      fetched = retry;
    }
  }

  const stdByPlayer = new Map();
  for (const sp of fetched.stdSplits) {
    const pid = String(sp.player?.id || '');
    if (pid && !stdByPlayer.has(pid)) stdByPlayer.set(pid, sp.stat || {});
  }

  const rows = fetched.advSplits.map(sp => {
    const pid = String(sp.player?.id || '');
    const tid = String(sp.team?.id || '');
    const meta = teamMetaMap.get(tid);
    const std = stdByPlayer.get(pid) || {};
    const st = sp.stat || {};
    const teamAbbr = meta?.abbr || (sp.numTeams && sp.numTeams > 1 ? `${sp.numTeams}TM` : (sp.team?.name || '').slice(0, 3).toUpperCase());

    if (group === 'hitting') {
      return {
        id: pid,
        name: sp.player?.fullName || 'Player',
        teamAbbr,
        pos: sp.position?.abbreviation || '-',
        age: st.age ?? std.age ?? '-',
        pa: st.plateAppearances ?? std.plateAppearances ?? '-',
        hr: std.homeRuns ?? '-',
        avg: std.avg || '-',
        obp: std.obp || '-',
        slg: std.slg || '-',
        ops: std.ops || '-',
        babip: st.babip || '-',
        iso: st.iso || '-',
        bbPct: formatPctRate(st.walksPerPlateAppearance, 1),
        kPct: formatPctRate(st.strikeoutsPerPlateAppearance, 1),
        bbK: st.walksPerStrikeout || '-',
        hrPa: formatPctRate(st.homeRunsPerPlateAppearance, 1),
        pPa: st.pitchesPerPlateAppearance ? parseFloat(st.pitchesPerPlateAppearance).toFixed(2) : '-',
        whiffPct: formatRatio(st.swingAndMisses, st.totalSwings, 1, true),
        xbh: st.extraBaseHits ?? '-',
        tb: st.totalBases ?? '-',
      };
    }
    return {
      id: pid,
      name: sp.player?.fullName || 'Player',
      teamAbbr,
      pos: sp.position?.abbreviation || 'P',
      age: st.age ?? std.age ?? '-',
      ip: std.inningsPitched || '-',
      era: std.era || '-',
      whip: std.whip || '-',
      so: std.strikeOuts ?? '-',
      k9: st.strikeoutsPer9 || '-',
      bb9: st.baseOnBallsPer9 || '-',
      hr9: st.homeRunsPer9 || '-',
      kBb: st.strikesoutsToWalks || '-',
      kBbPct: formatPctRate(st.strikeoutsMinusWalksPercentage, 1),
      whiffPct: formatPctRate(st.whiffPercentage, 1),
      strikePct: formatPctRate(st.strikePercentage, 1),
      flyPct: formatPctRate(st.flyBallPercentage, 1),
      babip: st.babip || '-',
      oppOps: st.ops || '-',
      qs: st.qualityStarts ?? '-',
    };
  });

  const payload = { season: fetched.yr, rows };
  appState.statsState.mlbPlayerAdv[`${fetched.yr}:${group}`] = payload;
  appState.statsState.mlbPlayerAdv[key] = payload;
  return payload;
}

function buildEspnStatLookup(catDefs, teamCats, occurrence = 0) {
  const out = {};
  const seen = {};
  const namesByCat = new Map((catDefs || []).map(c => [c.name, c.names || []]));
  for (const tc of (teamCats || [])) {
    const cnt = seen[tc.name] || 0;
    seen[tc.name] = cnt + 1;
    if (cnt !== occurrence) continue;
    const names = namesByCat.get(tc.name) || [];
    const vals = tc.values || [];
    const obj = {};
    names.forEach((n, idx) => {
      if (vals[idx] !== undefined && vals[idx] !== null) obj[n] = vals[idx];
    });
    out[tc.name] = obj;
  }
  return out;
}

async function fetchNflTeamAdvanced() {
  if (appState.statsState.espnTeamAdv.NFL) {
    return appState.statsState.espnTeamAdv.NFL;
  }
  const res = await safeFetchJson('https://site.web.api.espn.com/apis/common/v3/sports/football/nfl/statistics/byteam?limit=40', 8000, false, 1800000);
  const catDefs = res.data?.categories || [];
  const teams = res.data?.teams || [];
  if (teams.length === 0) return { offense: [], defense: [] };

  const offense = [];
  const defense = [];
  const fmt = (v, d = 1) => {
    const n = parseFloat(v);
    return Number.isNaN(n) ? '-' : n.toFixed(d);
  };

  for (const entry of teams) {
    const tm = entry.team || {};
    const teamId = String(tm.id || '');
    const abbr = tm.abbreviation || '';
    const name = tm.displayName || tm.name || 'Team';
    const logo = tm.logos?.[0]?.href || '';

    const off = buildEspnStatLookup(catDefs, entry.categories, 0);
    const def = buildEspnStatLookup(catDefs, entry.categories, 1);

    const oPass = off.passing || {};
    const oRush = off.rushing || {};
    const oMisc = off.miscellaneous || {};
    const oGen = off.general || {};
    const oPlays = (parseFloat(oPass.passingAttempts) || 0) + (parseFloat(oRush.rushingAttempts) || 0) + (parseFloat(oPass.sacks) || 0);
    const oDropbacks = (parseFloat(oPass.passingAttempts) || 0) + (parseFloat(oPass.sacks) || 0);

    offense.push({
      id: teamId,
      abbr,
      name,
      logo,
      gp: oGen.gamesPlayed ?? '-',
      ppg: fmt(oPass.totalPointsPerGame, 1),
      ypg: fmt(oPass.yardsPerGame, 1),
      passYpg: fmt(oPass.netPassingYardsPerGame, 1),
      rushYpg: fmt(oRush.rushingYardsPerGame, 1),
      ydsPlay: oPlays > 0 && oPass.totalYards !== undefined ? (oPass.totalYards / oPlays).toFixed(2) : '-',
      passRate: oPlays > 0 ? `${((oDropbacks / oPlays) * 100).toFixed(1)}%` : '-',
      compPct: oPass.completionPct !== undefined ? `${fmt(oPass.completionPct, 1)}%` : '-',
      ypa: fmt(oPass.yardsPerPassAttempt, 2),
      nya: fmt(oPass.netYardsPerPassAttempt, 2),
      qbr: fmt(oPass.QBRating, 1),
      ypc: fmt(oRush.yardsPerRushAttempt, 2),
      thirdPct: oMisc.thirdDownConvPct !== undefined ? `${fmt(oMisc.thirdDownConvPct, 1)}%` : '-',
      fourthPct: oMisc.fourthDownConvPct !== undefined ? `${fmt(oMisc.fourthDownConvPct, 1)}%` : '-',
      sackPct: oDropbacks > 0 && oPass.sacks !== undefined ? `${((oPass.sacks / oDropbacks) * 100).toFixed(1)}%` : '-',
      toDiff: oMisc.turnOverDifferential !== undefined ? (oMisc.turnOverDifferential > 0 ? `+${oMisc.turnOverDifferential}` : String(oMisc.turnOverDifferential)) : '-',
    });

    const dPass = def.passing || {};
    const dRush = def.rushing || {};
    const dMisc = def.miscellaneous || {};
    const dGen = def.general || {};
    const dPlays = (parseFloat(dPass.passingAttempts) || 0) + (parseFloat(dRush.rushingAttempts) || 0) + (parseFloat(dPass.sacks) || 0);

    defense.push({
      id: teamId,
      abbr,
      name,
      logo,
      gp: dGen.gamesPlayed ?? '-',
      oppPpg: fmt(dPass.totalPointsPerGame, 1),
      oppYpg: fmt(dPass.yardsPerGame, 1),
      oppPassYpg: fmt(dPass.netPassingYardsPerGame, 1),
      oppRushYpg: fmt(dRush.rushingYardsPerGame, 1),
      oppYdsPlay: dPlays > 0 && dPass.totalYards !== undefined ? (dPass.totalYards / dPlays).toFixed(2) : '-',
      oppCompPct: dPass.completionPct !== undefined ? `${fmt(dPass.completionPct, 1)}%` : '-',
      oppYpa: fmt(dPass.yardsPerPassAttempt, 2),
      oppNya: fmt(dPass.netYardsPerPassAttempt, 2),
      oppQbr: fmt(dPass.QBRating, 1),
      oppYpc: fmt(dRush.yardsPerRushAttempt, 2),
      oppThirdPct: dMisc.thirdDownConvPct !== undefined ? `${fmt(dMisc.thirdDownConvPct, 1)}%` : '-',
      sacks: dPass.sacks ?? '-',
      ints: dPass.interceptions ?? '-',
      takeaways: oMisc.totalTakeaways ?? '-',
    });
  }

  const payload = { offense, defense };
  appState.statsState.espnTeamAdv.NFL = payload;
  return payload;
}

async function fetchNflPlayerAdvanced(catKey) {
  const cacheKey = `NFL:${catKey}`;
  if (Array.isArray(appState.statsState.espnPlayerAdv[cacheKey]) && appState.statsState.espnPlayerAdv[cacheKey].length > 0) {
    return appState.statsState.espnPlayerAdv[cacheKey];
  }
  const base = 'https://site.web.api.espn.com/apis/common/v3/sports/football/nfl/statistics/byathlete';
  let catDefs = [];
  let rawAthletes = [];

  if (catKey === 'defensive') {
    const [rSacks, rTackles] = await Promise.all([
      safeFetchJson(`${base}?limit=60&sort=defensive.sacks:desc`, 8000, false, 1800000),
      safeFetchJson(`${base}?limit=60&sort=defensive.totalTackles:desc`, 8000, false, 1800000),
    ]);
    catDefs = rSacks.data?.categories || rTackles.data?.categories || [];
    const seenIds = new Set();
    for (const a of [...(rSacks.data?.athletes || []), ...(rTackles.data?.athletes || [])]) {
      const aid = String(a.athlete?.id || '');
      if (aid && !seenIds.has(aid)) {
        seenIds.add(aid);
        rawAthletes.push(a);
      }
    }
  } else {
    const sortMap = {
      passing: 'passing.passingYards:desc',
      rushing: 'rushing.rushingYards:desc',
      receiving: 'receiving.receivingYards:desc',
    };
    const res = await safeFetchJson(`${base}?limit=80&sort=${sortMap[catKey] || 'passing.passingYards:desc'}`, 8000, false, 1800000);
    catDefs = res.data?.categories || [];
    rawAthletes = res.data?.athletes || [];
  }

  const fmt = (v, d = 1) => {
    const n = parseFloat(v);
    return Number.isNaN(n) ? '-' : n.toFixed(d);
  };

  const rows = [];
  for (const item of rawAthletes) {
    const ath = item.athlete || {};
    const stats = buildEspnStatLookup(catDefs, item.categories, 0);
    const gen = stats.general || {};
    const pass = stats.passing || {};
    const rush = stats.rushing || {};
    const rec = stats.receiving || {};
    const def = stats.defensive || {};
    const dInt = stats.defensiveinterceptions || {};

    const common = {
      id: String(ath.id || ''),
      name: ath.displayName || ath.shortName || 'Player',
      pos: ath.position?.abbreviation || '-',
      teamAbbr: ath.teamShortName || ath.teams?.[0]?.abbreviation || '-',
      gp: gen.gamesPlayed ?? '-',
    };

    if (catKey === 'passing') {
      const att = parseFloat(pass.passingAttempts) || 0;
      const comp = parseFloat(pass.completions) || 0;
      const sacks = parseFloat(pass.sacks) || 0;
      const sackYds = parseFloat(pass.sackYardsLost) || 0;
      const yds = parseFloat(pass.passingYards) || 0;
      const tds = parseFloat(pass.passingTouchdowns) || 0;
      const ints = parseFloat(pass.interceptions) || 0;
      const dropbacks = att + sacks;
      if (att <= 0) continue;
      const anya = dropbacks > 0 ? ((yds + 20 * tds - 45 * ints - sackYds) / dropbacks).toFixed(2) : '-';
      rows.push({
        ...common,
        comp,
        att,
        compPct: pass.completionPct !== undefined ? `${fmt(pass.completionPct, 1)}%` : '-',
        yds,
        ypg: fmt(pass.passingYardsPerGame, 1),
        ypa: fmt(pass.yardsPerPassAttempt, 2),
        anya,
        td: tds,
        tdPct: `${((tds / att) * 100).toFixed(1)}%`,
        int: ints,
        intPct: `${((ints / att) * 100).toFixed(1)}%`,
        sacks,
        sackPct: dropbacks > 0 ? `${((sacks / dropbacks) * 100).toFixed(1)}%` : '-',
        rtg: fmt(pass.QBRating, 1),
        qbr: pass.adjQBR !== undefined && pass.adjQBR !== null ? fmt(pass.adjQBR, 1) : '-',
      });
    } else if (catKey === 'rushing') {
      const att = parseFloat(rush.rushingAttempts) || 0;
      if (att <= 0) continue;
      const yds = parseFloat(rush.rushingYards) || 0;
      const tds = parseFloat(rush.rushingTouchdowns) || 0;
      const fds = parseFloat(rush.rushingFirstDowns) || 0;
      rows.push({
        ...common,
        att,
        yds,
        ypc: fmt(rush.yardsPerRushAttempt, 2),
        ypg: fmt(rush.rushingYardsPerGame, 1),
        td: tds,
        tdPct: `${((tds / att) * 100).toFixed(1)}%`,
        big: rush.rushingBigPlays ?? 0,
        fd: fds,
        fdPct: `${((fds / att) * 100).toFixed(1)}%`,
        lng: rush.longRushing ?? '-',
        fum: rush.rushingFumbles ?? 0,
      });
    } else if (catKey === 'receiving') {
      const tgt = parseFloat(rec.receivingTargets) || 0;
      const receptions = parseFloat(rec.receptions) || 0;
      if (receptions <= 0 && tgt <= 0) continue;
      const yds = parseFloat(rec.receivingYards) || 0;
      const yac = parseFloat(rec.receivingYardsAfterCatch) || 0;
      rows.push({
        ...common,
        rec: receptions,
        tgt: tgt || '-',
        catchPct: tgt > 0 ? `${((receptions / tgt) * 100).toFixed(1)}%` : '-',
        yds,
        ypr: fmt(rec.yardsPerReception, 1),
        ypt: tgt > 0 ? (yds / tgt).toFixed(2) : '-',
        ypg: fmt(rec.receivingYardsPerGame, 1),
        yac,
        yacRec: receptions > 0 ? (yac / receptions).toFixed(1) : '-',
        big: rec.receivingBigPlays ?? 0,
        fd: rec.receivingFirstDowns ?? 0,
        td: rec.receivingTouchdowns ?? 0,
      });
    } else {
      const tot = parseFloat(def.totalTackles) || 0;
      const sacks = parseFloat(def.sacks) || 0;
      if (tot <= 0 && sacks <= 0) continue;
      rows.push({
        ...common,
        solo: def.soloTackles ?? 0,
        ast: def.assistTackles ?? 0,
        tot,
        sacks: fmt(def.sacks, 1),
        sackYds: def.sackYards ?? 0,
        tfl: def.tacklesForLoss ?? 0,
        pd: def.passesDefended ?? 0,
        ints: dInt.interceptions ?? 0,
        ff: gen.fumblesForced ?? 0,
        fr: gen.fumblesRecovered ?? 0,
        td: gen.fumblesTouchdowns ?? dInt.interceptionTouchdowns ?? 0,
      });
    }
  }

  if (rows.length > 0) {
    appState.statsState.espnPlayerAdv[cacheKey] = rows;
  }
  return rows;
}

async function fetchNhlTeamAdvanced() {
  if (Array.isArray(appState.statsState.espnTeamAdv.NHL) && appState.statsState.espnTeamAdv.NHL.length > 0) {
    return appState.statsState.espnTeamAdv.NHL;
  }
  const res = await safeFetchJson('https://site.web.api.espn.com/apis/common/v3/sports/hockey/nhl/statistics/byteam?limit=40', 8000, false, 1800000);
  const catDefs = res.data?.categories || [];
  const teams = res.data?.teams || [];
  const rows = [];

  for (const entry of teams) {
    const tm = entry.team || {};
    const stats = buildEspnStatLookup(catDefs, entry.categories, 0);
    const gen = stats.general || {};
    const off = stats.offensive || {};
    const def = stats.defensive || {};
    const pen = stats.penalties || {};

    const gp = parseFloat(gen.games) || 0;
    const w = parseFloat(gen.wins) || 0;
    const l = parseFloat(gen.losses) || 0;
    const otl = parseFloat(def.overtimeLosses) || 0;
    const shPct = parseFloat(off.shootingPct);
    const svRaw = parseFloat(def.savePct);
    const svPct100 = !Number.isNaN(svRaw) ? (svRaw <= 1.5 ? svRaw * 100 : svRaw) : NaN;
    const pdo = !Number.isNaN(shPct) && !Number.isNaN(svPct100) ? (shPct + svPct100).toFixed(1) : '-';
    const sfG = gp > 0 && off.shotsTotal !== undefined ? (off.shotsTotal / gp) : NaN;
    const saG = gp > 0 && def.shotsAgainst !== undefined ? (def.shotsAgainst / gp) : NaN;
    const shotDiff = !Number.isNaN(sfG) && !Number.isNaN(saG) ? (sfG - saG) : NaN;
    const ppPct = parseFloat(off.powerPlayPct);
    const pkPct = parseFloat(def.penaltyKillPct);
    const stIdx = !Number.isNaN(ppPct) && !Number.isNaN(pkPct) ? (ppPct + pkPct).toFixed(1) : '-';

    rows.push({
      id: String(tm.id || ''),
      abbr: tm.abbreviation || '',
      name: tm.displayName || tm.name || 'Team',
      logo: tm.logos?.[0]?.href || '',
      gp,
      pts: w * 2 + otl,
      record: `${w}-${l}-${otl}`,
      gfG: off.avgGoals !== undefined ? Number(off.avgGoals).toFixed(2) : '-',
      gaG: def.avgGoalsAgainst !== undefined ? Number(def.avgGoalsAgainst).toFixed(2) : '-',
      sfG: !Number.isNaN(sfG) ? sfG.toFixed(1) : '-',
      saG: !Number.isNaN(saG) ? saG.toFixed(1) : '-',
      shotDiff: !Number.isNaN(shotDiff) ? (shotDiff >= 0 ? `+${shotDiff.toFixed(1)}` : shotDiff.toFixed(1)) : '-',
      shPct: !Number.isNaN(shPct) ? `${shPct.toFixed(1)}%` : '-',
      svPct: !Number.isNaN(svPct100) ? `.${Math.round(svPct100 * 10).toString().padStart(3, '0')}` : '-',
      pdo,
      ppPct: !Number.isNaN(ppPct) ? `${ppPct.toFixed(1)}%` : '-',
      pkPct: !Number.isNaN(pkPct) ? `${pkPct.toFixed(1)}%` : '-',
      stIdx,
      ppg: off.powerPlayGoals ?? 0,
      shg: off.shortHandedGoals ?? 0,
      pimG: gp > 0 && pen.penaltyMinutes !== undefined ? (pen.penaltyMinutes / gp).toFixed(1) : '-',
    });
  }

  if (rows.length > 0) {
    appState.statsState.espnTeamAdv.NHL = rows;
  }
  return rows;
}

async function fetchNhlPlayerAdvanced(catKey) {
  const cacheKey = `NHL:${catKey}`;
  if (Array.isArray(appState.statsState.espnPlayerAdv[cacheKey]) && appState.statsState.espnPlayerAdv[cacheKey].length > 0) {
    return appState.statsState.espnPlayerAdv[cacheKey];
  }
  const sort = catKey === 'goalies' ? 'defensive.saves:desc' : 'offensive.points:desc';
  const limit = catKey === 'goalies' ? 75 : 120;
  const res = await safeFetchJson(`https://site.web.api.espn.com/apis/common/v3/sports/hockey/nhl/statistics/byathlete?limit=${limit}&sort=${sort}`, 8000, false, 1800000);
  const catDefs = res.data?.categories || [];
  const rawAthletes = res.data?.athletes || [];

  const rows = [];
  for (const item of rawAthletes) {
    const ath = item.athlete || {};
    const pos = ath.position?.abbreviation || '-';
    if (catKey === 'goalies' && pos !== 'G') continue;
    if (catKey !== 'goalies' && pos === 'G') continue;

    const stats = buildEspnStatLookup(catDefs, item.categories, 0);
    const gen = stats.general || {};
    const off = stats.offensive || {};
    const def = stats.defensive || {};
    const pen = stats.penalties || {};
    const gp = parseFloat(gen.games) || 0;

    const common = {
      id: String(ath.id || ''),
      name: ath.displayName || ath.shortName || 'Player',
      pos,
      teamAbbr: ath.teamShortName || ath.teams?.[0]?.abbreviation || '-',
      gp,
    };

    if (catKey === 'goalies') {
      if (gp <= 0) continue;
      const sa = parseFloat(def.shotsAgainst) || 0;
      const sv = parseFloat(def.saves) || 0;
      const ga = parseFloat(def.goalsAgainst) || 0;
      const svPctRaw = parseFloat(def.savePct);
      rows.push({
        ...common,
        w: gen.wins ?? 0,
        l: gen.losses ?? 0,
        otl: def.overtimeLosses ?? 0,
        gaa: def.avgGoalsAgainst !== undefined ? Number(def.avgGoalsAgainst).toFixed(2) : '-',
        svPct: !Number.isNaN(svPctRaw) ? svPctRaw.toFixed(3) : '-',
        sa,
        sv,
        ga,
        saG: gp > 0 ? (sa / gp).toFixed(1) : '-',
        so: def.shutouts ?? 0,
        soSvPct: def.shootoutSavePct !== undefined && def.shootoutShotsAgainst > 0 ? `${(Number(def.shootoutSavePct) * 100).toFixed(1)}%` : '-',
      });
    } else {
      const pts = parseFloat(off.points) || 0;
      const sog = parseFloat(off.shotsTotal) || 0;
      const pm = parseFloat(gen.plusMinus);
      const foTotal = (parseFloat(off.faceoffsWon) || 0) + (parseFloat(off.faceoffsLost) || 0);
      rows.push({
        ...common,
        g: off.goals ?? 0,
        a: off.assists ?? 0,
        pts,
        ptG: gp > 0 ? (pts / gp).toFixed(2) : '-',
        pm: !Number.isNaN(pm) ? (pm > 0 ? `+${pm}` : String(pm)) : '-',
        sog,
        sogG: gp > 0 ? (sog / gp).toFixed(2) : '-',
        shPct: off.shootingPct !== undefined ? `${Number(off.shootingPct).toFixed(1)}%` : '-',
        ppg: off.powerPlayGoals ?? 0,
        ppa: off.powerPlayAssists ?? 0,
        gwg: off.gameWinningGoals ?? 0,
        toiG: formatToiMinutes(gen.timeOnIcePerGame),
        foPct: foTotal >= 10 && off.faceoffPercent !== undefined ? `${Number(off.faceoffPercent).toFixed(1)}%` : '-',
        pim: pen.penaltyMinutes ?? 0,
      });
    }
  }

  if (rows.length > 0) {
    appState.statsState.espnPlayerAdv[cacheKey] = rows;
  }
  return rows;
}

async function renderStatsView() {
  const container = document.getElementById('statsContentContainer');
  if (!container) return;

  const visibleSports = getVisibleSports();
  if (visibleSports.length === 0) {
    updateStatsToolbarControls('NFL');
    container.innerHTML = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-10 text-center space-y-3">
        <p class="text-sm font-bold text-white">All Sports Are Currently Hidden</p>
        <p class="text-xs text-slate-400">Unhide at least one sport in Settings to browse stats tables, leaders, and rosters.</p>
        <button type="button" onclick="switchMainView('settings', 'order')" class="px-4 py-2 rounded-lg bg-white text-slate-950 text-xs font-bold hover:bg-slate-200 transition">Open Settings</button>
      </div>
    `;
    return;
  }

  const sport = visibleSports.includes(appState.statsSport) ? appState.statsSport : visibleSports[0];
  appState.statsSport = sport;
  updateStatsToolbarControls(sport);

  const subView = appState.statsState.subView;
  const query = appState.statsState.searchQuery;

  const renderLoading = (msg) => {
    container.innerHTML = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-6 space-y-3">
        <p class="text-xs font-mono text-slate-400">${escapeHtml(msg)}</p>
        <div class="h-8 bg-[#171f30] rounded animate-pulse"></div>
        <div class="h-8 bg-[#171f30] rounded animate-pulse"></div>
        <div class="h-8 bg-[#171f30] rounded animate-pulse"></div>
      </div>
    `;
  };

  if (sport === 'MLB') {
    if (subView === 'team') {
      const season = appState.statsState.season;
      if (!appState.statsState.mlbTeamStats[season]) renderLoading(`Loading MLB ${season} Baseball-Reference team tables...`);
      const data = await fetchMlbTeamStats(season);
      if (appState.statsSport !== 'MLB' || appState.statsState.subView !== 'team') return;
      updateStatsToolbarControls('MLB');
      const isHit = appState.statsState.mlbGroup === 'hitting';
      const rawRows = isHit ? data.hitting : data.pitching;
      const filteredRows = query
        ? rawRows.filter(r => `${r.name} ${r.abbr} ${r.lg}`.toLowerCase().includes(query))
        : rawRows;

      if (filteredRows.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No MLB team stats matched for ${data.season}. Try switching season or clearing filter.</div>`;
        return;
      }

      const tableKey = isHit ? 'mlbTeamHitting' : 'mlbTeamPitching';
      const sorted = sortStatsRows(filteredRows, tableKey, isHit ? 'ops' : 'era', isHit ? 'desc' : 'asc');

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-white">MLB ${data.season} Team ${isHit ? 'Standard Batting' : 'Standard Pitching'}</span>
            <span class="font-mono text-[11px] text-slate-400">Click any column header to sort · Click a team to inspect roster</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-500">#</th>
                  ${renderSortableTh(tableKey, 'name', 'Tm', 'left', isHit ? 'ops' : 'era', 'asc', 'Team')}
                  ${renderSortableTh(tableKey, 'lg', 'Lg', 'left', isHit ? 'ops' : 'era', 'asc', 'League')}
                  ${renderSortableTh(tableKey, 'w', 'W', 'right', isHit ? 'ops' : 'era', 'desc')}
                  ${renderSortableTh(tableKey, 'l', 'L', 'right', isHit ? 'ops' : 'era', 'asc')}
                  ${isHit ? `
                    ${renderSortableTh(tableKey, 'g', 'G', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'pa', 'PA', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'r', 'R', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'h', 'H', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'doubles', '2B', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'hr', 'HR', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'rbi', 'RBI', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'sb', 'SB', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'bb', 'BB', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'so', 'SO', 'right', 'ops', 'asc')}
                    ${renderSortableTh(tableKey, 'avg', 'BA', 'right', 'ops', 'desc', 'Batting Average')}
                    ${renderSortableTh(tableKey, 'obp', 'OBP', 'right', 'ops', 'desc', 'On-Base Percentage')}
                    ${renderSortableTh(tableKey, 'slg', 'SLG', 'right', 'ops', 'desc', 'Slugging Percentage')}
                    ${renderSortableTh(tableKey, 'ops', 'OPS', 'right', 'ops', 'desc', 'On-Base Plus Slugging')}
                  ` : `
                    ${renderSortableTh(tableKey, 'era', 'ERA', 'right', 'era', 'asc', 'Earned Run Average')}
                    ${renderSortableTh(tableKey, 'whip', 'WHIP', 'right', 'era', 'asc', 'Walks + Hits per Inning Pitched')}
                    ${renderSortableTh(tableKey, 'sv', 'SV', 'right', 'era', 'desc')}
                    ${renderSortableTh(tableKey, 'ip', 'IP', 'right', 'era', 'desc')}
                    ${renderSortableTh(tableKey, 'h', 'H', 'right', 'era', 'asc')}
                    ${renderSortableTh(tableKey, 'er', 'ER', 'right', 'era', 'asc')}
                    ${renderSortableTh(tableKey, 'hr', 'HR', 'right', 'era', 'asc')}
                    ${renderSortableTh(tableKey, 'bb', 'BB', 'right', 'era', 'asc')}
                    ${renderSortableTh(tableKey, 'so', 'SO', 'right', 'era', 'desc')}
                    ${renderSortableTh(tableKey, 'k9', 'SO9', 'right', 'era', 'desc', 'Strikeouts per 9 IP')}
                    ${renderSortableTh(tableKey, 'baa', 'BAA', 'right', 'era', 'asc', 'Opponent Batting Average')}
                  `}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.map((r, i) => `
                  <tr onclick="jumpToTeamRoster('MLB', '${escapeAttr(r.teamId)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white flex items-center gap-2 whitespace-nowrap">
                      ${renderTeamLogo('MLB', { abbr: r.abbr }, 'w-5 h-5')}
                      <span>${escapeHtml(r.name)}</span>
                    </td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(r.lg)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-200">${r.w}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${r.l}</td>
                    ${isHit ? `
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.g}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.pa}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.r}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.h}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.doubles}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-semibold">${r.hr}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.rbi}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.sb}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.bb}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${r.so}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.avg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.obp)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.slg)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.ops)}</td>
                    ` : `
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.era)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.whip)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.sv}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.ip)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.h}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.er}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.hr}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.bb}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.so}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.k9)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.baa)}</td>
                    `}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (subView === 'teamAdv') {
      const season = appState.statsState.season;
      if (!appState.statsState.mlbTeamAdv[season]) renderLoading(`Loading MLB ${season} Team Advanced analytics...`);
      const data = await fetchMlbTeamAdvanced(season);
      if (appState.statsSport !== 'MLB' || appState.statsState.subView !== 'teamAdv') return;
      updateStatsToolbarControls('MLB');

      const isHit = appState.statsState.mlbGroup === 'hitting';
      const rawRows = isHit ? data.hitting : data.pitching;
      const filteredRows = query
        ? rawRows.filter(r => `${r.name} ${r.abbr} ${r.lg}`.toLowerCase().includes(query))
        : rawRows;

      if (filteredRows.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No MLB advanced team stats matched for ${data.season}.</div>`;
        return;
      }

      const tableKey = isHit ? 'mlbTeamAdvHit' : 'mlbTeamAdvPit';
      const sorted = sortStatsRows(filteredRows, tableKey, isHit ? 'iso' : 'kBbPct', 'desc');

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-white">MLB ${data.season} Team Advanced ${isHit ? 'Batting (Plate Discipline &amp; Contact)' : 'Pitching (K-BB%, Whiff% &amp; Contact)'}</span>
            <span class="font-mono text-[11px] text-slate-400">Click any column header to sort · Click a team to open roster</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-500">#</th>
                  ${renderSortableTh(tableKey, 'name', 'Tm', 'left', isHit ? 'iso' : 'kBbPct', 'asc')}
                  ${renderSortableTh(tableKey, 'lg', 'Lg', 'left', isHit ? 'iso' : 'kBbPct', 'asc')}
                  ${isHit ? `
                    ${renderSortableTh(tableKey, 'pa', 'PA', 'right', 'iso', 'desc')}
                    ${renderSortableTh(tableKey, 'ops', 'OPS', 'right', 'iso', 'desc')}
                    ${renderSortableTh(tableKey, 'babip', 'BABIP', 'right', 'iso', 'desc', 'Batting Average on Balls in Play')}
                    ${renderSortableTh(tableKey, 'iso', 'ISO', 'right', 'iso', 'desc', 'Isolated Power (SLG - BA)')}
                    ${renderSortableTh(tableKey, 'bbPct', 'BB%', 'right', 'iso', 'desc', 'Walk Rate')}
                    ${renderSortableTh(tableKey, 'kPct', 'K%', 'right', 'iso', 'asc', 'Strikeout Rate')}
                    ${renderSortableTh(tableKey, 'bbK', 'BB/K', 'right', 'iso', 'desc', 'Walk-to-Strikeout Ratio')}
                    ${renderSortableTh(tableKey, 'hrPa', 'HR%', 'right', 'iso', 'desc', 'Home Runs per Plate Appearance')}
                    ${renderSortableTh(tableKey, 'whiffPct', 'Whiff%', 'right', 'iso', 'asc', 'Swings & Misses / Total Swings')}
                    ${renderSortableTh(tableKey, 'pPa', 'P/PA', 'right', 'iso', 'desc', 'Pitches per Plate Appearance')}
                    ${renderSortableTh(tableKey, 'gbFb', 'GB/FB', 'right', 'iso', 'desc', 'Ground Out to Fly Out Ratio')}
                    ${renderSortableTh(tableKey, 'xbh', 'XBH', 'right', 'iso', 'desc', 'Extra-Base Hits')}
                    ${renderSortableTh(tableKey, 'tb', 'TB', 'right', 'iso', 'desc', 'Total Bases')}
                  ` : `
                    ${renderSortableTh(tableKey, 'era', 'ERA', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'whip', 'WHIP', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'k9', 'K/9', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'bb9', 'BB/9', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'hr9', 'HR/9', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'kBb', 'K/BB', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'kBbPct', 'K-BB%', 'right', 'kBbPct', 'desc', 'Strikeout Rate minus Walk Rate')}
                    ${renderSortableTh(tableKey, 'whiffPct', 'Whiff%', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'strikePct', 'Strike%', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'flyPct', 'Fly%', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'pIp', 'P/IP', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'babip', 'BABIP', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'oppOps', 'Opp OPS', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'qs', 'QS', 'right', 'kBbPct', 'desc', 'Quality Starts')}
                  `}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.map((r, i) => `
                  <tr onclick="jumpToTeamRoster('MLB', '${escapeAttr(r.teamId)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white flex items-center gap-2 whitespace-nowrap">
                      ${renderTeamLogo('MLB', { abbr: r.abbr }, 'w-5 h-5')}
                      <span>${escapeHtml(r.name)}</span>
                    </td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(r.lg)}</td>
                    ${isHit ? `
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.pa}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200 font-semibold">${escapeHtml(r.ops)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.babip)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.iso)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.bbPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.kPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.bbK)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.hrPa)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.whiffPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.pPa)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.gbFb)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.xbh}</td>
                      <td class="py-2 px-2.5 text-right text-white">${r.tb}</td>
                    ` : `
                      <td class="py-2 px-2.5 text-right text-slate-200 font-semibold">${escapeHtml(r.era)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.whip)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.k9)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.bb9)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.hr9)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.kBb)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.kBbPct)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.whiffPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.strikePct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.flyPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.pIp)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.babip)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppOps)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.qs}</td>
                    `}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (subView === 'playerAdv') {
      const season = appState.statsState.season;
      const group = appState.statsState.mlbGroup;
      const cacheKey = `${season}:${group}`;
      if (!appState.statsState.mlbPlayerAdv[cacheKey]) renderLoading(`Loading MLB ${season} qualified player advanced ${group} splits...`);
      const data = await fetchMlbPlayerAdvanced(season, group);
      if (appState.statsSport !== 'MLB' || appState.statsState.subView !== 'playerAdv') return;
      updateStatsToolbarControls('MLB');

      const isHit = group === 'hitting';
      const filteredRows = query
        ? data.rows.filter(r => `${r.name} ${r.teamAbbr} ${r.pos}`.toLowerCase().includes(query))
        : data.rows;

      if (filteredRows.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No qualified MLB players matched for ${data.season}.</div>`;
        return;
      }

      const tableKey = isHit ? 'mlbPlayerAdvHit' : 'mlbPlayerAdvPit';
      const sorted = sortStatsRows(filteredRows, tableKey, isHit ? 'ops' : 'kBbPct', 'desc');

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-white">MLB ${data.season} Qualified Players · Advanced ${isHit ? 'Batting' : 'Pitching'}</span>
            <span class="font-mono text-[11px] text-slate-400">${sorted.length} qualified · Click any player for full career &amp; advanced splits</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-500">#</th>
                  ${renderSortableTh(tableKey, 'name', 'Player', 'left', isHit ? 'ops' : 'kBbPct', 'asc')}
                  ${renderSortableTh(tableKey, 'teamAbbr', 'Tm', 'left', isHit ? 'ops' : 'kBbPct', 'asc')}
                  ${renderSortableTh(tableKey, 'pos', 'Pos', 'left', isHit ? 'ops' : 'kBbPct', 'asc')}
                  ${renderSortableTh(tableKey, 'age', 'Age', 'right', isHit ? 'ops' : 'kBbPct', 'desc')}
                  ${isHit ? `
                    ${renderSortableTh(tableKey, 'pa', 'PA', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'hr', 'HR', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'avg', 'BA', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'ops', 'OPS', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'babip', 'BABIP', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'iso', 'ISO', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'bbPct', 'BB%', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'kPct', 'K%', 'right', 'ops', 'asc')}
                    ${renderSortableTh(tableKey, 'bbK', 'BB/K', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'whiffPct', 'Whiff%', 'right', 'ops', 'asc')}
                    ${renderSortableTh(tableKey, 'pPa', 'P/PA', 'right', 'ops', 'desc')}
                    ${renderSortableTh(tableKey, 'xbh', 'XBH', 'right', 'ops', 'desc')}
                  ` : `
                    ${renderSortableTh(tableKey, 'ip', 'IP', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'era', 'ERA', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'whip', 'WHIP', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'so', 'SO', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'k9', 'K/9', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'bb9', 'BB/9', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'hr9', 'HR/9', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'kBb', 'K/BB', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'kBbPct', 'K-BB%', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'whiffPct', 'Whiff%', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'strikePct', 'Strike%', 'right', 'kBbPct', 'desc')}
                    ${renderSortableTh(tableKey, 'babip', 'BABIP', 'right', 'kBbPct', 'asc')}
                    ${renderSortableTh(tableKey, 'oppOps', 'Opp OPS', 'right', 'kBbPct', 'asc')}
                  `}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.map((r, i) => `
                  <tr onclick="openPlayerReference('MLB', '${escapeAttr(r.id)}', '${escapeAttr(r.name)}', '${escapeAttr(r.teamAbbr)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(r.name)}</td>
                    <td class="py-2 px-2.5 text-slate-300 font-semibold">${escapeHtml(r.teamAbbr)}</td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(r.pos)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-400">${r.age}</td>
                    ${isHit ? `
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.pa}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.hr}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.avg)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.ops)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.babip)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.iso)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.bbPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.kPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.bbK)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.whiffPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.pPa)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.xbh}</td>
                    ` : `
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.ip)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200 font-semibold">${escapeHtml(r.era)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.whip)}</td>
                      <td class="py-2 px-2.5 text-right text-white">${r.so}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.k9)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.bb9)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.hr9)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.kBb)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.kBbPct)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.whiffPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.strikePct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.babip)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppOps)}</td>
                    `}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (subView === 'leaders') {
      const season = appState.statsState.season;
      if (!appState.statsState.mlbLeaders[season]) renderLoading(`Loading MLB ${season} League Leaders...`);
      const data = await fetchMlbLeaders(season);
      if (appState.statsSport !== 'MLB' || appState.statsState.subView !== 'leaders') return;
      updateStatsToolbarControls('MLB');

      const group = appState.statsState.mlbGroup;
      const cats = data.categories.filter(c => c.group === group);
      const filteredCats = cats.map(c => ({
        ...c,
        leaders: query
          ? c.leaders.filter(l => `${l.playerName} ${l.teamAbbr} ${l.teamName}`.toLowerCase().includes(query))
          : c.leaders,
      })).filter(c => c.leaders.length > 0);

      if (filteredCats.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No MLB ${group} leaders matched for ${data.season}.</div>`;
        return;
      }

      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          ${filteredCats.map(cat => `
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
              <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
                <h3 class="text-xs font-bold text-white">${escapeHtml(cat.title)}</h3>
                <span class="text-[11px] font-mono text-slate-400">${data.season}</span>
              </div>
              <table class="w-full text-left font-mono text-xs tabular-nums">
                <tbody class="divide-y divide-[#182030]">
                  ${cat.leaders.slice(0, 10).map(l => `
                    <tr onclick="openPlayerReference('MLB', '${escapeAttr(l.playerId)}', '${escapeAttr(l.playerName)}', '${escapeAttr(l.teamAbbr)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                      <td class="py-2 pl-3 pr-1.5 text-slate-500 w-7">${l.rank}</td>
                      <td class="py-2 px-1.5 font-sans font-semibold text-white truncate max-w-[170px]">${escapeHtml(l.playerName)}</td>
                      <td class="py-2 px-1.5 text-slate-400 w-10">${escapeHtml(l.teamAbbr)}</td>
                      <td class="py-2 pr-3 pl-1.5 text-right font-bold text-emerald-400">${escapeHtml(l.value)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `).join('')}
        </div>
      `;
      return;
    }

    if (subView === 'roster') {
      await ensureMlbTeamsLoaded();
      if (appState.statsSport !== 'MLB' || appState.statsState.subView !== 'roster') return;
      updateStatsToolbarControls('MLB');
      const teamId = appState.statsState.selectedTeamId;
      const season = appState.statsState.season;
      if (!teamId) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">Select an MLB team above to view batting and pitching roster tables.</div>`;
        return;
      }
      if (!appState.statsState.mlbRosters[`${teamId}:${season}`]) {
        renderLoading(`Loading MLB team roster & ${season} batting/pitching splits...`);
      }
      const data = await fetchMlbRoster(teamId, season);
      if (appState.statsSport !== 'MLB' || appState.statsState.subView !== 'roster') return;
      updateStatsToolbarControls('MLB');

      const teamObj = (appState.statsState.mlbTeams || []).find(t => String(t.id) === String(teamId));
      const filterFn = (p) => !query || `${p.name} ${p.pos} ${p.jersey}`.toLowerCase().includes(query);
      const hitters = sortStatsRows(data.hitters.filter(filterFn), 'mlbRosterHit', 'ops', 'desc');
      const pitchers = sortStatsRows(data.pitchers.filter(filterFn), 'mlbRosterPit', 'era', 'asc');

      container.innerHTML = `
        <div class="space-y-5">
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${renderTeamLogo('MLB', { abbr: teamObj?.abbr || 'MLB' }, 'w-10 h-10')}
              <div>
                <h3 class="text-base font-bold text-white">${escapeHtml(teamObj?.name || 'MLB Team')} · ${data.season} Roster Stats</h3>
                <p class="text-xs font-mono text-slate-400">${escapeHtml(teamObj?.league || '')}${teamObj?.division ? ' · ' + escapeHtml(teamObj.division) : ''} · Click any player for career &amp; year-by-year splits</p>
              </div>
            </div>
            <span class="text-xs font-mono text-slate-400 tabular-nums">${hitters.length} Hitters · ${pitchers.length} Pitchers</span>
          </div>

          <!-- Team Batting Table -->
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between text-xs">
              <span class="font-bold text-white">Team Batting (${data.season})</span>
              <span class="font-mono text-[11px] text-slate-400">Baseball-Reference Standard Batting</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                    ${renderSortableTh('mlbRosterHit', 'pos', 'Pos', 'left', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'name', 'Player', 'left', 'ops', 'asc')}
                    ${renderSortableTh('mlbRosterHit', 'bt', 'B/T', 'left', 'ops', 'asc')}
                    ${renderSortableTh('mlbRosterHit', 'age', 'Age', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'g', 'G', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'pa', 'PA', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'ab', 'AB', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'r', 'R', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'h', 'H', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'doubles', '2B', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'hr', 'HR', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'rbi', 'RBI', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'sb', 'SB', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'bb', 'BB', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'so', 'SO', 'right', 'ops', 'asc')}
                    ${renderSortableTh('mlbRosterHit', 'avg', 'BA', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'obp', 'OBP', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'slg', 'SLG', 'right', 'ops', 'desc')}
                    ${renderSortableTh('mlbRosterHit', 'ops', 'OPS', 'right', 'ops', 'desc')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#182030]">
                  ${hitters.length === 0 ? `<tr><td colspan="19" class="py-6 text-center text-slate-400 font-sans">No batters match filter.</td></tr>` : hitters.map(p => `
                    <tr onclick="openPlayerReference('MLB', '${escapeAttr(p.id)}', '${escapeAttr(p.name)}', '${escapeAttr(teamObj?.abbr || '')}')" class="cursor-pointer hover:bg-[#141b29] transition">
                      <td class="py-2 px-2.5 text-slate-400 font-semibold">${escapeHtml(p.pos)}</td>
                      <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(p.name)} <span class="text-[11px] font-mono text-slate-500">${p.jersey ? '#' + escapeHtml(p.jersey) : ''}</span></td>
                      <td class="py-2 px-2.5 text-slate-400">${escapeHtml(p.bt)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.age}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.g}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.pa}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.ab}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${p.r}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${p.h}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.doubles}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-semibold">${p.hr}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${p.rbi}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.sb}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.bb}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${p.so}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(p.avg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(p.obp)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(p.slg)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(p.ops)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Team Pitching Table -->
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between text-xs">
              <span class="font-bold text-white">Team Pitching (${data.season})</span>
              <span class="font-mono text-[11px] text-slate-400">Baseball-Reference Standard Pitching</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                    ${renderSortableTh('mlbRosterPit', 'pos', 'Pos', 'left', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'name', 'Player', 'left', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'bt', 'B/T', 'left', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'age', 'Age', 'right', 'era', 'desc')}
                    ${renderSortableTh('mlbRosterPit', 'w', 'W', 'right', 'era', 'desc')}
                    ${renderSortableTh('mlbRosterPit', 'l', 'L', 'right', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'era', 'ERA', 'right', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'g', 'G', 'right', 'era', 'desc')}
                    ${renderSortableTh('mlbRosterPit', 'gs', 'GS', 'right', 'era', 'desc')}
                    ${renderSortableTh('mlbRosterPit', 'sv', 'SV', 'right', 'era', 'desc')}
                    ${renderSortableTh('mlbRosterPit', 'ip', 'IP', 'right', 'era', 'desc')}
                    ${renderSortableTh('mlbRosterPit', 'h', 'H', 'right', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'er', 'ER', 'right', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'hr', 'HR', 'right', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'bb', 'BB', 'right', 'era', 'asc')}
                    ${renderSortableTh('mlbRosterPit', 'so', 'SO', 'right', 'era', 'desc')}
                    ${renderSortableTh('mlbRosterPit', 'whip', 'WHIP', 'right', 'era', 'asc')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#182030]">
                  ${pitchers.length === 0 ? `<tr><td colspan="17" class="py-6 text-center text-slate-400 font-sans">No pitchers match filter.</td></tr>` : pitchers.map(p => `
                    <tr onclick="openPlayerReference('MLB', '${escapeAttr(p.id)}', '${escapeAttr(p.name)}', '${escapeAttr(teamObj?.abbr || '')}')" class="cursor-pointer hover:bg-[#141b29] transition">
                      <td class="py-2 px-2.5 text-slate-400 font-semibold">${escapeHtml(p.pos)}</td>
                      <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(p.name)} <span class="text-[11px] font-mono text-slate-500">${p.jersey ? '#' + escapeHtml(p.jersey) : ''}</span></td>
                      <td class="py-2 px-2.5 text-slate-400">${escapeHtml(p.bt)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.age}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${p.w}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.l}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(p.era)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.g}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.gs}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${p.sv}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(p.ip)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.h}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.er}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.hr}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.bb}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${p.so}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200 font-semibold">${escapeHtml(p.whip)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      return;
    }
  }

  // Non-MLB Leagues (NFL, NBA, NHL, NCAAF, NCAAM, EPL)
  if (subView === 'team') {
    let divisions = appState.standingsTables[sport] || [];
    if (divisions.length === 0) {
      renderLoading(`Loading ${sport} team standings and comparison stats...`);
      divisions = await ensureEspnStandingsLoaded(sport);
      if (appState.statsSport !== sport || appState.statsState.subView !== 'team') return;
    }
    const teamRows = [];
    for (const div of divisions) {
      for (const r of div.rows) {
        const parts = String(r.record || '0-0').split('-').map(n => parseInt(n, 10) || 0);
        const w = parts[0] || 0;
        const l = parts[1] || 0;
        const pctOrPts = (sport === 'NHL' || sport === 'EPL') && r.pts !== null ? r.pts : r.winPct;
        teamRows.push({
          id: r.id,
          abbr: r.abbr,
          name: r.name,
          logo: r.logo,
          div: div.title,
          w,
          l,
          record: r.record,
          metric: pctOrPts,
          ppg: r.ppg,
          papg: r.papg,
          diff: r.diff,
          streak: r.streak,
          l10: r.l10 || '-',
        });
      }
    }

    const filtered = query
      ? teamRows.filter(r => `${r.name} ${r.abbr} ${r.div}`.toLowerCase().includes(query))
      : teamRows;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No ${sport} team stats available right now. Click Sync on Scores to refresh.</div>`;
      return;
    }

    const tableKey = `espnTeam_${sport}`;
    const sorted = sortStatsRows(filtered, tableKey, 'metric', 'desc');
    const metricLabel = sport === 'NHL' || sport === 'EPL' ? 'PTS' : 'PCT';
    const ppgLabel = sport === 'NHL' || sport === 'EPL' ? 'GF/G' : 'PPG';
    const papgLabel = sport === 'NHL' || sport === 'EPL' ? 'GA/G' : 'PAPG';

    container.innerHTML = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
        <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-bold text-white">${sport} League Team Comparison</span>
          <span class="font-mono text-[11px] text-slate-400">Click any column header to sort · Click a team to open roster</span>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
            <thead>
              <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                <th class="py-2 px-3 text-slate-500">#</th>
                ${renderSortableTh(tableKey, 'name', 'Team', 'left', 'metric', 'asc')}
                ${renderSortableTh(tableKey, 'div', 'Conf / Div', 'left', 'metric', 'asc')}
                ${renderSortableTh(tableKey, 'w', 'W', 'right', 'metric', 'desc')}
                ${renderSortableTh(tableKey, 'l', 'L', 'right', 'metric', 'asc')}
                ${renderSortableTh(tableKey, 'record', 'W-L', 'right', 'metric', 'desc')}
                ${renderSortableTh(tableKey, 'metric', metricLabel, 'right', 'metric', 'desc')}
                ${renderSortableTh(tableKey, 'ppg', ppgLabel, 'right', 'metric', 'desc')}
                ${renderSortableTh(tableKey, 'papg', papgLabel, 'right', 'metric', 'asc')}
                ${renderSortableTh(tableKey, 'diff', 'DIFF', 'right', 'metric', 'desc')}
                ${renderSortableTh(tableKey, 'l10', 'L10', 'right', 'metric', 'desc')}
                ${renderSortableTh(tableKey, 'streak', 'STRK', 'right', 'metric', 'desc')}
              </tr>
            </thead>
            <tbody class="divide-y divide-[#182030]">
              ${sorted.map((r, i) => `
                <tr onclick="jumpToTeamRoster('${sport}', '${escapeAttr(r.id)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                  <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                  <td class="py-2 px-2.5 font-sans font-bold text-white flex items-center gap-2 whitespace-nowrap">
                    ${renderTeamLogo(sport, { abbr: r.abbr, logo: r.logo, id: r.id }, 'w-5 h-5')}
                    <span>${escapeHtml(r.name)}</span>
                  </td>
                  <td class="py-2 px-2.5 text-slate-400 truncate max-w-[180px]">${escapeHtml(r.div)}</td>
                  <td class="py-2 px-2.5 text-right text-slate-200">${r.w}</td>
                  <td class="py-2 px-2.5 text-right text-slate-300">${r.l}</td>
                  <td class="py-2 px-2.5 text-right text-slate-200 font-semibold">${escapeHtml(r.record)}</td>
                  <td class="py-2 px-2.5 text-right text-white font-bold">${escapeHtml(r.metric)}</td>
                  <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ppg)}</td>
                  <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.papg)}</td>
                  <td class="py-2 px-2.5 text-right font-bold ${String(r.diff).startsWith('+') ? 'text-emerald-400' : String(r.diff).startsWith('-') ? 'text-rose-400' : 'text-slate-300'}">${escapeHtml(r.diff)}</td>
                  <td class="py-2 px-2.5 text-right text-slate-400">${escapeHtml(r.l10)}</td>
                  <td class="py-2 px-2.5 text-right font-semibold ${String(r.streak).startsWith('W') ? 'text-emerald-400' : 'text-slate-400'}">${escapeHtml(r.streak)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return;
  }

  if (subView === 'teamAdv' && (sport === 'NFL' || sport === 'NHL')) {
    if (sport === 'NFL') {
      if (!appState.statsState.espnTeamAdv.NFL) renderLoading('Loading NFL Team Advanced efficiency & situational splits...');
      const data = await fetchNflTeamAdvanced();
      if (appState.statsSport !== 'NFL' || appState.statsState.subView !== 'teamAdv') return;
      updateStatsToolbarControls('NFL');

      const isOff = appState.statsState.nflSide !== 'defense';
      const rawRows = isOff ? data.offense : data.defense;
      const filtered = query
        ? rawRows.filter(r => `${r.name} ${r.abbr}`.toLowerCase().includes(query))
        : rawRows;

      if (filtered.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No NFL advanced team stats available right now.</div>`;
        return;
      }

      const tableKey = isOff ? 'nflTeamAdvOff' : 'nflTeamAdvDef';
      const sorted = sortStatsRows(filtered, tableKey, isOff ? 'ydsPlay' : 'oppYdsPlay', isOff ? 'desc' : 'asc');

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-white">NFL Team Advanced · ${isOff ? 'Offensive Efficiency &amp; Situational Rates' : 'Defense Allowed &amp; Takeaways'}</span>
            <span class="font-mono text-[11px] text-slate-400">Click any column header to sort · Click a team to open roster</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-500">#</th>
                  ${renderSortableTh(tableKey, 'name', 'Team', 'left', isOff ? 'ydsPlay' : 'oppYdsPlay', 'asc')}
                  ${renderSortableTh(tableKey, 'gp', 'GP', 'right', isOff ? 'ydsPlay' : 'oppYdsPlay', 'desc')}
                  ${isOff ? `
                    ${renderSortableTh(tableKey, 'ppg', 'Pts/G', 'right', 'ydsPlay', 'desc')}
                    ${renderSortableTh(tableKey, 'ypg', 'Yds/G', 'right', 'ydsPlay', 'desc')}
                    ${renderSortableTh(tableKey, 'ydsPlay', 'Yds/Play', 'right', 'ydsPlay', 'desc', 'Total Yards per Play (including sacks)')}
                    ${renderSortableTh(tableKey, 'passRate', 'Pass%', 'right', 'ydsPlay', 'desc', 'Dropback Rate')}
                    ${renderSortableTh(tableKey, 'compPct', 'Comp%', 'right', 'ydsPlay', 'desc')}
                    ${renderSortableTh(tableKey, 'ypa', 'YPA', 'right', 'ydsPlay', 'desc', 'Yards per Pass Attempt')}
                    ${renderSortableTh(tableKey, 'nya', 'NY/A', 'right', 'ydsPlay', 'desc', 'Net Yards per Pass Attempt')}
                    ${renderSortableTh(tableKey, 'qbr', 'Pass Rtg', 'right', 'ydsPlay', 'desc')}
                    ${renderSortableTh(tableKey, 'ypc', 'Rush YPC', 'right', 'ydsPlay', 'desc')}
                    ${renderSortableTh(tableKey, 'thirdPct', '3rd%', 'right', 'ydsPlay', 'desc', '3rd Down Conversion %')}
                    ${renderSortableTh(tableKey, 'fourthPct', '4th%', 'right', 'ydsPlay', 'desc', '4th Down Conversion %')}
                    ${renderSortableTh(tableKey, 'sackPct', 'Sack%', 'right', 'ydsPlay', 'asc', 'Sacks Allowed per Dropback')}
                    ${renderSortableTh(tableKey, 'toDiff', 'TO Diff', 'right', 'ydsPlay', 'desc', 'Turnover Differential')}
                  ` : `
                    ${renderSortableTh(tableKey, 'oppPpg', 'Opp Pts/G', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppYpg', 'Opp Yds/G', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppYdsPlay', 'Opp Yds/Play', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppPassYpg', 'Opp Pass/G', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppRushYpg', 'Opp Rush/G', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppCompPct', 'Opp Comp%', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppYpa', 'Opp YPA', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppNya', 'Opp NY/A', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppQbr', 'Opp Rtg', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppYpc', 'Opp YPC', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'oppThirdPct', 'Opp 3rd%', 'right', 'oppYdsPlay', 'asc')}
                    ${renderSortableTh(tableKey, 'sacks', 'Sacks', 'right', 'oppYdsPlay', 'desc')}
                    ${renderSortableTh(tableKey, 'ints', 'INT', 'right', 'oppYdsPlay', 'desc')}
                    ${renderSortableTh(tableKey, 'takeaways', 'Takeaways', 'right', 'oppYdsPlay', 'desc')}
                  `}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.map((r, i) => `
                  <tr onclick="jumpToTeamRoster('NFL', '${escapeAttr(r.id)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white flex items-center gap-2 whitespace-nowrap">
                      ${renderTeamLogo('NFL', { abbr: r.abbr, logo: r.logo, id: r.id }, 'w-5 h-5')}
                      <span>${escapeHtml(r.name)}</span>
                    </td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${r.gp}</td>
                    ${isOff ? `
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.ppg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypg)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.ydsPlay)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.passRate)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.compPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypa)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.nya)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.qbr)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypc)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.thirdPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.fourthPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.sackPct)}</td>
                      <td class="py-2 px-2.5 text-right font-bold ${String(r.toDiff).startsWith('+') ? 'text-emerald-400' : String(r.toDiff).startsWith('-') ? 'text-rose-400' : 'text-slate-300'}">${escapeHtml(r.toDiff)}</td>
                    ` : `
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.oppPpg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppYpg)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.oppYdsPlay)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.oppPassYpg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.oppRushYpg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppCompPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppYpa)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.oppNya)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppQbr)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppYpc)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.oppThirdPct)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-semibold">${r.sacks}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.ints}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.takeaways}</td>
                    `}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (sport === 'NHL') {
      if (!appState.statsState.espnTeamAdv.NHL) renderLoading('Loading NHL Team Advanced shot share, PDO & special teams...');
      const rawRows = await fetchNhlTeamAdvanced();
      if (appState.statsSport !== 'NHL' || appState.statsState.subView !== 'teamAdv') return;
      updateStatsToolbarControls('NHL');

      const filtered = query
        ? rawRows.filter(r => `${r.name} ${r.abbr}`.toLowerCase().includes(query))
        : rawRows;

      if (filtered.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No NHL advanced team stats available right now.</div>`;
        return;
      }

      const tableKey = 'nhlTeamAdv';
      const sorted = sortStatsRows(filtered, tableKey, 'pdo', 'desc');

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-white">NHL Team Advanced · Shot Differential, PDO &amp; Special Teams</span>
            <span class="font-mono text-[11px] text-slate-400">PDO = Sh% + Sv% (100.0 baseline) · Click any team to open roster</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-500">#</th>
                  ${renderSortableTh(tableKey, 'name', 'Team', 'left', 'pdo', 'asc')}
                  ${renderSortableTh(tableKey, 'gp', 'GP', 'right', 'pdo', 'desc')}
                  ${renderSortableTh(tableKey, 'pts', 'PTS', 'right', 'pdo', 'desc')}
                  ${renderSortableTh(tableKey, 'gfG', 'GF/G', 'right', 'pdo', 'desc')}
                  ${renderSortableTh(tableKey, 'gaG', 'GA/G', 'right', 'pdo', 'asc')}
                  ${renderSortableTh(tableKey, 'sfG', 'SF/G', 'right', 'pdo', 'desc', 'Shots For per Game')}
                  ${renderSortableTh(tableKey, 'saG', 'SA/G', 'right', 'pdo', 'asc', 'Shots Against per Game')}
                  ${renderSortableTh(tableKey, 'shotDiff', 'Shot Diff/G', 'right', 'pdo', 'desc')}
                  ${renderSortableTh(tableKey, 'shPct', 'Sh%', 'right', 'pdo', 'desc', 'Team Shooting %')}
                  ${renderSortableTh(tableKey, 'svPct', 'Sv%', 'right', 'pdo', 'desc', 'Team Save %')}
                  ${renderSortableTh(tableKey, 'pdo', 'PDO', 'right', 'pdo', 'desc', 'Shooting% + Save% (x100)')}
                  ${renderSortableTh(tableKey, 'ppPct', 'PP%', 'right', 'pdo', 'desc')}
                  ${renderSortableTh(tableKey, 'pkPct', 'PK%', 'right', 'pdo', 'desc')}
                  ${renderSortableTh(tableKey, 'stIdx', 'PP+PK', 'right', 'pdo', 'desc', 'Special Teams Index')}
                  ${renderSortableTh(tableKey, 'pimG', 'PIM/G', 'right', 'pdo', 'asc')}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.map((r, i) => `
                  <tr onclick="jumpToTeamRoster('NHL', '${escapeAttr(r.id)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white flex items-center gap-2 whitespace-nowrap">
                      ${renderTeamLogo('NHL', { abbr: r.abbr, logo: r.logo, id: r.id }, 'w-5 h-5')}
                      <span>${escapeHtml(r.name)}</span>
                    </td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${r.gp}</td>
                    <td class="py-2 px-2.5 text-right text-white font-semibold">${r.pts}</td>
                    <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.gfG)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.gaG)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.sfG)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.saG)}</td>
                    <td class="py-2 px-2.5 text-right font-bold ${String(r.shotDiff).startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}">${escapeHtml(r.shotDiff)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.shPct)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.svPct)}</td>
                    <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.pdo)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ppPct)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.pkPct)}</td>
                    <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.stIdx)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-400">${escapeHtml(r.pimG)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }
  }

  if (subView === 'playerAdv' && (sport === 'NFL' || sport === 'NHL')) {
    if (sport === 'NFL') {
      const catKey = appState.statsState.nflPlayerCat || 'passing';
      const cacheKey = `NFL:${catKey}`;
      if (!appState.statsState.espnPlayerAdv[cacheKey]) renderLoading(`Loading NFL Player Advanced (${catKey}) splits...`);
      const rawRows = await fetchNflPlayerAdvanced(catKey);
      if (appState.statsSport !== 'NFL' || appState.statsState.subView !== 'playerAdv') return;
      updateStatsToolbarControls('NFL');

      const filtered = query
        ? rawRows.filter(r => `${r.name} ${r.teamAbbr} ${r.pos}`.toLowerCase().includes(query))
        : rawRows;

      if (filtered.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No NFL player advanced stats matched this filter.</div>`;
        return;
      }

      const defaultSortMap = {
        passing: ['anya', 'desc'],
        rushing: ['yds', 'desc'],
        receiving: ['ypt', 'desc'],
        defensive: ['sacks', 'desc'],
      };
      const [defCol, defDir] = defaultSortMap[catKey] || ['yds', 'desc'];
      const tableKey = `nflPlayerAdv_${catKey}`;
      const sorted = sortStatsRows(filtered, tableKey, defCol, defDir);

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-white">NFL Player Advanced · ${catKey.charAt(0).toUpperCase() + catKey.slice(1)} Efficiency</span>
            <span class="font-mono text-[11px] text-slate-400">${sorted.length} players · Click any player for career &amp; season reference</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-500">#</th>
                  ${renderSortableTh(tableKey, 'name', 'Player', 'left', defCol, 'asc')}
                  ${renderSortableTh(tableKey, 'teamAbbr', 'Tm', 'left', defCol, 'asc')}
                  ${renderSortableTh(tableKey, 'pos', 'Pos', 'left', defCol, 'asc')}
                  ${renderSortableTh(tableKey, 'gp', 'GP', 'right', defCol, 'desc')}
                  ${catKey === 'passing' ? `
                    ${renderSortableTh(tableKey, 'comp', 'Cmp', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'att', 'Att', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'compPct', 'Comp%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'yds', 'Yds', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ypg', 'Yds/G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ypa', 'YPA', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'anya', 'ANY/A', 'right', defCol, 'desc', 'Adjusted Net Yards per Pass Attempt')}
                    ${renderSortableTh(tableKey, 'td', 'TD', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'tdPct', 'TD%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'int', 'INT', 'right', defCol, 'asc')}
                    ${renderSortableTh(tableKey, 'intPct', 'INT%', 'right', defCol, 'asc')}
                    ${renderSortableTh(tableKey, 'sackPct', 'Sack%', 'right', defCol, 'asc')}
                    ${renderSortableTh(tableKey, 'rtg', 'Rate', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'qbr', 'QBR', 'right', defCol, 'desc')}
                  ` : catKey === 'rushing' ? `
                    ${renderSortableTh(tableKey, 'att', 'Att', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'yds', 'Yds', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ypc', 'YPC', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ypg', 'Yds/G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'td', 'TD', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'tdPct', 'TD%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'big', '20+ Yd', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'fd', '1st Dn', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'fdPct', '1D%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'lng', 'Lng', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'fum', 'Fum', 'right', defCol, 'asc')}
                  ` : catKey === 'receiving' ? `
                    ${renderSortableTh(tableKey, 'rec', 'Rec', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'tgt', 'Tgt', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'catchPct', 'Catch%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'yds', 'Yds', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ypr', 'YPR', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ypt', 'Yds/Tgt', 'right', defCol, 'desc', 'Yards per Target')}
                    ${renderSortableTh(tableKey, 'ypg', 'Yds/G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'yac', 'YAC', 'right', defCol, 'desc', 'Yards After Catch')}
                    ${renderSortableTh(tableKey, 'yacRec', 'YAC/Rec', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'big', '20+ Yd', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'fd', '1st Dn', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'td', 'TD', 'right', defCol, 'desc')}
                  ` : `
                    ${renderSortableTh(tableKey, 'solo', 'Solo', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ast', 'Ast', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'tot', 'Tot', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'sacks', 'Sacks', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'sackYds', 'Sack Yds', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'tfl', 'TFL', 'right', defCol, 'desc', 'Tackles For Loss')}
                    ${renderSortableTh(tableKey, 'pd', 'PD', 'right', defCol, 'desc', 'Passes Defended')}
                    ${renderSortableTh(tableKey, 'ints', 'INT', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ff', 'FF', 'right', defCol, 'desc', 'Forced Fumbles')}
                    ${renderSortableTh(tableKey, 'fr', 'FR', 'right', defCol, 'desc', 'Fumbles Recovered')}
                    ${renderSortableTh(tableKey, 'td', 'Def TD', 'right', defCol, 'desc')}
                  `}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.map((r, i) => `
                  <tr onclick="openPlayerReference('NFL', '${escapeAttr(r.id)}', '${escapeAttr(r.name)}', '${escapeAttr(r.teamAbbr)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(r.name)}</td>
                    <td class="py-2 px-2.5 text-slate-300 font-semibold">${escapeHtml(r.teamAbbr)}</td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(r.pos)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${r.gp}</td>
                    ${catKey === 'passing' ? `
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.comp}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.att}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.compPct)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.yds}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypa)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.anya)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.td}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.tdPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.int}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${escapeHtml(r.intPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${escapeHtml(r.sackPct)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.rtg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.qbr)}</td>
                    ` : catKey === 'rushing' ? `
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.att}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${r.yds}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.ypc)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.td}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.tdPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.big}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.fd}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.fdPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.lng}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${r.fum}</td>
                    ` : catKey === 'receiving' ? `
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.rec}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.tgt}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.catchPct)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.yds}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypr)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.ypt)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.ypg)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.yac}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.yacRec)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.big}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.fd}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.td}</td>
                    ` : `
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.solo}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${r.ast}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.tot}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.sacks)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.sackYds}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.tfl}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.pd}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.ints}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.ff}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.fr}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.td}</td>
                    `}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (sport === 'NHL') {
      const catKey = appState.statsState.nhlPlayerCat || 'skaters';
      const cacheKey = `NHL:${catKey}`;
      if (!appState.statsState.espnPlayerAdv[cacheKey]) renderLoading(`Loading NHL Player Advanced (${catKey}) splits...`);
      const rawRows = await fetchNhlPlayerAdvanced(catKey);
      if (appState.statsSport !== 'NHL' || appState.statsState.subView !== 'playerAdv') return;
      updateStatsToolbarControls('NHL');

      const filtered = query
        ? rawRows.filter(r => `${r.name} ${r.teamAbbr} ${r.pos}`.toLowerCase().includes(query))
        : rawRows;

      if (filtered.length === 0) {
        container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No NHL player advanced stats matched this filter.</div>`;
        return;
      }

      const isGoalies = catKey === 'goalies';
      const defCol = isGoalies ? 'svPct' : 'ptG';
      const tableKey = isGoalies ? 'nhlPlayerAdvGoalies' : 'nhlPlayerAdvSkaters';
      const sorted = sortStatsRows(filtered, tableKey, defCol, 'desc');

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-white">NHL Player Advanced · ${isGoalies ? 'Goalies Save% &amp; Workload' : 'Skaters Per-Game, Shooting% &amp; TOI'}</span>
            <span class="font-mono text-[11px] text-slate-400">${sorted.length} players · Click any player for career &amp; season reference</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-500">#</th>
                  ${renderSortableTh(tableKey, 'name', 'Player', 'left', defCol, 'asc')}
                  ${renderSortableTh(tableKey, 'teamAbbr', 'Tm', 'left', defCol, 'asc')}
                  ${renderSortableTh(tableKey, 'pos', 'Pos', 'left', defCol, 'asc')}
                  ${renderSortableTh(tableKey, 'gp', 'GP', 'right', defCol, 'desc')}
                  ${isGoalies ? `
                    ${renderSortableTh(tableKey, 'w', 'W', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'l', 'L', 'right', defCol, 'asc')}
                    ${renderSortableTh(tableKey, 'otl', 'OTL', 'right', defCol, 'asc')}
                    ${renderSortableTh(tableKey, 'gaa', 'GAA', 'right', defCol, 'asc')}
                    ${renderSortableTh(tableKey, 'svPct', 'SV%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'sa', 'SA', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'sv', 'SV', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ga', 'GA', 'right', defCol, 'asc')}
                    ${renderSortableTh(tableKey, 'saG', 'SA/G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'so', 'SO', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'soSvPct', 'SO Sv%', 'right', defCol, 'desc')}
                  ` : `
                    ${renderSortableTh(tableKey, 'g', 'G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'a', 'A', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'pts', 'PTS', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ptG', 'PTS/G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'pm', '+/-', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'sog', 'SOG', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'sogG', 'SOG/G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'shPct', 'Sh%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ppg', 'PPG', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'ppa', 'PPA', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'gwg', 'GWG', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'toiG', 'TOI/G', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'foPct', 'FO%', 'right', defCol, 'desc')}
                    ${renderSortableTh(tableKey, 'pim', 'PIM', 'right', defCol, 'asc')}
                  `}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.map((r, i) => `
                  <tr onclick="openPlayerReference('NHL', '${escapeAttr(r.id)}', '${escapeAttr(r.name)}', '${escapeAttr(r.teamAbbr)}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-500">${i + 1}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(r.name)}</td>
                    <td class="py-2 px-2.5 text-slate-300 font-semibold">${escapeHtml(r.teamAbbr)}</td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(r.pos)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${r.gp}</td>
                    ${isGoalies ? `
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.w}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.l}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${r.otl}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.gaa)}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.svPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.sa}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.sv}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${r.ga}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.saG)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.so}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.soSvPct)}</td>
                    ` : `
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.g}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.a}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${r.pts}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(r.ptG)}</td>
                      <td class="py-2 px-2.5 text-right font-semibold ${String(r.pm).startsWith('+') ? 'text-emerald-400' : String(r.pm).startsWith('-') ? 'text-rose-400' : 'text-slate-300'}">${escapeHtml(r.pm)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.sog}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.sogG)}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(r.shPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${r.ppg}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.ppa}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${r.gwg}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(r.toiG)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(r.foPct)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${r.pim}</td>
                    `}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }
  }

  if (subView === 'leaders') {
    if (!appState.statsState.espnLeaders[sport]) renderLoading(`Loading ${sport} league leaders...`);
    const cats = await fetchEspnLeagueLeaders(sport);
    if (appState.statsSport !== sport || appState.statsState.subView !== 'leaders') return;
    const filteredCats = cats.map(c => ({
      ...c,
      leaders: query
        ? c.leaders.filter(l => `${l.playerName} ${l.teamAbbr} ${l.pos}`.toLowerCase().includes(query))
        : c.leaders,
    })).filter(c => c.leaders.length > 0);

    if (filteredCats.length === 0) {
      container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">No ${sport} league leaders available for this filter right now.</div>`;
      return;
    }

    container.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        ${filteredCats.map(cat => `
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
              <h3 class="text-xs font-bold text-white">${escapeHtml(cat.title)}</h3>
              <span class="text-[11px] font-mono text-slate-400">${sport}</span>
            </div>
            <table class="w-full text-left font-mono text-xs tabular-nums">
              <tbody class="divide-y divide-[#182030]">
                ${cat.leaders.slice(0, 10).map(l => `
                  <tr ${l.playerId ? `onclick="openPlayerReference('${sport}', '${escapeAttr(l.playerId)}', '${escapeAttr(l.playerName)}', '${escapeAttr(l.teamAbbr)}')"` : ''} class="${l.playerId ? 'cursor-pointer hover:bg-[#141b29]' : ''} transition">
                    <td class="py-2 pl-3 pr-1.5 text-slate-500 w-7">${l.rank}</td>
                    <td class="py-2 px-1.5 font-sans font-semibold text-white truncate max-w-[170px]">${escapeHtml(l.playerName)} ${l.pos ? `<span class="text-[10px] font-mono text-slate-400">${escapeHtml(l.pos)}</span>` : ''}</td>
                    <td class="py-2 px-1.5 text-slate-400 w-12">${escapeHtml(l.teamAbbr)}</td>
                    <td class="py-2 pr-3 pl-1.5 text-right font-bold text-emerald-400">${escapeHtml(l.value)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `).join('')}
      </div>
    `;
    return;
  }

  if (subView === 'roster') {
    if ((TEAM_DIRECTORY[sport] || []).length < 15) {
      await ensureEspnStandingsLoaded(sport);
      if (appState.statsSport !== sport || appState.statsState.subView !== 'roster') return;
      updateStatsToolbarControls(sport);
    }
    const teamId = appState.statsState.selectedTeamId;
    if (!teamId) {
      container.innerHTML = `<div class="bg-[#101520] border border-[#1e2738] rounded-xl p-8 text-center text-xs text-slate-400">Select a team above to view its active roster.</div>`;
      return;
    }
    if (!appState.statsState.espnRosters[`${sport}:${teamId}`]) {
      renderLoading(`Loading ${sport} team roster and season splits...`);
    }
    const { athletes, teamStats } = await fetchEspnTeamRosterAndStats(sport, teamId);
    if (appState.statsSport !== sport || appState.statsState.subView !== 'roster') return;
    const teamMeta = (TEAM_DIRECTORY[sport] || []).find(t => String(t.espnId) === String(teamId));
    const filtered = query
      ? athletes.filter(a => `${a.name} ${a.pos} ${a.unit} ${a.jersey}`.toLowerCase().includes(query))
      : athletes;

    const tableKey = `espnRoster_${sport}`;
    const sorted = sortStatsRows(filtered, tableKey, 'name', 'asc');

    container.innerHTML = `
      <div class="space-y-4">
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            ${renderTeamLogo(sport, { abbr: teamMeta?.abbr || sport, id: teamId, logo: teamMeta?.logo || '' }, 'w-10 h-10')}
            <div>
              <h3 class="text-base font-bold text-white">${escapeHtml(teamMeta?.name || 'Team Roster')}</h3>
              <p class="text-xs font-mono text-slate-400">${sport} Active Roster · Click any player to open career &amp; season stats</p>
            </div>
          </div>
          <span class="text-xs font-mono text-slate-400 tabular-nums">${sorted.length} players</span>
        </div>

        ${teamStats.length > 0 ? `
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            ${teamStats.slice(0, 6).map(ts => `
              <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-3">
                <p class="text-[11px] text-slate-400 truncate">${escapeHtml(ts.label)}</p>
                <p class="text-base font-mono font-bold text-white tabular-nums mt-0.5">${escapeHtml(ts.value)}</p>
                ${ts.rank ? `<p class="text-[10px] font-mono text-emerald-400">${escapeHtml(ts.rank)}</p>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  ${renderSortableTh(tableKey, 'jersey', '#', 'left', 'name', 'asc')}
                  ${renderSortableTh(tableKey, 'name', 'Player', 'left', 'name', 'asc')}
                  ${renderSortableTh(tableKey, 'pos', 'Pos', 'left', 'name', 'asc')}
                  ${renderSortableTh(tableKey, 'unit', 'Unit', 'left', 'name', 'asc')}
                  ${renderSortableTh(tableKey, 'age', 'Age', 'right', 'name', 'desc')}
                  ${renderSortableTh(tableKey, 'ht', 'HT', 'right', 'name', 'desc')}
                  ${renderSortableTh(tableKey, 'wt', 'WT', 'right', 'name', 'desc')}
                  ${renderSortableTh(tableKey, 'exp', 'Exp', 'right', 'name', 'desc')}
                  ${renderSortableTh(tableKey, 'status', 'Status', 'right', 'name', 'asc')}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.length === 0 ? `<tr><td colspan="9" class="py-6 text-center text-slate-400 font-sans">No players found on roster.</td></tr>` : sorted.map(a => `
                  <tr onclick="openPlayerReference('${sport}', '${escapeAttr(a.id)}', '${escapeAttr(a.name)}', '${escapeAttr(teamMeta?.abbr || '')}')" class="cursor-pointer hover:bg-[#141b29] transition">
                    <td class="py-2 px-3 text-slate-400">${escapeHtml(a.jersey)}</td>
                    <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(a.name)}</td>
                    <td class="py-2 px-2.5 text-emerald-400 font-semibold">${escapeHtml(a.pos)}</td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(a.unit)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${a.age}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(a.ht)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(a.wt)}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(a.exp)}</td>
                    <td class="py-2 px-3 text-right ${a.status === 'Active' ? 'text-slate-300' : 'text-amber-300'}">${escapeHtml(a.status)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }
}

async function openPlayerReference(sport, playerId, name, teamAbbr = '') {
  const modal = document.getElementById('playerRefModal');
  const headerEl = document.getElementById('playerRefHeader');
  const bodyEl = document.getElementById('playerRefBody');
  if (!modal || !headerEl || !bodyEl || !playerId) return;

  headerEl.innerHTML = `
    <div class="flex items-center gap-3">
      ${renderTeamLogo(sport, { abbr: teamAbbr || sport }, 'w-10 h-10')}
      <div class="min-w-0">
        <h3 class="text-base sm:text-lg font-bold text-white truncate">${escapeHtml(name)}</h3>
        <p class="text-xs font-mono text-slate-400">${escapeHtml(sport)}${teamAbbr ? ' · ' + escapeHtml(teamAbbr) : ''} · Career &amp; Year-by-Year Reference</p>
      </div>
    </div>
  `;
  const wasHidden = modal.classList.contains('hidden');
  bodyEl.innerHTML = `<div class="p-6 bg-[#101520] border border-[#1e2738] rounded-xl text-xs font-mono text-slate-400">Loading career splits and season-by-season stats...</div>`;
  modal.classList.remove('hidden');
  if (wasHidden) bodyEl.scrollTop = 0;
  syncBodyScrollLock();

  if (sport === 'MLB') {
    const res = await safeFetchJson(`${MLB_STATS_BASE}/people/${playerId}?hydrate=stats(group=[hitting,pitching],type=[yearByYear,yearByYearAdvanced,career,careerAdvanced])`, 7000, false, 3600000);
    const person = res.data?.people?.[0];
    if (!person) {
      bodyEl.innerHTML = `<div class="p-6 bg-[#101520] border border-[#1e2738] rounded-xl text-xs text-slate-400">Unable to load MLB player statistics right now.</div>`;
      return;
    }

    const bioItems = [
      { label: 'Position', value: person.primaryPosition?.name || '-' },
      { label: 'Bats / Throws', value: `${person.batSide?.code || '-'}/${person.pitchHand?.code || '-'}` },
      { label: 'Age', value: person.currentAge ?? '-' },
      { label: 'HT / WT', value: `${person.height || '-'} / ${person.weight ? person.weight + ' lb' : '-'}` },
      { label: 'MLB Debut', value: person.mlbDebutDate || '-' },
    ];

    const statsBlocks = person.stats || [];
    const hitYby = statsBlocks.find(s => s.group?.displayName === 'hitting' && s.type?.displayName === 'yearByYear')?.splits || [];
    const hitCar = statsBlocks.find(s => s.group?.displayName === 'hitting' && s.type?.displayName === 'career')?.splits?.[0]?.stat || null;
    const hitAdvYby = statsBlocks.find(s => s.group?.displayName === 'hitting' && s.type?.displayName === 'yearByYearAdvanced')?.splits || [];
    const hitAdvCar = statsBlocks.find(s => s.group?.displayName === 'hitting' && s.type?.displayName === 'careerAdvanced')?.splits?.[0]?.stat || null;
    const pitYby = statsBlocks.find(s => s.group?.displayName === 'pitching' && s.type?.displayName === 'yearByYear')?.splits || [];
    const pitCar = statsBlocks.find(s => s.group?.displayName === 'pitching' && s.type?.displayName === 'career')?.splits?.[0]?.stat || null;
    const pitAdvYby = statsBlocks.find(s => s.group?.displayName === 'pitching' && s.type?.displayName === 'yearByYearAdvanced')?.splits || [];
    const pitAdvCar = statsBlocks.find(s => s.group?.displayName === 'pitching' && s.type?.displayName === 'careerAdvanced')?.splits?.[0]?.stat || null;

    const renderMlbCareerHitting = () => {
      if (hitYby.length === 0) return '';
      return `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
            <h4 class="text-xs font-bold text-white">Standard Batting (Year-by-Year &amp; Career)</h4>
            <span class="text-[11px] font-mono text-slate-400">MLB Stats API</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px] text-slate-400">
                  <th class="py-2 px-3">Season</th>
                  <th class="py-2 px-2.5">Team</th>
                  <th class="py-2 px-2.5 text-right">G</th>
                  <th class="py-2 px-2.5 text-right">PA</th>
                  <th class="py-2 px-2.5 text-right">AB</th>
                  <th class="py-2 px-2.5 text-right">R</th>
                  <th class="py-2 px-2.5 text-right">H</th>
                  <th class="py-2 px-2.5 text-right">HR</th>
                  <th class="py-2 px-2.5 text-right">RBI</th>
                  <th class="py-2 px-2.5 text-right">SB</th>
                  <th class="py-2 px-2.5 text-right">BB</th>
                  <th class="py-2 px-2.5 text-right">SO</th>
                  <th class="py-2 px-2.5 text-right">BA</th>
                  <th class="py-2 px-2.5 text-right">OBP</th>
                  <th class="py-2 px-2.5 text-right">SLG</th>
                  <th class="py-2 px-3 text-right">OPS</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${hitYby.map(sp => {
                  const st = sp.stat || {};
                  return `
                    <tr class="hover:bg-[#141b29]">
                      <td class="py-2 px-3 font-bold text-white">${escapeHtml(sp.season || '-')}</td>
                      <td class="py-2 px-2.5 text-slate-300">${escapeHtml(sp.team?.abbreviation || sp.team?.name || (sp.numTeams ? `${sp.numTeams} TM` : '-'))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.gamesPlayed ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.plateAppearances ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.atBats ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${st.runs ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${st.hits ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-semibold">${st.homeRuns ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${st.rbi ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.stolenBases ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.baseOnBalls ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${st.strikeOuts ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(st.avg || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(st.obp || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(st.slg || '-')}</td>
                      <td class="py-2 px-3 text-right text-emerald-400 font-bold">${escapeHtml(st.ops || '-')}</td>
                    </tr>
                  `;
                }).join('')}
                ${hitCar ? `
                  <tr class="bg-[#0d121c] border-t-2 border-[#28334a] font-bold">
                    <td class="py-2.5 px-3 text-emerald-400">Career</td>
                    <td class="py-2.5 px-2.5 text-slate-400">MLB</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.gamesPlayed ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.plateAppearances ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.atBats ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.runs ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.hits ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-emerald-400">${hitCar.homeRuns ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.rbi ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.stolenBases ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitCar.baseOnBalls ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-slate-300">${hitCar.strikeOuts ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(hitCar.avg || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(hitCar.obp || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(hitCar.slg || '-')}</td>
                    <td class="py-2.5 px-3 text-right text-emerald-400">${escapeHtml(hitCar.ops || '-')}</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>
        </div>
      `;
    };

    const renderMlbCareerPitching = () => {
      if (pitYby.length === 0) return '';
      return `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
            <h4 class="text-xs font-bold text-white">Standard Pitching (Year-by-Year &amp; Career)</h4>
            <span class="text-[11px] font-mono text-slate-400">MLB Stats API</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px] text-slate-400">
                  <th class="py-2 px-3">Season</th>
                  <th class="py-2 px-2.5">Team</th>
                  <th class="py-2 px-2.5 text-right">W</th>
                  <th class="py-2 px-2.5 text-right">L</th>
                  <th class="py-2 px-2.5 text-right">ERA</th>
                  <th class="py-2 px-2.5 text-right">G</th>
                  <th class="py-2 px-2.5 text-right">GS</th>
                  <th class="py-2 px-2.5 text-right">SV</th>
                  <th class="py-2 px-2.5 text-right">IP</th>
                  <th class="py-2 px-2.5 text-right">H</th>
                  <th class="py-2 px-2.5 text-right">ER</th>
                  <th class="py-2 px-2.5 text-right">HR</th>
                  <th class="py-2 px-2.5 text-right">BB</th>
                  <th class="py-2 px-2.5 text-right">SO</th>
                  <th class="py-2 px-3 text-right">WHIP</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${pitYby.map(sp => {
                  const st = sp.stat || {};
                  return `
                    <tr class="hover:bg-[#141b29]">
                      <td class="py-2 px-3 font-bold text-white">${escapeHtml(sp.season || '-')}</td>
                      <td class="py-2 px-2.5 text-slate-300">${escapeHtml(sp.team?.abbreviation || sp.team?.name || (sp.numTeams ? `${sp.numTeams} TM` : '-'))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${st.wins ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.losses ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(st.era || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.gamesPlayed ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.gamesStarted ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${st.saves ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(st.inningsPitched || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.hits ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.earnedRuns ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.homeRuns ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.baseOnBalls ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${st.strikeOuts ?? '-'}</td>
                      <td class="py-2 px-3 text-right text-slate-200 font-semibold">${escapeHtml(st.whip || '-')}</td>
                    </tr>
                  `;
                }).join('')}
                ${pitCar ? `
                  <tr class="bg-[#0d121c] border-t-2 border-[#28334a] font-bold">
                    <td class="py-2.5 px-3 text-emerald-400">Career</td>
                    <td class="py-2.5 px-2.5 text-slate-400">MLB</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.wins ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.losses ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-emerald-400">${escapeHtml(pitCar.era || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.gamesPlayed ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.gamesStarted ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.saves ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(pitCar.inningsPitched || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.hits ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.earnedRuns ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.homeRuns ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.baseOnBalls ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${pitCar.strikeOuts ?? '-'}</td>
                    <td class="py-2.5 px-3 text-right text-emerald-400">${escapeHtml(pitCar.whip || '-')}</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>
        </div>
      `;
    };

    const renderMlbAdvHitting = () => {
      if (hitAdvYby.length === 0) return '';
      return `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
            <h4 class="text-xs font-bold text-white">Advanced Batting (Year-by-Year &amp; Career)</h4>
            <span class="text-[11px] font-mono text-slate-400">Plate Discipline &amp; Contact</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px] text-slate-400">
                  <th class="py-2 px-3">Season</th>
                  <th class="py-2 px-2.5">Team</th>
                  <th class="py-2 px-2.5 text-right">PA</th>
                  <th class="py-2 px-2.5 text-right">BABIP</th>
                  <th class="py-2 px-2.5 text-right">ISO</th>
                  <th class="py-2 px-2.5 text-right">BB%</th>
                  <th class="py-2 px-2.5 text-right">K%</th>
                  <th class="py-2 px-2.5 text-right">BB/K</th>
                  <th class="py-2 px-2.5 text-right">Whiff%</th>
                  <th class="py-2 px-2.5 text-right">P/PA</th>
                  <th class="py-2 px-2.5 text-right">XBH</th>
                  <th class="py-2 px-3 text-right">TB</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${hitAdvYby.map(sp => {
                  const st = sp.stat || {};
                  return `
                    <tr class="hover:bg-[#141b29]">
                      <td class="py-2 px-3 font-bold text-white">${escapeHtml(sp.season || '-')}</td>
                      <td class="py-2 px-2.5 text-slate-300">${escapeHtml(sp.team?.abbreviation || sp.team?.name || (sp.numTeams ? `${sp.numTeams} TM` : '-'))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.plateAppearances ?? '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(st.babip || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(st.iso || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-white">${escapeHtml(formatPctRate(st.walksPerPlateAppearance, 1))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(formatPctRate(st.strikeoutsPerPlateAppearance, 1))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(st.walksPerStrikeout || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(formatRatio(st.swingAndMisses, st.totalSwings, 1, true))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${st.pitchesPerPlateAppearance ? parseFloat(st.pitchesPerPlateAppearance).toFixed(2) : '-'}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${st.extraBaseHits ?? '-'}</td>
                      <td class="py-2 px-3 text-right text-white font-semibold">${st.totalBases ?? '-'}</td>
                    </tr>
                  `;
                }).join('')}
                ${hitAdvCar ? `
                  <tr class="bg-[#0d121c] border-t-2 border-[#28334a] font-bold">
                    <td class="py-2.5 px-3 text-emerald-400">Career</td>
                    <td class="py-2.5 px-2.5 text-slate-400">MLB</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitAdvCar.plateAppearances ?? '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(hitAdvCar.babip || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-emerald-400">${escapeHtml(hitAdvCar.iso || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(formatPctRate(hitAdvCar.walksPerPlateAppearance, 1))}</td>
                    <td class="py-2.5 px-2.5 text-right text-slate-300">${escapeHtml(formatPctRate(hitAdvCar.strikeoutsPerPlateAppearance, 1))}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(hitAdvCar.walksPerStrikeout || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-slate-300">${escapeHtml(formatRatio(hitAdvCar.swingAndMisses, hitAdvCar.totalSwings, 1, true))}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitAdvCar.pitchesPerPlateAppearance ? parseFloat(hitAdvCar.pitchesPerPlateAppearance).toFixed(2) : '-'}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${hitAdvCar.extraBaseHits ?? '-'}</td>
                    <td class="py-2.5 px-3 text-right text-emerald-400">${hitAdvCar.totalBases ?? '-'}</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>
        </div>
      `;
    };

    const renderMlbAdvPitching = () => {
      if (pitAdvYby.length === 0) return '';
      return `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
            <h4 class="text-xs font-bold text-white">Advanced Pitching (Year-by-Year &amp; Career)</h4>
            <span class="text-[11px] font-mono text-slate-400">K-BB%, Whiff% &amp; Rates</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px] text-slate-400">
                  <th class="py-2 px-3">Season</th>
                  <th class="py-2 px-2.5">Team</th>
                  <th class="py-2 px-2.5 text-right">K/9</th>
                  <th class="py-2 px-2.5 text-right">BB/9</th>
                  <th class="py-2 px-2.5 text-right">HR/9</th>
                  <th class="py-2 px-2.5 text-right">K/BB</th>
                  <th class="py-2 px-2.5 text-right">K-BB%</th>
                  <th class="py-2 px-2.5 text-right">Whiff%</th>
                  <th class="py-2 px-2.5 text-right">Strike%</th>
                  <th class="py-2 px-2.5 text-right">BABIP</th>
                  <th class="py-2 px-3 text-right">Opp OPS</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${pitAdvYby.map(sp => {
                  const st = sp.stat || {};
                  return `
                    <tr class="hover:bg-[#141b29]">
                      <td class="py-2 px-3 font-bold text-white">${escapeHtml(sp.season || '-')}</td>
                      <td class="py-2 px-2.5 text-slate-300">${escapeHtml(sp.team?.abbreviation || sp.team?.name || (sp.numTeams ? `${sp.numTeams} TM` : '-'))}</td>
                      <td class="py-2 px-2.5 text-right text-white font-semibold">${escapeHtml(st.strikeoutsPer9 || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(st.baseOnBallsPer9 || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(st.homeRunsPer9 || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(st.strikesoutsToWalks || '-')}</td>
                      <td class="py-2 px-2.5 text-right text-emerald-400 font-bold">${escapeHtml(formatPctRate(st.strikeoutsMinusWalksPercentage, 1))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(formatPctRate(st.whiffPercentage, 1))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(formatPctRate(st.strikePercentage, 1))}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(st.babip || '-')}</td>
                      <td class="py-2 px-3 text-right text-slate-200">${escapeHtml(st.ops || '-')}</td>
                    </tr>
                  `;
                }).join('')}
                ${pitAdvCar ? `
                  <tr class="bg-[#0d121c] border-t-2 border-[#28334a] font-bold">
                    <td class="py-2.5 px-3 text-emerald-400">Career</td>
                    <td class="py-2.5 px-2.5 text-slate-400">MLB</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(pitAdvCar.strikeoutsPer9 || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(pitAdvCar.baseOnBallsPer9 || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(pitAdvCar.homeRunsPer9 || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(pitAdvCar.strikesoutsToWalks || '-')}</td>
                    <td class="py-2.5 px-2.5 text-right text-emerald-400">${escapeHtml(formatPctRate(pitAdvCar.strikeoutsMinusWalksPercentage, 1))}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(formatPctRate(pitAdvCar.whiffPercentage, 1))}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(formatPctRate(pitAdvCar.strikePercentage, 1))}</td>
                    <td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(pitAdvCar.babip || '-')}</td>
                    <td class="py-2.5 px-3 text-right text-white">${escapeHtml(pitAdvCar.ops || '-')}</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>
        </div>
      `;
    };

    bodyEl.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
        ${bioItems.map(bi => `
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-3">
            <p class="text-[11px] text-slate-400">${escapeHtml(bi.label)}</p>
            <p class="text-xs font-mono font-bold text-white mt-0.5">${escapeHtml(bi.value)}</p>
          </div>
        `).join('')}
      </div>
      ${renderMlbCareerHitting()}
      ${renderMlbAdvHitting()}
      ${renderMlbCareerPitching()}
      ${renderMlbAdvPitching()}
      ${hitYby.length === 0 && pitYby.length === 0 ? '<div class="p-6 bg-[#101520] border border-[#1e2738] rounded-xl text-xs text-slate-400">No MLB career splits available for this player yet.</div>' : ''}
    `;
    return;
  }

  // ESPN Multi-Sport Player Career & Season Stats
  const path = LEAGUE_META[sport]?.path;
  if (!path) {
    bodyEl.innerHTML = `<div class="p-6 bg-[#101520] border border-[#1e2738] rounded-xl text-xs text-slate-400">Player stats unavailable for ${escapeHtml(sport)}.</div>`;
    return;
  }

  const [bioRes, statsRes] = await Promise.all([
    safeFetchJson(`https://site.web.api.espn.com/apis/common/v3/sports/${path}/athletes/${playerId}`, 6500, false, 3600000),
    safeFetchJson(`https://site.web.api.espn.com/apis/common/v3/sports/${path}/athletes/${playerId}/stats`, 6500, false, 3600000),
  ]);

  const athlete = bioRes.data?.athlete || {};
  const bioItems = [
    { label: 'Position', value: athlete.position?.displayName || athlete.position?.abbreviation || '-' },
    { label: 'Jersey', value: athlete.jersey ? `#${athlete.jersey}` : '-' },
    { label: 'HT / WT', value: `${athlete.displayHeight || '-'} / ${athlete.displayWeight || '-'}` },
    { label: 'Age', value: athlete.age ?? '-' },
    { label: 'College / Origin', value: athlete.college?.name || athlete.birthPlace?.city || '-' },
  ];

  const categories = statsRes.data?.categories || [];
  const summaryStats = athlete.statsSummary?.statistics || [];
  let tablesHtml = '';
  if (categories.length > 0) {
    tablesHtml = categories.map(cat => {
      const labels = (cat.labels || cat.names || []).slice(0, 12);
      const rows = cat.statistics || [];
      if (labels.length === 0 || rows.length === 0) return '';
      return `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
            <h4 class="text-xs font-bold text-white">${escapeHtml(cat.displayName || cat.name || 'Season Stats')}</h4>
            <span class="text-[11px] font-mono text-slate-400">${sport}</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px] text-slate-400">
                  <th class="py-2 px-3">Season</th>
                  <th class="py-2 px-2.5">Team</th>
                  ${labels.map(lbl => `<th class="py-2 px-2.5 text-right">${escapeHtml(lbl)}</th>`).join('')}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${rows.map(r => `
                  <tr class="hover:bg-[#141b29]">
                    <td class="py-2 px-3 font-bold text-white">${escapeHtml(r.season?.displayName || r.season?.year || '-')}</td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(r.teamSlug || r.team?.abbreviation || teamAbbr || '-')}</td>
                    ${(r.stats || []).slice(0, labels.length).map(val => `<td class="py-2 px-2.5 text-right text-slate-200">${escapeHtml(val)}</td>`).join('')}
                  </tr>
                `).join('')}
                ${Array.isArray(cat.totals) && cat.totals.length > 0 ? `
                  <tr class="bg-[#0d121c] border-t-2 border-[#28334a] font-bold">
                    <td class="py-2.5 px-3 text-emerald-400">Career</td>
                    <td class="py-2.5 px-2.5 text-slate-400">—</td>
                    ${cat.totals.slice(0, labels.length).map(val => `<td class="py-2.5 px-2.5 text-right text-white">${escapeHtml(val)}</td>`).join('')}
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }).join('');
  } else if (Array.isArray(summaryStats) && summaryStats.length > 0) {
    tablesHtml = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
        <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
          <h4 class="text-xs font-bold text-white">${escapeHtml(athlete.statsSummary?.displayName || 'Season Summary')}</h4>
          <span class="text-[11px] font-mono text-slate-400">${sport}</span>
        </div>
        <div class="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          ${summaryStats.map(st => `
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3">
              <p class="text-[11px] text-slate-400 truncate">${escapeHtml(st.shortDisplayName || st.displayName || st.name)}</p>
              <p class="text-base font-mono font-bold text-emerald-400 tabular-nums mt-0.5">${escapeHtml(st.displayValue ?? st.value ?? '-')}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else {
    tablesHtml = `<div class="p-6 bg-[#101520] border border-[#1e2738] rounded-xl text-xs text-slate-400">No career season splits returned by ESPN for this athlete.</div>`;
  }

  bodyEl.innerHTML = `
    <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
      ${bioItems.map(bi => `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-3">
          <p class="text-[11px] text-slate-400">${escapeHtml(bi.label)}</p>
          <p class="text-xs font-mono font-bold text-white mt-0.5 truncate">${escapeHtml(bi.value)}</p>
        </div>
      `).join('')}
    </div>
    ${tablesHtml}
  `;
}

function closePlayerReference() {
  const modal = document.getElementById('playerRefModal');
  if (modal) modal.classList.add('hidden');
  syncBodyScrollLock();
}

const MODAL_SCROLL_LOCK_IDS = [
  'gameCenterModal',
  'teamHubModal',
  'playerRefModal',
  'universalSearchModal',
  'logPlayModal',
  'watchStreamModal',
  'iosInstallModal',
];

let modalTouchStartY = 0;
let modalTouchStartX = 0;

function syncBodyScrollLock() {
  const anyOpen = MODAL_SCROLL_LOCK_IDS.some(id => {
    const el = document.getElementById(id);
    return el && !el.classList.contains('hidden');
  });

  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  if (!htmlEl || !bodyEl) return;

  if (anyOpen) {
    if (!bodyEl.classList.contains('modal-open')) {
      const currentY = window.scrollY || window.pageYOffset || htmlEl.scrollTop || 0;
      appState.lockedScrollY = currentY;
      htmlEl.classList.add('modal-open');
      bodyEl.classList.add('modal-open');
      bodyEl.style.top = `-${currentY}px`;
    }
  } else if (bodyEl.classList.contains('modal-open')) {
    const restoreY = appState.lockedScrollY || 0;
    appState.lockedScrollY = 0;
    htmlEl.classList.remove('modal-open');
    bodyEl.classList.remove('modal-open');
    bodyEl.style.top = '';
    window.scrollTo(0, restoreY);
  }
}

document.addEventListener('touchstart', (e) => {
  if (!document.body.classList.contains('modal-open') || e.touches.length !== 1) return;
  modalTouchStartY = e.touches[0].clientY;
  modalTouchStartX = e.touches[0].clientX;
}, { passive: true });

document.addEventListener('touchmove', (e) => {
  if (!document.body.classList.contains('modal-open') || e.touches.length !== 1) return;
  const target = e.target;
  if (!(target instanceof Element)) {
    e.preventDefault();
    return;
  }

  const dy = e.touches[0].clientY - modalTouchStartY;
  const dx = e.touches[0].clientX - modalTouchStartX;
  const horizEl = target.closest('.overflow-x-auto');
  if (horizEl && Math.abs(dx) >= Math.abs(dy)) {
    return;
  }

  const scrollEl = target.closest('.modal-scroll-body, textarea');
  if (!scrollEl) {
    e.preventDefault();
    return;
  }

  const canScrollY = scrollEl.scrollHeight > scrollEl.clientHeight + 1;
  if (!canScrollY) {
    e.preventDefault();
    return;
  }

  const atTop = scrollEl.scrollTop <= 0 && dy > 0;
  const atBottom = scrollEl.scrollTop + scrollEl.clientHeight >= scrollEl.scrollHeight - 1 && dy < 0;
  if (atTop || atBottom) {
    e.preventDefault();
  }
}, { passive: false });

/****************************************************************************
 * 11B. PWA INSTALLABILITY, SERVICE WORKER & OFFLINE INDICATOR
 ****************************************************************************/
const pwaState = {
  deferredPrompt: null,
  isStandalone: false,
  isIOS: false,
};

function detectPwaEnvironment() {
  pwaState.isStandalone = Boolean(
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
    window.navigator.standalone === true
  );
  pwaState.isIOS =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

function updateOnlineStatusBanner() {
  const banner = document.getElementById('offlineStatusBanner');
  if (!banner) return;
  if (navigator.onLine) {
    banner.classList.add('hidden');
  } else {
    banner.classList.remove('hidden');
  }
}

function openIosInstallModal() {
  const modal = document.getElementById('iosInstallModal');
  if (modal) modal.classList.remove('hidden');
  syncBodyScrollLock();
}

function closeIosInstallModal() {
  const modal = document.getElementById('iosInstallModal');
  if (modal) modal.classList.add('hidden');
  syncBodyScrollLock();
}

async function triggerPwaInstall() {
  if (pwaState.deferredPrompt) {
    const promptEvt = pwaState.deferredPrompt;
    pwaState.deferredPrompt = null;
    try {
      await promptEvt.prompt();
      const choice = await promptEvt.userChoice;
      if (choice?.outcome === 'accepted') {
        showToast('Installing GamePlan app...');
      }
    } catch (_e) {}
    renderPwaInstallUi();
    return;
  }
  if (pwaState.isIOS) {
    openIosInstallModal();
    return;
  }
  showToast('Use your browser menu or address bar icon to Install / Add to Home Screen');
}

function renderPwaInstallUi() {
  detectPwaEnvironment();

  const hdrSlot = document.getElementById('headerInstallAppSlot');
  if (hdrSlot) {
    if (!pwaState.isStandalone && (pwaState.deferredPrompt || pwaState.isIOS)) {
      hdrSlot.classList.remove('hidden');
      hdrSlot.innerHTML = `
        <button type="button" onclick="triggerPwaInstall()" class="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-xs font-bold text-emerald-300 transition flex items-center gap-1.5 whitespace-nowrap shrink-0" title="Install GamePlan as an app">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
          </svg>
          <span class="hidden sm:inline">Install App</span>
        </button>
      `;
    } else {
      hdrSlot.classList.add('hidden');
      hdrSlot.innerHTML = '';
    }
  }

  const card = document.getElementById('settingsAppInstallSection');
  if (!card) return;

  if (pwaState.isStandalone) {
    card.innerHTML = `
      <div class="h-full flex flex-col justify-between gap-3">
        <div class="space-y-1">
          <h3 class="text-sm font-bold text-emerald-400">GamePlan App Active</h3>
          <p class="text-xs text-slate-400">Running in standalone app mode. Your preferences, favorites, and pick ledger persist locally on this device even without signing in.</p>
        </div>
        <div class="text-[11px] font-mono text-slate-400">Offline cache &amp; device persistence enabled</div>
      </div>
    `;
  } else if (pwaState.deferredPrompt) {
    card.innerHTML = `
      <div class="h-full flex flex-col justify-between gap-3">
        <div class="space-y-1">
          <h3 class="text-sm font-bold text-white">Install as Phone / Desktop App</h3>
          <p class="text-xs text-slate-400">Launch GamePlan straight from your home screen or dock with saved local settings and offline support.</p>
        </div>
        <button type="button" onclick="triggerPwaInstall()" class="w-full min-h-[40px] px-4 py-2 rounded-lg bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold transition whitespace-nowrap">
          Install GamePlan App
        </button>
      </div>
    `;
  } else if (pwaState.isIOS) {
    card.innerHTML = `
      <div class="h-full flex flex-col justify-between gap-3">
        <div class="space-y-1">
          <h3 class="text-sm font-bold text-white">Install on iPhone / iPad</h3>
          <p class="text-xs text-slate-400">Add GamePlan to your iOS Home Screen so it opens full-screen like a native app with saved settings.</p>
        </div>
        <button type="button" onclick="openIosInstallModal()" class="w-full min-h-[40px] px-4 py-2 rounded-lg bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold transition whitespace-nowrap">
          View iOS Install Steps
        </button>
      </div>
    `;
  } else {
    card.innerHTML = `
      <div class="h-full flex flex-col justify-between gap-3">
        <div class="space-y-1">
          <h3 class="text-sm font-bold text-white">Use as an App</h3>
          <p class="text-xs text-slate-400">Install GamePlan from your browser&apos;s address bar or menu (<strong class="text-slate-200">Install app</strong> / <strong class="text-slate-200">Add to Home screen</strong>) for instant app launch.</p>
        </div>
        <button type="button" onclick="openIosInstallModal()" class="w-full min-h-[38px] px-3 py-2 rounded-lg bg-[#090c12] hover:bg-[#171f30] border border-[#28334a] text-xs font-semibold text-slate-200 transition whitespace-nowrap">
          Home Screen Guide
        </button>
      </div>
    `;
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  pwaState.deferredPrompt = e;
  renderPwaInstallUi();
});

window.addEventListener('appinstalled', () => {
  pwaState.deferredPrompt = null;
  pwaState.isStandalone = true;
  renderPwaInstallUi();
  showToast('GamePlan installed as an app');
});

window.addEventListener('online', updateOnlineStatusBanner);
window.addEventListener('offline', updateOnlineStatusBanner);

/****************************************************************************
 * 11C. SALARY CAP TRACKER (PUCKPEDIA / SPOTRAC STYLE: NHL, NBA, NFL, MLB)
 ****************************************************************************/
function getOrderedCapLeagues() {
  const ordered = getOrderedSports().filter(s => CAP_LEAGUES.includes(s));
  const visible = ordered.filter(s => !isSportHidden(s));
  return visible.length > 0 ? visible : ordered;
}

function getDefaultCapTeamForSport(sport) {
  const fav = (appState.prefs?.favorites || []).find(f => f.sport === sport);
  if (fav?.abbr) return fav.abbr;
  const defaults = { NHL: 'NJD', NBA: 'NY', NFL: 'NYG', MLB: 'NYY' };
  return defaults[sport] || 'NYG';
}

function formatCapMoney(num, compact = false) {
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  if (compact) {
    if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(2)}B`;
    if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
    if (abs >= 1e3) return `${sign}$${Math.round(abs / 1e3)}K`;
    return `${sign}$${Math.round(abs).toLocaleString('en-US')}`;
  }
  return `${sign}$${Math.round(abs).toLocaleString('en-US')}`;
}

function formatCapSignedMoney(num, compact = false) {
  const n = Number(num);
  if (!Number.isFinite(n)) return '—';
  const prefix = n > 0 ? '+' : '';
  return `${prefix}${formatCapMoney(n, compact)}`;
}

function renderCapSportTabs() {
  const el = document.getElementById('capSportTabs');
  if (!el) return;
  const sports = getOrderedCapLeagues();
  if (!sports.includes(appState.capSport)) {
    appState.capSport = sports[0] || 'NHL';
  }
  el.innerHTML = sports.map(s => {
    const active = appState.capSport === s;
    const cls = active
      ? 'cap-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-bold bg-white text-slate-950 transition whitespace-nowrap shrink-0'
      : 'cap-sport-btn min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white transition whitespace-nowrap shrink-0';
    return `<button type="button" data-capsport="${s}" onclick="setCapSport('${s}')" class="${cls}">${s}</button>`;
  }).join('');
}

function updateCapToolbarControls(sport, teamsList = []) {
  const sub = appState.capState.subView;
  const subBtns = {
    team: document.getElementById('capSubBtn-team'),
    overview: document.getElementById('capSubBtn-overview'),
    fa: document.getElementById('capSubBtn-fa'),
  };
  if (subBtns.fa) {
    if (sport === 'NHL') {
      subBtns.fa.classList.remove('hidden');
    } else {
      subBtns.fa.classList.add('hidden');
      if (sub === 'fa') appState.capState.subView = 'team';
    }
  }
  const activeSub = appState.capState.subView;
  Object.entries(subBtns).forEach(([key, btn]) => {
    if (!btn) return;
    const active = activeSub === key;
    btn.className = `cap-sub-btn ${key === 'fa' && sport !== 'NHL' ? 'hidden ' : ''}min-h-[36px] px-3.5 py-1.5 rounded-md text-xs transition whitespace-nowrap shrink-0 ${
      active
        ? 'font-bold bg-white text-slate-950'
        : 'font-semibold bg-[#101520] text-slate-300 border border-[#1e2738] hover:text-white'
    }`;
  });

  const teamSel = document.getElementById('capTeamSelect');
  if (teamSel) {
    if (activeSub === 'team' && Array.isArray(teamsList) && teamsList.length > 0) {
      teamSel.classList.remove('hidden');
      const currentAbbr = appState.capState.selectedTeam[sport] || getDefaultCapTeamForSport(sport);
      const matched = teamsList.find(t => teamAbbrMatches(t.abbr, currentAbbr)) || teamsList[0];
      if (matched) appState.capState.selectedTeam[sport] = matched.abbr;
      const sortedTeams = [...teamsList].sort((a, b) => String(a.name).localeCompare(String(b.name)));
      teamSel.innerHTML = sortedTeams.map(t =>
        `<option value="${escapeHtml(t.abbr)}" ${t.abbr === matched?.abbr ? 'selected' : ''}>${escapeHtml(t.name)} (${escapeHtml(t.abbr)})</option>`
      ).join('');
    } else if (activeSub !== 'team') {
      teamSel.classList.add('hidden');
    }
  }

  const faSel = document.getElementById('capFaTypeSelect');
  if (faSel) {
    if (sport === 'NHL' && activeSub === 'fa') {
      faSel.classList.remove('hidden');
      faSel.value = appState.capState.faType || 'UFA';
    } else {
      faSel.classList.add('hidden');
    }
  }
}

function setCapSport(sport) {
  appState.capSport = sport;
  if (sport !== 'NHL' && appState.capState.subView === 'fa') {
    appState.capState.subView = 'team';
  }
  appState.capState.searchQuery = '';
  const inp = document.getElementById('capSearchInput');
  if (inp) inp.value = '';
  renderCapSportTabs();
  renderCapView();
}

function setCapSubView(subView) {
  appState.capState.subView = subView;
  renderCapView();
}

function handleCapTeamChange(abbr) {
  appState.capState.selectedTeam[appState.capSport] = abbr;
  renderCapView();
}

function handleCapFaTypeChange(faType) {
  appState.capState.faType = faType === 'RFA' ? 'RFA' : 'UFA';
  renderCapView();
}

function handleCapSearchInput(val) {
  appState.capState.searchQuery = String(val || '').trim().toLowerCase();
  renderCapView();
}

function openCapTeamSheet(sport, abbr) {
  appState.capSport = sport;
  appState.capState.subView = 'team';
  appState.capState.selectedTeam[sport] = abbr;
  renderCapSportTabs();
  renderCapView();
}

function toggleCapSimPlayer(scopeKey, playerKey) {
  if (!appState.capState.simExcluded[scopeKey]) {
    appState.capState.simExcluded[scopeKey] = {};
  }
  const map = appState.capState.simExcluded[scopeKey];
  if (map[playerKey]) {
    delete map[playerKey];
  } else {
    map[playerKey] = true;
  }
  renderCapView();
}

function resetCapSimulation(scopeKey) {
  delete appState.capState.simExcluded[scopeKey];
  renderCapView();
}

function sortCapRows(rows, tableKey, defaultKey, defaultDir = 'desc') {
  const cfg = appState.capState.sortBy[tableKey] || { key: defaultKey, dir: defaultDir };
  const mult = cfg.dir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const va = a[cfg.key];
    const vb = b[cfg.key];
    const aMissing = va === null || va === undefined || va === '' || va === '-';
    const bMissing = vb === null || vb === undefined || vb === '' || vb === '-';
    if (aMissing && bMissing) return 0;
    if (aMissing) return 1;
    if (bMissing) return -1;
    if (typeof va === 'number' && typeof vb === 'number') {
      if (va !== vb) return (va - vb) * mult;
      return String(a.name || '').localeCompare(String(b.name || ''));
    }
    return String(va).localeCompare(String(vb)) * mult;
  });
}

function toggleCapSort(tableKey, colKey, defaultDir = 'desc') {
  const cur = appState.capState.sortBy[tableKey];
  if (cur && cur.key === colKey) {
    appState.capState.sortBy[tableKey] = { key: colKey, dir: cur.dir === 'desc' ? 'asc' : 'desc' };
  } else {
    appState.capState.sortBy[tableKey] = { key: colKey, dir: defaultDir };
  }
  renderCapView();
}

function renderCapSortableTh(tableKey, colKey, label, align = 'right', defaultKey = '', defaultDir = 'desc', title = '') {
  const cfg = appState.capState.sortBy[tableKey] || { key: defaultKey, dir: defaultDir };
  const isSorted = cfg.key === colKey;
  const arrow = isSorted ? (cfg.dir === 'asc' ? ' ▲' : ' ▼') : '';
  const alignCls = align === 'left' ? 'text-left' : 'text-right';
  return `<th title="${escapeHtml(title || label)}" onclick="toggleCapSort('${escapeAttr(tableKey)}', '${escapeAttr(colKey)}', '${defaultDir}')" class="py-2 px-2.5 ${alignCls} cursor-pointer select-none hover:text-white transition whitespace-nowrap ${isSorted ? 'text-emerald-400 font-bold' : 'text-slate-400'}">${escapeHtml(label)}${arrow}</th>`;
}

function normalizeCapStaticAbbr(sport, abbr) {
  const u = String(abbr || '').toUpperCase().replace(/[^A-Z]/g, '');
  if (sport === 'NHL') {
    const map = { NJ: 'NJD', LA: 'LAK', SJ: 'SJS', TB: 'TBL', UTAH: 'UTA' };
    return map[u] || u;
  }
  if (sport === 'NFL') {
    const map = { WSH: 'WAS', JAC: 'JAX' };
    return map[u] || u;
  }
  if (sport === 'NBA') {
    const map = { BRK: 'BKN', CHO: 'CHA', PHO: 'PHX', GSW: 'GS', NOP: 'NO', NYK: 'NY', SAS: 'SA', UTA: 'UTAH', WAS: 'WSH' };
    return map[u] || u;
  }
  if (sport === 'MLB') {
    const map = { CHW: 'CWS', KCR: 'KC', SDP: 'SD', SFG: 'SF', TBR: 'TB', WSN: 'WSH', OAK: 'ATH' };
    return map[u] || u;
  }
  return u;
}

async function fetchCapJson(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 16000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    const ct = res.headers.get('content-type') || '';
    if (!res.ok) {
      let msg = `HTTP ${res.status}`;
      if (ct.includes('application/json')) {
        const errData = await res.json().catch(() => ({}));
        if (errData.error) msg = errData.error;
      }
      throw new Error(msg);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCapWithFallback(liveUrl, staticUrl) {
  const isStaticHost = typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');
  if (isStaticHost) {
    return await fetchCapJson(staticUrl);
  }
  try {
    return await fetchCapJson(liveUrl);
  } catch (_liveErr) {
    return await fetchCapJson(staticUrl);
  }
}

async function loadCapOverview(sport) {
  const key = `${sport.toLowerCase()}Teams`;
  if (appState.capState.cache[key]) return appState.capState.cache[key];
  const slug = sport.toLowerCase();
  const data = await fetchCapWithFallback(
    `/api/cap/${slug}/teams`,
    `./api/cap/${slug}/teams.json`
  );
  appState.capState.cache[key] = data;
  return data;
}

async function loadCapTeamSheet(sport, abbr) {
  const key = `${sport.toLowerCase()}Team`;
  const upper = normalizeCapStaticAbbr(sport, abbr);
  if (appState.capState.cache[key][upper]) return appState.capState.cache[key][upper];
  const slug = sport.toLowerCase();
  const data = await fetchCapWithFallback(
    `/api/cap/${slug}/team/${encodeURIComponent(upper)}`,
    `./api/cap/${slug}/team/${encodeURIComponent(upper)}.json`
  );
  appState.capState.cache[key][upper] = data;
  return data;
}

async function loadCapNhlFreeAgents(type) {
  const t = type === 'RFA' ? 'RFA' : 'UFA';
  if (appState.capState.cache.nhlFa[t]) return appState.capState.cache.nhlFa[t];
  const data = await fetchCapWithFallback(
    `/api/cap/nhl/free-agents?type=${t}`,
    `./api/cap/nhl/free-agents-${t.toLowerCase()}.json`
  );
  appState.capState.cache.nhlFa[t] = data;
  return data;
}

function renderCapProgressBar(used, ceiling, labelLeft, labelRight) {
  const pct = ceiling > 0 ? Math.min(130, Math.max(0, (used / ceiling) * 100)) : 0;
  const clampedPct = Math.min(100, pct);
  const barColor = pct > 100 ? 'bg-rose-500' : pct > 94 ? 'bg-amber-400' : 'bg-emerald-500';
  return `
    <div class="space-y-1.5">
      <div class="flex items-center justify-between text-[11px] font-mono tabular-nums">
        <span class="text-slate-300">${escapeHtml(labelLeft)}</span>
        <span class="${pct > 100 ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}">${pct.toFixed(1)}% · ${escapeHtml(labelRight)}</span>
      </div>
      <div class="h-2.5 w-full rounded-full bg-[#090c12] border border-[#1e2738] overflow-hidden">
        <div class="h-full ${barColor} transition-all duration-200" style="width: ${clampedPct}%"></div>
      </div>
    </div>
  `;
}

function renderCapSimBanner(scopeKey, excludedMap, reliefAmount, label = 'Simulated Cap Relief') {
  const count = Object.keys(excludedMap || {}).length;
  if (count === 0) return '';
  return `
    <div class="bg-[#0d121c] border border-emerald-500/40 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div class="text-xs text-slate-200">
        <strong class="text-emerald-400 font-bold">Armchair GM Active:</strong> ${count} player${count === 1 ? '' : 's'} simulated out ·
        <span class="font-mono font-bold text-white tabular-nums">${escapeHtml(label)}: +${formatCapMoney(reliefAmount, true)}</span>
      </div>
      <button type="button" onclick="resetCapSimulation('${escapeAttr(scopeKey)}')" class="min-h-[32px] px-3 py-1 rounded-md bg-[#171f30] hover:bg-white hover:text-slate-950 text-xs font-bold text-slate-200 transition whitespace-nowrap">
        Reset Simulation
      </button>
    </div>
  `;
}

async function renderCapView() {
  const container = document.getElementById('capContentContainer');
  if (!container) return;

  renderCapSportTabs();
  const sport = appState.capSport;
  const subView = appState.capState.subView;
  const query = appState.capState.searchQuery;

  const renderLoading = (msg) => {
    container.innerHTML = `
      <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-6 space-y-3">
        <p class="text-xs font-mono text-slate-400">${escapeHtml(msg)}</p>
        <div class="h-9 bg-[#171f30] rounded animate-pulse"></div>
        <div class="h-9 bg-[#171f30] rounded animate-pulse"></div>
        <div class="h-9 bg-[#171f30] rounded animate-pulse"></div>
      </div>
    `;
  };

  try {
    if (sport === 'NHL' && subView === 'fa') {
      updateCapToolbarControls(sport, []);
      const faType = appState.capState.faType;
      if (!appState.capState.cache.nhlFa[faType]) {
        renderLoading(`Loading live NHL ${faType} market...`);
      }
      const data = await loadCapNhlFreeAgents(faType);
      if (appState.capSport !== 'NHL' || appState.capState.subView !== 'fa') return;
      const filtered = (data.players || []).filter(p =>
        !query || `${p.name} ${p.pos} ${p.lastTeam}`.toLowerCase().includes(query)
      );
      const sorted = sortCapRows(filtered, 'nhlFa', 'lastAav', 'desc');
      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-3 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-bold text-white">NHL ${escapeHtml(faType)} Free Agent Market</h3>
              <p class="text-[11px] text-slate-400">${sorted.length} players · ${escapeHtml(data.source)}</p>
            </div>
            <span class="text-xs font-mono text-slate-400">Click any column to sort</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  ${renderCapSortableTh('nhlFa', 'name', 'Player', 'left', 'lastAav', 'asc')}
                  ${renderCapSortableTh('nhlFa', 'pos', 'Pos', 'left', 'lastAav', 'asc')}
                  ${renderCapSortableTh('nhlFa', 'age', 'Age', 'right', 'lastAav', 'asc')}
                  <th class="py-2 px-2.5 text-left text-slate-400">Hand</th>
                  <th class="py-2 px-2.5 text-left text-slate-400">Status</th>
                  ${renderCapSortableTh('nhlFa', 'lastTeam', 'Prev Team', 'left', 'lastAav', 'asc')}
                  ${renderCapSortableTh('nhlFa', 'lastAav', 'Prev AAV', 'right', 'lastAav', 'desc')}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sorted.length === 0 ? `<tr><td colspan="7" class="py-8 text-center text-slate-400">No free agents match your filter.</td></tr>` : sorted.map(p => `
                  <tr class="hover:bg-[#141b29]">
                    <td class="py-2 px-3 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(p.name)}</td>
                    <td class="py-2 px-2.5 text-slate-300">${escapeHtml(p.pos || '-')}</td>
                    <td class="py-2 px-2.5 text-right text-slate-300">${p.age ?? '-'}</td>
                    <td class="py-2 px-2.5 text-slate-400">${escapeHtml(p.handed || '-')}</td>
                    <td class="py-2 px-2.5 font-bold ${p.status === 'UFA' ? 'text-amber-300' : 'text-sky-400'}">${escapeHtml(p.status)}</td>
                    <td class="py-2 px-2.5 text-slate-300">${escapeHtml(p.lastTeam || '-')}</td>
                    <td class="py-2 px-3 text-right font-bold text-emerald-400">${p.lastAav ? formatCapMoney(p.lastAav) : 'ELC / Min'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      return;
    }

    if (!appState.capState.cache[`${sport.toLowerCase()}Teams`]) {
      renderLoading(`Loading live ${sport} salary cap directory...`);
    }
    const overview = await loadCapOverview(sport);
    if (appState.capSport !== sport) return;
    const teamsList = overview.teams || [];
    updateCapToolbarControls(sport, teamsList);

    if (subView === 'overview') {
      const filteredTeams = teamsList.filter(t =>
        !query || `${t.name} ${t.abbr}`.toLowerCase().includes(query)
      );

      if (sport === 'NHL') {
        const sorted = sortCapRows(filteredTeams, 'capOvNHL', 'projectedCapSpace', 'desc');
        container.innerHTML = `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">NHL Salary Cap</p>
              <p class="text-xl font-mono font-bold text-white tabular-nums mt-1">${formatCapMoney(overview.salaryCap, true)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Cap Floor</p>
              <p class="text-xl font-mono font-bold text-slate-200 tabular-nums mt-1">${formatCapMoney(overview.capFloor, true)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Season</p>
              <p class="text-xl font-mono font-bold text-emerald-400 mt-1">${escapeHtml(overview.season)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Teams Tracked</p>
              <p class="text-xl font-mono font-bold text-white tabular-nums mt-1">${teamsList.length}</p>
            </div>
          </div>
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-3 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-white">NHL League Cap Space Tracker</h3>
              <span class="text-[11px] text-slate-400">Select any team to open multi-year cap sheet · ${escapeHtml(overview.source)}</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                    ${renderCapSortableTh('capOvNHL', 'name', 'Team', 'left', 'projectedCapSpace', 'asc')}
                    ${renderCapSortableTh('capOvNHL', 'contracts', 'SPC', 'right', 'projectedCapSpace', 'desc', 'Standard Player Contracts (max 50)')}
                    ${renderCapSortableTh('capOvNHL', 'currentCapHit', 'Current Hit', 'right', 'projectedCapSpace', 'desc')}
                    ${renderCapSortableTh('capOvNHL', 'ltirCount', 'LTIR', 'right', 'projectedCapSpace', 'desc')}
                    ${renderCapSortableTh('capOvNHL', 'maxLtir', 'Max LTIR', 'right', 'projectedCapSpace', 'desc')}
                    ${renderCapSortableTh('capOvNHL', 'projectedCapHit', 'Projected Hit', 'right', 'projectedCapSpace', 'desc')}
                    ${renderCapSortableTh('capOvNHL', 'projectedCapSpace', 'Projected Space', 'right', 'projectedCapSpace', 'desc')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#182030]">
                  ${sorted.map(t => `
                    <tr onclick="openCapTeamSheet('NHL', '${escapeAttr(t.abbr)}')" class="hover:bg-[#141b29] cursor-pointer transition">
                      <td class="py-2.5 px-3 font-sans">
                        <div class="flex items-center gap-2.5">
                          ${renderTeamLogo('NHL', { abbr: t.abbr }, 'w-5 h-5')}
                          <span class="font-bold text-white">${escapeHtml(t.name)}</span>
                          <span class="text-[11px] font-mono text-slate-400">${escapeHtml(t.abbr)}</span>
                        </div>
                      </td>
                      <td class="py-2.5 px-2.5 text-right text-slate-300">${t.contracts}/50</td>
                      <td class="py-2.5 px-2.5 text-right text-slate-200">${formatCapMoney(t.currentCapHit)}</td>
                      <td class="py-2.5 px-2.5 text-right text-slate-400">${t.ltirCount}</td>
                      <td class="py-2.5 px-2.5 text-right text-sky-400">${formatCapMoney(t.maxLtir)}</td>
                      <td class="py-2.5 px-2.5 text-right font-semibold text-white">${formatCapMoney(t.projectedCapHit)}</td>
                      <td class="py-2.5 px-3 text-right font-bold ${t.projectedCapSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(t.projectedCapSpace)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (sport === 'NFL') {
        const sorted = sortCapRows(filteredTeams, 'capOvNFL', 'capSpace', 'desc');
        container.innerHTML = `
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">NFL Salary Cap</p>
              <p class="text-xl font-mono font-bold text-white tabular-nums mt-1">${formatCapMoney(overview.salaryCap, true)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Season</p>
              <p class="text-xl font-mono font-bold text-emerald-400 mt-1">${escapeHtml(overview.season)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Teams Tracked</p>
              <p class="text-xl font-mono font-bold text-white tabular-nums mt-1">${teamsList.length}</p>
            </div>
          </div>
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-3 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-white">NFL Team Salary Cap Space</h3>
              <span class="text-[11px] text-slate-400">Click any team for full Spotrac-style active contracts &amp; dead cap · ${escapeHtml(overview.source)}</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                    ${renderCapSortableTh('capOvNFL', 'name', 'Team', 'left', 'capSpace', 'asc')}
                    ${renderCapSortableTh('capOvNFL', 'capSpace', 'Cap Space', 'right', 'capSpace', 'desc')}
                    ${renderCapSortableTh('capOvNFL', 'effectiveCapSpace', 'Effective Space', 'right', 'capSpace', 'desc')}
                    ${renderCapSortableTh('capOvNFL', 'rosterCount', 'Roster', 'right', 'capSpace', 'desc')}
                    ${renderCapSortableTh('capOvNFL', 'activeSpending', 'Active Cap', 'right', 'capSpace', 'desc')}
                    ${renderCapSortableTh('capOvNFL', 'deadMoney', 'Dead Money', 'right', 'capSpace', 'desc')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#182030]">
                  ${sorted.map(t => `
                    <tr onclick="openCapTeamSheet('NFL', '${escapeAttr(t.abbr)}')" class="hover:bg-[#141b29] cursor-pointer transition">
                      <td class="py-2.5 px-3 font-sans">
                        <div class="flex items-center gap-2.5">
                          ${renderTeamLogo('NFL', { abbr: t.abbr }, 'w-5 h-5')}
                          <span class="font-bold text-white">${escapeHtml(t.name)}</span>
                          <span class="text-[11px] font-mono text-slate-400">${escapeHtml(t.abbr)}</span>
                        </div>
                      </td>
                      <td class="py-2.5 px-2.5 text-right font-bold ${t.capSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(t.capSpace)}</td>
                      <td class="py-2.5 px-2.5 text-right ${t.effectiveCapSpace >= 0 ? 'text-slate-200' : 'text-rose-400'}">${formatCapMoney(t.effectiveCapSpace)}</td>
                      <td class="py-2.5 px-2.5 text-right text-slate-300">${t.rosterCount}</td>
                      <td class="py-2.5 px-2.5 text-right text-white">${formatCapMoney(t.activeSpending)}</td>
                      <td class="py-2.5 px-3 text-right text-amber-300">${formatCapMoney(t.deadMoney)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (sport === 'NBA') {
        const years = overview.years || [];
        const sorted = sortCapRows(filteredTeams, 'capOvNBA', 'currentPayroll', 'desc');
        container.innerHTML = `
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Salary Cap</p>
              <p class="text-xl font-mono font-bold text-white tabular-nums mt-1">${formatCapMoney(overview.salaryCap, true)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Luxury Tax</p>
              <p class="text-xl font-mono font-bold text-amber-300 tabular-nums mt-1">${formatCapMoney(overview.luxuryTax, true)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">1st Apron</p>
              <p class="text-xl font-mono font-bold text-orange-300 tabular-nums mt-1">${formatCapMoney(overview.firstApron, true)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">2nd Apron</p>
              <p class="text-xl font-mono font-bold text-rose-400 tabular-nums mt-1">${formatCapMoney(overview.secondApron, true)}</p>
            </div>
          </div>
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-3 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-white">NBA Team Payroll &amp; Apron Matrix</h3>
              <span class="text-[11px] text-slate-400">Click any franchise for player options &amp; guarantees · ${escapeHtml(overview.source)}</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                    ${renderCapSortableTh('capOvNBA', 'name', 'Team', 'left', 'currentPayroll', 'asc')}
                    ${renderCapSortableTh('capOvNBA', 'capSpace', 'Cap Space', 'right', 'currentPayroll', 'desc')}
                    ${renderCapSortableTh('capOvNBA', 'taxSpace', 'Tax Space', 'right', 'currentPayroll', 'desc')}
                    ${renderCapSortableTh('capOvNBA', 'secondApronSpace', '2nd Apron Space', 'right', 'currentPayroll', 'desc')}
                    ${years.slice(0, 5).map((y, idx) => `<th class="py-2 px-2.5 text-right text-slate-400 whitespace-nowrap">${escapeHtml(y)}${idx === 0 ? ' ★' : ''}</th>`).join('')}
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#182030]">
                  ${sorted.map(t => `
                    <tr onclick="openCapTeamSheet('NBA', '${escapeAttr(t.abbr)}')" class="hover:bg-[#141b29] cursor-pointer transition">
                      <td class="py-2.5 px-3 font-sans">
                        <div class="flex items-center gap-2.5">
                          ${renderTeamLogo('NBA', { abbr: t.abbr }, 'w-5 h-5')}
                          <span class="font-bold text-white whitespace-nowrap">${escapeHtml(t.name)}</span>
                        </div>
                      </td>
                      <td class="py-2.5 px-2.5 text-right font-bold ${t.capSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(t.capSpace, true)}</td>
                      <td class="py-2.5 px-2.5 text-right ${t.taxSpace >= 0 ? 'text-emerald-300' : 'text-amber-300'}">${formatCapMoney(t.taxSpace, true)}</td>
                      <td class="py-2.5 px-2.5 text-right ${t.secondApronSpace >= 0 ? 'text-slate-200' : 'text-rose-400'}">${formatCapMoney(t.secondApronSpace, true)}</td>
                      ${years.slice(0, 5).map((_, idx) => `<td class="py-2.5 px-2.5 text-right text-slate-200">${t.salaries?.[idx] ? formatCapMoney(t.salaries[idx], true) : '—'}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else {
        const sorted = sortCapRows(filteredTeams, 'capOvMLB', 'payroll', 'desc');
        container.innerHTML = `
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">MLB CBT Tax Threshold</p>
              <p class="text-xl font-mono font-bold text-amber-300 tabular-nums mt-1">${formatCapMoney(overview.cbtThreshold, true)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Season</p>
              <p class="text-xl font-mono font-bold text-emerald-400 mt-1">${escapeHtml(overview.season)}</p>
            </div>
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-4">
              <p class="text-[11px] font-semibold text-slate-400">Clubs Tracked</p>
              <p class="text-xl font-mono font-bold text-white tabular-nums mt-1">${teamsList.length}</p>
            </div>
          </div>
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-3 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-white">MLB Club Payroll &amp; CBT Luxury Tax Space</h3>
              <span class="text-[11px] text-slate-400">Click any club for 40-Man Roster &amp; Arbitration tiers · ${escapeHtml(overview.source)}</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                    ${renderCapSortableTh('capOvMLB', 'name', 'Team', 'left', 'payroll', 'asc')}
                    ${renderCapSortableTh('capOvMLB', 'payroll', 'Active Payroll', 'right', 'payroll', 'desc')}
                    ${renderCapSortableTh('capOvMLB', 'cbtSpace', 'CBT Space', 'right', 'payroll', 'desc')}
                    ${renderCapSortableTh('capOvMLB', 'batAge', 'Bat Age', 'right', 'payroll', 'asc')}
                    ${renderCapSortableTh('capOvMLB', 'pitAge', 'Pit Age', 'right', 'payroll', 'asc')}
                    ${renderCapSortableTh('capOvMLB', 'allStars', 'All-Stars', 'right', 'payroll', 'desc')}
                    <th class="py-2 px-3 text-left text-slate-400">Ballpark</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#182030]">
                  ${sorted.map(t => `
                    <tr onclick="openCapTeamSheet('MLB', '${escapeAttr(t.abbr)}')" class="hover:bg-[#141b29] cursor-pointer transition">
                      <td class="py-2.5 px-3 font-sans">
                        <div class="flex items-center gap-2.5">
                          ${renderTeamLogo('MLB', { abbr: t.abbr }, 'w-5 h-5')}
                          <span class="font-bold text-white">${escapeHtml(t.name)}</span>
                        </div>
                      </td>
                      <td class="py-2.5 px-2.5 text-right font-bold text-white">${formatCapMoney(t.payroll)}</td>
                      <td class="py-2.5 px-2.5 text-right font-bold ${t.cbtSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(t.cbtSpace)}</td>
                      <td class="py-2.5 px-2.5 text-right text-slate-300">${t.batAge ?? '-'}</td>
                      <td class="py-2.5 px-2.5 text-right text-slate-300">${t.pitAge ?? '-'}</td>
                      <td class="py-2.5 px-2.5 text-right text-amber-300">${t.allStars ?? 0}</td>
                      <td class="py-2.5 px-3 font-sans text-slate-400">${escapeHtml(t.stadium || '-')}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }
      return;
    }

    // TEAM CAP SHEET SUB-VIEW
    const selectedAbbr = appState.capState.selectedTeam[sport] || getDefaultCapTeamForSport(sport);
    const matchedOverview = teamsList.find(t => teamAbbrMatches(t.abbr, selectedAbbr)) || teamsList[0];
    const targetAbbr = matchedOverview?.abbr || selectedAbbr;
    appState.capState.selectedTeam[sport] = targetAbbr;

    if (!appState.capState.cache[`${sport.toLowerCase()}Team`][targetAbbr.toUpperCase()]) {
      renderLoading(`Loading ${targetAbbr} multi-year ${sport} salary cap sheet...`);
    }
    const sheet = await loadCapTeamSheet(sport, targetAbbr);
    if (appState.capSport !== sport || appState.capState.subView !== 'team') return;
    updateCapToolbarControls(sport, teamsList);

    const scopeKey = `${sport}:${targetAbbr}`;
    const excludedMap = appState.capState.simExcluded[scopeKey] || {};

    if (sport === 'NHL') {
      const t = sheet.team || {};
      const years = sheet.years || [];
      let simRelief = 0;
      (sheet.sections || []).forEach(sec => {
        (sec.players || []).forEach(p => {
          const pKey = `${sec.title}:${p.name}`;
          if (excludedMap[pKey]) simRelief += Number(p.capHit || 0);
        });
      });
      const adjProjectedHit = Math.max(0, (t.projectedCapHit || 0) - simRelief);
      const adjProjectedSpace = (t.projectedCapSpace || 0) + simRelief;

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${renderTeamLogo('NHL', { abbr: t.abbr }, 'w-11 h-11')}
              <div>
                <h3 class="font-display text-2xl font-extrabold text-white uppercase tracking-tight">${escapeHtml(t.name)} Cap Sheet</h3>
                <p class="text-xs text-slate-400">NHL ${escapeHtml(sheet.season)} · Ceiling ${formatCapMoney(sheet.salaryCap, true)} · Floor ${formatCapMoney(sheet.capFloor, true)} · ${escapeHtml(sheet.source)}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 text-xs font-mono text-slate-300">
              <span>Contracts: <strong class="text-white">${t.contracts || 0}/50</strong></span>
              <span class="text-slate-600">·</span>
              <span>Roster: <strong class="text-white">${t.rosterCount || 0}/23</strong></span>
              <span class="text-slate-600">·</span>
              <span>Retained: <strong class="text-white">${t.retainedContracts || 0}/3</strong></span>
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">${simRelief > 0 ? 'Simulated Cap Hit' : 'Projected Cap Hit'}</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-white tabular-nums mt-0.5">${formatCapMoney(adjProjectedHit)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">${simRelief > 0 ? 'Simulated Cap Space' : 'Projected Cap Space'}</p>
              <p class="text-lg sm:text-xl font-mono font-bold tabular-nums mt-0.5 ${adjProjectedSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(adjProjectedSpace)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Current Cap Hit</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-slate-200 tabular-nums mt-0.5">${formatCapMoney(t.currentCapHit)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">LTIR / Max Pool</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-sky-400 tabular-nums mt-0.5">${t.injuries || 0} · ${formatCapMoney(t.maxLtir || 0, true)}</p>
            </div>
          </div>

          ${renderCapProgressBar(adjProjectedHit, sheet.salaryCap, `Used: ${formatCapMoney(adjProjectedHit, true)}`, `Ceiling: ${formatCapMoney(sheet.salaryCap, true)}`)}
        </div>

        ${renderCapSimBanner(scopeKey, excludedMap, simRelief, 'Armchair GM Cap Relief')}

        ${(sheet.sections || []).map((sec, sIdx) => {
          const filteredPlayers = (sec.players || []).filter(p =>
            !query || `${p.name} ${p.pos} ${p.clause} ${p.expiresAs}`.toLowerCase().includes(query)
          );
          if (filteredPlayers.length === 0) return '';
          const tKey = `nhlSec:${targetAbbr}:${sIdx}`;
          const sortedPlayers = sortCapRows(filteredPlayers, tKey, 'capHit', 'desc');
          return `
            <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
              <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
                <h4 class="text-xs font-bold text-white uppercase tracking-wide">${escapeHtml(sec.title)} (${sortedPlayers.length})</h4>
                <span class="text-[11px] font-mono text-slate-400">Toggle box to simulate trade/waiver relief</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                  <thead>
                    <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                      <th class="py-2 px-2.5 text-center text-slate-400 w-9" title="Armchair GM Toggle">GM</th>
                      <th class="py-2 px-2 text-slate-400">#</th>
                      ${renderCapSortableTh(tKey, 'name', 'Player', 'left', 'capHit', 'asc')}
                      <th class="py-2 px-2 text-left text-slate-400">Clause</th>
                      ${renderCapSortableTh(tKey, 'pos', 'Pos', 'left', 'capHit', 'asc')}
                      ${renderCapSortableTh(tKey, 'age', 'Age', 'right', 'capHit', 'asc')}
                      <th class="py-2 px-2 text-left text-slate-400">Exp</th>
                      ${years.map((y, idx) => idx === 0
                        ? renderCapSortableTh(tKey, 'capHit', y, 'right', 'capHit', 'desc')
                        : `<th class="py-2 px-2.5 text-right text-slate-400 whitespace-nowrap">${escapeHtml(y)}</th>`
                      ).join('')}
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-[#182030]">
                    ${sortedPlayers.map(p => {
                      const pKey = `${sec.title}:${p.name}`;
                      const isOut = Boolean(excludedMap[pKey]);
                      return `
                        <tr class="hover:bg-[#141b29] ${isOut ? 'opacity-45 bg-rose-500/5' : ''}">
                          <td class="py-2 px-2.5 text-center">
                            <input type="checkbox" ${!isOut ? 'checked' : ''} onchange="toggleCapSimPlayer('${escapeAttr(scopeKey)}', '${escapeAttr(pKey)}')" class="w-3.5 h-3.5 accent-emerald-500 cursor-pointer" title="Include in cap hit (uncheck to simulate move)" />
                          </td>
                          <td class="py-2 px-2 text-slate-500">${escapeHtml(p.number || '-')}</td>
                          <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(p.name)}</td>
                          <td class="py-2 px-2 text-[11px] font-bold ${p.clause ? 'text-amber-300' : 'text-slate-600'}">${escapeHtml(p.clause || '—')}</td>
                          <td class="py-2 px-2 text-slate-300">${escapeHtml(p.pos || '-')}</td>
                          <td class="py-2 px-2 text-right text-slate-300">${p.age ?? '-'}</td>
                          <td class="py-2 px-2 text-[11px] font-bold ${p.expiresAs === 'UFA' ? 'text-amber-300' : p.expiresAs === 'RFA' ? 'text-sky-400' : 'text-slate-400'}">${escapeHtml(p.expiresAs || '-')}</td>
                          ${years.map((_, yIdx) => {
                            const val = p.salaries?.[yIdx];
                            return `<td class="py-2 px-2.5 text-right whitespace-nowrap ${yIdx === 0 ? 'font-bold text-emerald-400' : val ? 'text-slate-200' : 'text-slate-600'}">${val ? formatCapMoney(val) : '—'}</td>`;
                          }).join('')}
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }).join('')}

        ${Array.isArray(sheet.draftPicks) && sheet.draftPicks.length > 0 ? `
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
              <h4 class="text-xs font-bold text-white uppercase tracking-wide">Draft Pick Inventory</h4>
              <span class="text-[11px] font-mono text-slate-400">Rounds 1–7</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
                <thead>
                  <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px] text-slate-400">
                    <th class="py-2 px-3">Year</th>
                    <th class="py-2 px-2.5">Rd 1</th>
                    <th class="py-2 px-2.5">Rd 2</th>
                    <th class="py-2 px-2.5">Rd 3</th>
                    <th class="py-2 px-2.5">Rd 4</th>
                    <th class="py-2 px-2.5">Rd 5</th>
                    <th class="py-2 px-2.5">Rd 6</th>
                    <th class="py-2 px-2.5">Rd 7</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-[#182030]">
                  ${sheet.draftPicks.map(dp => `
                    <tr class="hover:bg-[#141b29]">
                      <td class="py-2 px-3 font-bold text-white">${escapeHtml(dp.season)}</td>
                      ${(dp.rounds || []).map(rd => `<td class="py-2 px-2.5 text-slate-300">${escapeHtml(rd || '—')}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      `;
    } else if (sport === 'NFL') {
      const t = sheet.team || {};
      const activePlayers = sheet.activePlayers || [];
      let simSavings = 0;
      activePlayers.forEach(p => {
        if (excludedMap[p.name]) {
          simSavings += Number(p.capSavingsCut || (p.capNumber - p.deadMoneyCut) || 0);
        }
      });
      const adjCapSpace = (t.capSpace || 0) + simSavings;
      const adjActiveSpending = Math.max(0, (t.activeSpending || 0) - simSavings);
      const filteredActive = activePlayers.filter(p => !query || p.name.toLowerCase().includes(query));
      const sortedActive = sortCapRows(filteredActive, `nflActive:${targetAbbr}`, 'capNumber', 'desc');
      const deadPlayers = (sheet.deadMoneyPlayers || []).filter(p => !query || p.name.toLowerCase().includes(query));

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${renderTeamLogo('NFL', { abbr: t.abbr }, 'w-11 h-11')}
              <div>
                <h3 class="font-display text-2xl font-extrabold text-white uppercase tracking-tight">${escapeHtml(t.name)} Salary Cap</h3>
                <p class="text-xs text-slate-400">NFL ${escapeHtml(sheet.season)} · League Cap ${formatCapMoney(sheet.salaryCap, true)} · Roster ${t.rosterCount || 0} · ${escapeHtml(sheet.source)}</p>
              </div>
            </div>
            <div class="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300">
              <span>Offense: <strong class="text-white">${formatCapMoney(t.offenseCap || 0, true)}</strong></span>
              <span class="text-slate-600">·</span>
              <span>Defense: <strong class="text-white">${formatCapMoney(t.defenseCap || 0, true)}</strong></span>
              <span class="text-slate-600">·</span>
              <span>Special: <strong class="text-white">${formatCapMoney(t.specialCap || 0, true)}</strong></span>
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">${simSavings !== 0 ? 'Simulated Cap Space' : 'Top-51 Cap Space'}</p>
              <p class="text-lg sm:text-xl font-mono font-bold tabular-nums mt-0.5 ${adjCapSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(adjCapSpace)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Effective Cap Space</p>
              <p class="text-lg sm:text-xl font-mono font-bold tabular-nums mt-0.5 ${(t.effectiveCapSpace + simSavings) >= 0 ? 'text-slate-200' : 'text-rose-400'}">${formatCapMoney((t.effectiveCapSpace || 0) + simSavings)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Active Spending</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-white tabular-nums mt-0.5">${formatCapMoney(adjActiveSpending)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Dead Money</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-amber-300 tabular-nums mt-0.5">${formatCapMoney(t.deadMoney || 0)}</p>
            </div>
          </div>

          ${renderCapProgressBar(adjActiveSpending + (t.deadMoney || 0), sheet.salaryCap, `Committed: ${formatCapMoney(adjActiveSpending + (t.deadMoney || 0), true)}`, `Cap: ${formatCapMoney(sheet.salaryCap, true)}`)}
        </div>

        ${renderCapSimBanner(scopeKey, excludedMap, simSavings, 'Pre-June 1 Cut Net Savings')}

        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs font-bold text-white uppercase tracking-wide">Active Contracted Players (${sortedActive.length})</h4>
            <span class="text-[11px] font-mono text-slate-400">Uncheck box to simulate Pre-June 1 Cut cap savings</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-2.5 text-center text-slate-400 w-9">GM</th>
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'name', 'Player', 'left', 'capNumber', 'asc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'baseSalary', 'Base', 'right', 'capNumber', 'desc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'signingBonus', 'Prorated Bonus', 'right', 'capNumber', 'desc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'rosterBonus', 'Roster Bonus', 'right', 'capNumber', 'desc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'guaranteedSalary', 'Guaranteed', 'right', 'capNumber', 'desc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'capNumber', 'Cap Hit', 'right', 'capNumber', 'desc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'deadMoneyCut', 'Cut Dead', 'right', 'capNumber', 'desc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'capSavingsCut', 'Cut Savings', 'right', 'capNumber', 'desc')}
                  ${renderCapSortableTh(`nflActive:${targetAbbr}`, 'capSavingsTrade', 'Trade Savings', 'right', 'capNumber', 'desc')}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sortedActive.map(p => {
                  const isOut = Boolean(excludedMap[p.name]);
                  return `
                    <tr class="hover:bg-[#141b29] ${isOut ? 'opacity-45 bg-rose-500/5' : ''}">
                      <td class="py-2 px-2.5 text-center">
                        <input type="checkbox" ${!isOut ? 'checked' : ''} onchange="toggleCapSimPlayer('${escapeAttr(scopeKey)}', '${escapeAttr(p.name)}')" class="w-3.5 h-3.5 accent-emerald-500 cursor-pointer" />
                      </td>
                      <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(p.name)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${formatCapMoney(p.baseSalary, true)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${formatCapMoney(p.signingBonus, true)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-400">${formatCapMoney(p.rosterBonus, true)}</td>
                      <td class="py-2 px-2.5 text-right text-sky-300">${formatCapMoney(p.guaranteedSalary, true)}</td>
                      <td class="py-2 px-2.5 text-right font-bold text-white">${formatCapMoney(p.capNumber)}</td>
                      <td class="py-2 px-2.5 text-right text-amber-300">${formatCapMoney(p.deadMoneyCut, true)}</td>
                      <td class="py-2 px-2.5 text-right font-semibold ${p.capSavingsCut >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapSignedMoney(p.capSavingsCut, true)}</td>
                      <td class="py-2 px-3 text-right ${p.capSavingsTrade >= 0 ? 'text-emerald-300' : 'text-rose-400'}">${formatCapSignedMoney(p.capSavingsTrade, true)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        ${deadPlayers.length > 0 ? `
          <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
            <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex items-center justify-between">
              <h4 class="text-xs font-bold text-amber-300 uppercase tracking-wide">Dead Money Charges (${deadPlayers.length})</h4>
              <span class="text-xs font-mono text-amber-300 tabular-nums">Total: ${formatCapMoney(t.deadMoney || 0)}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-[#182030]">
              ${deadPlayers.map(dp => `
                <div class="bg-[#101520] px-4 py-2.5 flex items-center justify-between text-xs">
                  <span class="font-semibold text-slate-200 truncate pr-2">${escapeHtml(dp.name)}</span>
                  <span class="font-mono font-bold text-amber-300 tabular-nums shrink-0">${formatCapMoney(dp.capNumber)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
    } else if (sport === 'NBA') {
      const t = sheet.team || {};
      const years = sheet.years || [];
      const players = sheet.players || [];
      let simRelief = 0;
      players.forEach(p => {
        if (excludedMap[p.name]) simRelief += Number(p.capHit || 0);
      });
      const adjPayroll = Math.max(0, (t.currentPayroll || 0) - simRelief);
      const adjCapSpace = (sheet.salaryCap || 0) - adjPayroll;
      const adjTaxSpace = (sheet.luxuryTax || 0) - adjPayroll;
      const adjSecondApron = (sheet.secondApron || 0) - adjPayroll;
      const filteredPlayers = players.filter(p => !query || `${p.name} ${p.signedUsing}`.toLowerCase().includes(query));
      const sortedPlayers = sortCapRows(filteredPlayers, `nbaCap:${targetAbbr}`, 'capHit', 'desc');

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${renderTeamLogo('NBA', { abbr: t.abbr }, 'w-11 h-11')}
              <div>
                <h3 class="font-display text-2xl font-extrabold text-white uppercase tracking-tight">${escapeHtml(t.name)} Payroll &amp; Aprons</h3>
                <p class="text-xs text-slate-400">NBA ${escapeHtml(sheet.season)} · Cap ${formatCapMoney(sheet.salaryCap, true)} · Tax ${formatCapMoney(sheet.luxuryTax, true)} · 2nd Apron ${formatCapMoney(sheet.secondApron, true)}</p>
              </div>
            </div>
            <span class="text-[11px] font-mono text-slate-400">${escapeHtml(sheet.source)}</span>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">${simRelief > 0 ? 'Simulated Payroll' : 'Active Payroll'}</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-white tabular-nums mt-0.5">${formatCapMoney(adjPayroll)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Cap Space ($166M)</p>
              <p class="text-lg sm:text-xl font-mono font-bold tabular-nums mt-0.5 ${adjCapSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(adjCapSpace)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Tax Space ($201.7M)</p>
              <p class="text-lg sm:text-xl font-mono font-bold tabular-nums mt-0.5 ${adjTaxSpace >= 0 ? 'text-emerald-300' : 'text-amber-300'}">${formatCapMoney(adjTaxSpace)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">2nd Apron Space</p>
              <p class="text-lg sm:text-xl font-mono font-bold tabular-nums mt-0.5 ${adjSecondApron >= 0 ? 'text-slate-200' : 'text-rose-400'}">${formatCapMoney(adjSecondApron)}</p>
            </div>
          </div>

          ${renderCapProgressBar(adjPayroll, sheet.secondApron, `Payroll: ${formatCapMoney(adjPayroll, true)}`, `2nd Apron: ${formatCapMoney(sheet.secondApron, true)}`)}
        </div>

        ${renderCapSimBanner(scopeKey, excludedMap, simRelief, 'Simulated Salary Relief')}

        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs font-bold text-white uppercase tracking-wide">Multi-Year Player Contracts (${sortedPlayers.length})</h4>
            <div class="flex items-center gap-3 text-[11px] font-mono text-slate-400">
              <span><strong class="text-sky-400">PO</strong> Player Opt</span>
              <span><strong class="text-emerald-400">TO</strong> Team Opt</span>
              <span><strong class="text-amber-300">ETO</strong> Early Term</span>
              <span><strong class="text-slate-400">NG</strong> Non-Guar</span>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-2.5 text-center text-slate-400 w-9">GM</th>
                  ${renderCapSortableTh(`nbaCap:${targetAbbr}`, 'name', 'Player', 'left', 'capHit', 'asc')}
                  ${renderCapSortableTh(`nbaCap:${targetAbbr}`, 'age', 'Age', 'right', 'capHit', 'asc')}
                  ${years.map((y, idx) => idx === 0
                    ? renderCapSortableTh(`nbaCap:${targetAbbr}`, 'capHit', y, 'right', 'capHit', 'desc')
                    : `<th class="py-2 px-2.5 text-right text-slate-400 whitespace-nowrap">${escapeHtml(y)}</th>`
                  ).join('')}
                  <th class="py-2 px-2.5 text-left text-slate-400 whitespace-nowrap">Signed Using</th>
                  ${renderCapSortableTh(`nbaCap:${targetAbbr}`, 'guaranteed', 'Guaranteed', 'right', 'capHit', 'desc')}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sortedPlayers.map(p => {
                  const isOut = Boolean(excludedMap[p.name]);
                  const optColors = { PO: 'text-sky-400', TO: 'text-emerald-400', ETO: 'text-amber-300', NG: 'text-slate-400' };
                  return `
                    <tr class="hover:bg-[#141b29] ${isOut ? 'opacity-45 bg-rose-500/5' : ''}">
                      <td class="py-2 px-2.5 text-center">
                        <input type="checkbox" ${!isOut ? 'checked' : ''} onchange="toggleCapSimPlayer('${escapeAttr(scopeKey)}', '${escapeAttr(p.name)}')" class="w-3.5 h-3.5 accent-emerald-500 cursor-pointer" />
                      </td>
                      <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(p.name)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.age ?? '-'}</td>
                      ${years.map((_, yIdx) => {
                        const entry = p.yearEntries?.[yIdx];
                        if (!entry || !entry.amount) return `<td class="py-2 px-2.5 text-right text-slate-600">—</td>`;
                        const optTag = entry.option ? ` <span class="text-[10px] font-bold ${optColors[entry.option] || 'text-slate-400'}">${entry.option}</span>` : '';
                        return `<td class="py-2 px-2.5 text-right whitespace-nowrap ${yIdx === 0 ? 'font-bold text-white' : 'text-slate-200'}">${formatCapMoney(entry.amount, true)}${optTag}</td>`;
                      }).join('')}
                      <td class="py-2 px-2.5 font-sans text-slate-400 whitespace-nowrap">${escapeHtml(p.signedUsing || '—')}</td>
                      <td class="py-2 px-3 text-right font-bold text-emerald-400">${formatCapMoney(p.guaranteed, true)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      // MLB
      const t = sheet.team || {};
      const roster = sheet.rosterPlayers || [];
      const filteredRoster = roster.filter(p =>
        !query || `${p.name} ${p.pos} ${p.contractTier}`.toLowerCase().includes(query)
      );
      const sortedRoster = sortCapRows(filteredRoster, `mlbRoster:${targetAbbr}`, 'serviceYrs', 'desc');
      const vetCount = roster.filter(p => p.contractTier.startsWith('Veteran')).length;
      const arbCount = roster.filter(p => p.contractTier.startsWith('Arbitration')).length;
      const preArbCount = roster.filter(p => p.contractTier === 'Pre-Arb').length;

      container.innerHTML = `
        <div class="bg-[#101520] border border-[#1e2738] rounded-xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              ${renderTeamLogo('MLB', { abbr: t.abbr }, 'w-11 h-11')}
              <div>
                <h3 class="font-display text-2xl font-extrabold text-white uppercase tracking-tight">${escapeHtml(t.name)} Payroll &amp; 40-Man</h3>
                <p class="text-xs text-slate-400">MLB ${escapeHtml(sheet.season)} · ${escapeHtml(t.stadium || '')} · CBT Line ${formatCapMoney(sheet.cbtThreshold, true)} · ${escapeHtml(sheet.source)}</p>
              </div>
            </div>
            <div class="flex items-center gap-3 text-xs font-mono text-slate-300">
              <span>Vet/FA: <strong class="text-amber-300">${vetCount}</strong></span>
              <span class="text-slate-600">·</span>
              <span>Arb: <strong class="text-sky-400">${arbCount}</strong></span>
              <span class="text-slate-600">·</span>
              <span>Pre-Arb: <strong class="text-emerald-400">${preArbCount}</strong></span>
            </div>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Estimated 2026 Payroll</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-white tabular-nums mt-0.5">${formatCapMoney(t.payroll)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">CBT Tax Space ($244M)</p>
              <p class="text-lg sm:text-xl font-mono font-bold tabular-nums mt-0.5 ${t.cbtSpace >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${formatCapMoney(t.cbtSpace)}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">Avg Age (Bat / Pit)</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-slate-200 tabular-nums mt-0.5">${t.batAge ?? '-'} / ${t.pitAge ?? '-'}</p>
            </div>
            <div class="bg-[#090c12] border border-[#1e2738] rounded-lg p-3.5">
              <p class="text-[11px] text-slate-400">40-Man Roster</p>
              <p class="text-lg sm:text-xl font-mono font-bold text-white tabular-nums mt-0.5">${roster.length}/40</p>
            </div>
          </div>

          ${renderCapProgressBar(t.payroll || 0, sheet.cbtThreshold, `Payroll: ${formatCapMoney(t.payroll || 0, true)}`, `CBT Tax Line: ${formatCapMoney(sheet.cbtThreshold, true)}`)}
        </div>

        <div class="bg-[#101520] border border-[#1e2738] rounded-xl overflow-hidden">
          <div class="px-4 py-2.5 bg-[#0d121c] border-b border-[#1e2738] flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-xs font-bold text-white uppercase tracking-wide">40-Man Roster &amp; Arbitration Control (${sortedRoster.length})</h4>
            <span class="text-[11px] font-mono text-slate-400">Click column headers to sort</span>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left font-mono text-xs tabular-nums border-collapse">
              <thead>
                <tr class="bg-[#0c1018] border-b border-[#1e2738] text-[11px]">
                  <th class="py-2 px-3 text-slate-400">#</th>
                  ${renderCapSortableTh(`mlbRoster:${targetAbbr}`, 'name', 'Player', 'left', 'serviceYrs', 'asc')}
                  ${renderCapSortableTh(`mlbRoster:${targetAbbr}`, 'pos', 'Pos', 'left', 'serviceYrs', 'asc')}
                  ${renderCapSortableTh(`mlbRoster:${targetAbbr}`, 'age', 'Age', 'right', 'serviceYrs', 'asc')}
                  <th class="py-2 px-2.5 text-left text-slate-400">Roster Status</th>
                  ${renderCapSortableTh(`mlbRoster:${targetAbbr}`, 'debutYear', 'MLB Debut', 'right', 'serviceYrs', 'asc')}
                  ${renderCapSortableTh(`mlbRoster:${targetAbbr}`, 'serviceYrs', 'Service Yrs', 'right', 'serviceYrs', 'desc')}
                  ${renderCapSortableTh(`mlbRoster:${targetAbbr}`, 'contractTier', 'Contract Tier', 'left', 'serviceYrs', 'desc')}
                </tr>
              </thead>
              <tbody class="divide-y divide-[#182030]">
                ${sortedRoster.map(p => {
                  const tierColor = p.contractTier.startsWith('Veteran') ? 'text-amber-300' : p.contractTier.startsWith('Arbitration') ? 'text-sky-400' : 'text-emerald-400';
                  return `
                    <tr class="hover:bg-[#141b29]">
                      <td class="py-2 px-3 text-slate-500">${escapeHtml(p.jersey || '-')}</td>
                      <td class="py-2 px-2.5 font-sans font-bold text-white whitespace-nowrap">${escapeHtml(p.name)}</td>
                      <td class="py-2 px-2.5 text-slate-300">${escapeHtml(p.pos)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${p.age ?? '-'}</td>
                      <td class="py-2 px-2.5 font-sans text-slate-400">${escapeHtml(p.status)}</td>
                      <td class="py-2 px-2.5 text-right text-slate-300">${escapeHtml(p.debutYear)}</td>
                      <td class="py-2 px-2.5 text-right font-bold text-white">${p.serviceYrs}y</td>
                      <td class="py-2 px-3 font-sans font-bold ${tierColor} whitespace-nowrap">${escapeHtml(p.contractTier)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
  } catch (err) {
    container.innerHTML = `
      <div class="bg-[#101520] border border-rose-500/35 rounded-xl p-6 space-y-3">
        <p class="text-sm font-bold text-white">Unable to Load ${escapeHtml(sport)} Cap Data</p>
        <p class="text-xs text-slate-400">${escapeHtml(err?.message || 'Upstream salary cap data temporarily unavailable.')}</p>
        <button type="button" onclick="renderCapView()" class="px-4 py-2 rounded-lg bg-white text-slate-950 text-xs font-bold hover:bg-slate-200 transition">Retry</button>
      </div>
    `;
  }
}

window.gamePlanApp = {
  getLocalProfilesSnapshot: () => ({
    users: appState.users.map(u => normalizeUserProfile(u)),
    activeUserId: appState.activeUserId,
  }),
  applyCloudProfiles: ({ users, activeUserId }) => {
    if (!Array.isArray(users) || users.length === 0) return;
    appState.users = users.map((u, idx) => normalizeUserProfile(u, idx));
    const matched = appState.users.find(u => u.id === activeUserId) || appState.users[0];
    appState.activeUserId = matched.id;
    appState.editingUserId = null;
    appState.confirmingClearHistory = false;
    syncActiveUserToAppState();
    syncActiveLeagueSelectionsToVisible();
    saveProfilesToStorage();

    renderHeaderUserSelect();
    updateHeaderRecordText();
    renderSportTabsAllViews();
    populateSportSelects();
    populateTeamDropdown();
    rebuildGamesForActiveUser();
    renderAll();
    if (appState.activeMainView === 'settings') {
      renderSettingsView();
    } else {
      renderCloudSyncUi();
    }
  },
  switchActiveUserFromCloud: (userId) => {
    const target = appState.users.find(u => u.id === userId);
    if (!target || target.id === appState.activeUserId) return;
    appState.activeUserId = target.id;
    appState.editingUserId = null;
    appState.confirmingClearHistory = false;
    syncActiveUserToAppState();
    syncActiveLeagueSelectionsToVisible();
    saveProfilesToStorage();
    renderHeaderUserSelect();
    updateHeaderRecordText();
    renderSportTabsAllViews();
    populateSportSelects();
    populateTeamDropdown();
    rebuildGamesForActiveUser();
    renderAll();
    if (appState.activeMainView === 'settings') renderSettingsView();
  },
  renderCloudSyncUi,
  showToast,
};

/****************************************************************************
 * 12. INITIALIZATION BOOTSTRAP
 ****************************************************************************/
window.addEventListener('DOMContentLoaded', () => {
  loadProfiles();
  registerServiceWorker();
  renderPwaInstallUi();
  updateOnlineStatusBanner();
  renderHeaderUserSelect();
  renderCloudSyncUi();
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
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - appState.lastLivePollAt >= 30000) {
      runLiveScorecardPoll();
    }
  });
  syncAllData(false);
});


