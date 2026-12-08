const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const CAP_CACHE_TTL_MS = 15 * 60 * 1000;
const capCache = new Map();

const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36';

function getCached(key) {
  const entry = capCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CAP_CACHE_TTL_MS) {
    capCache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached(key, data) {
  capCache.set(key, { ts: Date.now(), data });
  return data;
}

async function fetchUpstreamText(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 14000);
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'text/html,application/json;q=0.9,*/*;q=0.8',
      },
      signal: ctrl.signal,
    });
    if (!res.ok) {
      throw new Error(`Upstream HTTP ${res.status} for ${url}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function stripTags(html) {
  return String(html || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#x27;|&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseMoney(str) {
  const s = String(str || '').trim();
  if (!s || s === '-' || s === '--' || s === '—') return 0;
  const neg = s.includes('-') || (s.startsWith('(') && s.endsWith(')'));
  const num = parseFloat(s.replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(num)) return 0;
  return neg ? -Math.round(num) : Math.round(num);
}

/* ==================== NHL (CAPSPACE / PUCKEPEDIA-STYLE) ==================== */
const NHL_ABBR_ALIAS = {
  NJ: 'NJD',
  LA: 'LAK',
  SJ: 'SJS',
  TB: 'TBL',
  UTAH: 'UTA',
};
const NHL_SALARY_CAP = 104000000;
const NHL_CAP_FLOOR = 76900000;

function normalizeNhlAbbr(raw) {
  const u = String(raw || '').toUpperCase().replace(/[^A-Z]/g, '');
  return NHL_ABBR_ALIAS[u] || u;
}

async function getNhlTeamsOverview() {
  const cacheKey = 'nhl:teams';
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText('https://cap-space.com/');
  const tbl = html.match(/<table[^>]*id="cap-breakdown"[\s\S]*?<\/table>/i)?.[0] || '';
  const tbody = tbl.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || '';
  const rows = [...tbody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];

  const teams = [];
  for (const r of rows) {
    const rowHtml = r[1];
    const hrefMatch = rowHtml.match(/href="\/team\/([a-z0-9]+)"/i);
    if (!hrefMatch) continue;
    const abbr = hrefMatch[1].toUpperCase();
    const tds = [...rowHtml.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripTags(m[1]));
    if (tds.length < 6) continue;
    const name = tds[0];
    const contracts = parseInt(tds[1], 10) || 0;
    const currentCapHit = parseMoney(tds[2]);
    const ltirCount = parseInt(tds[3], 10) || 0;
    const maxLtir = parseMoney(tds[4]);
    const projectedCapHit = parseMoney(tds[5]);
    const projectedCapSpace = NHL_SALARY_CAP + maxLtir - projectedCapHit;

    teams.push({
      abbr,
      name,
      contracts,
      currentCapHit,
      ltirCount,
      maxLtir,
      projectedCapHit,
      projectedCapSpace,
    });
  }

  return setCached(cacheKey, {
    league: 'NHL',
    season: '2026-27',
    salaryCap: NHL_SALARY_CAP,
    capFloor: NHL_CAP_FLOOR,
    source: 'CapSpace NHL Cap Data',
    teams,
  });
}

async function getNhlTeamSheet(rawAbbr) {
  const abbr = normalizeNhlAbbr(rawAbbr);
  if (!/^[A-Z]{2,4}$/.test(abbr)) {
    throw new Error('Invalid NHL team abbreviation');
  }
  const cacheKey = `nhl:team:${abbr}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText(`https://cap-space.com/team/${abbr.toLowerCase()}`);
  const overview = await getNhlTeamsOverview().catch(() => null);
  const ovTeam = overview?.teams?.find((t) => t.abbr === abbr);

  const plainHeader = stripTags(html.match(/<body[\s\S]{0,12000}/i)?.[0] || html.slice(0, 12000));
  const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title>([^<]+)<\/title>/i);
  const teamName =
    ovTeam?.name ||
    stripTags(titleMatch?.[1] || abbr)
      .replace(/\s*-\s*CapSpace.*$/i, '')
      .replace(/\s*\([A-Z]{2,4}\).*$/i, '')
      .trim();

  const extractStat = (label) => {
    const re = new RegExp(`${label}:\\s*([^A-Za-z\\n]{1,32})`, 'i');
    return plainHeader.match(re)?.[1]?.trim() || '';
  };

  const currentCapHit = parseMoney(extractStat('Current Cap Hit')) || ovTeam?.currentCapHit || 0;
  const projectedCapHit = parseMoney(extractStat('Projected Cap Hit')) || ovTeam?.projectedCapHit || 0;
  const projectedCapSpace = parseMoney(extractStat('Projected Cap Space')) || (NHL_SALARY_CAP - projectedCapHit);
  const contracts = parseInt(extractStat('Contracts'), 10) || ovTeam?.contracts || 0;
  const rosterCount = parseInt(extractStat('Roster'), 10) || 0;
  const injuries = parseInt(extractStat('Injuries'), 10) || 0;
  const retainedContracts = parseInt(extractStat('Retained Contracts'), 10) || 0;

  const tables = [...html.matchAll(/<table([^>]*)>([\s\S]*?)<\/table>/gi)];
  const sections = [];
  let years = ['2026-2027', '2027-2028', '2028-2029', '2029-2030', '2030-2031', '2031-2032'];
  let draftPicks = [];

  for (const tblMatch of tables) {
    const attrs = tblMatch[1] || '';
    const tblInner = tblMatch[2] || '';
    const rows = [...tblInner.matchAll(/<tr([^>]*)>([\s\S]*?)<\/tr>/gi)];
    if (!rows.length) continue;

    if (attrs.includes('draft') || tblInner.includes('Round 1')) {
      const hdrCells = [...rows[0][2].matchAll(/<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)].map((m) =>
        stripTags(m[1])
      );
      if (hdrCells.some((c) => /Round 1/i.test(c))) {
        draftPicks = rows.slice(1).map((r) => {
          const cols = [...r[2].matchAll(/<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)].map((m) =>
            stripTags(m[1])
          );
          return {
            season: cols[0] || '',
            rounds: cols.slice(1, 8),
          };
        }).filter((p) => p.season);
        continue;
      }
    }

    if (!attrs.includes('roster')) continue;

    let currentSection = null;
    for (const r of rows) {
      const rAttrs = r[1] || '';
      const rBody = r[2] || '';
      const tds = [...rBody.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripTags(m[1]));
      if (rAttrs.includes('head') || tds[0] === '#') {
        const sectionTitle = tds[1] || 'Roster';
        const yrCols = tds.slice(6).filter((y) => /^\d{4}-\d{4}$/.test(y));
        if (yrCols.length > 0) years = yrCols;
        currentSection = { title: sectionTitle, players: [] };
        sections.push(currentSection);
        continue;
      }
      if (!currentSection) {
        currentSection = { title: 'Roster', players: [] };
        sections.push(currentSection);
      }
      if (tds.length < 7) continue;
      const name = tds[1];
      if (!name || name === '-') continue;
      const salaries = tds.slice(6, 6 + years.length).map((s) => {
        const raw = String(s || '').trim();
        if (!raw) return null;
        return parseMoney(raw);
      });
      currentSection.players.push({
        number: tds[0] || '',
        name,
        clause: tds[2] || '',
        pos: tds[3] || '',
        age: parseInt(tds[4], 10) || null,
        expiresAs: tds[5] || '',
        capHit: salaries[0] || 0,
        salaries,
      });
    }
  }

  return setCached(cacheKey, {
    league: 'NHL',
    season: '2026-27',
    salaryCap: NHL_SALARY_CAP,
    capFloor: NHL_CAP_FLOOR,
    source: 'CapSpace NHL Cap Data',
    team: {
      abbr,
      name: teamName,
      currentCapHit,
      projectedCapHit,
      projectedCapSpace,
      contracts,
      rosterCount,
      injuries,
      retainedContracts,
      maxLtir: ovTeam?.maxLtir || 0,
    },
    years,
    sections: sections.filter((s) => s.players.length > 0),
    draftPicks,
  });
}

async function getNhlFreeAgents(type = 'UFA') {
  const faType = String(type || 'UFA').toUpperCase() === 'RFA' ? 'RFA' : 'UFA';
  const cacheKey = `nhl:fa:${faType}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText(`https://cap-space.com/free-agent/${faType}`);
  const tbl = html.match(/<table[\s\S]*?<\/table>/i)?.[0] || '';
  const rows = [...tbl.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
  const players = [];
  for (let i = 1; i < rows.length; i++) {
    const tds = [...rows[i][1].matchAll(/<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)].map((m) =>
      stripTags(m[1])
    );
    if (tds.length < 7) continue;
    const name = tds[0];
    if (!name) continue;
    players.push({
      name,
      age: parseInt(tds[1], 10) || null,
      pos: tds[2] || '',
      handed: tds[3] === 'None' ? '' : (tds[3] || ''),
      status: tds[4] || faType,
      lastTeam: tds[5] || '',
      lastAav: parseMoney(tds[6]),
    });
    if (players.length >= 150) break;
  }

  return setCached(cacheKey, {
    league: 'NHL',
    type: faType,
    source: 'CapSpace NHL Free Agents',
    players,
  });
}

/* ==================== NFL (OVERTHECAP / SPOTRAC-STYLE) ==================== */
const NFL_SALARY_CAP = 301200000;
const NFL_ABBR_ALIAS = {
  WSH: 'WAS',
  JAC: 'JAX',
};

async function getNflTeamsOverview() {
  const cacheKey = 'nfl:teams';
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText('https://overthecap.com/salary-cap-space');
  const tbl = html.match(/<table[^>]*salary-cap-space-table[\s\S]*?<\/table>/i)?.[0] || '';
  const tbody = tbl.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || '';
  const rows = [...tbody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];

  const teams = [];
  for (const r of rows) {
    const rowHtml = r[1];
    const linkMatch = rowHtml.match(/class="team-link\s+([A-Z]+)"\s+href="\/salary-cap\/([a-z0-9-]+)\/?"/i);
    if (!linkMatch) continue;
    const abbr = linkMatch[1].toUpperCase();
    const slug = linkMatch[2].toLowerCase();
    const tds = [...rowHtml.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripTags(m[1]));
    if (tds.length < 6) continue;
    teams.push({
      abbr,
      slug,
      name: tds[0],
      capSpace: parseMoney(tds[1]),
      effectiveCapSpace: parseMoney(tds[2]),
      rosterCount: parseInt(tds[3], 10) || 0,
      activeSpending: parseMoney(tds[4]),
      deadMoney: parseMoney(tds[5]),
    });
  }

  return setCached(cacheKey, {
    league: 'NFL',
    season: '2026',
    salaryCap: NFL_SALARY_CAP,
    source: 'OverTheCap NFL Cap Data',
    teams,
  });
}

async function getNflTeamSheet(rawAbbrOrSlug) {
  const overview = await getNflTeamsOverview();
  const clean = String(rawAbbrOrSlug || '').trim();
  const upper = NFL_ABBR_ALIAS[clean.toUpperCase()] || clean.toUpperCase();
  const matched =
    overview.teams.find((t) => t.abbr === upper) ||
    overview.teams.find((t) => t.slug === clean.toLowerCase());
  if (!matched) {
    throw new Error('NFL team not found');
  }

  const cacheKey = `nfl:team:${matched.slug}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText(`https://overthecap.com/salary-cap/${matched.slug}`);
  const plainTop = stripTags(html.slice(0, 45000));
  const offenseCap = parseMoney(plainTop.match(/Offense:\s*(\$[\d,]+)/i)?.[1] || '0');
  const defenseCap = parseMoney(plainTop.match(/Defense:\s*(\$[\d,]+)/i)?.[1] || '0');
  const specialCap = parseMoney(plainTop.match(/Special:\s*(\$[\d,]+)/i)?.[1] || '0');

  const activeTbl =
    html.match(/<table class="salary-cap-table contracted-players"[\s\S]*?<\/table>/i)?.[0] || '';
  const activeTbody = activeTbl.match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || '';
  const activeRows = [...activeTbody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];

  const activePlayers = [];
  for (const r of activeRows) {
    const tds = [...r[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripTags(m[1]));
    if (tds.length < 12) continue;
    const name = tds[0];
    if (!name) continue;
    const deadStrs = String(tds[13] || '').split(/\s+/).filter(Boolean);
    const saveStrs = String(tds[14] || '').split(/\s+/).filter(Boolean);
    activePlayers.push({
      name,
      baseSalary: parseMoney(tds[1]),
      signingBonus: parseMoney(tds[2]),
      optionBonus: parseMoney(tds[3]),
      rosterBonus: parseMoney(tds[4]),
      perGameBonus: parseMoney(tds[5]),
      workoutBonus: parseMoney(tds[6]),
      otherBonus: parseMoney(tds[7]),
      guaranteedSalary: parseMoney(tds[9]),
      capNumber: parseMoney(tds[11]),
      deadMoneyCut: parseMoney(deadStrs[0] || '0'),
      capSavingsCut: parseMoney(saveStrs[0] || '0'),
      deadMoneyTrade: parseMoney(deadStrs[2] || '0'),
      capSavingsTrade: parseMoney(saveStrs[2] || '0'),
    });
  }

  const deadTables = [...html.matchAll(/<table class="salary-cap-table non-active"[\s\S]*?<\/table>/gi)];
  const deadMoneyPlayers = [];
  if (deadTables[0]) {
    const dtBody = deadTables[0][0].match(/<tbody>([\s\S]*?)<\/tbody>/i)?.[1] || '';
    const dRows = [...dtBody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
    for (const r of dRows) {
      const tds = [...r[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => stripTags(m[1]));
      if (tds.length < 2) continue;
      const name = tds[0];
      const capNum = parseMoney(tds[tds.length - 1]);
      if (!name || !capNum) continue;
      deadMoneyPlayers.push({
        name,
        capNumber: capNum,
      });
    }
  }

  return setCached(cacheKey, {
    league: 'NFL',
    season: '2026',
    salaryCap: NFL_SALARY_CAP,
    source: 'OverTheCap NFL Cap Data',
    team: {
      ...matched,
      offenseCap,
      defenseCap,
      specialCap,
    },
    activePlayers,
    deadMoneyPlayers,
  });
}

/* ==================== NBA (BASKETBALL-REFERENCE / SPOTRAC-STYLE) ==================== */
const NBA_SALARY_CAP = 166000000;
const NBA_LUXURY_TAX = 201700000;
const NBA_FIRST_APRON = 209600000;
const NBA_SECOND_APRON = 222500000;

const NBA_ESPN_TO_BBR = {
  BKN: 'BRK',
  CHA: 'CHO',
  PHX: 'PHO',
  GS: 'GSW',
  NO: 'NOP',
  NY: 'NYK',
  SA: 'SAS',
  UTAH: 'UTA',
  WSH: 'WAS',
};
const NBA_BBR_TO_ESPN = Object.fromEntries(
  Object.entries(NBA_ESPN_TO_BBR).map(([k, v]) => [v, k])
);

function normalizeBbrNbaAbbr(raw) {
  const u = String(raw || '').toUpperCase().replace(/[^A-Z]/g, '');
  return NBA_ESPN_TO_BBR[u] || u;
}

async function getNbaTeamsOverview() {
  const cacheKey = 'nba:teams';
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText('https://www.basketball-reference.com/contracts/');
  const tbl = html.match(/<table[^>]*id="team_summary"[\s\S]*?<\/table>/i)?.[0] || '';
  const thead = tbl.match(/<thead>([\s\S]*?)<\/thead>/i)?.[1] || '';
  const hdrRows = [...thead.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
  const lastHdr = hdrRows[hdrRows.length - 1]?.[1] || '';
  const hdrCells = [...lastHdr.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => stripTags(m[1]));
  const years = hdrCells.slice(2, 8).filter(Boolean);

  const tbody = tbl.match(/<tbody[^>]*>([\s\S]*?)(?:<\/tbody>|<tfoot|<\/table>)/i)?.[1] || '';
  const rows = [...tbody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
  const teams = [];
  for (const r of rows) {
    const rowHtml = r[1];
    const bbrMatch = rowHtml.match(/href="\/contracts\/([A-Z]{3})\.html"/i);
    if (!bbrMatch) continue;
    const bbrAbbr = bbrMatch[1].toUpperCase();
    const espnAbbr = NBA_BBR_TO_ESPN[bbrAbbr] || bbrAbbr;
    const cells = [...rowHtml.matchAll(/<(?:th|td)[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)].map((m) =>
      stripTags(m[1])
    );
    if (cells.length < 4) continue;
    const salaries = cells.slice(2, 8).map(parseMoney);
    const currentPayroll = salaries[0] || 0;
    teams.push({
      abbr: espnAbbr,
      bbrAbbr,
      name: cells[1],
      currentPayroll,
      capSpace: NBA_SALARY_CAP - currentPayroll,
      taxSpace: NBA_LUXURY_TAX - currentPayroll,
      secondApronSpace: NBA_SECOND_APRON - currentPayroll,
      salaries,
    });
  }

  return setCached(cacheKey, {
    league: 'NBA',
    season: years[0] || '2026-27',
    years,
    salaryCap: NBA_SALARY_CAP,
    luxuryTax: NBA_LUXURY_TAX,
    firstApron: NBA_FIRST_APRON,
    secondApron: NBA_SECOND_APRON,
    source: 'Basketball-Reference NBA Contracts',
    teams,
  });
}

async function getNbaTeamSheet(rawAbbr) {
  const bbrAbbr = normalizeBbrNbaAbbr(rawAbbr);
  if (!/^[A-Z]{3}$/.test(bbrAbbr)) {
    throw new Error('Invalid NBA team abbreviation');
  }
  const cacheKey = `nba:team:${bbrAbbr}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText(`https://www.basketball-reference.com/contracts/${bbrAbbr}.html`);
  const overview = await getNbaTeamsOverview().catch(() => null);
  const ovTeam = overview?.teams?.find((t) => t.bbrAbbr === bbrAbbr);

  const tbl = html.match(/<table[^>]*id="contracts"[\s\S]*?<\/table>/i)?.[0] || '';
  const thead = tbl.match(/<thead>([\s\S]*?)<\/thead>/i)?.[1] || '';
  const hdrRows = [...thead.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
  const lastHdr = hdrRows[hdrRows.length - 1]?.[1] || '';
  const hdrCells = [...lastHdr.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => stripTags(m[1]));
  const years = hdrCells.slice(2, 8).filter((y) => /\d{4}-\d{2}/.test(y));

  const tbody = tbl.match(/<tbody[^>]*>([\s\S]*?)(?:<\/tbody>|<tfoot|<\/table>)/i)?.[1] || '';
  const rows = [...tbody.matchAll(/<tr([^>]*)>([\s\S]*?)<\/tr>/gi)];
  const players = [];
  for (const r of rows) {
    if (r[1].includes('thead')) continue;
    const cells = [...r[2].matchAll(/<(?:th|td)([^>]*)>([\s\S]*?)<\/(?:th|td)>/gi)].map((m) => ({
      cls: m[1] || '',
      text: stripTags(m[2]),
    }));
    if (cells.length < 4) continue;
    const name = cells[0].text;
    if (!name || name === 'Team Totals') continue;
    const yearEntries = [];
    for (let i = 0; i < years.length; i++) {
      const c = cells[2 + i];
      if (!c) {
        yearEntries.push({ amount: 0, option: '' });
        continue;
      }
      let option = '';
      if (c.cls.includes('salary-pl')) option = 'PO';
      else if (c.cls.includes('salary-tm')) option = 'TO';
      else if (c.cls.includes('salary-et')) option = 'ETO';
      else if (c.cls.includes('salary-ng')) option = 'NG';
      yearEntries.push({ amount: parseMoney(c.text), option });
    }
    const guaranteed = parseMoney(cells[cells.length - 1]?.text || '0');
    const signedUsing = cells.length >= 10 ? cells[8]?.text || '' : '';
    players.push({
      name,
      age: parseInt(cells[1]?.text || '', 10) || null,
      capHit: yearEntries[0]?.amount || 0,
      yearEntries,
      signedUsing,
      guaranteed,
    });
  }

  const totalPayroll =
    ovTeam?.currentPayroll || players.reduce((sum, p) => sum + (p.capHit || 0), 0);

  return setCached(cacheKey, {
    league: 'NBA',
    season: years[0] || '2026-27',
    years,
    salaryCap: NBA_SALARY_CAP,
    luxuryTax: NBA_LUXURY_TAX,
    firstApron: NBA_FIRST_APRON,
    secondApron: NBA_SECOND_APRON,
    source: 'Basketball-Reference NBA Contracts',
    team: {
      abbr: ovTeam?.abbr || NBA_BBR_TO_ESPN[bbrAbbr] || bbrAbbr,
      bbrAbbr,
      name: ovTeam?.name || bbrAbbr,
      currentPayroll: totalPayroll,
      capSpace: NBA_SALARY_CAP - totalPayroll,
      taxSpace: NBA_LUXURY_TAX - totalPayroll,
      firstApronSpace: NBA_FIRST_APRON - totalPayroll,
      secondApronSpace: NBA_SECOND_APRON - totalPayroll,
    },
    players,
  });
}

/* ==================== MLB (BASEBALL-REFERENCE PAYROLL + MLB STATS 40-MAN) ==================== */
const MLB_CBT_THRESHOLD = 244000000;
const MLB_ABBR_TO_ID = {
  ARI: 109, ATL: 144, ATH: 133, OAK: 133, BAL: 110, BOS: 111, CHC: 112,
  CHW: 145, CWS: 145, CIN: 113, CLE: 114, COL: 115, DET: 116, HOU: 117,
  KCR: 118, KC: 118, LAA: 108, LAD: 119, MIA: 146, MIL: 158, MIN: 142,
  NYM: 121, NYY: 147, PHI: 143, PIT: 134, SDP: 135, SD: 135, SEA: 136,
  SFG: 137, SF: 137, STL: 138, TBR: 139, TB: 139, TEX: 140, TOR: 141,
  WSN: 120, WSH: 120,
};
const MLB_BBR_TO_ESPN = {
  CHW: 'CWS',
  KCR: 'KC',
  SDP: 'SD',
  SFG: 'SF',
  TBR: 'TB',
  WSN: 'WSH',
};

async function getMlbTeamsOverview() {
  const cacheKey = 'mlb:teams';
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const html = await fetchUpstreamText('https://www.baseball-reference.com/leagues/majors/2026-misc.shtml');
  const tbl = html.match(/<table[^>]*id="teams_miscellaneous"[\s\S]*?<\/table>/i)?.[0] || '';
  const tbody = tbl.match(/<tbody[^>]*>([\s\S]*?)(?:<\/tbody>|<tfoot|<\/table>)/i)?.[1] || '';
  const rows = [...tbody.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];

  const teams = [];
  for (const r of rows) {
    const rowHtml = r[1];
    const hrefMatch = rowHtml.match(/href="\/teams\/([A-Z]{3})\/\d{4}\.shtml"/i);
    if (!hrefMatch) continue;
    const bbrAbbr = hrefMatch[1].toUpperCase();
    const abbr = MLB_BBR_TO_ESPN[bbrAbbr] || bbrAbbr;
    const getStat = (statName) => {
      const re = new RegExp(`data-stat="${statName}"[^>]*>([\\s\\S]*?)<\\/(?:td|th)>`, 'i');
      return stripTags(rowHtml.match(re)?.[1] || '');
    };
    const name = getStat('team_name');
    const payroll = parseMoney(getStat('payroll'));
    const attendance = parseInt(getStat('attendance').replace(/[^0-9]/g, ''), 10) || 0;
    const batAge = parseFloat(getStat('age_bat')) || null;
    const pitAge = parseFloat(getStat('age_pit')) || null;
    const allStars = parseInt(getStat('team_allstars'), 10) || 0;
    const stadium = getStat('stadium');
    teams.push({
      abbr,
      bbrAbbr,
      name,
      payroll,
      cbtSpace: MLB_CBT_THRESHOLD - payroll,
      stadium,
      attendance,
      batAge,
      pitAge,
      allStars,
    });
  }

  return setCached(cacheKey, {
    league: 'MLB',
    season: '2026',
    cbtThreshold: MLB_CBT_THRESHOLD,
    source: 'Baseball-Reference 2026 Payroll & MLB Stats API',
    teams,
  });
}

async function getMlbTeamSheet(rawAbbr) {
  const abbr = String(rawAbbr || '').toUpperCase().replace(/[^A-Z]/g, '');
  const overview = await getMlbTeamsOverview();
  const teamInfo =
    overview.teams.find((t) => t.abbr === abbr || t.bbrAbbr === abbr) || overview.teams[0];
  if (!teamInfo) throw new Error('MLB team not found');

  const cacheKey = `mlb:team:${teamInfo.abbr}`;
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const mlbId = MLB_ABBR_TO_ID[teamInfo.abbr] || MLB_ABBR_TO_ID[teamInfo.bbrAbbr];
  let rosterPlayers = [];
  if (mlbId) {
    const rawJson = await fetchUpstreamText(
      `https://statsapi.mlb.com/api/v1/teams/${mlbId}/roster?rosterType=40Man&hydrate=person`
    );
    const parsed = JSON.parse(rawJson);
    const currentYr = 2026;
    rosterPlayers = (parsed.roster || []).map((item) => {
      const person = item.person || {};
      const debutYear = person.mlbDebutDate ? parseInt(String(person.mlbDebutDate).slice(0, 4), 10) : null;
      const serviceYrs = debutYear ? Math.max(0, currentYr - debutYear) : 0;
      let contractTier = 'Pre-Arb';
      if (serviceYrs >= 6) contractTier = 'Veteran / FA Eligible';
      else if (serviceYrs >= 3) contractTier = 'Arbitration Eligible';

      return {
        mlbId: person.id,
        jersey: item.jerseyNumber || person.primaryNumber || '',
        name: person.fullName || 'Unknown',
        pos: item.position?.abbreviation || person.primaryPosition?.abbreviation || '',
        age: person.currentAge || null,
        status: item.status?.description || 'Active',
        debutYear: debutYear || 'Rookie',
        serviceYrs,
        contractTier,
      };
    });
  }

  return setCached(cacheKey, {
    league: 'MLB',
    season: '2026',
    cbtThreshold: MLB_CBT_THRESHOLD,
    source: 'Baseball-Reference 2026 Payroll & MLB Stats API',
    team: teamInfo,
    rosterPlayers,
  });
}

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
