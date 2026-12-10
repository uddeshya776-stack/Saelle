{
'use strict';
const PCM = window.PCM, MF = window.PCM_MANIFEST;
const app = document.getElementById('app');
const esc = s => PCM.esc(s);
const SUBJ = MF.subjects, CHAPS = MF.chapters, SK = Object.keys(SUBJ);
const byId = Object.fromEntries(CHAPS.map(c => [c.id, c]));
const LVN = { '-1': 'Start', 0: 'Zero se', 1: 'NCERT core', 2: 'Board pakka', 3: 'Competency', 4: 'Max level' };
const QLV = { 1: 'Basic', 2: 'Board', 3: 'Competency', 4: 'Max' };
const QT = { mcq: 'MCQ', ar: 'Assertion-Reason', vsa: 'Very short', sa: 'Short answer', la: 'Long answer', case: 'Case-based', num: 'Numerical' };
const isObj = q => q.key >= 0;
const ICONS = {
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M19 12H5M11 6l-6 6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  book: '<path d="M2.5 4.5h6a3.5 3.5 0 0 1 3.5 3.5v12a2.5 2.5 0 0 0-2.5-2.5h-7z"/><path d="M21.5 4.5h-6A3.5 3.5 0 0 0 12 8v12a2.5 2.5 0 0 1 2.5-2.5h7z"/>',
  sigma: '<path d="M18 4H6l6.5 8L6 20h12"/>', pencil: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.5 2M9.5 2.5h5"/>', star: '<path d="M12 3.2l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  print: '<path d="M6.5 9V3h11v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6.5 14h11v7h-11z"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>', retry: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/>',
  bulb: '<path d="M9 18h6M10 21.5h4M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.6V16h6v-.1c0-.6.3-1.2.8-1.6A6.5 6.5 0 0 0 12 2.5z"/>'
};
const ic = n => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>';

if (window.katex) {
  PCM.setMath((tex, d) => {
    try { return katex.renderToString(tex, { displayMode: d, throwOnError: false, strict: 'ignore', output: 'html' }); }
    catch (e) { return '<code class="tex">' + esc(tex) + '</code>'; }
  });
}
const md = (s, c) => { try { return PCM.md(s || '', { figs: (c && c.figs) || {} }); } catch (e) { return '<p class="err">' + esc(e.message) + '</p>'; } };

/* ---------------- progress store (local first, account sync when available) ---------------- */
const KEY = 'pcm85.v1', UKEY = 'pcm85.ui';
let P = { les: {}, q: {}, t: {}, bm: {}, last: null };
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const stored = lsGet(KEY);
if (stored && typeof stored === 'object') for (const k of ['les', 'q', 't', 'bm', 'last']) if (stored[k]) P[k] = stored[k];
let UI = Object.assign({ tab: {}, les: {}, lt: {}, filt: { lv: 0, ty: 'all', st: 'all' }, test: null }, lsGet(UKEY) || {});
if (!UI.filt) UI.filt = { lv: 0, ty: 'all', st: 'all' };
if (!UI.lt) UI.lt = {};
const saveUI = () => lsSet(UKEY, UI);
const SYNC = { db: null, uid: null, ready: false, t: {}, busy: {}, again: {}, state: 'local' };
function save(id) {
  lsSet(KEY, P);
  revBadge();
  const s = id ? String(id).split('-')[0] : null;
  if (s && SUBJ[s]) push(s);
}
const isDone = (ch, lid) => (P.les[ch + '/' + lid] || 0) > 0;
const isStar = qid => (P.bm[qid] || 0) > 0;

function sliceOf(s) {
  const o = { les: {}, q: {}, t: {}, bm: {} };
  for (const k of ['les', 'q', 't', 'bm']) for (const id in P[k]) if (id.startsWith(s + '-')) o[k][id] = P[k][id];
  return o;
}
function mergeIn(o) {
  if (!o || typeof o !== 'object') return false;
  let ch = false;
  for (const k of ['les', 'bm']) for (const id in (o[k] || {})) {
    const a = P[k][id] || 0, b = +o[k][id] || 0;
    if (Math.abs(b) > Math.abs(a)) { P[k][id] = b; ch = true; }
  }
  for (const id in (o.q || {})) {
    const a = P.q[id], b = o.q[id];
    if (b && typeof b === 'object' && (!a || (b.at || 0) > (a.at || 0))) { P.q[id] = b; ch = true; }
  }
  for (const id in (o.t || {})) {
    const a = P.t[id], b = o.t[id];
    if (!b || typeof b !== 'object') continue;
    if (!a) { P.t[id] = b; ch = true; continue; }
    const best = Math.max(a.best || 0, b.best || 0), newer = (b.at || 0) > (a.at || 0) ? b : a;
    if (best !== a.best || newer !== a) { P.t[id] = { best, last: newer.last, n: newer.n, at: newer.at }; ch = true; }
  }
  if (ch) lsSet(KEY, P);
  return ch;
}
function push(s) {
  if (!SYNC.ready) return;
  clearTimeout(SYNC.t[s]);
  SYNC.t[s] = setTimeout(async () => {
    if (SYNC.busy[s]) { SYNC.again[s] = true; return; }
    SYNC.busy[s] = true;
    try { await SYNC.db.collection('data/users/' + SYNC.uid).doc('p-' + s).set(sliceOf(s)); SYNC.state = 'sync'; }
    catch (e) { console.warn('sync write failed', e); SYNC.state = 'local'; }
    SYNC.busy[s] = false; footNote();
    if (SYNC.again[s]) { SYNC.again[s] = false; push(s); }
  }, 1500);
}
async function initSync() {
  try {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    const db = await window.claude.use('db'); if (!db) return;
    const user = await window.claude.use('user'); if (!user) return;
    const uid = await user.id(); if (!uid) return;
    SYNC.db = db; SYNC.uid = uid;
    const col = db.collection('data/users/' + uid);
    let answered = 0;
    const timer = setTimeout(() => { footNote(); }, 10000);
    for (const s of SK) {
      let first = true;
      col.doc('p-' + s).onSnapshot(snap => {
        const fromCache = snap.metadata && snap.metadata.fromCache;
        if (snap.exists && mergeIn(snap.data()) && !UI.test) softRender();
        if (first && !fromCache) { first = false; answered++; if (answered === SK.length) { clearTimeout(timer); SYNC.ready = true; SYNC.state = 'sync'; footNote(); for (const k of SK) push(k); } }
      }, err => { console.warn('sync read failed', err); clearTimeout(timer); });
    }
  } catch (e) { console.warn('sync unavailable', e); }
}
function footNote() {
  const f = document.getElementById('syncnote');
  if (f) f.textContent = SYNC.state === 'sync' ? 'Progress tumhare account me save ho raha hai (har device pe dikhega).' : 'Progress isi browser me save ho raha hai.';
}

/* ---------------- helpers ---------------- */
function today0() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function examDate(s) { const [y, m, d] = SUBJ[s].date.split('-').map(Number); return new Date(y, m - 1, d); }
function daysLeft(s) { return Math.round((examDate(s) - today0()) / 86400000); }
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function fmtDate(s) { const d = examDate(s); return d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear(); }
function chStats(id) {
  const c = byId[id]; let l = 0, q = 0, qr = 0;
  for (const k in P.les) if (P.les[k] > 0 && k.startsWith(id + '/')) l++;
  for (const k in P.q) if (k.startsWith(id + '/')) { q++; qr += +P.q[k].r || 0; }
  l = Math.min(l, c.L); q = Math.min(q, c.Q);
  const tot = c.L + c.Q;
  return { l, q, qr, pct: tot ? Math.min(100, Math.round(100 * (l + q) / tot)) : 0, acc: q ? Math.round(100 * qr / q) : null };
}
function subjStats(s) {
  const cs = CHAPS.filter(c => c.s === s && c.ready);
  let num = 0, den = 0;
  for (const c of cs) { const st = chStats(c.id); num += st.l + st.q; den += c.L + c.Q; }
  return { pct: den ? Math.round(100 * num / den) : 0, ready: cs.length, total: CHAPS.filter(c => c.s === s).length };
}
const lvBadge = lv => '<span class="lv lv' + (lv < 0 ? 'o' : lv) + '">' + (lv < 0 ? 'Start' : 'L' + lv) + '</span>';
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const lvColor = lv => lv < 0 ? 'var(--c)' : 'var(--l' + lv + ')';
function ring(p, sz, sw) {
  const r = (sz - sw) / 2, C = 2 * Math.PI * r, h = sz / 2;
  return '<svg class="ring" viewBox="0 0 ' + sz + ' ' + sz + '" aria-hidden="true"><circle class="rt" cx="' + h + '" cy="' + h + '" r="' + r + '" stroke-width="' + sw + '"/>' +
    (p > 0 ? '<circle class="rv" cx="' + h + '" cy="' + h + '" r="' + r + '" stroke-width="' + sw + '" stroke-dasharray="' + (C * Math.min(p, 100) / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 ' + h + ' ' + h + ')"/>' : '') + '</svg>';
}
function etile(c, big) {
  return '<span class="et' + (big ? ' big' : '') + '"><small>' + c.n + '</small>' + esc(c.sym) + (big ? '<em>' + esc(c.w) + ' M</em>' : '') + '</span>';
}
const unitLabel = u => /^[IVX +]+$/.test(u.u) ? 'Unit ' + u.u + ': ' + u.name : u.name;
function revIds() {
  const ids = new Set();
  for (const k in P.q) if (P.q[k].r < 1) ids.add(k);
  for (const k in P.bm) if (P.bm[k] > 0) ids.add(k);
  return [...ids].filter(k => { const c = byId[k.split('/')[0]]; return c && c.ready; });
}
function revBadge() {
  const b = document.getElementById('revn'); if (!b) return;
  const n = revIds().length; b.textContent = n; b.hidden = !n;
}

/* ---------------- chapter loading ---------------- */
const loading = {};
function loadCh(id) {
  const ex = PCM.chapters[id];
  if (ex) return Promise.resolve(prep(ex));
  if (loading[id]) return loading[id];
  loading[id] = new Promise((res, rej) => {
    const sc = document.createElement('script');
    sc.src = 'ch/' + id + '.js';
    sc.onload = () => PCM.chapters[id] ? res(prep(PCM.chapters[id])) : rej(new Error('Chapter file me data nahi mila'));
    sc.onerror = () => { delete loading[id]; rej(new Error('Chapter load nahi hua. Internet check karke reload karo.')); };
    document.head.appendChild(sc);
  });
  return loading[id];
}
function prep(c) {
  if (c._ok) return c;
  c._qs = PCM.parseQs(c.qs || '', c.id);
  c._q = Object.fromEntries(c._qs.map(q => [q.id, q]));
  const mf = byId[c.id];
  c._les = [{ id: 'overview', lv: -1, t: 'Chapter ka overview', md: c.intro + '\n\n## Is saal syllabus me kya NAHI hai\n' + mf.removed }].concat(c.les || []);
  c._ok = true;
  return c;
}

/* ---------------- views ---------------- */
function setNav(h) {
  document.querySelectorAll('#topnav a').forEach(a => a.classList.toggle('on', !!(a.getAttribute('href') === '#' + h || (byId[h] && a.getAttribute('href') === '#' + byId[h].s))));
  revBadge();
}
function tileHtml(c) {
  const meta = '<span class="tmeta"><span class="tn">' + c.n + '</span><span class="tmk">' + esc(c.w) + ' M</span></span><b class="sym">' + esc(c.sym) + '</b><span class="tname">' + esc(c.name) + '</span>';
  if (!c.ready) return '<a class="tile soon" href="#' + c.id + '">' + meta + '<span class="tp">Jaldi aa raha</span></a>';
  const cs = chStats(c.id), full = cs.pct >= 100;
  return '<a class="tile' + (full ? ' full' : '') + '" href="#' + c.id + '" style="--p:' + cs.pct + '%"><span class="fill' + (cs.pct ? '' : ' p0') + '"></span>' + meta +
    '<span class="tp">' + (full ? ic('check') + 'Complete' : cs.pct ? cs.pct + '% done' : 'Shuru karo') + '</span></a>';
}
function home() {
  setNav('home');
  const last = P.last && byId[P.last.id];
  let tot = { L: 0, Q: 0, r: 0 };
  CHAPS.forEach(c => { if (c.ready) { tot.L += c.L; tot.Q += c.Q; tot.r++; } });
  let cont;
  if (last && last.ready) {
    const cs = chStats(last.id), lt = UI.lt[last.id];
    cont = '<a class="cont s-' + last.s + '" href="#' + last.id + '">' + etile(last) + '<span><span class="k">Wahi se continue karo, ' + cs.pct + '% complete</span><b>' + esc(last.name) + '</b><span class="nx">' +
      (lt && lt.i > 0 ? 'Lesson ' + lt.i + ': ' + esc(lt.t) : SUBJ[last.s].name + ', chapter ' + last.n) + '</span></span><span class="go">' + ic('right') + '</span></a>';
  } else {
    const f = byId['phy-01'];
    cont = '<a class="cont s-phy" href="#phy-01">' + etile(f) + '<span><span class="k">Pehla kadam yahan se</span><b>Physics Ch 1: ' + esc(f.name) + '</b><span class="nx">Lesson 0 se shuru. Kuch nahi aata to bhi chalega.</span></span><span class="go">' + ic('right') + '</span></a>';
  }
  const board = '<div class="board"><h2>Board exam countdown <span>CBSE date sheet</span></h2>' + SK.map(s => {
    const d = daysLeft(s), st = subjStats(s);
    return '<a class="brow s-' + s + '" href="#' + s + '"><span class="bn">' + SUBJ[s].name + '</span><span class="bd">' + SUBJ[s].day + ', ' + fmtDate(s) + ', 10:30 AM</span>' +
      '<span class="bc">' + (d > 0 ? d + '<small>din</small>' : d === 0 ? 'Aaj' : 'Ho gaya') + '</span><span class="pg"><span><i style="width:' + st.pct + '%"></i></span>' + st.pct + '% padh liya</span></a>';
  }).join('') + '</div>';
  const blocks = SK.map(s => {
    const S = SUBJ[s], st = subjStats(s), list = CHAPS.filter(c => c.s === s), n = list.length;
    const best = [7, 6, 5].map(k => [k, n % k ? k - n % k : 0]).sort((a, b) => a[1] - b[1] || b[0] - a[0])[0];
    const more = best[1] && best[1] <= 2 ? '<a class="tile more" href="#' + s + '" style="grid-column:span ' + best[1] + '"><span>' + S.name + ': paper pattern, unit-wise marks aur deleted topics</span>' + ic('right') + '</a>' : '';
    return '<section class="pblock s-' + s + '"><div class="pbh"><h3><a href="#' + s + '">' + S.name + '</a></h3><span class="pill">' + S.theory + ' marks theory</span><span class="pill">' + st.ready + '/' + st.total + ' chapters ready</span><span class="pill">' + st.pct + '% complete</span>' +
      '<a class="pl" href="#' + s + '">Subject page ' + ic('right') + '</a></div><div class="tiles" style="--cols:' + best[0] + ';--rows:' + Math.ceil(n / 2) + '">' + list.map(tileHtml).join('') + more + '</div></section>';
  }).join('');
  const steps = [[0, 'Zero se', 'Basic idea, roz ki life wali example. Kuch nahi aata to bhi yahan se shuru.'],
    [1, 'NCERT core', 'Definitions, laws aur NCERT ki har zaroori line. Board ke 1-2 mark yahin se.'],
    [2, 'Board pakka', 'Derivations, standard numericals aur answer likhne ka sahi tareeka.'],
    [3, 'Competency', 'Case-based, assertion-reason, graph aur application wale sawal.'],
    [4, 'Max level', 'HOTS aur tricky sawal. Ye aa gaye to paper me kuch naya nahi lagega.']];
  app.innerHTML =
    '<section class="wrap hero"><div class="hgrid"><div><h1>Class 12 PCM: zero se 85+ tak</h1>' +
    '<p class="lede">CBSE 2026-27 ka syllabus, deleted topics hata ke. Har chapter basics se max level tak: lessons, formula sheet, 4 level ki practice (step-by-step solutions ke saath) aur chapter test.</p>' +
    '<ul class="facts"><li><b>' + tot.r + '/' + CHAPS.length + '</b>chapters ready</li><li><b>' + tot.L + '</b>lessons</li><li><b>' + tot.Q + '</b>solved sawal</li></ul>' + cont +
    '</div>' + board + '</div></section>' +
    '<section class="wrap ptab"><header><h2>Poora syllabus, ek table me</h2><p>Har tile ek chapter hai. Jitna padhoge, tile utni subject ke rang se bharegi. Poora complete hone pe tile solid ho jati hai.</p></header>' + blocks + '</section>' +
    '<section class="band2" id="how"><div class="wrap"><h2 class="sec-h">Har chapter ka raasta: L0 se L4</h2><p class="sec-p">Har chapter ke lessons isi order me hain. Ek baar ye 5 level poore kiye, to woh chapter board ke liye pakka.</p><ol class="route">' +
    steps.map((x, j) => '<li style="--lc:var(--l' + x[0] + ');--nc:var(--l' + Math.min(4, x[0] + 1) + ')"><span class="dot">L' + x[0] + '</span><b>' + x[1] + '</b><p>' + x[2] + '</p></li>').join('') +
    '</ol></div></section>' +
    '<section class="wrap" style="padding-top:clamp(36px,5vw,64px);padding-bottom:clamp(36px,5vw,64px)"><h2 class="sec-h">85% ke liye theory me kitne chahiye</h2><p class="sec-p">Practical ya internal me jitne expected hain, slider se set karo. 85% matlab 100 me se 85.</p><div class="calc">' +
    SK.map(s => '<div class="cc s-' + s + '"><h3>' + SUBJ[s].name + '</h3><label for="pr-' + s + '">' + SUBJ[s].internalName + ' me <b id="prv-' + s + '"></b> / ' + SUBJ[s].internal + '</label><input type="range" id="pr-' + s + '" data-s="' + s + '" min="' + Math.round(SUBJ[s].internal * 0.6) + '" max="' + SUBJ[s].internal + '" value="' + (SUBJ[s].internal - 2) + '"><div class="need" id="need-' + s + '"></div></div>').join('') +
    '</div></section>';
  SK.forEach(calc);
}
function calc(s) {
  const r = document.getElementById('pr-' + s); if (!r) return;
  const v = +r.value, S = SUBJ[s], need = 85 - v;
  document.getElementById('prv-' + s).textContent = v;
  document.getElementById('need-' + s).innerHTML = need + ' / ' + S.theory + '<small>theory me chahiye (' + Math.round(100 * need / S.theory) + '%)</small>';
}
function crow(c) {
  const cs = c.ready ? chStats(c.id) : null, t = P.t[c.id];
  return '<a class="crow' + (c.ready ? '' : ' soon') + '" href="#' + c.id + '">' + etile(c) + '<span><span class="nm">' + esc(c.name) + '</span><span class="rm">' +
    (c.ready ? plural(c.L, 'lesson') + ', ' + c.Q + ' sawal' + (t ? ', test best ' + t.best + '/' + t.n : '') : 'Content jaldi aa raha hai') + '</span></span>' +
    (c.ready ? '<span class="rg">' + ring(cs.pct, 48, 5) + cs.pct + '%</span>' : '<span class="soonp">Soon</span>') + '</a>';
}
function subject(s) {
  setNav(s);
  const S = SUBJ[s], st = subjStats(s), d = daysLeft(s);
  const maxU = Math.max(...S.units.map(u => u.marks));
  const units = S.units.map(u => '<div class="unit"><div class="uh"><h3>' + esc(unitLabel(u)) + '</h3><span>' + u.marks + ' marks</span></div>' + u.ch.map(id => crow(byId[id])).join('') + '</div>').join('');
  const wchart = '<div class="panel"><h2 class="ph2">Marks kahan se aate hain</h2><p class="small muted" style="margin:0">Unit-wise weightage, theory ' + S.theory + ' marks me se</p>' +
    S.units.map(u => '<div class="wr"><span class="wl">' + esc(unitLabel(u)) + '</span><b>' + u.marks + '</b><span class="wb"><i style="width:' + (100 * u.marks / maxU).toFixed(1) + '%"></i></span></div>').join('') + '</div>';
  const pat = '<div class="panel pattern"><h2 class="ph2">Paper pattern (CBSE sample paper 2026-27)</h2><table><thead><tr><th>Section</th><th>Sawal</th><th>Type</th><th style="text-align:right">Marks</th></tr></thead><tbody>' +
    S.pattern.map(p => '<tr><td><b>' + p[0] + '</b></td><td style="white-space:nowrap">' + p[1] + '</td><td>' + p[2] + '</td><td class="n">' + p[3] + '</td></tr>').join('') +
    '<tr><td colspan="3"><b>Total</b></td><td class="n">' + S.theory + '</td></tr></tbody></table><p class="small muted" style="margin:12px 0 0">' + esc(S.notes) + ' Andar ke sawalon me lagbhag 33% internal choice milti hai.</p></div>';
  const rem = '<div class="panel"><h2 class="ph2">Is saal syllabus me kya NAHI hai</h2><ul class="rmlist">' + CHAPS.filter(c => c.s === s).map(c => '<li><b>Ch ' + c.n + ':</b> ' + esc(c.removed) + '</li>').join('') + '</ul></div>';
  app.innerHTML = '<section class="band s-' + s + '"><div class="wrap"><div class="bgrid"><div><nav class="crumb"><a href="#home">Home</a><span>›</span><span>' + S.name + '</span></nav>' +
    '<h1>' + S.name + '</h1><div class="bmeta"><span>' + S.day + ', ' + fmtDate(s) + ', ' + S.time + '</span><span>Theory ' + S.theory + ' + ' + S.internalName + ' ' + S.internal + '</span><span>' + st.ready + '/' + st.total + ' chapters ready</span></div></div>' +
    '<div class="bcount"><b>' + (d > 0 ? d : d === 0 ? 'Aaj' : '0') + '</b><span>' + (d > 0 ? 'din baaki paper me' : d === 0 ? 'paper hai' : 'paper ho gaya') + '</span></div></div>' +
    '<div class="cprog"><span class="pbar"><i style="width:' + st.pct + '%"></i></span><span>' + st.pct + '% complete</span></div><div style="height:28px"></div></div></section>' +
    '<div class="wrap cbody s-' + s + '"><div class="sgrid"><div class="units">' + units + '</div><div>' + wchart + pat + rem + '</div></div></div>';
}
function chapterHead(c, mf, tab) {
  const S = SUBJ[mf.s], cs = chStats(mf.id), t = P.t[mf.id], u = S.units.find(x => x.ch.includes(mf.id));
  const tabs = [['learn', 'Seekho', 'book'], ['fs', 'Formulas', 'sigma'], ['practice', 'Practice', 'pencil'], ['test', 'Test', 'timer']];
  return '<section class="band s-' + mf.s + '"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>›</span><a href="#' + mf.s + '">' + S.name + '</a><span>›</span><span>' + esc(unitLabel(u)) + '</span></nav>' +
    '<div class="ctitle">' + etile(mf, true) + '<div><h1>' + esc(mf.name) + '</h1><div class="bmeta"><span>Unit ' + u.marks + ' marks</span>' + (mf.ready ? '<span>' + plural(mf.L, 'lesson') + '</span><span>' + mf.Q + ' sawal</span>' : '<span>Jaldi aa raha hai</span>') + (t ? '<span>Test best ' + t.best + '/' + t.n + '</span>' : '') + '</div></div></div>' +
    '<div class="cprog"><span class="pbar"><i style="width:' + cs.pct + '%"></i></span><span>' + cs.pct + '% complete' + (cs.acc != null ? ', accuracy ' + cs.acc + '%' : '') + '</span></div>' +
    (c ? '<div class="tabs" role="tablist">' + tabs.map(x => '<button role="tab" aria-selected="' + (x[0] === tab) + '" class="' + (x[0] === tab ? 'on' : '') + '" data-act="tab" data-tab="' + x[0] + '">' + ic(x[2]) + x[1] + '</button>').join('') + '</div>' : '<div style="height:28px"></div>') +
    '</div></section>';
}
function chNav(mf) {
  const list = CHAPS.filter(c => c.s === mf.s), i = list.indexOf(mf);
  const p = list[i - 1], n = list[i + 1];
  return '<div class="wrap s-' + mf.s + '"><nav class="chnav">' +
    (p ? '<a class="cnl" href="#' + p.id + '">' + ic('left') + '<span><small>Pichhla chapter</small><b>Ch ' + p.n + ': ' + esc(p.name) + '</b></span></a>' : '') +
    (n ? '<a class="cnl nxt" href="#' + n.id + '"><span><small>Agla chapter</small><b>Ch ' + n.n + ': ' + esc(n.name) + '</b></span>' + ic('right') + '</a>' : '<a class="cnl nxt" href="#' + mf.s + '"><span><small>' + SUBJ[mf.s].name + '</small><b>Saare chapters</b></span>' + ic('right') + '</a>') + '</nav></div>';
}
let curCh = null;
function chapter(id) {
  const mf = byId[id];
  setNav(id);
  if (!mf.ready) {
    app.innerHTML = chapterHead(null, mf) + '<div class="wrap cbody s-' + mf.s + '"><div class="soonbox"><h2 class="sec-h">Ye chapter abhi likha ja raha hai</h2><p>Is chapter ke lessons, formula sheet aur practice jaldi isi page pe aa jayenge. Tab tak NCERT padho aur neeche diye removed topics skip karo.</p><p><b>Syllabus me nahi:</b> ' + esc(mf.removed) + '</p><a class="btn pri" href="#' + mf.s + '">Ready chapters dekho ' + ic('right') + '</a></div></div>' + chNav(mf);
    return;
  }
  app.innerHTML = chapterHead(null, mf) + '<div class="wrap loading">Chapter load ho raha hai…</div>';
  loadCh(id).then(c => {
    if (location.hash.slice(1) !== id) return;
    curCh = c;
    P.last = { id, at: Date.now() }; lsSet(KEY, P);
    renderChapter(c);
  }).catch(e => { app.innerHTML = chapterHead(null, mf) + '<div class="wrap cbody"><p class="err">' + esc(e.message) + '</p></div>'; });
}
function sheet(html) {
  return '<div class="fsheet md">' + html.split(/(?=<h3[ >])/).filter(p => p.trim()).map(p => '<section class="fsec">' + p + '</section>').join('') + '</div>';
}
function renderChapter(c, keepScroll) {
  const mf = byId[c.id];
  const tab = UI.tab[c.id] || 'learn';
  let body = '';
  if (tab === 'learn') body = learnView(c);
  else if (tab === 'fs') body = '<div class="fshead"><div><h2 class="ph2">Formula sheet: ' + esc(mf.name) + '</h2><p class="muted">Exam se pehle ki raat sirf ye padho. Print karke copy me bhi rakh sakte ho.</p></div><button class="btn" data-act="print">' + ic('print') + 'Print / PDF</button></div>' + sheet(md(c.fs, c));
  else if (tab === 'practice') body = practiceView(c);
  else body = testView(c);
  const y = window.scrollY;
  app.innerHTML = chapterHead(c, mf, tab) + '<div class="wrap cbody s-' + mf.s + '">' + body + '</div>' + chNav(mf);
  if (keepScroll) window.scrollTo(0, y);
  tick();
}
function learnView(c) {
  const L = c._les, N = L.length - 1;
  let i = UI.les[c.id] || 0; if (i >= L.length) i = 0;
  const l = L[i];
  if (!UI.lt[c.id] || UI.lt[c.id].i !== i) { UI.lt[c.id] = { i, t: l.t }; saveUI(); }
  const doneN = L.filter(x => x.id !== 'overview' && isDone(c.id, x.id)).length;
  const nav = L.map((x, j) => '<li><button class="ln' + (j === i ? ' on' : '') + (isDone(c.id, x.id) ? ' done' : '') + '" style="--lc:' + lvColor(x.lv) + '" data-act="les" data-i="' + j + '"' + (j === i ? ' aria-current="step"' : '') + '><span class="rd"></span><span class="lt"><span class="ll">' + (x.lv < 0 ? 'Start' : 'L' + x.lv + ' ' + LVN[x.lv]) + '</span>' + esc(x.t) + '</span></button></li>').join('');
  const aside = '<aside class="lnav" aria-label="Lessons"><button class="lpick" data-act="lpick" aria-expanded="false"><span class="lpn">' + (i ? 'Lesson ' + i + ' / ' + N + ', saare lessons dekho' : 'Overview, saare lessons dekho') + '</span><b>' + esc(l.t) + '</b>' + ic('down') + '</button>' +
    '<div class="lhead"><b>Chapter ka raasta</b><span>' + doneN + '/' + N + ' done</span></div><ol class="rlist">' + nav + '</ol></aside>';
  const mins = Math.max(2, Math.round((l.md || '').length / 450));
  const head = '<header class="lh"><div class="lmeta">' + lvBadge(l.lv) + '<span>' + (l.lv < 0 ? 'Pehle ye padho' : LVN[l.lv]) + '</span>' + (i ? '<span>Lesson ' + i + ' of ' + N + '</span>' : '') + '<span>' + ic('timer') + 'lagbhag ' + mins + ' min</span></div><h2>' + esc(l.t) + '</h2></header>';
  const last = i === N, doneNow = isDone(c.id, l.id), nx = L[i + 1];
  let next;
  if (l.id === 'overview') next = '<button class="btn pri nx" data-act="les" data-i="1"><span><small>Lesson 1 shuru karo</small><b>' + esc(nx.t) + '</b></span>' + ic('right') + '</button>';
  else if (last) next = '<button class="btn pri nx" data-act="done-next" data-l="' + esc(l.id) + '" data-i="' + i + '"><span><small>' + (doneNow ? 'Saare lessons ho gaye' : 'Ho gaya ✓, ab') + '</small><b>Practice karo</b></span>' + ic('right') + '</button>';
  else next = '<button class="btn pri nx" data-act="done-next" data-l="' + esc(l.id) + '" data-i="' + i + '"><span><small>' + (doneNow ? 'Agla lesson' : 'Ho gaya ✓, agla lesson') + '</small><b>' + esc(nx.t) + '</b></span>' + ic('right') + '</button>';
  const foot = '<div class="lfoot">' + (i > 0 ? '<button class="btn" data-act="les" data-i="' + (i - 1) + '">' + ic('left') + 'Pichhla</button>' : '') +
    '<span class="rgt">' + (doneNow && l.id !== 'overview' ? '<button class="btn ghost" data-act="undone" data-l="' + esc(l.id) + '">Done hata do</button>' : '') + next + '</span></div>';
  let extra = '';
  if (l.id === 'overview') {
    extra = '<h3>Is chapter ka raasta: zero se max tak</h3><div class="ladder">' + [0, 1, 2, 3, 4].map(lv => {
      const ls = c.les.map((x, j) => [x, j + 1]).filter(p => p[0].lv === lv);
      return ls.length ? '<div class="lrow" style="--lc:var(--l' + lv + ')"><span>' + lvBadge(lv) + LVN[lv] + '</span><div>' + ls.map(p => '<button class="lpill' + (isDone(c.id, p[0].id) ? ' done' : '') + '" data-act="les" data-i="' + p[1] + '">' + esc(p[0].t) + '</button>').join('') + '</div></div>' : '';
    }).join('') + '</div>';
  }
  return '<div class="learn">' + aside + '<article class="lesson" id="lesson">' + head + '<div class="md">' + md(l.md, c) + extra + '</div>' + foot + '</article></div>';
}
function stOk(q, st) {
  const r = P.q[q.id];
  if (st === 'all') return true;
  if (st === 'new') return !r;
  if (st === 'wrong') return r && r.r < 1;
  if (st === 'star') return isStar(q.id);
  return true;
}
function practiceView(c) {
  const f = UI.filt;
  const cnt = lv => c._qs.filter(q => q.lv === lv).length;
  const qs = c._qs.filter(q => (!f.lv || q.lv === f.lv) && (f.ty === 'all' || (f.ty === 'obj') === isObj(q)) && stOk(q, f.st));
  const chip = (k, v, label) => '<button class="chip' + (f[k] === v ? ' on' : '') + '" data-act="filt" data-k="' + k + '" data-v="' + v + '">' + label + '</button>';
  return '<div class="ptools"><div class="fgrp"><span class="flab">Level</span><div class="chips">' + chip('lv', 0, 'Sab ' + c._qs.length) + [1, 2, 3, 4].map(l => chip('lv', l, 'L' + l + ' ' + QLV[l] + ' ' + cnt(l))).join('') + '</div></div>' +
    '<div class="fgrp"><span class="flab">Type</span><div class="chips">' + chip('ty', 'all', 'Har type') + chip('ty', 'obj', 'MCQ / A-R') + chip('ty', 'sub', 'Likhne wale') + '</div></div>' +
    '<div class="fgrp"><span class="flab">Status</span><div class="chips">' + chip('st', 'all', 'Sab') + chip('st', 'new', 'Bache hue') + chip('st', 'wrong', 'Galat wale') + chip('st', 'star', '★ Starred') + '</div></div></div>' +
    '<p class="pnote">MCQ pe click karte hi answer check hoga. Likhne wale sawal pehle copy me khud karo, phir solution dekh ke khud ko mark karo. Ye filter me ' + qs.length + ' sawal hain.</p>' +
    '<div class="prac"><div class="qlist">' + (qs.length ? qs.map(q => qCard(c, q, c._qs.indexOf(q) + 1)).join('') : '<div class="empty">Is filter me koi sawal nahi. Filter badlo.</div>') + '</div>' + scoreCard(c) + '</div>';
}
function scoreCard(c) {
  let wrong = 0, att = 0, ok = 0;
  const rows = [1, 2, 3, 4].map(l => {
    const qs = c._qs.filter(q => q.lv === l), a = qs.filter(q => P.q[q.id]);
    const o = a.reduce((s, q) => s + (+P.q[q.id].r || 0), 0);
    wrong += a.filter(q => P.q[q.id].r < 1).length; att += a.length; ok += o;
    const pa = qs.length ? 100 * a.length / qs.length : 0, po = qs.length ? 100 * o / qs.length : 0;
    return '<div class="srow"><div class="sl"><span>' + lvBadge(l) + QLV[l] + '</span><span>' + a.length + '/' + qs.length + ' kiye, ' + (Math.round(o * 10) / 10) + ' sahi</span></div><div class="sb"><i style="width:' + pa + '%"></i><b style="width:' + po + '%"></b></div></div>';
  }).join('');
  const tot = c._qs.length, pct = tot ? Math.round(100 * att / tot) : 0;
  return '<aside class="scard"><div class="sch"><span class="rg">' + ring(pct, 64, 7) + pct + '%</span><span><b>' + att + '/' + tot + ' sawal kiye</b><span class="small muted">' + (att ? Math.round(100 * ok / att) + '% sahi. Hara = sahi, halka = attempt.' : 'Abhi shuru karo. Pehle L1, phir upar.') + '</span></span></div>' + rows +
    (wrong ? '<button class="btn" data-act="filt" data-k="st" data-v="wrong">' + ic('retry') + 'Galat wale ' + wrong + ' dobara karo</button>' : '') + '<button class="btn" data-act="tab" data-tab="test">' + ic('timer') + 'Chapter test do</button></aside>';
}
function qHead(q, num) {
  return '<div class="qh"><span class="qn">Q' + num + '</span><span class="lv lv' + q.lv + '">L' + q.lv + ' ' + QLV[q.lv] + '</span><span>' + QT[q.type] + ', ' + plural(q.marks, 'mark') + '</span>' + (q.tag ? '<span class="tag">' + esc(q.tag) + '</span>' : '') +
    '<button class="star' + (isStar(q.id) ? ' on' : '') + '" data-act="star" data-q="' + q.id + '" aria-label="Revision ke liye star karo" title="Revision ke liye star karo">' + ic('star') + '</button></div>';
}
function solBlock(c, q) {
  return '<div class="sol"><span class="solh">' + ic('check') + 'Solution</span>' + (q.ans ? '<div class="ans md">Answer: ' + md(q.ans, c).replace(/^<p>|<\/p>$/g, '') + '</div>' : '') + '<div class="md">' + md(q.sol, c) + '</div></div>';
}
function qCard(c, q, num, open) {
  const r = P.q[q.id];
  let h = '<article class="q" data-qid="' + q.id + '" data-num="' + num + '">' + qHead(q, num) + '<div class="stem md">' + md(q.stem, c) + '</div>';
  if (isObj(q)) {
    const answered = r && r.a != null && open !== 'fresh';
    h += '<ol class="opts">' + q.opts.map((o, j) => {
      let cls = '';
      if (answered) { if (j === q.key) cls = ' right'; else if (j === r.a) cls = ' wrong'; }
      return '<li><button class="opt' + cls + '" data-act="opt" data-q="' + q.id + '" data-o="' + j + '"' + (answered ? ' disabled' : '') + '><span class="ol">' + 'abcd'[j] + '</span><span class="md">' + md(o, c) + '</span></button></li>';
    }).join('') + '</ol>';
    if (answered) {
      h += '<div class="qact">' + (r.r >= 1 ? '<span class="verdict r">' + ic('check') + 'Sahi</span>' : '<span class="verdict w">' + ic('x') + 'Galat. Sahi answer (' + 'abcd'[q.key] + ')</span>') +
        '<button class="btn ghost" data-act="retry" data-q="' + q.id + '">' + ic('retry') + 'Dobara karo</button>' + (open ? '' : '<button class="btn" data-act="showsol" data-q="' + q.id + '">Solution</button>') + '</div>';
      if (open) h += solBlock(c, q);
    }
  } else {
    if (open && open !== 'fresh') {
      h += solBlock(c, q) + '<div class="self"><span class="small muted">Tumhara answer kaisa tha?</span>' +
        [[1, 'Poora sahi'], [0.5, 'Aadha sahi'], [0, 'Galat / nahi aaya']].map(x => '<button class="btn' + (r && r.r === x[0] ? ' on' : '') + '" data-act="self" data-q="' + q.id + '" data-r="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    } else {
      h += '<div class="qact"><button class="btn pri" data-act="reveal" data-q="' + q.id + '">Solution dekho</button>' + (r ? (r.r >= 1 ? '<span class="verdict r">' + ic('check') + 'Pichhli baar: sahi</span>' : '<span class="verdict w">' + (r.r > 0 ? 'Pichhli baar: aadha' : 'Pichhli baar: galat') + '</span>') : '') + '</div>';
    }
  }
  return h + '</article>';
}
function swapCard(qid, open) {
  const el = app.querySelector('.q[data-qid="' + CSS.escape(qid) + '"]');
  const c = el && PCM.chapters[qid.split('/')[0]];
  if (!el || !c) return;
  const q = c._q[qid];
  el.outerHTML = qCard(c, q, +el.dataset.num, open);
  const sc = app.querySelector('.scard');
  if (sc) sc.outerHTML = scoreCard(c);
}
/* chapter test */
function testView(c) {
  const T = UI.test && UI.test.ch === c.id ? UI.test : null;
  const pool = c._qs.filter(isObj);
  const best = P.t[c.id];
  if (!T) {
    const n = Math.min(10, pool.length);
    return '<div class="tstart"><div><h2 class="ph2">Chapter test</h2><ul class="trules"><li>' + ic('list') + '<span>' + n + ' random sawal (MCQ aur Assertion-Reason), har level se. Har baar naye sawal.</span></li><li>' + ic('timer') + '<span>Time limit nahi, par board me 1-mark sawal lagbhag 1 minute ka hota hai. Clock upar chalti rahegi.</span></li><li>' + ic('check') + '<span>Submit ke baad har sawal ka solution, aur galat wale Revision me chale jayenge.</span></li></ul>' +
      (n ? '<button class="btn pri" data-act="tstart">Test shuru karo ' + ic('right') + '</button>' : '<p class="muted">Is chapter me abhi MCQ nahi hain.</p>') + '</div>' +
      '<div class="tsr">' + (best ? '<span class="rg">' + ring(100 * best.best / best.n, 150, 12) + '<span>' + best.best + '/' + best.n + '<small>best score</small></span></span><span>Pichhla test: ' + best.last + '/' + best.n + '</span>' : '<span class="big0">' + n + '</span><span>sawal, target ' + Math.ceil(n * 0.85) + ' sahi</span>') + '</div></div>';
  }
  const qs = T.qs.map(id => c._q[id]).filter(Boolean);
  if (!T.done) {
    const answered = qs.filter(q => T.ans[q.id] != null).length;
    return '<div class="tbar"><span class="tt">' + ic('timer') + '<span id="ttime">0:00</span></span><span class="tdots">' + qs.map(q => '<i data-d="' + q.id + '" class="' + (T.ans[q.id] != null ? 'on' : '') + '"></i>').join('') + '</span><span class="tcount muted">' + answered + '/' + qs.length + ' answered</span><span class="tbtns"><button class="btn ghost" data-act="tquit">Chhodo</button><button class="btn pri" data-act="tsubmit">Submit</button></span></div><div class="qlist">' +
      qs.map((q, i) => '<article class="q" data-tq="' + q.id + '"><div class="qh"><span class="qn">Q' + (i + 1) + '</span>' + lvBadge(q.lv) + '<span>' + QT[q.type] + '</span></div><div class="stem md">' + md(q.stem, c) + '</div><ol class="opts">' +
        q.opts.map((o, j) => '<li><button class="opt' + (T.ans[q.id] === j ? ' sel' : '') + '" data-act="tans" data-q="' + q.id + '" data-o="' + j + '" aria-pressed="' + (T.ans[q.id] === j) + '"><span class="ol">' + 'abcd'[j] + '</span><span class="md">' + md(o, c) + '</span></button></li>').join('') + '</ol></article>').join('') +
      '</div><p style="margin-top:18px"><button class="btn pri" data-act="tsubmit">Submit test</button></p>';
  }
  const sc = qs.filter(q => T.ans[q.id] === q.key).length;
  const mins = Math.floor(T.secs / 60), secs = T.secs % 60, fr = sc / qs.length;
  return '<div class="tres"><span class="rg">' + ring(100 * fr, 170, 14) + sc + '/' + qs.length + '</span><div><h2>' + (fr >= 0.85 ? 'Zabardast, board level pe ready' : fr >= 0.6 ? 'Theek hai, 85+ ke liye thoda aur' : 'Lessons dobara padhne ka time') + '</h2><p class="muted">Time: ' + mins + ' min ' + secs + ' sec' + (best ? '. Best: ' + best.best + '/' + best.n : '') + '</p><p>' +
    (fr >= 0.85 ? 'Ye chapter board level pe ready hai. Ab L4 practice karo taaki kuch bhi naya na lage.' : fr >= 0.6 ? 'Neeche galat wale sawal dekho, unke lessons dobara padho, phir naya test do.' : 'Pehle L1 aur L2 lessons dobara padho, practice karo, phir test do.') + '</p>' +
    '<div class="qact"><button class="btn pri" data-act="tstart">' + ic('retry') + 'Naya test</button><button class="btn" data-act="tquit">Wapas</button></div></div></div><h2 class="sec-h" style="margin-top:30px">Review</h2><div class="qlist">' +
    qs.map((q, i) => {
      const a = T.ans[q.id];
      return '<article class="q"><div class="qh"><span class="qn">Q' + (i + 1) + '</span>' + (a === q.key ? '<span class="verdict r">' + ic('check') + 'Sahi</span>' : '<span class="verdict w">' + ic('x') + (a == null ? 'Chhoda' : 'Galat') + '</span>') + '</div><div class="stem md">' + md(q.stem, c) + '</div><ol class="opts">' +
        q.opts.map((o, j) => '<li><button class="opt' + (j === q.key ? ' right' : j === a ? ' wrong' : '') + '" disabled><span class="ol">' + 'abcd'[j] + '</span><span class="md">' + md(o, c) + '</span></button></li>').join('') + '</ol>' + solBlock(c, q) + '</article>';
    }).join('') + '</div>';
}
let timerH = null;
function tick() {
  clearInterval(timerH);
  const el = document.getElementById('ttime');
  if (!el || !UI.test || UI.test.done) return;
  const upd = () => { const s = Math.floor((Date.now() - UI.test.start) / 1000); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  upd(); timerH = setInterval(() => { if (!document.body.contains(el)) { clearInterval(timerH); return; } upd(); }, 1000);
}
/* revision: wrong + starred questions across chapters */
function revise() {
  setNav('revise');
  const ids = new Set(revIds());
  const chs = [...new Set([...ids].map(k => k.split('/')[0]))];
  const head = '<section class="band s-rev"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>›</span><span>Revision</span></nav><h1>Galtiyan aur starred sawal</h1><div class="bmeta"><span>' + ids.size + ' sawal</span><span>Exam se pehle ye list khatam karo</span></div><div style="height:30px"></div></div></section>';
  if (!chs.length) { app.innerHTML = head + '<div class="wrap cbody"><div class="empty">Abhi koi galat ya starred sawal nahi. Practice karte waqt mushkil sawal pe ★ dabao, woh yahan aa jayega.</div></div>'; return; }
  app.innerHTML = head + '<div class="wrap loading">Load ho raha hai…</div>';
  Promise.all(chs.map(id => loadCh(id).catch(() => null))).then(list => {
    if (location.hash.slice(1) !== 'revise') return;
    let html = '';
    list.filter(Boolean).sort((a, b) => CHAPS.indexOf(byId[a.id]) - CHAPS.indexOf(byId[b.id])).forEach(c => {
      const qs = c._qs.filter(q => ids.has(q.id));
      if (!qs.length) return;
      const mf = byId[c.id];
      html += '<div class="s-' + mf.s + '"><h2 class="rv-ch"><a href="#' + c.id + '">' + SUBJ[mf.s].name + ' Ch ' + mf.n + ': ' + esc(mf.name) + '</a><span class="pill">' + qs.length + ' sawal</span></h2><div class="qlist">' + qs.map(q => qCard(c, q, c._qs.indexOf(q) + 1)).join('') + '</div></div>';
    });
    app.innerHTML = head + '<div class="wrap cbody">' + (html || '<div class="empty">Kuch nahi mila.</div>') + '</div>';
  });
}

/* ---------------- routing + events ---------------- */
function route() {
  const h = location.hash.slice(1) || 'home';
  if (SUBJ[h]) subject(h);
  else if (byId[h]) chapter(h);
  else if (h === 'revise') revise();
  else home();
  window.scrollTo(0, 0);
}
function softRender() {
  const h = location.hash.slice(1) || 'home', y = window.scrollY;
  if (byId[h] && curCh && curCh.id === h) renderChapter(curCh, true);
  else if (h === 'home' || SUBJ[h]) { route(); window.scrollTo(0, y); }
}
window.addEventListener('hashchange', route);
app.addEventListener('input', e => { if (e.target.matches('input[type=range][data-s]')) calc(e.target.dataset.s); });
app.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act, c = curCh;
  const qid = b.dataset.q;
  const qc = qid ? PCM.chapters[qid.split('/')[0]] : null;
  const q = qc && qc._q ? qc._q[qid] : null;
  if (act === 'print') { window.print(); return; }
  if (act === 'lpick') { const nav = b.closest('.lnav'); const o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); return; }
  if (act === 'tab') { UI.tab[c.id] = b.dataset.tab; saveUI(); renderChapter(c); window.scrollTo(0, 0); return; }
  if (act === 'les') { e.preventDefault(); UI.les[c.id] = +b.dataset.i; UI.tab[c.id] = 'learn'; saveUI(); renderChapter(c); scrollToLesson(); return; }
  if (act === 'done-next') {
    const lid = b.dataset.l; if (!isDone(c.id, lid)) { P.les[c.id + '/' + lid] = Date.now(); save(c.id); }
    const i = +b.dataset.i;
    if (i >= c._les.length - 1) { UI.tab[c.id] = 'practice'; saveUI(); renderChapter(c); window.scrollTo(0, 0); }
    else { UI.les[c.id] = i + 1; saveUI(); renderChapter(c); scrollToLesson(); }
    return;
  }
  if (act === 'undone') { P.les[c.id + '/' + b.dataset.l] = -Date.now(); save(c.id); renderChapter(c, true); return; }
  if (act === 'filt') { const k = b.dataset.k; UI.filt[k] = k === 'lv' ? +b.dataset.v : b.dataset.v; saveUI(); renderChapter(c, true); return; }
  if (act === 'star' && q) { P.bm[qid] = isStar(qid) ? -Date.now() : Date.now(); save(qid); b.classList.toggle('on', isStar(qid)); return; }
  if (act === 'opt' && q) { const o = +b.dataset.o; P.q[qid] = { r: o === q.key ? 1 : 0, a: o, at: Date.now() }; save(qid); swapCard(qid, true); return; }
  if (act === 'retry' && q) { swapCard(qid, 'fresh'); return; }
  if (act === 'showsol' && q) { swapCard(qid, true); return; }
  if (act === 'reveal' && q) { swapCard(qid, true); return; }
  if (act === 'self' && q) { P.q[qid] = { r: +b.dataset.r, at: Date.now() }; save(qid); swapCard(qid, true); return; }
  if (act === 'tstart') {
    const pool = c._qs.filter(isObj).slice();
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    UI.test = { ch: c.id, qs: pool.slice(0, 10).map(x => x.id), ans: {}, start: Date.now(), done: false };
    saveUI(); renderChapter(c); window.scrollTo(0, 0); return;
  }
  if (act === 'tans' && UI.test) {
    UI.test.ans[qid] = +b.dataset.o; saveUI();
    const art = b.closest('.q');
    art.querySelectorAll('.opt').forEach(x => { const on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on); });
    const n = UI.test.qs.filter(id => UI.test.ans[id] != null).length;
    const cnt = app.querySelector('.tbar .tcount'); if (cnt) cnt.textContent = n + '/' + UI.test.qs.length + ' answered';
    const dot = app.querySelector('.tdots i[data-d="' + CSS.escape(qid) + '"]'); if (dot) dot.classList.add('on');
    return;
  }
  if (act === 'tsubmit' && UI.test) {
    const T = UI.test, qs = T.qs.map(id => c._q[id]).filter(Boolean);
    const left = qs.filter(x => T.ans[x.id] == null).length;
    if (left && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = left + ' bache hain. Phir bhi submit?'; return; }
    T.done = true; T.secs = Math.round((Date.now() - T.start) / 1000);
    const sc = qs.filter(x => T.ans[x.id] === x.key).length, now = Date.now();
    qs.forEach(x => { if (T.ans[x.id] != null) P.q[x.id] = { r: T.ans[x.id] === x.key ? 1 : 0, a: T.ans[x.id], at: now }; });
    const prev = P.t[c.id];
    P.t[c.id] = { best: Math.max(prev ? prev.best : 0, sc), last: sc, n: qs.length, at: now };
    save(c.id); saveUI(); renderChapter(c); window.scrollTo(0, 0); return;
  }
  if (act === 'tquit') { UI.test = null; saveUI(); renderChapter(c); return; }
});
function scrollToLesson() {
  const el = window.innerWidth <= 900 ? app.querySelector('.lnav') : document.getElementById('lesson');
  if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
}
const foot = document.getElementById('foot');
if (foot) foot.insertAdjacentHTML('beforeend', ' <span id="syncnote"></span> <span>Content updated: ' + esc(MF.updated) + '.</span>');
footNote();
route();
initSync();
}
