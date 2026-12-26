/* ============ MLB The Show Tracker — app logic ============ */

// 玩家清單：從比賽資料動態算出（元老三人固定排前面，之後照字母序），支援未來加入新玩家
let PLAYERS = [];
const LEGACY_ORDER = ['Scott', 'Alvin', 'Vincent'];
function computePlayers() {
  const inGames = [];
  DATA.games.forEach(g => g.sides.forEach(s => { if (!inGames.includes(s.player)) inGames.push(s.player); }));
  const legacy = LEGACY_ORDER.filter(p => inGames.includes(p));
  const rest = inGames.filter(p => !legacy.includes(p)).sort((a, b) => a.localeCompare(b));
  PLAYERS = [...legacy, ...rest];
}

// 玩家代表色：元老三人沿用原色，新玩家依序從備用色盤取
const PLAYER_BASE_COLORS = { Scott: '#4f8ef7', Alvin: '#f5a524', Vincent: '#34d399' };
const EXTRA_COLORS = ['#e0454f', '#9b6fc4', '#3bb0c4', '#f4b023', '#fd824a', '#8fd46f', '#d44a9b', '#aab4c0'];
function playerColor(p) {
  if (PLAYER_BASE_COLORS[p]) return PLAYER_BASE_COLORS[p];
  const extras = PLAYERS.filter(x => !PLAYER_BASE_COLORS[x]);
  const i = extras.indexOf(p);
  return EXTRA_COLORS[(i >= 0 ? i : 0) % EXTRA_COLORS.length];
}

// 運動切換：同一個聯盟、兩種運動（mlb / nba2k），所有頁面都只看當前運動的比賽
let SPORT = localStorage.getItem('esl-sport') || 'mlb';
function applySportFilter() {
  DATA.games = (DATA.allGames || []).filter(g => (g.sport || 'mlb') === SPORT);
  computePlayers();
}
function setSport(s) {
  if (s === SPORT) return;
  SPORT = s;
  localStorage.setItem('esl-sport', s);
  gamesQuery = '';                       // 舊運動的搜尋條件套到新運動沒意義
  applySportFilter();
  // 單場詳情屬於某一場比賽，換運動後留在原頁沒意義 → 回總覽（hashchange 會觸發 render）
  if ((location.hash || '').startsWith('#/game/')) { location.hash = '#/'; return; }
  render();
}

// 頂列切換器的選取狀態（DOM 在 index.html，不隨頁面重繪）
function syncSportSeg() {
  document.querySelectorAll('.sport-seg button').forEach(b =>
    b.setAttribute('aria-selected', String(b.id === 'seg-' + SPORT)));
}

const MLB_IDS = {"Aaron Judge":592450,"Adolis García":666969,"Adrian Morejon":670970,"Agustín Ramírez":682663,"Alec Bohm":664761,"Alex Bregman":608324,"Alex Freeland":690976,"Andy Pages":681624,"Angel Martinez":682657,"Anthony Bender":669622,"Austin Riley":663586,"Austin Wells":669224,"Ben Williamson":810938,"Blake Treinen":595014,"Bo Naylor":666310,"Brad Keller":641745,"Brandon Marsh":669016,"Brandon Nimmo":607043,"Brayan Rocchio":677587,"Bryce Eldridge":805811,"Bryce Harper":547180,"Bryson Stott":681082,"Caleb Durbin":702332,"Carlos Narváez":665966,"Carson Kelly":608348,"Carson Williams":700246,"Ceddanne Rafaela":678882,"Cedric Mullins":656775,"Chandler Simpson":802415,"Chase DeLauter":800050,"Chris Martin":455119,"Chris Sale":519242,"Christopher Morel":666624,"Cody Bellinger":641355,"Colt Keith":690993,"Connor Norby":681393,"Corey Seager":608369,"Cristopher Sánchez":650911,"Daniel Palencia":694037,"Daniel Schneemann":682177,"Danny Jansen":643376,"Dansby Swanson":621020,"David Fry":681807,"Dillon Dingler":693307,"Dominic Smith":642086,"Drake Baldwin":686948,"Drew Rasmussen":656876,"Erik Sabrowski":681870,"Eury Pérez":691587,"Evan Carter":694497,"Fernando Tatis Jr.":665487,"Freddie Freeman":518692,"Freddy Fermin":666023,"Gabriel Arias":672356,"Garrett Crochet":676979,"Garrett Whitlock":676477,"Giancarlo Stanton":519317,"Gleyber Torres":650402,"Graham Pauley":688363,"Griffin Conine":665052,"Harrison Bader":664056,"Heliot Ramos":671218,"Ian Happ":664023,"Ian Seymour":693855,"J.T. Realmuto":592663,"Jackson Merrill":701538,"Jacob Latz":656641,"Jacob deGrom":594798,"Jake Burger":669394,"Jake Cronenworth":630105,"Jakob Marsee":805300,"Jalen Beeks":656222,"Jarren Duran":680776,"Javier Báez":595879,"Jazz Chisholm Jr.":665862,"Jeremiah Estrada":669093,"Joc Pederson":592626,"Jonathan Aranda":666018,"Jonny DeLuca":676356,"Josh Jung":673962,"Josh Smith":669701,"José Alvarado":621237,"José Caballero":676609,"José Ramírez":608070,"Jung Hoo Lee":808982,"Junior Caminero":691406,"Justin Crawford":702222,"Kerry Carpenter":681481,"Kevin McGonigle":805808,"Kyle Schwarber":656941,"Kyle Tucker":663656,"Logan Webb":657277,"Luis Arraez":650333,"Manny Machado":592518,"Marcelo Mayer":691785,"Matt Chapman":656305,"Matt Olson":621566,"Matthew Boyd":571510,"Mauricio Dubón":643289,"Max Fried":608331,"Max Muncy":571970,"Michael Busch":683737,"Michael Conforto":624424,"Michael Harris II":671739,"Miguel Andujar":609280,"Mike Yastrzemski":573262,"Moisés Ballesteros":694208,"Mookie Betts":605141,"Nick Fortes":663743,"Nick Pivetta":601713,"Nico Hoerner":663538,"Otto Lopez":672640,"Owen Caissie":683357,"Ozzie Albies":645277,"Parker Meadows":678009,"Patrick Bailey":672275,"Paul Goldschmidt":502671,"Pete Crow-Armstrong":691718,"Phil Maton":664208,"Rafael Devers":646240,"Raisel Iglesias":628452,"Ramón Laureano":657656,"Rhys Hoskins":656555,"Riley Greene":682985,"Roman Anthony":701350,"Ronald Acuña Jr.":660670,"Ryan Borucki":621366,"Ryan McMahon":641857,"Sam Haggerty":664059,"Shawn Armstrong":542888,"Shohei Ohtani":660271,"Spencer Torkelson":679529,"Steven Kwan":680757,"Tanner Bibee":676440,"Tarik Skubal":669373,"Teoscar Hernández":606192,"Trea Turner":607208,"Trent Grisham":663757,"Trevor Story":596115,"Ty France":664034,"Tyler Kinley":641755,"Will Smith":669257,"Willson Contreras":575929,"Willy Adames":642715,"Wilyer Abreu":677800,"Wyatt Langford":694671,"Xander Bogaerts":593428,"Xavier Edwards":669364,"Yandy Díaz":650490,"Yoshinobu Yamamoto":808967};

function mlbUrl(name) {
  const id = MLB_IDS[name];
  if (!id) return null;
  const slug = name.toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/ /g, '-')
    .replace(/[^a-z0-9.\-]/g, '');
  return `https://www.mlb.com/player/${slug}-${id}`;
}

// 球隊代表色（在深色背景上看得清楚的版本）
const TEAM_COLORS = {
  'Phillies': '#ef3340', 'Yankees': '#6b8fd4', 'Dodgers': '#3b6fd4',
  'Mets': '#ff8c2b', 'Braves': '#d4264a', 'Red Sox': '#e0454f',
  'Cubs': '#4f86d6', 'Cardinals': '#e0454f', 'Giants': '#fd824a',
  'Padres': '#c8a24a', 'Astros': '#f4823a', 'Rangers': '#4f86d6',
  'Blue Jays': '#3b8fd4', 'Orioles': '#f4823a', 'Rays': '#3bb0c4',
  'Mariners': '#3bb08f', 'Angels': '#e0454f', 'Athletics': '#3b9f6f',
  'Tigers': '#5b8fd4', 'Twins': '#4f86d6', 'Guardians': '#e0454f',
  'White Sox': '#aab4c0', 'Royals': '#4f86d6', 'Brewers': '#c8a24a',
  'Reds': '#e0454f', 'Pirates': '#f4b023', 'Marlins': '#3bb0c4',
  'Nationals': '#e0454f', 'Rockies': '#9b6fc4', 'Diamondbacks': '#d44a5a',
  // NBA 2K 隊色（同一張表共用，隊名與 MLB 無撞名）
  'Knicks': '#f58426', 'Spurs': '#c4ced4', 'Lakers': '#fdb927', 'Celtics': '#3d9f6f', 'Warriors': '#f5b31c',
  'Bulls': '#ce1141', 'Heat': '#98002e', 'Nets': '#aab4c0', 'Suns': '#e56020', 'Mavericks': '#4f86d6',
  'Bucks': '#3d9f6f', 'Nuggets': '#fec524', '76ers': '#4f86d6', 'Clippers': '#e0454f', 'Raptors': '#ce1141',
  'Grizzlies': '#5d76a9', 'Pelicans': '#c8a24a', 'Kings': '#9b6fc4', 'Trail Blazers': '#e03a3e', 'Thunder': '#f4823a',
  'Timberwolves': '#3bb0c4', 'Cavaliers': '#a5375c', 'Hawks': '#e03a3e', 'Hornets': '#00a8c8', 'Magic': '#4f86d6',
  'Pistons': '#c8102e', 'Pacers': '#fdbb30', 'Jazz': '#3d9f6f', 'Wizards': '#e0454f', 'Rockets': '#ce1141'
};
const teamColor = (t) => TEAM_COLORS[t] || '#4f8ef7';

let DATA = { games: [] };

/* ---------- helpers ---------- */
const $ = (sel, el = document) => el.querySelector(sel);
const app = () => document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const avg = (h, ab) => ab > 0 ? (h / ab).toFixed(3).replace(/^0/, '') : '.000';

// 投球局數運算（7.1 = 7又1/3局）
const ipToOuts = (ip) => { const [w, f] = String(ip).split('.'); return (+w) * 3 + (+(f || 0)); };
const outsToIp = (o) => `${Math.floor(o / 3)}.${o % 3}`;
const era = (er, outs) => outs > 0 ? (er * 27 / outs).toFixed(2) : '0.00';

const sideOf = (g, player) => g.sides.find(s => s.player === player);
const fmtDate = (d) => { const [y, m, day] = d.split('-'); return `${y} / ${m} / ${day}`; };

/* ---------- aggregations ---------- */
function headToHead() {
  const base = DATA.baseline?.wins || {};
  const wins = {};
  PLAYERS.forEach(p => wins[p] = base[p] || 0);
  DATA.games.forEach(g => { if (wins[g.winner] != null) wins[g.winner]++; });
  const total = (DATA.baseline?.games || 0) + DATA.games.length;
  return { wins, total };
}

function recentForm(player, n = 5) {
  return DATA.games.slice(0, n).map(g => g.winner === player ? 'w' : 'l');
}

// 每位玩家的累積數據（只計有逐場數據的比賽）
function playerTotals() {
  const t = {};
  PLAYERS.forEach(p => t[p] = { h: 0, ab: 0, hr: 0, rbi: 0, so: 0, runs: 0, ra: 0, games: 0, er: 0, outs: 0 });
  DATA.games.forEach(g => g.sides.forEach(s => {
    const x = t[s.player]; if (!x) return;
    x.games++; x.runs += s.runs;
    x.ra += g.sides.find(o => o !== s)?.runs ?? 0;      // 失分＝對手得分
    s.batting.forEach(b => { x.h += b.h || 0; x.ab += b.ab || 0; x.hr += b.hr || 0; x.rbi += b.rbi || 0; });
    s.pitching.forEach(p => { x.so += p.so || 0; x.er += p.er || 0; x.outs += ipToOuts(p.ip); });
  }));
  return t;
}

// 隊伍戰績：依「玩家 + 隊伍」分開計算，Scott 的洋基 ≠ Alvin 的洋基
function teamRecordsByPlayer() {
  const rec = {};
  DATA.games.forEach(g => g.sides.forEach(s => {
    const opp = g.sides.find(o => o !== s);
    const key = s.player + '|' + s.team;
    const r = rec[key] || (rec[key] = { player: s.player, team: s.team, gp: 0, w: 0, l: 0, rs: 0, ra: 0 });
    r.gp++; r.rs += s.runs; r.ra += opp.runs;
    if (g.winner === s.player) r.w++; else r.l++;
  }));
  const byPlayer = {};
  PLAYERS.forEach(p => byPlayer[p] = []);
  Object.values(rec).forEach(r => (byPlayer[r.player] = byPlayer[r.player] || []).push(r));
  Object.values(byPlayer).forEach(arr => arr.sort((a, b) => (b.w / b.gp) - (a.w / a.gp) || b.gp - a.gp));
  return byPlayer;
}

// 球員打擊：依「玩家 + 球員」分開
function battingByOwner() {
  const m = {};
  DATA.games.forEach(g => g.sides.forEach(s => s.batting.forEach(b => {
    const key = s.player + '|' + b.name;
    const p = m[key] || (m[key] = { owner: s.player, name: b.name, team: s.team, g: 0, ab: 0, r: 0, h: 0, rbi: 0, bb: 0, so: 0, hr: 0 });
    p.team = s.team;
    p.g++; p.ab += b.ab || 0; p.r += b.r || 0; p.h += b.h || 0;
    p.rbi += b.rbi || 0; p.bb += b.bb || 0; p.so += b.so || 0; p.hr += b.hr || 0;
  })));
  const byOwner = {};
  PLAYERS.forEach(p => byOwner[p] = []);
  Object.values(m).forEach(p => (byOwner[p.owner] = byOwner[p.owner] || []).push(p));
  Object.values(byOwner).forEach(arr => arr.sort((a, b) => {
    const avgA = a.ab > 0 ? a.h / a.ab : 0, avgB = b.ab > 0 ? b.h / b.ab : 0;
    return avgB - avgA || b.h - a.h || b.rbi - a.rbi;
  }));
  return byOwner;
}

// 球員投球：依「玩家 + 球員」分開
function pitchingByOwner() {
  const m = {};
  DATA.games.forEach(g => g.sides.forEach(s => s.pitching.forEach(p => {
    const key = s.player + '|' + p.name;
    const x = m[key] || (m[key] = { owner: s.player, name: p.name, g: 0, outs: 0, w: 0, l: 0, h: 0, r: 0, er: 0, bb: 0, so: 0 });
    x.g++; x.outs += ipToOuts(p.ip); x.h += p.h || 0; x.r += p.r || 0;
    x.er += p.er || 0; x.bb += p.bb || 0; x.so += p.so || 0;
    if (p.decision === 'W') x.w++; if (p.decision === 'L') x.l++;
  })));
  const byOwner = {};
  PLAYERS.forEach(p => byOwner[p] = []);
  Object.values(m).forEach(p => (byOwner[p.owner] = byOwner[p.owner] || []).push(p));
  Object.values(byOwner).forEach(arr => arr.sort((a, b) => b.so - a.so || a.er - b.er));
  return byOwner;
}

/* ---------- views ---------- */
function standingsCard() {
  const { wins } = headToHead();
  const losses = {}, rs = {}, ra = {}, homeW = {}, homeL = {}, awayW = {}, awayL = {};
  PLAYERS.forEach(p => {
    losses[p] = DATA.baseline?.losses?.[p] || 0;
    rs[p] = 0; ra[p] = 0; homeW[p] = 0; homeL[p] = 0; awayW[p] = 0; awayL[p] = 0;
  });
  DATA.games.forEach(g => {
    g.sides.forEach(s => {
      const p = s.player;
      if (!(p in rs)) return;
      if (g.winner !== p) losses[p]++;
      rs[p] += s.runs;
      ra[p] += g.sides.find(x => x.player !== p)?.runs || 0;
      const won = g.winner === p;
      if (s.homeAway === 'home') { won ? homeW[p]++ : homeL[p]++; }
      else { won ? awayW[p]++ : awayL[p]++; }
    });
  });

  const rows = PLAYERS.map(p => {
    const w = wins[p], l = losses[p];
    const pct = (w + l) > 0 ? w / (w + l) : null;
    return { p, w, l, pct };
  }).sort((a, b) => (b.pct ?? -1) - (a.pct ?? -1) || b.w - a.w || a.l - b.l);

  const leader = rows[0];
  const gbStr = (r) => {
    if (r.p === leader.p) return '-';
    const d = ((leader.w - r.w) + (r.l - leader.l)) / 2;
    return d <= 0 ? '-' : d % 1 === 0 ? String(d) : d.toFixed(1);
  };
  const streakStr = (p) => {
    let count = 0, type = null;
    for (const g of DATA.games) {
      if (!g.sides.some(s => s.player === p)) continue;
      const won = g.winner === p;
      if (type === null) { type = won; count = 1; }
      else if (won === type) count++;
      else break;
    }
    return count > 0 ? (type ? 'W' : 'L') + count : '-';
  };

  const fmtPct = (v) => v == null ? '-' : v.toFixed(3).replace(/^0/, '');
  const fmtDiff = (p) => { const d = rs[p] - ra[p]; return d > 0 ? `+${d}` : String(d); };
  const diffCls = (p) => { const d = rs[p] - ra[p]; return d > 0 ? 'diff-pos' : d < 0 ? 'diff-neg' : ''; };
  const recStr = (w, l) => (w + l) > 0 ? `${w}-${l}` : '-';

  return `<div class="card standings-card">
    <div class="standings-scroll">
    <table class="standings-tbl">
      <thead><tr>
        <th class="sl">玩家</th>
        <th>W</th><th>L</th><th>PCT</th><th>GB</th><th>STRK</th>
        <th>${SPORT === 'nba2k' ? 'PF' : 'RS'}</th><th>${SPORT === 'nba2k' ? 'PA' : 'RA'}</th><th>DIFF</th><th>HOME</th><th>AWAY</th>
      </tr></thead>
      <tbody>
        ${rows.map(r => {
          const strk = streakStr(r.p);
          return `<tr>
          <td class="sl"><div class="pl-row"><span class="s-dot" style="background:${playerColor(r.p)}"></span>${esc(r.p)}</div></td>
          <td>${r.w}</td><td>${r.l}</td>
          <td class="mono">${fmtPct(r.pct)}</td>
          <td class="mono gb">${gbStr(r)}</td>
          <td class="mono strk ${strk.startsWith('W') ? 'strk-w' : strk.startsWith('L') ? 'strk-l' : ''}">${strk}</td>
          <td class="mono">${rs[r.p]}</td>
          <td class="mono">${ra[r.p]}</td>
          <td class="mono ${diffCls(r.p)}">${fmtDiff(r.p)}</td>
          <td class="mono rec">${recStr(homeW[r.p], homeL[r.p])}</td>
          <td class="mono rec">${recStr(awayW[r.p], awayL[r.p])}</td>
        </tr>`;}).join('')}
      </tbody>
    </table>
    </div>
  </div>`;
}

/* ---------- 戰報卡（近況洞察 + 賽程建議，純數據、不用 AI） ---------- */
const RECENT_N = 3;                              // 近況取每人最近 N 場
let lastReportPick = {};                          // 記住每人上一則，避免連按洗牌跳出同一句
const fmtAvg = (v) => v.toFixed(3).replace(/^0/, '');

// 某玩家最近 n 場（他有出賽的），DATA.games 為新到舊
function recentGamesOf(player, n = RECENT_N) {
  const out = [];
  for (const g of DATA.games) {
    if (g.sides.some(s => s.player === player)) { out.push(g); if (out.length >= n) break; }
  }
  return out;
}

// 某玩家近 n 場的彙總（打擊與投手數據分開累計）
function recentAgg(player, n = RECENT_N) {
  const gs = recentGamesOf(player, n);
  const a = { games: gs.length, hr: 0, ab: 0, h: 0, rbi: 0, bb: 0, batSo: 0,
              pso: 0, er: 0, outs: 0, ph: 0, pbb: 0, runs: 0, hrPerGame: [], wl: [] };
  gs.forEach(g => {
    const s = sideOf(g, player);
    let ghr = 0;
    s.batting.forEach(b => { a.ab += b.ab || 0; a.h += b.h || 0; a.rbi += b.rbi || 0; a.bb += b.bb || 0; a.batSo += b.so || 0; ghr += b.hr || 0; });
    a.hr += ghr; a.hrPerGame.push(ghr);
    s.pitching.forEach(p => { a.pso += p.so || 0; a.er += p.er || 0; a.outs += ipToOuts(p.ip); a.ph += p.h || 0; a.pbb += p.bb || 0; });
    a.runs += s.runs;
    a.wl.push(g.winner === player ? 'w' : 'l');   // 新到舊
  });
  a.avg = a.ab > 0 ? a.h / a.ab : 0;
  a.kRate = a.ab > 0 ? a.batSo / a.ab : 0;
  a.era = a.outs > 0 ? a.er * 27 / a.outs : null;
  a.whip = a.outs > 0 ? (a.ph + a.pbb) / (a.outs / 3) : null;
  a.soPerGame = a.games ? a.pso / a.games : 0;
  a.bbPerGame = a.games ? a.pbb / a.games : 0;
  return a;
}

// ---- 進階資料（戰報規則庫用） ----
// 生涯累積：勝場、全壘打、投手三振、救援、中繼、單場 MVP 次數
function careerStats() {
  const c = {};
  PLAYERS.forEach(p => c[p] = { wins: 0, games: 0, hr: 0, pso: 0, sv: 0, hld: 0, mvp: 0 });
  DATA.games.forEach(g => {
    if (c[g.winner]) c[g.winner].wins++;
    if (g.playerOfGame) {
      const owner = g.sides.find(s => s.team === g.playerOfGame.team)?.player;   // MVP 歸屬於該隊持有者
      if (owner && c[owner]) c[owner].mvp++;
    }
    g.sides.forEach(s => {
      const x = c[s.player]; if (!x) return; x.games++;
      s.batting.forEach(b => x.hr += b.hr || 0);
      s.pitching.forEach(p => { x.pso += p.so || 0; if (p.decision === 'SV') x.sv++; if (p.decision === 'HLD') x.hld++; });
    });
  });
  return c;
}

// 各玩家對每位對手的勝敗 + 目前連勝/連敗（新到舊取領先段）
function h2hAll() {
  const res = {};
  PLAYERS.forEach(p => { res[p] = {}; });
  PLAYERS.forEach(p => PLAYERS.forEach(o => {
    if (p === o) return;
    let w = 0, l = 0, streak = 0, type = null, done = false;
    for (const g of DATA.games) {
      if (!g.sides.some(s => s.player === p) || !g.sides.some(s => s.player === o)) continue;
      const r = g.winner === p ? 'w' : 'l';
      if (r === 'w') w++; else l++;
      if (!done) {
        if (type === null) { type = r; streak = 1; }
        else if (r === type) streak++;
        else done = true;
      }
    }
    res[p][o] = { w, l, streak, type };
  }));
  return res;
}

// 某玩家某場的戲劇性事件（用逐局得分推算）
function playerGameEvent(g, player) {
  const s = sideOf(g, player);
  const opp = g.sides.find(x => x !== s);
  const val = (v) => (v === 'X' || v == null) ? 0 : (+v || 0);
  const n = Math.max(s.innings.length, opp.innings.length);
  let cum = 0, oppCum = 0, maxDef = 0;
  for (let i = 0; i < n; i++) { cum += val(s.innings[i]); oppCum += val(opp.innings[i]); maxDef = Math.max(maxDef, oppCum - cum); }
  return {
    won: g.winner === player,
    margin: s.runs - opp.runs,
    shutout: opp.runs === 0 && s.runs > 0,
    extra: s.innings.length > 9,
    walkoff: g.winner === player && s.homeAway === 'home' && s.innings.length > 9,
    comeback: g.winner === player && maxDef >= 3,
    maxDef,
    bigInning: Math.max(0, ...s.innings.map(val)),
    multiHit: Math.max(0, ...s.batting.map(b => b.h || 0)),
    multiHR: Math.max(0, ...s.batting.map(b => b.hr || 0)),
    errors: s.errors,
    blowup: Math.max(0, ...s.pitching.map(p => p.er || 0)),
    opp: opp.player,
  };
}

// 整體連勝/連敗（跨全部比賽，新到舊）
function streakOf(player) {
  let streak = 0, type = null;
  for (const g of DATA.games) {
    if (!g.sides.some(s => s.player === player)) continue;
    const r = g.winner === player ? 'w' : 'l';
    if (type === null) { type = r; streak = 1; }
    else if (r === type) streak++;
    else break;
  }
  return { streak, type };
}

// 依勝率排名
function rankMap() {
  const wins = headToHead().wins;
  const gp = {}; PLAYERS.forEach(p => gp[p] = 0);
  DATA.games.forEach(g => g.sides.forEach(s => { if (gp[s.player] != null) gp[s.player]++; }));
  const arr = PLAYERS.map(p => ({ p, pct: gp[p] ? wins[p] / gp[p] : 0 })).sort((a, b) => b.pct - a.pct);
  const r = {}; arr.forEach((x, i) => r[x.p] = i + 1);
  return r;
}

// 產生某玩家所有觸發的戰報候選，依突出分數排序（cat 供橫向反重複用）
function insightCandidates(player, ctx) {
  const { aggs, career, h2h, teamRec, rank } = ctx;
  const a = aggs[player];
  if (a.games === 0) return [{ cat: 'neutral', html: '近期無出賽', score: 0, neutral: true }];
  const others = PLAYERS.map(p => aggs[p]);
  const isMax = (val, sel) => val === Math.max(...others.map(sel));
  const isMin = (val, sel) => val === Math.min(...others.map(sel));
  const cands = [];
  const push = (cat, html, score) => cands.push({ cat, html, score });
  const lastG = recentGamesOf(player, 1)[0];
  const ev = lastG ? playerGameEvent(lastG, player) : null;

  /* A 打擊 */
  let hrStreak = 0; for (const v of a.hrPerGame) { if (v >= 1) hrStreak++; else break; }
  if (hrStreak >= 2) push('bat-hr', `近 ${hrStreak} 場場場開轟，長打火力全開 🔥`, 92 + hrStreak);
  if (ev && ev.multiHR >= 2) push('bat-hr', `上場單場 ${ev.multiHR} 響炮，轟炸機`, 86);
  if (ev && ev.multiHit >= 3) push('bat-hit', `上場敲出 ${ev.multiHit} 支安打，猛打賞`, 72);
  if (a.rbi >= 6 && isMax(a.rbi, x => x.rbi)) push('bat-rbi', `近況 ${a.rbi} 分打點，清壘機器`, 70);
  if (a.ab >= 8) {
    if (a.avg < 0.230 && isMin(a.avg, x => x.ab >= 8 ? x.avg : Infinity)) push('bat-avg', `團隊打擊 ${fmtAvg(a.avg)}，該練打囉`, 66);
    else if (a.avg > 0.300 && isMax(a.avg, x => x.ab >= 8 ? x.avg : -1)) push('bat-avg', `團隊打擊 ${fmtAvg(a.avg)}，棒子發燙`, 64);
    if (a.kRate > 0.28 && isMax(a.kRate, x => x.ab >= 8 ? x.kRate : -1)) push('bat-k', `三振率 ${(a.kRate * 100).toFixed(0)}%，揮空有點多`, 58);
  }
  if (a.bb >= 4 && isMax(a.bb, x => x.bb)) push('bat-bb', `近況 ${a.bb} 次保送，選球一流`, 56);

  /* B 投手（只跟「有實際投球」的人比，避免沒投球的人 0 值汙染排名） */
  const pitched = x => x.outs > 0;
  if (a.outs > 0 && a.soPerGame >= 6 && isMax(a.soPerGame, x => pitched(x) ? x.soPerGame : -Infinity)) push('pit-k', `場均 ${a.soPerGame.toFixed(1)} 次三振，投球火燙`, 71);
  if (a.era != null && a.era < 3 && isMin(a.era, x => x.era ?? Infinity)) push('pit-era', `防禦率 ${a.era.toFixed(2)}，穩如泰山`, 69);
  if (a.whip != null && a.whip < 1.05 && isMin(a.whip, x => x.whip ?? Infinity)) push('pit-whip', `被上壘率 ${a.whip.toFixed(2)}，難越雷池`, 63);
  if (a.outs > 0 && a.bbPerGame < 1 && isMin(a.bbPerGame, x => pitched(x) ? x.bbPerGame : Infinity)) push('pit-bb', `場均不到 1 次四壞，控球精準`, 55);
  if (ev && ev.blowup >= 5) push('pit-bad', `上場被打 ${ev.blowup} 分自責，投手丘惡夢`, 60);
  if (career[player].sv >= 2) push('pit-sv', `累積 ${career[player].sv} 次關門成功`, 52);

  /* C 戲劇性（最近一場） */
  if (ev && ev.comeback) push('drama', `上場落後 ${ev.maxDef} 分後大逆轉，超狂`, 85);
  if (ev && ev.walkoff) push('drama', `上場延長賽再見勝出`, 80);
  else if (ev && ev.extra && ev.won) push('drama', `上場延長賽驚險帶走`, 74);
  if (ev && ev.shutout) push('drama', `上場完封對手，送出鴨蛋`, 78);
  if (ev && ev.won && ev.margin >= 7) push('drama', `上場海放對手 ${ev.margin} 分`, 72);
  if (ev && ev.bigInning >= 5) push('drama', `上場單一局灌進 ${ev.bigInning} 分`, 62);
  if (ev && ev.errors >= 3) push('drama-bad', `上場 ${ev.errors} 次失誤，手套漏風`, 59);

  /* D/E/F 關係・選隊・里程碑 */
  for (const o of PLAYERS) {
    if (o === player) continue;
    const rec = h2h[player][o];
    if (rec && rec.type === 'w' && rec.streak >= 3) push('h2h', `是 ${o} 的苦主，對戰 ${rec.streak} 連勝`, 76);
    else if (rec && rec.w >= 2 && rec.w === rec.l) push('h2h', `與 ${o} 交手 ${rec.w + rec.l} 場各半，難分高下`, 50);
  }
  (teamRec[player] || []).forEach(tr => {
    if (tr.gp >= 2 && tr.w === tr.gp) push('team', `用 ${tr.team} ${tr.gp} 戰全勝，勝利方程式`, 67);
    else if (tr.gp >= 2 && tr.w === 0) push('team', `用 ${tr.team} 老是輸，考慮換隊`, 57);
  });
  const st = streakOf(player);
  if (st.streak >= 3) push('streak', st.type === 'w' ? `${st.streak} 連勝，氣勢正旺` : `${st.streak} 連敗，需要止血`, 54 + st.streak);
  if (career[player].mvp >= 2) push('mvp', `已 ${career[player].mvp} 次獲選單場 MVP`, 48);
  if (rank[player] === 1 && career[player].games >= 3) push('rank', `目前戰績龍頭，聯盟之首`, 46);
  if (career[player].hr >= 20) push('milestone', `生涯累積轟破 ${Math.floor(career[player].hr / 10) * 10} 發`, 44);

  if (!cands.length) {
    const w = a.wl.filter(x => x === 'w').length;
    return [{ cat: 'neutral', html: `近 ${a.games} 場 ${w} 勝 ${a.games - w} 敗，打擊 ${fmtAvg(a.avg)}`, score: 0, neutral: true }];
  }
  cands.sort((x, y) => y.score - x.score);
  return cands;
}

// 賽程建議：挑目前場次最少的一對；平手時「距上次最久」優先
function scheduleSuggestion() {
  const pairs = [];
  for (let i = 0; i < PLAYERS.length; i++)
    for (let j = i + 1; j < PLAYERS.length; j++) pairs.push([PLAYERS[i], PLAYERS[j]]);
  const key = (x, y) => [x, y].sort().join('|');
  const NEVER = DATA.games.length + 1;   // 未打過的哨兵值（比任何真實 index 大，且有限，避免 Infinity-Infinity=NaN）
  const count = {}, lastIdx = {};
  pairs.forEach(([x, y]) => { count[key(x, y)] = 0; lastIdx[key(x, y)] = NEVER; });
  DATA.games.forEach((g, idx) => {
    if (g.sides.length !== 2) return;
    const k = key(g.sides[0].player, g.sides[1].player);
    if (count[k] == null) return;
    count[k]++;
    if (idx < lastIdx[k]) lastIdx[k] = idx;        // 新到舊：越小越近
  });
  // 場次少優先；平手時最近一次對戰越久遠（lastIdx 越大 / 未打過=Infinity）越優先
  const ranked = pairs.map(([x, y]) => ({ x, y, k: key(x, y), c: count[key(x, y)], last: lastIdx[key(x, y)] }))
    .sort((a, b) => a.c - b.c || b.last - a.last);
  return { best: ranked[0], pairs: pairs.map(([x, y]) => ({ x, y, c: count[key(x, y)], k: key(x, y) })) };
}

// 每人從候選裡加權隨機挑一則（分數越高越常出現），橫向反重複＋避免與上次相同
function pickInsights(candsBy) {
  const picked = {};
  const fam = c => (c.cat || '').split('-')[0];   // 大類：bat/pit/drama/h2h/team/streak…
  const weightedPick = (list) => {
    const total = list.reduce((s, c) => s + Math.max(c.score, 1), 0);
    let r = Math.random() * total;
    for (const c of list) { r -= Math.max(c.score, 1); if (r <= 0) return c; }
    return list[list.length - 1];
  };
  const usedFam = new Set();
  [...PLAYERS].sort((p1, p2) => (candsBy[p2][0]?.score || 0) - (candsBy[p1][0]?.score || 0)).forEach(p => {
    let pool = candsBy[p].filter(c => !usedFam.has(fam(c)));
    if (!pool.length) pool = candsBy[p];
    const real = pool.filter(c => !c.neutral);
    if (real.length) pool = real;
    if (pool.length > 1 && lastReportPick[p]) {                 // 避免連按跳出同一則
      const fresh = pool.filter(c => c.html !== lastReportPick[p]);
      if (fresh.length) pool = fresh;
    }
    const choice = pool.length ? weightedPick(pool) : candsBy[p][0];
    picked[p] = choice;
    lastReportPick[p] = choice.html;
    if (choice && !choice.neutral) usedFam.add(fam(choice));
  });
  return picked;
}

// 戰報卡外殼：兩種運動共用（洞察內容各自產生，賽程建議邏輯相同）
function renderReportCard(candsBy) {
  const picked = pickInsights(candsBy);

  const insights = PLAYERS.map(p => {
    const ins = picked[p];
    return `<div class="ri">
        <span class="dot" style="background:${playerColor(p)}"></span>
        <span class="txt"><span class="nm" style="color:${playerColor(p)}">${esc(p)}</span><span class="msg${ins.neutral ? ' neutral' : ''}">${ins.html}</span></span>
      </div>`;
  }).join('');

  const s = scheduleSuggestion();
  const bal = s.pairs.map(pr =>
    `<span class="${pr.k === s.best.k ? 'hl' : ''}">${pr.x[0]}-${pr.y[0]} ${pr.c}</span>`
  ).join(' · ');
  const evenNote = s.pairs.every(pr => pr.c === s.best.c)
    ? '大家場次已很平均，隨便打都行'
    : '打這場能拉平大家的場次';

  return `<div class="card report-card" id="report-card" onclick="shuffleReport()">
      <div class="report-head"><span class="t">戰報<span class="sub">近 ${RECENT_N} 場</span></span><span class="report-shuffle">↻ 換一則</span></div>
      <div class="report-insights">${insights}</div>
      <div class="report-div"></div>
      <div class="report-sched">
        <div class="sched-label">下一場建議</div>
        <div class="sched-match"><span class="nm" style="color:${playerColor(s.best.x)}">${esc(s.best.x)}</span><span class="vs">vs</span><span class="nm" style="color:${playerColor(s.best.y)}">${esc(s.best.y)}</span></div>
        <div class="sched-bal">目前場次　${bal}</div>
        <div class="sched-note">${evenNote}</div>
      </div>
    </div>`;
}

function reportCard() {
  const aggs = {};
  PLAYERS.forEach(p => aggs[p] = recentAgg(p));
  const ctx = { aggs, career: careerStats(), h2h: h2hAll(), teamRec: teamRecordsByPlayer(), rank: rankMap() };
  const candsBy = {};
  PLAYERS.forEach(p => candsBy[p] = insightCandidates(p, ctx));
  return renderReportCard(candsBy);
}

// 點戰報卡片：純前端重算，只換卡片那塊 DOM（不連網）
function shuffleReport() {
  const el = document.getElementById('report-card');
  if (el) el.outerHTML = SPORT === 'nba2k' ? nbaReportCard() : reportCard();
}

function viewHome() {
  if (!DATA.games.length) {
    return `<div class="empty">${SPORT === 'nba2k'
      ? '還沒有 NBA 2K 對戰紀錄，上傳「球隊比較」截圖就會出現在這。'
      : '還沒有任何對戰紀錄，貼 box score 給 Claude 就會出現在這。'}</div>`;
  }
  if (SPORT === 'nba2k') {
    return `
      ${nbaReportCard()}
      ${standingsCard()}
      ${nbaCompareCard()}
      <div class="section-title">近期對戰</div>
      ${DATA.games.slice(0, 4).map(gameCard).join('')}
    `;
  }
  return `
    ${reportCard()}
    ${standingsCard()}
    ${compareCard()}
    <div class="section-title">近期對戰</div>
    ${DATA.games.slice(0, 4).map(gameCard).join('')}
  `;
}

// 數據排行區塊：每項數據列出全員排行（名字＋長條＋數值），人數多也放得下
function lbBlocks(statDefs) {
  return statDefs.map(st => {
    const ranked = PLAYERS.map(p => ({ p, v: st.val(p) })).filter(r => r.v != null)
      .sort((a, b) => st.lowerBetter ? a.v - b.v : b.v - a.v);
    if (!ranked.length) return '';

    const fmt = (v) => st.fmt ? st.fmt(v) : (st.dp != null ? v.toFixed(st.dp) : v) + (st.suffix || '');
    const bestV = ranked[0].v;
    // 與第 1 名的差距，用跟數值同一種格式；越低越好的項目落後是「+」（失得更多）
    const gap = (v) => {
      const d = Math.abs(v - bestV);
      if (!d) return '';
      return (st.lowerBetter ? '+' : '−') + fmt(d);
    };

    const rows = ranked.map((r, i) => `
      <div class="lb-row${r.v === bestV ? ' lead' : ''}">
        <span class="lb-rank mono">${i + 1}</span>
        <span class="lb-name" style="color:${playerColor(r.p)}">${esc(r.p)}</span>
        <span class="lb-gap mono">${r.v === bestV
          ? `<span class="lb-badge">${st.lowerBetter ? '最低' : '領先'}</span>`
          : gap(r.v)}</span>
        <span class="lb-val mono">${fmt(r.v)}</span>
      </div>`).join('');

    return `<div class="lb-stat">
        <div class="lb-lab">${st.lab}${st.lowerBetter ? '（越低越好）' : ''}</div>
        ${rows}
      </div>`;
  }).join('');
}

// 數據對比卡：累積／場均用卡片頂部的切換鈕換，一次只顯示一組
let compareMode = 'total';   // 'total' | 'avg'

function renderCompareCard(totalStats, avgStats) {
  const seg = (mode, label) =>
    `<button type="button" role="tab" aria-selected="${compareMode === mode}"
             onclick="setCompareMode('${mode}')">${label}</button>`;
  return `<div class="card compare" id="compare-card">
      <div class="cmp-head">
        <span class="cmp-title">數據對比</span>
        <div class="cmp-seg" role="tablist" aria-label="切換累積或場均數據">
          ${seg('total', '累積')}${seg('avg', '場均')}
        </div>
      </div>
      ${lbBlocks(compareMode === 'avg' ? avgStats : totalStats)}
    </div>`;
}

// 只換卡片那塊 DOM，避免整頁重繪讓捲動位置跳掉
function setCompareMode(m) {
  if (m === compareMode) return;
  compareMode = m;
  const el = document.getElementById('compare-card');
  if (el) el.outerHTML = SPORT === 'nba2k' ? nbaCompareCard() : compareCard();
}

function compareCard() {
  const t = playerTotals();
  const per = (k) => (p) => t[p].games ? t[p][k] / t[p].games : null;

  return renderCompareCard([
    { lab: '安打', val: p => t[p].h },
    { lab: '全壘打', val: p => t[p].hr },
    { lab: '打點', val: p => t[p].rbi },
    { lab: '三振（投手）', val: p => t[p].so },
  ], [
    { lab: '打擊率', val: p => t[p].ab ? t[p].h / t[p].ab : null, fmt: v => v.toFixed(3).replace(/^0/, '') },
    { lab: '場均得分', val: per('runs'), dp: 1 },
    { lab: '場均失分', val: per('ra'), dp: 1, lowerBetter: true },
    { lab: '場均全壘打', val: per('hr'), dp: 1 },
    { lab: '場均三振（投手）', val: per('so'), dp: 1 },
    { lab: '團隊 ERA', val: p => t[p].outs > 0 ? t[p].er * 27 / t[p].outs : null, dp: 2, lowerBetter: true },
  ]);
}

/* ---------- NBA 2K ---------- */
// 每位玩家的 NBA 累積數據（從 game_sides.stats 彙總）
function nbaTotals() {
  const t = {};
  PLAYERS.forEach(p => t[p] = { games: 0, pts: 0, pa: 0, ast: 0, reb: 0, stl: 0, blk: 0, fgm: 0, fga: 0, tpm: 0, tpa: 0, to: 0 });
  DATA.games.forEach(g => g.sides.forEach(s => {
    const x = t[s.player]; if (!x) return;
    const st = s.stats || {};
    x.games++; x.pts += s.runs;
    x.pa += g.sides.find(o => o !== s)?.runs ?? 0;      // 失分＝對手得分
    x.ast += st.ast || 0; x.reb += (st.oreb || 0) + (st.dreb || 0);
    x.stl += st.stl || 0; x.blk += st.blk || 0;
    x.fgm += st.fgm || 0; x.fga += st.fga || 0; x.tpm += st.tpm || 0; x.tpa += st.tpa || 0;
    x.to += st.to || 0;
  }));
  return t;
}

function nbaCompareCard() {
  const t = nbaTotals();
  const per = (k) => (p) => t[p].games ? t[p][k] / t[p].games : null;
  const pctOf = (m, a) => (p) => t[p][a] > 0 ? t[p][m] / t[p][a] * 100 : null;

  return renderCompareCard([
    { lab: '得分', val: p => t[p].pts },
    { lab: '助攻', val: p => t[p].ast },
    { lab: '籃板', val: p => t[p].reb },
    { lab: '抄截', val: p => t[p].stl },
  ], [
    { lab: '投籃命中率', val: pctOf('fgm', 'fga'), dp: 1, suffix: '%' },
    { lab: '三分命中率', val: pctOf('tpm', 'tpa'), dp: 1, suffix: '%' },
    { lab: '場均得分', val: per('pts'), dp: 1 },
    { lab: '場均失分', val: per('pa'), dp: 1, lowerBetter: true },
    { lab: '場均助攻', val: per('ast'), dp: 1 },
    { lab: '場均籃板', val: per('reb'), dp: 1 },
    { lab: '場均失誤', val: per('to'), dp: 1, lowerBetter: true },
  ]);
}

// 某玩家近 n 場的籃球彙總
function nbaRecentAgg(player, n = RECENT_N) {
  const gs = recentGamesOf(player, n);
  const a = { games: gs.length, pts: 0, ast: 0, reb: 0, stl: 0, blk: 0, to: 0,
              fgm: 0, fga: 0, tpm: 0, tpa: 0, dunks: 0, wl: [], margins: [] };
  gs.forEach(g => {
    const s = sideOf(g, player);
    const opp = g.sides.find(x => x !== s);
    const st = s.stats || {};
    a.pts += s.runs;
    a.ast += st.ast || 0; a.reb += (st.oreb || 0) + (st.dreb || 0);
    a.stl += st.stl || 0; a.blk += st.blk || 0; a.to += st.to || 0;
    a.fgm += st.fgm || 0; a.fga += st.fga || 0; a.tpm += st.tpm || 0; a.tpa += st.tpa || 0;
    a.dunks += st.dunks || 0;
    a.wl.push(g.winner === player ? 'w' : 'l');            // 新到舊
    a.margins.push(s.runs - opp.runs);
  });
  const per = v => a.games ? v / a.games : 0;
  a.ppg = per(a.pts); a.apg = per(a.ast); a.rpg = per(a.reb);
  a.spg = per(a.stl); a.bpg = per(a.blk); a.topg = per(a.to); a.dpg = per(a.dunks);
  a.fgPct = a.fga ? a.fgm / a.fga : null;
  a.tpPct = a.tpa ? a.tpm / a.tpa : null;
  return a;
}

// 籃球版戰報規則庫（對應 MLB 的 insightCandidates）
function nbaInsightCandidates(player, ctx) {
  const { aggs, h2h, teamRec } = ctx;
  const a = aggs[player];
  if (a.games === 0) return [{ cat: 'neutral', html: '近期無出賽', score: 0, neutral: true }];
  const others = PLAYERS.map(p => aggs[p]).filter(x => x.games > 0);
  const isMax = (val, sel) => val === Math.max(...others.map(sel));
  const isMin = (val, sel) => val === Math.min(...others.map(sel));
  const cands = [];
  const push = (cat, html, score) => cands.push({ cat, html, score });
  const pct = v => (v * 100).toFixed(1);
  const lastG = recentGamesOf(player, 1)[0];
  const lastSt = lastG ? (sideOf(lastG, player).stats || {}) : null;
  const lastMargin = a.margins[0];

  /* A 進攻 */
  if (a.ppg >= 80 && isMax(a.ppg, x => x.ppg)) push('off-pts', `場均 ${a.ppg.toFixed(1)} 分，火力全開 🔥`, 90);
  if (a.tpPct != null && a.tpa >= 8) {
    if (a.tpPct >= 0.4 && isMax(a.tpPct, x => x.tpa >= 8 ? x.tpPct : -1)) push('off-3p', `三分命中 ${pct(a.tpPct)}%，外線發燙`, 84);
    else if (a.tpPct < 0.2 && isMin(a.tpPct, x => x.tpa >= 8 ? x.tpPct : Infinity)) push('off-3p', `三分只有 ${pct(a.tpPct)}%，外線鬧乾旱`, 66);
  }
  if (a.fgPct != null && a.fga >= 20 && a.fgPct >= 0.55 && isMax(a.fgPct, x => x.fga >= 20 ? x.fgPct : -1)) push('off-fg', `投籃命中 ${pct(a.fgPct)}%，出手就進`, 80);
  if (a.apg >= 20 && isMax(a.apg, x => x.apg)) push('off-ast', `場均 ${a.apg.toFixed(1)} 次助攻，傳導無私`, 74);
  if (a.dpg >= 6 && isMax(a.dpg, x => x.dpg)) push('off-dunk', `場均 ${a.dpg.toFixed(1)} 次灌籃，直接扣爛籃框`, 70);

  /* B 防守與籃板 */
  if (a.rpg >= 25 && isMax(a.rpg, x => x.rpg)) push('def-reb', `場均 ${a.rpg.toFixed(1)} 籃板，禁區之王`, 76);
  if (a.spg >= 5 && isMax(a.spg, x => x.spg)) push('def-stl', `場均 ${a.spg.toFixed(1)} 次抄截，雙手黏球`, 72);
  if (a.bpg >= 3 && isMax(a.bpg, x => x.bpg)) push('def-blk', `場均 ${a.bpg.toFixed(1)} 次火鍋，禁區關門`, 68);

  /* C 失誤 */
  if (a.topg >= 10 && isMax(a.topg, x => x.topg)) push('to', `場均 ${a.topg.toFixed(1)} 次失誤，球先顧好`, 62);
  else if (a.topg <= 5 && isMin(a.topg, x => x.topg)) push('to', `場均只失誤 ${a.topg.toFixed(1)} 次，控球穩健`, 56);

  /* D 戲劇性（最近一場） */
  if (lastMargin != null) {
    if (lastMargin >= 25) push('drama', `上場海放對手 ${lastMargin} 分`, 86);
    else if (lastMargin <= -25) push('drama-bad', `上場被血洗 ${Math.abs(lastMargin)} 分`, 64);
    else if (lastMargin > 0 && lastMargin <= 3) push('drama', `上場 ${lastMargin} 分之差驚險守住`, 78);
    else if (lastMargin < 0 && lastMargin >= -3) push('drama-bad', `上場只差 ${Math.abs(lastMargin)} 分飲恨`, 60);
  }
  if (lastSt && (lastSt.fastbreak ?? 0) >= 20) push('drama', `上場快攻拿下 ${lastSt.fastbreak} 分，跑轟成功`, 66);
  if (lastSt && (lastSt.paint ?? 0) >= 50) push('drama', `上場禁區狂灌 ${lastSt.paint} 分`, 64);
  if (lastSt && (lastSt.bench ?? 0) >= 25) push('drama', `上場板凳貢獻 ${lastSt.bench} 分，替補發威`, 58);

  /* E 關係・選隊・連勝 */
  for (const o of PLAYERS) {
    if (o === player) continue;
    const rec = h2h[player]?.[o];
    if (rec && rec.type === 'w' && rec.streak >= 3) push('h2h', `是 ${o} 的苦主，對戰 ${rec.streak} 連勝`, 76);
    else if (rec && rec.w >= 2 && rec.w === rec.l) push('h2h', `與 ${o} 交手 ${rec.w + rec.l} 場各半，難分高下`, 50);
  }
  (teamRec[player] || []).forEach(tr => {
    if (tr.gp >= 2 && tr.w === tr.gp) push('team', `用 ${tr.team} ${tr.gp} 戰全勝，勝利方程式`, 67);
    else if (tr.gp >= 2 && tr.w === 0) push('team', `用 ${tr.team} 老是輸，考慮換隊`, 57);
  });
  const st = streakOf(player);
  if (st.streak >= 3) push('streak', st.type === 'w' ? `${st.streak} 連勝，氣勢正旺` : `${st.streak} 連敗，需要止血`, 54 + st.streak);

  if (!cands.length) {
    const w = a.wl.filter(x => x === 'w').length;
    return [{ cat: 'neutral', html: `近 ${a.games} 場 ${w} 勝 ${a.games - w} 敗，場均 ${a.ppg.toFixed(1)} 分`, score: 0, neutral: true }];
  }
  cands.sort((x, y) => y.score - x.score);
  return cands;
}

function nbaReportCard() {
  const aggs = {};
  PLAYERS.forEach(p => aggs[p] = nbaRecentAgg(p));
  const ctx = { aggs, h2h: h2hAll(), teamRec: teamRecordsByPlayer() };
  const candsBy = {};
  PLAYERS.forEach(p => candsBy[p] = nbaInsightCandidates(p, ctx));
  return renderReportCard(candsBy);
}

// NBA 2K 球隊數據列定義（單場對照表用；lower = 越低越好、neutral = 不比較）
const NBA_ROWS = [
  { k: 'fg', lab: '投籃命中', fmt: s => nbaShoot(s.fgm, s.fga) },
  { k: 'tp', lab: '三分球', fmt: s => nbaShoot(s.tpm, s.tpa) },
  { k: 'ft', lab: '罰球', fmt: s => nbaShoot(s.ftm, s.fta) },
  { k: 'fastbreak', lab: '快攻得分' },
  { k: 'paint', lab: '禁區內得分' },
  { k: 'second_chance', lab: '二次進攻得分' },
  { k: 'bench', lab: '板凳球員得分' },
  { k: 'ast', lab: '助攻' },
  { k: 'oreb', lab: '進攻籃板' },
  { k: 'dreb', lab: '防守籃板' },
  { k: 'stl', lab: '抄截' },
  { k: 'blk', lab: '阻攻' },
  { k: 'to', lab: '失誤（對手得分）', fmt: s => `${s.to ?? 0}（${s.to_points ?? 0}）`, lower: true },
  { k: 'fouls', lab: '球隊犯規', lower: true },
  { k: 'dunks', lab: '灌籃' },
  { k: 'biggest_lead', lab: '最大領先' },
  { k: 'possession', lab: '持球時間', neutral: true },
  { k: 'timeouts', lab: '剩餘暫停數', neutral: true },
];
const nbaShoot = (m, a) => (m == null && a == null) ? '—' : `${m ?? 0}/${a ?? 0}（${a ? Math.round((m ?? 0) / a * 100) : 0}%）`;

function nbaRowsHtml(away, home) {
  const num = (s, r) => r.k === 'fg' ? (s.fgm ?? null) : r.k === 'tp' ? (s.tpm ?? null) : r.k === 'ft' ? (s.ftm ?? null) : (typeof s[r.k] === 'number' ? s[r.k] : null);
  return NBA_ROWS.map(r => {
    const av = r.fmt ? r.fmt(away) : (away[r.k] ?? '—');
    const hv = r.fmt ? r.fmt(home) : (home[r.k] ?? '—');
    let aCls = '', hCls = '';
    if (!r.neutral) {
      const an = num(away, r), hn = num(home, r);
      if (an != null && hn != null && an !== hn) {
        const aBetter = r.lower ? an < hn : an > hn;
        aCls = aBetter ? ' better' : ' worse'; hCls = aBetter ? ' worse' : ' better';
      }
    }
    return `<tr><td class="a${aCls}">${esc(av)}</td><td class="lab">${r.lab}</td><td class="h${hCls}">${esc(hv)}</td></tr>`;
  }).join('');
}

// NBA 2K 單場詳情：兩隊整場數據對照
function viewGameNba(g) {
  const ordered = [...g.sides].sort((a, b) => a.homeAway === 'away' ? -1 : 1);
  const [away, home] = ordered;
  const awayWon = g.winner === away.player;

  const headLine = (s) => `<div class="dh-line ${g.winner === s.player ? 'win' : ''}">
      <span class="tcolor" style="background:${teamColor(s.team)}"></span>
      <span class="lbl"><span class="pl">${esc(s.player)}</span><span class="tm">${esc(s.teamFull || s.team)}</span></span>
      <span class="runs mono">${s.runs}</span>
    </div>`;

  return `
    <div class="detail-top">
      <div class="back" onclick="history.back()">← 返回</div>
      <button class="del-btn" onclick="confirmDeleteGame('${g.id}')" aria-label="刪除這場比賽" title="刪除這場比賽">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
      </button>
    </div>
    <div class="card detail-head">${ordered.map(headLine).join('')}</div>
    <div class="card nba-detail">
      <table class="nba-tbl">
        <thead><tr><th class="a">${esc(away.team)}</th><th class="lab"></th><th class="h">${esc(home.team)}</th></tr></thead>
        <tbody>
          <tr><td class="a${awayWon ? ' better' : ' worse'}">${away.runs}</td><td class="lab">得分</td><td class="h${awayWon ? ' worse' : ' better'}">${home.runs}</td></tr>
          ${nbaRowsHtml(away.stats || {}, home.stats || {})}
        </tbody>
      </table>
    </div>`;
}

function gameCard(g) {
  const sideHtml = (s) => {
    const won = g.winner === s.player;
    return `<div class="gc-side ${won ? 'win' : ''}">
        <span class="tcolor" style="background:${teamColor(s.team)}"></span>
        <span class="who"><span class="pl">${esc(s.player)}</span><span class="tm">${esc(s.team)}</span></span>
        <span class="score mono">${s.runs}</span>
      </div>`;
  };
  // away 在上、home 在下
  const ordered = [...g.sides].sort((a, b) => a.homeAway === 'away' ? -1 : 1);
  return `<div class="card game-card" onclick="location.hash='#/game/${g.id}'">
      <div class="gc-date">${fmtDate(g.date)}</div>
      ${ordered.map(sideHtml).join('')}
    </div>`;
}

let gamesQuery = '';   // 對戰頁搜尋字串（玩家、隊伍、日期都能搜；多個關鍵字＝同時符合）

// 把查詢拆成關鍵字，忽略「vs」「對戰」這類連接詞
const queryTokens = (q) => q.toLowerCase()
  .split(/[\s,、/／]+/)
  .filter(t => t && !['vs', 'v', '對', '對戰', '打'].includes(t));

function gameMatches(g, tokens) {
  const hay = [
    ...g.sides.map(s => s.player),
    ...g.sides.map(s => s.team),
    ...g.sides.map(s => s.teamFull || ''),
    g.date,
    g.winner,
  ].join(' ').toLowerCase();
  return tokens.every(t => hay.includes(t));
}

function filteredGames() {
  const tokens = queryTokens(gamesQuery);
  return tokens.length ? DATA.games.filter(g => gameMatches(g, tokens)) : DATA.games;
}

// 只有列表那塊，搜尋時單獨重繪（不動輸入框，才不會打字打到一半失焦）
function gamesListHtml() {
  const list = filteredGames();
  if (!list.length) {
    return `<div class="empty">找不到符合「${esc(gamesQuery)}」的對戰<br><span style="font-size:13px">試試玩家名字、隊伍名，或兩個名字一起搜</span></div>`;
  }
  return `<div class="section-title">對戰（${list.length} 場${gamesQuery.trim() ? ` · 共 ${DATA.games.length} 場` : ''}）</div>`
    + list.map(gameCard).join('');
}

function viewGames() {
  if (!DATA.games.length) return `<div class="empty">還沒有任何對戰紀錄。</div>`;

  const names = PLAYERS.slice(0, 2).join(' ') || '玩家';
  return `
    <div class="search-box">
      <svg class="search-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input type="search" id="games-search" inputmode="search" autocomplete="off" autocorrect="off"
             aria-label="搜尋對戰" placeholder="搜尋玩家或隊伍，例：${esc(names)}"
             value="${esc(gamesQuery)}" oninput="onGamesSearch(this.value)">
      <button type="button" class="search-clear${gamesQuery ? '' : ' hidden'}" id="games-clear"
              aria-label="清除搜尋" onclick="clearGamesSearch()">✕</button>
    </div>
    <div id="games-list">${gamesListHtml()}</div>`;
}

function onGamesSearch(v) {
  gamesQuery = v;
  document.getElementById('games-list').innerHTML = gamesListHtml();
  document.getElementById('games-clear').classList.toggle('hidden', !v);
}

function clearGamesSearch() {
  gamesQuery = '';
  const input = document.getElementById('games-search');
  if (input) { input.value = ''; input.focus(); }
  document.getElementById('games-list').innerHTML = gamesListHtml();
  document.getElementById('games-clear').classList.add('hidden');
}

function viewGame(id) {
  const g = (DATA.allGames || DATA.games).find(x => x.id === id);
  if (!g) return `<div class="empty">找不到這場比賽。</div>`;
  if ((g.sport || 'mlb') === 'nba2k') return viewGameNba(g);
  const ordered = [...g.sides].sort((a, b) => a.homeAway === 'away' ? -1 : 1);

  const headLine = (s) => `<div class="dh-line ${g.winner === s.player ? 'win' : ''}">
      <span class="tcolor" style="background:${teamColor(s.team)}"></span>
      <span class="lbl"><span class="pl">${esc(s.player)}</span><span class="tm">${esc(s.teamFull || s.team)}</span></span>
      <span class="runs mono">${s.runs}</span>
    </div>`;

  // 逐局比分
  const innCount = Math.max(...ordered.map(s => s.innings.length), 9);
  const lsHead = `<tr><th class="team"></th>${Array.from({ length: innCount }, (_, i) => `<th>${i + 1}</th>`).join('')}<th class="sep">R</th><th>H</th><th>E</th></tr>`;
  const lsRow = (s) => `<tr>
      <td class="team">${esc(s.team)}</td>
      ${Array.from({ length: innCount }, (_, i) => `<td>${s.innings[i] ?? ''}</td>`).join('')}
      <td class="rhe sep">${s.runs}</td><td class="rhe">${s.hits}</td><td class="rhe">${s.errors}</td>
    </tr>`;

  const battingTable = (s) => {
    const t = s.batting.reduce((a, b) => ({ ab: a.ab + b.ab, r: a.r + b.r, h: a.h + b.h, hr: a.hr + (b.hr || 0), rbi: a.rbi + b.rbi, bb: a.bb + b.bb, so: a.so + b.so }), { ab: 0, r: 0, h: 0, hr: 0, rbi: 0, bb: 0, so: 0 });
    return `<div class="box-team">
      <h3><span class="tcolor" style="background:${teamColor(s.team)}"></span>${esc(s.team)} 打擊</h3>
      <div class="tbl-scroll"><table class="stats">
        <thead><tr><th class="l">球員</th><th class="n">AB</th><th class="n">R</th><th class="n">H</th><th class="n">HR</th><th class="n">RBI</th><th class="n">BB</th><th class="n">SO</th><th class="n">AVG</th></tr></thead>
        <tbody>
        ${s.batting.map(b => `<tr>
          <td class="l player">${esc(b.name)}<span class="pos">${esc(b.pos || '')}</span></td>
          <td class="n">${b.ab}</td><td class="n">${b.r}</td><td class="n ${b.h ? 'hl' : ''}">${b.h}</td>
          <td class="n ${b.hr ? 'hl' : ''}">${b.hr || 0}</td>
          <td class="n">${b.rbi}</td><td class="n">${b.bb}</td><td class="n">${b.so}</td>
          <td class="n">${avg(b.h, b.ab)}</td></tr>`).join('')}
        <tr class="totals"><td class="l">合計</td><td class="n">${t.ab}</td><td class="n">${t.r}</td><td class="n">${t.h}</td><td class="n">${t.hr || ''}</td><td class="n">${t.rbi}</td><td class="n">${t.bb}</td><td class="n">${t.so}</td><td class="n"></td></tr>
        </tbody>
      </table></div>
    </div>`;
  };

  const pitchingTable = (s) => `<div class="box-team">
      <h3><span class="tcolor" style="background:${teamColor(s.team)}"></span>${esc(s.team)} 投手</h3>
      <div class="tbl-scroll"><table class="stats">
        <thead><tr><th class="l">投手</th><th class="n">IP</th><th class="n">H</th><th class="n">R</th><th class="n">ER</th><th class="n">BB</th><th class="n">SO</th><th class="n">ERA</th></tr></thead>
        <tbody>
        ${s.pitching.map(p => `<tr>
          <td class="l player">${esc(p.name)}${p.decision ? `<span class="pos">(${p.decision}${p.record ? ', ' + p.record : ''})</span>` : ''}</td>
          <td class="n">${p.ip}</td><td class="n">${p.h}</td><td class="n">${p.r}</td><td class="n">${p.er}</td>
          <td class="n">${p.bb}</td><td class="n ${p.so ? 'hl' : ''}">${p.so}</td>
          <td class="n">${era(p.er, ipToOuts(p.ip))}</td></tr>`).join('')}
        </tbody>
      </table></div>
    </div>`;

  const n = g.notes || {};
  const notesBits = [];
  if (n.hr?.length) notesBits.push(`<b>全壘打</b> ${n.hr.map(esc).join('、')}`);
  if (n.sb?.length) notesBits.push(`<b>盜壘</b> ${n.sb.map(x => esc(x.name) + (x.count > 1 ? ` ×${x.count}` : '')).join('、')}`);
  if (n.errors?.length) notesBits.push(`<b>失誤</b> ${n.errors.map(esc).join('、')}`);

  return `
    <div class="detail-top">
      <div class="back" onclick="history.back()">← 返回</div>
      <button class="del-btn" onclick="confirmDeleteGame('${g.id}')" aria-label="刪除這場比賽" title="刪除這場比賽">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
      </button>
    </div>
    <div class="card detail-head">
      ${ordered.map(headLine).join('')}
      ${g.playerOfGame ? `<div class="pog">★ 單場最佳：${esc(g.playerOfGame.name)}（${esc(g.playerOfGame.team)}）</div>` : ''}
    </div>
    <div class="linescore-wrap"><table class="linescore">${lsHead}${ordered.map(lsRow).join('')}</table></div>
    <div class="scroll-hint">← 表格可左右滑動看完整數據 →</div>
    ${ordered.map(battingTable).join('')}
    ${ordered.map(pitchingTable).join('')}
    ${notesBits.length ? `<div class="notes-line">${notesBits.join(' &nbsp;·&nbsp; ')}</div>` : ''}
  `;
}

// 刪除比賽：防呆確認 → 呼叫 API → 移除本地資料、回首頁
function confirmDeleteGame(id) {
  const g = DATA.games.find(x => x.id === id);
  const who = g ? g.sides.map(s => esc(s.player)).join(' vs ') : '這場比賽';
  const when = g ? fmtDate(g.date) : '';

  const el = document.createElement('div');
  el.className = 'confirm-backdrop';
  el.innerHTML = `<div class="confirm-box" role="alertdialog" aria-label="確定刪除">
      <div class="confirm-title">確定刪除？</div>
      <div class="confirm-msg">將永久刪除 <b>${who}</b>${when ? `（${when}）` : ''} 的完整紀錄，<br>刪除後無法復原。</div>
      <button class="confirm-del" id="cf-del">刪除</button>
      <button class="confirm-cancel" id="cf-cancel">取消</button>
    </div>`;
  document.body.appendChild(el);

  const close = () => el.remove();
  el.addEventListener('click', e => { if (e.target === el) close(); });
  el.querySelector('#cf-cancel').onclick = close;
  el.querySelector('#cf-del').onclick = async () => {
    const btn = el.querySelector('#cf-del');
    btn.disabled = true; btn.textContent = '刪除中…';
    try {
      const res = await fetch('/api/delete-game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) { const d = await res.json().catch(() => ({})); throw new Error(d.error || '刪除失敗'); }
      close();
      DATA.allGames = (DATA.allGames || DATA.games).filter(x => x.id !== id);   // 先本地移除
      try { const r = await fetch('/api/games'); DATA = await r.json(); DATA.allGames = DATA.games; } catch { /* 用本地資料即可 */ }
      applySportFilter();
      if (location.hash === '#/' || location.hash === '') render();   // 已在首頁：直接重繪
      else location.hash = '#/';                                 // 否則導回首頁（觸發一次 render）
    } catch (err) {
      btn.disabled = false; btn.textContent = '刪除';
      alert('刪除失敗：' + err.message);
    }
  };
}

const chevronSvg = `<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`;

function viewTeams() {
  const byPlayer = teamRecordsByPlayer();
  const hasAny = PLAYERS.some(p => byPlayer[p]?.length);
  if (!hasAny) return `<div class="empty">還沒有隊伍資料，記錄比賽後就會出現。</div>`;

  const section = (player, idx) => {
    const recs = byPlayer[player] || [];
    const content = recs.length
      ? `<div class="tbl-card"><div class="tbl-scroll"><table class="rank">
          <thead><tr><th class="l">隊伍</th><th>場次</th><th>勝</th><th>敗</th><th>勝率</th><th>得分</th><th>失分</th></tr></thead>
          <tbody>${recs.map(r => `<tr>
            <td class="l name"><span class="tcolor" style="background:${teamColor(r.team)}"></span>${esc(r.team)}</td>
            <td class="num">${r.gp}</td><td class="num">${r.w}</td><td class="num">${r.l}</td>
            <td class="num">${(r.w / r.gp).toFixed(3).replace(/^0/, '')}</td>
            <td class="num">${r.rs}</td><td class="num">${r.ra}</td></tr>`).join('')}
          </tbody>
        </table></div></div>`
      : `<div class="empty">還沒有 ${esc(player)} 的比賽。</div>`;

    return `<details class="player-section" ${idx === 0 ? 'open' : ''}>
      <summary class="player-section-hd">
        <span class="s-dot" style="background:${playerColor(player)}"></span>${esc(player)}${chevronSvg}
      </summary>
      ${content}
    </details>`;
  };

  return PLAYERS.map((p, i) => section(p, i)).join('');
}

let playerTab = 'bat';
function viewPlayers() {
  if (SPORT === 'nba2k') return `<div class="empty">NBA 2K 記錄的是球隊整場數據，沒有個別球員成績；數據看總覽排行或點進單場對照。</div>`;
  const bat = battingByOwner(), pit = pitchingByOwner();
  const hasAny = PLAYERS.some(p => bat[p]?.length || pit[p]?.length);
  if (!hasAny) return `<div class="empty">還沒有球員資料。</div>`;

  const playerLink = (name) => {
    const url = mlbUrl(name);
    if (!url) return `<span class="player-link missing">${esc(name)}</span>`;
    return `<a class="player-link" href="${url}" target="_blank" rel="noopener noreferrer">${esc(name)}</a>`;
  };

  const batTable = (rows) => `<div class="tbl-card"><div class="tbl-scroll"><table class="rank">
      <thead><tr><th class="l">球員</th><th>G</th><th>AB</th><th>H</th><th>HR</th><th>RBI</th><th>R</th><th>BB</th><th>SO</th><th>AVG</th></tr></thead>
      <tbody>${rows.map(p => `<tr>
        <td class="l name">${playerLink(p.name)}<span class="team-tag">${esc(p.team)}</span></td>
        <td class="num">${p.g}</td><td class="num">${p.ab}</td><td class="num">${p.h}</td>
        <td class="num">${p.hr}</td><td class="num">${p.rbi}</td><td class="num">${p.r}</td>
        <td class="num">${p.bb}</td><td class="num">${p.so}</td><td class="num">${avg(p.h, p.ab)}</td></tr>`).join('')}
      </tbody></table></div></div>`;

  const pitTable = (rows) => `<div class="tbl-card"><div class="tbl-scroll"><table class="rank">
      <thead><tr><th class="l">投手</th><th>G</th><th>IP</th><th>W</th><th>L</th><th>SO</th><th>BB</th><th>H</th><th>ER</th><th>ERA</th></tr></thead>
      <tbody>${rows.map(p => `<tr>
        <td class="l name">${playerLink(p.name)}</td>
        <td class="num">${p.g}</td><td class="num">${outsToIp(p.outs)}</td><td class="num">${p.w}</td>
        <td class="num">${p.l}</td><td class="num">${p.so}</td><td class="num">${p.bb}</td>
        <td class="num">${p.h}</td><td class="num">${p.er}</td><td class="num">${era(p.er, p.outs)}</td></tr>`).join('')}
      </tbody></table></div></div>`;

  const section = (player, idx) => {
    const rows = playerTab === 'bat' ? (bat[player] || []) : (pit[player] || []);
    const content = rows.length
      ? (playerTab === 'bat' ? batTable(rows) : pitTable(rows))
      : `<div class="empty">還沒有 ${esc(player)} 的${playerTab === 'bat' ? '打擊' : '投球'}資料。</div>`;

    return `<details class="player-section" ${idx === 0 ? 'open' : ''}>
      <summary class="player-section-hd">
        <span class="s-dot" style="background:${playerColor(player)}"></span>${esc(player)}${chevronSvg}
      </summary>
      ${content}
    </details>`;
  };

  return `<div class="toggle">
      <button class="${playerTab === 'bat' ? 'active' : ''}" onclick="setPlayerTab('bat')">打擊</button>
      <button class="${playerTab === 'pit' ? 'active' : ''}" onclick="setPlayerTab('pit')">投球</button>
    </div>
    ${PLAYERS.map((p, i) => section(p, i)).join('')}`;
}
function setPlayerTab(t) { playerTab = t; render(); }

/* ---------- Player detail modal ---------- */
function showPlayer(name) {
  const bat = battingByOwner(), pit = pitchingByOwner();

  const batRows = PLAYERS.map(p => ({ owner: p, d: bat[p]?.find(b => b.name === name) })).filter(x => x.d);
  const pitRows = PLAYERS.map(p => ({ owner: p, d: pit[p]?.find(b => b.name === name) })).filter(x => x.d);
  if (!batRows.length && !pitRows.length) return;

  const team = batRows[0]?.d.team || pitRows[0]?.d.team || '';
  const url  = mlbUrl(name);
  const id   = MLB_IDS[name];
  const photo = id ? `<img class="pm-photo" src="https://img.mlb.com/headshots/current/60x60/${id}@2x.jpg" onerror="this.style.display='none'" alt="" />` : '';

  const ownerBlock = (owner, stats, fields) => `
    <div class="pm-owner-block">
      <div class="pm-owner-label"><span class="s-dot" style="background:${playerColor(owner)}"></span>${esc(owner)}</div>
      <div class="pm-stats-grid">
        ${fields.map(f => `<div class="pm-stat"><span class="pm-v">${f.v(stats)}</span><span class="pm-l">${f.l}</span></div>`).join('')}
      </div>
    </div>`;

  const batFields = [
    { l:'G',   v: d => d.g },
    { l:'AB',  v: d => d.ab },
    { l:'H',   v: d => d.h },
    { l:'HR',  v: d => d.hr || 0 },
    { l:'RBI', v: d => d.rbi },
    { l:'AVG', v: d => avg(d.h, d.ab) },
  ];
  const pitFields = [
    { l:'G',   v: d => d.g },
    { l:'IP',  v: d => outsToIp(d.outs) },
    { l:'W',   v: d => d.w },
    { l:'L',   v: d => d.l },
    { l:'SO',  v: d => d.so },
    { l:'ERA', v: d => era(d.er, d.outs) },
  ];

  let html = `
    <div class="pm-handle"></div>
    <div class="pm-header">
      ${photo}
      <div>
        <div class="pm-name">${esc(name)}</div>
        <div class="pm-team">${esc(team)}</div>
      </div>
    </div>`;

  if (batRows.length) {
    html += `<div class="pm-section-title">打擊數據</div>`;
    html += batRows.map(({ owner, d }) => ownerBlock(owner, d, batFields)).join('');
  }
  if (pitRows.length) {
    html += `<div class="pm-section-title">投球數據</div>`;
    html += pitRows.map(({ owner, d }) => ownerBlock(owner, d, pitFields)).join('');
  }
  if (url) html += `<a class="pm-mlb-btn" href="${url}" target="_blank" rel="noopener">查看 MLB 官網 →</a>`;

  document.getElementById('pm-sheet').innerHTML = html;
  document.getElementById('pm-modal').classList.add('open');
}

function closePlayer() {
  document.getElementById('pm-modal').classList.remove('open');
}

/* ---------- router ---------- */
function render() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  let html, route = 'home';
  if (parts[0] === 'game' && parts[1]) { html = viewGame(parts[1]); route = 'games'; }
  else if (parts[0] === 'games') { html = viewGames(); route = 'games'; }
  else if (parts[0] === 'teams') { html = viewTeams(); route = 'teams'; }
  else if (parts[0] === 'players') { html = viewPlayers(); route = 'players'; }
  else { html = viewHome(); route = 'home'; }

  app().innerHTML = html;
  syncSportSeg();
  document.querySelectorAll('nav a[data-route]').forEach(a => a.classList.toggle('active', a.dataset.route === route));
  window.scrollTo(0, 0);
}

async function refreshApp() {
  const btn = document.querySelector('.refresh-btn');
  if (btn) btn.classList.add('spinning');
  try {
    const res = await fetch('/api/games');
    DATA = await res.json();
    DATA.allGames = DATA.games;
    applySportFilter();
    render();
  } catch (e) {
    app().innerHTML = `<div class="empty">資料載入失敗：${esc(e.message)}</div>`;
  }
  if (btn) setTimeout(() => btn.classList.remove('spinning'), 500);
}

async function boot() {
  try {
    const res = await fetch('/api/games');
    DATA = await res.json();
    DATA.allGames = DATA.games;
    applySportFilter();
  } catch (e) {
    app().innerHTML = `<div class="empty">資料載入失敗：${esc(e.message)}</div>`;
    return;
  }
  window.addEventListener('hashchange', render);
  render();
}
boot();
