{
'use strict';
const PCM = window.PCM, MF = window.PCM_MANIFEST;
const app = document.getElementById('app');
const esc = s => PCM.esc(s);
const SUBJ = MF.subjects, CHAPS = MF.chapters;
const byId = Object.fromEntries(CHAPS.map(c => [c.id, c]));
const LVN = { '-1': 'Start', 0: 'Zero se', 1: 'NCERT core', 2: 'Board pakka', 3: 'Competency', 4: 'Max level' };
const QLV = { 1: 'Basic', 2: 'Board', 3: 'Competency', 4: 'Max' };
const QT = { mcq: 'MCQ', ar: 'Assertion-Reason', vsa: 'Very short', sa: 'Short answer', la: 'Long answer', case: 'Case-based', num: 'Numerical' };
const isObj = q => q.key >= 0;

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
let UI = Object.assign({ tab: {}, les: {}, filt: { lv: 0, ty: 'all', st: 'all' }, test: null }, lsGet(UKEY) || {});
if (!UI.filt) UI.filt = { lv: 0, ty: 'all', st: 'all' };
const saveUI = () => lsSet(UKEY, UI);
const SYNC = { db: null, uid: null, ready: false, t: {}, busy: {}, again: {}, state: 'local' };
function save(id) {
  lsSet(KEY, P);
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
    for (const s of Object.keys(SUBJ)) {
      let first = true;
      col.doc('p-' + s).onSnapshot(snap => {
        const fromCache = snap.metadata && snap.metadata.fromCache;
        if (snap.exists && mergeIn(snap.data()) && !UI.test) softRender();
        if (first && !fromCache) { first = false; answered++; if (answered === Object.keys(SUBJ).length) { clearTimeout(timer); SYNC.ready = true; SYNC.state = 'sync'; footNote(); for (const k of Object.keys(SUBJ)) push(k); } }
      }, err => { console.warn('sync read failed', err); clearTimeout(timer); });
    }
  } catch (e) { console.warn('sync unavailable', e); }
}
function footNote() {
  const f = document.getElementById('syncnote');
  if (f) f.textContent = SYNC.state === 'sync' ? 'Progress tumhare account me save ho raha hai (har device pe dikhega).' : 'Progress is browser me save ho raha hai.';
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
  document.querySelectorAll('#topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h || (byId[h] && a.getAttribute('href') === '#' + byId[h].s)));
}
function home() {
  setNav('home');
  const last = P.last && byId[P.last.id];
  const exams = Object.keys(SUBJ).map(s => {
    const d = daysLeft(s);
    return '<a class="exam s-' + s + '" href="#' + s + '"><span class="en">' + SUBJ[s].name + '</span><span class="ed">' + SUBJ[s].day + ', ' + fmtDate(s) + '</span><span class="dl">' + (d > 0 ? d + '<small>din</small>' : d === 0 ? 'Aaj' : 'Ho gaya') + '</span></a>';
  }).join('');
  const blocks = Object.keys(SUBJ).map(s => {
    const S = SUBJ[s], st = subjStats(s);
    const tiles = CHAPS.filter(c => c.s === s).map(c => {
      const cs = c.ready ? chStats(c.id) : null;
      return '<a class="tile' + (c.ready ? '' : ' soon') + '" href="#' + c.id + '" style="--p:' + (cs ? cs.pct : 0) + '%" title="' + esc(c.name) + '"><span class="fill"></span>' +
        '<span class="tr"><span>' + c.n + '</span><span>' + esc(c.w) + ' M</span></span><b class="sym">' + esc(c.sym) + '</b><span class="tname">' + esc(c.name) + '</span>' +
        '<span class="tp">' + (c.ready ? cs.pct + '% done' : 'Jaldi aa raha') + '</span></a>';
    }).join('');
    return '<section class="pblock s-' + s + '"><h2><a href="#' + s + '">' + S.name + '</a><span>' + S.theory + ' marks theory · ' + st.ready + '/' + st.total + ' chapters ready · ' + st.pct + '% complete</span></h2><div class="tiles">' + tiles + '</div></section>';
  }).join('');
  app.innerHTML =
    '<div class="wrap hero"><div class="herogrid"><div><h1>Class 12 PCM: zero se 85+ tak</h1>' +
    '<p class="lede">CBSE 2026-27 ka syllabus, deleted topics hata ke. Har chapter basics se max level tak: lessons, formula sheet, 4 level ki practice (step-by-step solutions ke saath) aur chapter test.</p>' +
    (last ? '<div class="resume s-' + last.s + '"><a class="btn pri" href="#' + last.id + '">Wahi se continue karo: ' + esc(last.name) + '</a></div>' : '<div class="resume s-phy"><a class="btn pri" href="#phy-01">Shuru karo: Physics chapter 1</a></div>') +
    '</div><div><p class="small muted" style="margin:0 0 6px">Board exam me kitne din bache (CBSE date sheet)</p><div class="exams">' + exams + '</div></div></div></div>' +
    '<div class="wrap"><div class="ptable">' + blocks + '</div></div>' +
    '<section class="band2"><div class="wrap"><h2 class="sec-h">Har chapter aise padhna hai</h2><p class="muted" style="margin:0">Ek baar ye 5 steps poore kiye, to woh chapter board ke liye pakka.</p><div class="how">' +
    [['lv0', 'L0 Zero se', 'Basic idea, roz ki life wali example. Kuch nahi aata to bhi yahan se shuru.'],
     ['lv1', 'L1 NCERT core', 'Definitions, laws, NCERT ki har zaroori line. Board ke 1-2 mark yahin se.'],
     ['lv2', 'L2 Board pakka', 'Derivations, standard numericals aur answer likhne ka tareeka.'],
     ['lv3', 'L3 Competency', 'Case-based, assertion-reason, graph aur application wale sawal.'],
     ['lv4', 'L4 Max level', 'HOTS aur tricky sawal. Ye aa gaye to paper me kuch naya nahi lagega.']]
      .map(x => '<div><span class="lv ' + x[0] + '">' + x[1].split(' ')[0] + '</span><b>' + x[1].slice(3) + '</b><p>' + x[2] + '</p></div>').join('') +
    '</div></div></section>' +
    '<section class="band2" style="background:var(--bg)"><div class="wrap"><h2 class="sec-h">85 ke liye theory me kitne chahiye</h2><p class="muted" style="margin:0">Slider se practical/internal ke expected marks set karo. 85% = 100 me se 85.</p><div class="calc">' +
    Object.keys(SUBJ).map(s => '<div class="cc s-' + s + '"><label for="pr-' + s + '">' + SUBJ[s].name + ': ' + SUBJ[s].internalName + ' me <b id="prv-' + s + '"></b>/' + SUBJ[s].internal + '</label><input type="range" id="pr-' + s + '" data-s="' + s + '" min="' + Math.round(SUBJ[s].internal * 0.6) + '" max="' + SUBJ[s].internal + '" value="' + (SUBJ[s].internal - 2) + '"><div class="need" id="need-' + s + '"></div></div>').join('') +
    '</div></div></section>';
  Object.keys(SUBJ).forEach(calc);
}
function calc(s) {
  const r = document.getElementById('pr-' + s); if (!r) return;
  const v = +r.value, S = SUBJ[s], need = 85 - v;
  document.getElementById('prv-' + s).textContent = v;
  document.getElementById('need-' + s).innerHTML = need + '<small>/' + S.theory + ' theory me (' + Math.round(100 * need / S.theory) + '%)</small>';
}
function subject(s) {
  setNav(s);
  const S = SUBJ[s], st = subjStats(s), d = daysLeft(s);
  const units = S.units.map(u => '<div class="unit"><h3>Unit ' + u.u + ': ' + esc(u.name) + '<span>' + u.marks + ' marks</span></h3>' +
    u.ch.map(id => {
      const c = byId[id], cs = c.ready ? chStats(id) : null;
      return '<a class="crow" href="#' + id + '"><span class="no">' + c.n + '</span><span><span class="nm">' + esc(c.name) + '</span><br><span class="rm">' + (c.ready ? plural(c.L, 'lesson') + ' · ' + plural(c.Q, 'question') + (P.t[id] ? ' · Test best ' + P.t[id].best + '/' + P.t[id].n : '') : 'Content jaldi aa raha hai') + '</span></span>' +
        '<span class="pc">' + (c.ready ? cs.pct + '%<small>done</small>' : '<small>soon</small>') + '</span></a>';
    }).join('') + '</div>').join('');
  const pat = '<table><thead><tr><th>Section</th><th>Questions</th><th>Type</th><th style="text-align:right">Marks</th></tr></thead><tbody>' +
    S.pattern.map(p => '<tr><td><b>' + p[0] + '</b></td><td style="white-space:nowrap">' + p[1] + '</td><td>' + p[2] + '</td><td class="n">' + p[3] + '</td></tr>').join('') +
    '<tr><td colspan="3"><b>Total</b></td><td class="n">' + S.theory + '</td></tr></tbody></table>';
  const rem = CHAPS.filter(c => c.s === s).map(c => '<li><b>Ch ' + c.n + ':</b> ' + esc(c.removed) + '</li>').join('');
  app.innerHTML = '<section class="band s-' + s + '"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>›</span><span>' + S.name + '</span></nav>' +
    '<h1>' + S.name + '</h1><div class="bmeta"><span>Paper: ' + S.day + ', ' + fmtDate(s) + ', ' + S.time + '</span><span>' + (d > 0 ? d + ' din baaki' : '') + '</span><span>Theory ' + S.theory + ' + ' + S.internalName + ' ' + S.internal + '</span><span>' + st.ready + '/' + st.total + ' chapters ready</span></div>' +
    '<div class="pbar" title="' + st.pct + '% complete"><i style="width:' + st.pct + '%"></i></div><div style="height:22px"></div></div></section>' +
    '<div class="wrap cbody s-' + s + '"><div class="two"><div class="units">' + units + '</div><div><div class="pattern"><h2 class="sec-h">Paper pattern (CBSE sample paper 2026-27)</h2>' + pat + '<p class="small muted">' + esc(S.notes) + ' Andar ke sawalon me ~33% internal choice milti hai.</p></div>' +
    '<h2 class="sec-h" style="margin-top:26px">Is saal syllabus me kya NAHI hai</h2><ul class="small">' + rem + '</ul></div></div></div>';
}
function chapterHead(c, mf, tab) {
  const S = SUBJ[mf.s], cs = chStats(mf.id), t = P.t[mf.id];
  const tabs = [['learn', 'Seekho'], ['fs', 'Formulas'], ['practice', 'Practice'], ['test', 'Test']];
  return '<section class="band s-' + mf.s + '"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>›</span><a href="#' + mf.s + '">' + S.name + '</a><span>›</span><span>Unit ' + mf.unit + ' (' + mf.unitName + ')</span></nav>' +
    '<h1><span class="cn">' + mf.n + '</span>' + esc(mf.name) + '</h1>' +
    '<div class="bmeta"><span>Unit weight: ' + S.units.find(u => u.ch.includes(mf.id)).marks + ' marks</span><span>' + plural(mf.L, 'lesson') + ' · ' + plural(mf.Q, 'question') + '</span><span>' + cs.pct + '% complete' + (cs.acc != null ? ' · accuracy ' + cs.acc + '%' : '') + '</span>' + (t ? '<span>Test best ' + t.best + '/' + t.n + '</span>' : '') + '</div>' +
    '<div class="pbar"><i style="width:' + cs.pct + '%"></i></div>' +
    (c ? '<div class="tabs" role="tablist">' + tabs.map(x => '<button role="tab" aria-selected="' + (x[0] === tab) + '" class="' + (x[0] === tab ? 'on' : '') + '" data-act="tab" data-tab="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' : '<div style="height:22px"></div>') +
    '</div></section>';
}
function chNav(mf) {
  const list = CHAPS.filter(c => c.s === mf.s), i = list.indexOf(mf);
  const p = list[i - 1], n = list[i + 1];
  return '<div class="wrap s-' + mf.s + '"><nav class="chnav">' + (p ? '<a class="btn" href="#' + p.id + '">← Ch ' + p.n + ': ' + esc(p.name) + '</a>' : '<span></span>') + (n ? '<a class="btn" href="#' + n.id + '">Ch ' + n.n + ': ' + esc(n.name) + ' →</a>' : '<a class="btn" href="#' + mf.s + '">Saare chapters</a>') + '</nav></div>';
}
let curCh = null;
function chapter(id) {
  const mf = byId[id];
  setNav(id);
  if (!mf.ready) {
    app.innerHTML = chapterHead(null, mf) + '<div class="wrap cbody s-' + mf.s + '"><div class="soonbox"><h2 class="sec-h">Ye chapter abhi likha ja raha hai</h2><p>Is chapter ke lessons, formula sheet aur practice jaldi isi page pe aa jayenge. Tab tak NCERT padho aur neeche diye removed topics skip karo.</p><p><b>Syllabus me nahi:</b> ' + esc(mf.removed) + '</p><a class="btn pri" href="#' + mf.s + '">Ready chapters dekho</a></div></div>' + chNav(mf);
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
function renderChapter(c, keepScroll) {
  const mf = byId[c.id];
  const tab = UI.tab[c.id] || 'learn';
  let body = '';
  if (tab === 'learn') body = learnView(c);
  else if (tab === 'fs') body = '<article class="lesson md">' + md(c.fs, c) + '</article>';
  else if (tab === 'practice') body = practiceView(c);
  else body = testView(c);
  const y = window.scrollY;
  app.innerHTML = chapterHead(c, mf, tab) + '<div class="wrap cbody s-' + mf.s + '">' + body + '</div>' + chNav(mf);
  if (keepScroll) window.scrollTo(0, y);
  tick();
}
function learnView(c) {
  const L = c._les;
  let i = UI.les[c.id] || 0; if (i >= L.length) i = 0;
  const l = L[i];
  const nav = L.map((x, j) => '<li><button class="ln' + (j === i ? ' on' : '') + (isDone(c.id, x.id) ? ' done' : '') + '" data-act="les" data-i="' + j + '">' + lvBadge(x.lv) + '<span>' + esc(x.t) + '</span><span class="tick">✓</span></button></li>').join('');
  const last = i === L.length - 1;
  const doneNow = isDone(c.id, l.id);
  const foot = '<div class="lfoot">' + (i > 0 ? '<button class="btn" data-act="les" data-i="' + (i - 1) + '">← Pichhla</button>' : '<span></span>') +
    (l.id === 'overview' ? '<button class="btn pri" data-act="les" data-i="1">Lesson 1 shuru karo →</button>' :
      '<span style="display:flex;gap:8px;flex-wrap:wrap">' + (doneNow ? '<button class="btn" data-act="undone" data-l="' + esc(l.id) + '">Done hata do</button>' : '') +
      (last ? '<button class="btn pri" data-act="done-next" data-l="' + esc(l.id) + '" data-i="' + i + '">' + (doneNow ? '' : 'Ho gaya ✓, ') + 'ab practice karo →</button>' :
        '<button class="btn pri" data-act="done-next" data-l="' + esc(l.id) + '" data-i="' + i + '">' + (doneNow ? 'Agla lesson →' : 'Ho gaya ✓, agla lesson →') + '</button>') + '</span>') + '</div>';
  const extra = l.id === 'overview' ? '<h3 style="margin-top:26px">Is chapter ka roadmap</h3><ol>' + c.les.map((x, j) => '<li><a href="#' + c.id + '" data-act="les" data-i="' + (j + 1) + '">' + esc(x.t) + '</a> <span class="lv lv' + x.lv + '">L' + x.lv + ' ' + LVN[x.lv] + '</span></li>').join('') + '</ol>' : '';
  return '<div class="learn"><aside class="lnav" aria-label="Lessons"><ol>' + nav + '</ol></aside><article class="lesson" id="lesson"><header>' + lvBadge(l.lv) + ' <span class="small muted">' + (l.lv < 0 ? 'Pehle ye padho' : LVN[l.lv] + ' · Lesson ' + i + ' of ' + (L.length - 1)) + '</span><h2>' + esc(l.t) + '</h2></header><div class="md">' + md(l.md, c) + extra + '</div>' + foot + '</article></div>';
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
  const done = c._qs.filter(q => P.q[q.id]).length;
  return '<div class="filters"><span class="flab">Level</span><div class="chips">' + chip('lv', 0, 'Sab (' + c._qs.length + ')') + [1, 2, 3, 4].map(l => chip('lv', l, 'L' + l + ' ' + QLV[l] + ' (' + cnt(l) + ')')).join('') + '</div>' +
    '<span class="flab">Type aur status</span><div class="chips">' + chip('ty', 'all', 'Har type') + chip('ty', 'obj', 'MCQ / A-R') + chip('ty', 'sub', 'Likhne wale') + '</div><div class="chips">' + chip('st', 'all', 'Sab') + chip('st', 'new', 'Bache hue') + chip('st', 'wrong', 'Galat wale') + chip('st', 'star', '★ Starred') + '</div></div>' +
    '<p class="small muted">' + done + '/' + c._qs.length + ' attempt ho gaye. MCQ pe click karte hi answer check hoga. Likhne wale sawal pehle copy me khud karo, phir solution dekh ke khud ko mark karo.</p>' +
    '<div class="prac"><div class="qlist">' + (qs.length ? qs.map(q => qCard(c, q, c._qs.indexOf(q) + 1)).join('') : '<div class="empty">Is filter me koi sawal nahi. Filter badlo.</div>') + '</div>' + scoreCard(c) + '</div>';
}
function scoreCard(c) {
  let wrong = 0;
  const rows = [1, 2, 3, 4].map(l => {
    const qs = c._qs.filter(q => q.lv === l), att = qs.filter(q => P.q[q.id]);
    const ok = att.reduce((a, q) => a + (+P.q[q.id].r || 0), 0);
    wrong += att.filter(q => P.q[q.id].r < 1).length;
    const pa = qs.length ? 100 * att.length / qs.length : 0, po = qs.length ? 100 * ok / qs.length : 0;
    return '<div class="srow"><div class="sl"><span><span class="lv lv' + l + '">L' + l + '</span> ' + QLV[l] + '</span><span>' + att.length + '/' + qs.length + ' kiye · ' + (Math.round(ok * 10) / 10) + ' sahi</span></div><div class="sb"><i style="width:' + pa + '%"></i><b style="width:' + po + '%"></b></div></div>';
  }).join('');
  return '<aside class="scard"><h3>Tumhara scorecard</h3>' + rows + '<p class="small muted" style="margin:6px 0 0">Hara = sahi, halka = attempt kiya.</p>' + (wrong ? '<button class="btn" data-act="filt" data-k="st" data-v="wrong">Galat wale ' + wrong + ' dobara karo</button>' : '') + '<button class="btn" data-act="tab" data-tab="test">Chapter test do</button></aside>';
}
function qHead(q, num) {
  return '<div class="qh"><span class="qn">Q' + num + '</span><span class="lv lv' + q.lv + '">L' + q.lv + ' ' + QLV[q.lv] + '</span><span>' + QT[q.type] + ' · ' + plural(q.marks, 'mark') + '</span>' + (q.tag ? '<span class="tag">' + esc(q.tag) + '</span>' : '') +
    '<button class="star' + (isStar(q.id) ? ' on' : '') + '" data-act="star" data-q="' + q.id + '" aria-label="Revision ke liye star karo" title="Revision ke liye star karo">★</button></div>';
}
function solBlock(c, q) {
  return '<div class="sol"><span class="solh">Solution</span>' + (q.ans ? '<div class="ans md">Answer: ' + md(q.ans, c).replace(/^<p>|<\/p>$/g, '') + '</div>' : '') + '<div class="md">' + md(q.sol, c) + '</div></div>';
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
      h += '<div class="qact"><span class="verdict ' + (r.r >= 1 ? 'r">Sahi ✓' : 'w">Galat. Sahi answer (' + 'abcd'[q.key] + ')') + '</span><button class="btn" data-act="retry" data-q="' + q.id + '">Dobara karo</button>' + (open ? '' : '<button class="btn" data-act="showsol" data-q="' + q.id + '">Solution</button>') + '</div>';
      if (open) h += solBlock(c, q);
    }
  } else {
    if (open && open !== 'fresh') {
      h += solBlock(c, q) + '<div class="self"><span class="small muted">Tumhara answer kaisa tha?</span>' +
        [[1, 'Poora sahi'], [0.5, 'Aadha sahi'], [0, 'Galat / nahi aaya']].map(x => '<button class="btn' + (r && r.r === x[0] ? ' on' : '') + '" data-act="self" data-q="' + q.id + '" data-r="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    } else {
      h += '<div class="qact"><button class="btn pri" data-act="reveal" data-q="' + q.id + '">Solution dekho</button>' + (r ? '<span class="verdict ' + (r.r >= 1 ? 'r">Pichhli baar: sahi' : r.r > 0 ? 'w">Pichhli baar: aadha' : 'w">Pichhli baar: galat') + '</span>' : '') + '</div>';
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
    return '<div class="tstart"><h2 class="sec-h">Chapter test</h2><p>' + n + ' random MCQ / Assertion-Reason sawal, har level se. Time limit nahi, par board me 1-mark sawal ~1 minute me karna hota hai, to clock dekhte rehna.</p>' +
      (best ? '<p><b>Best score: ' + best.best + '/' + best.n + '</b> · Pichhla: ' + best.last + '/' + best.n + '</p>' : '') +
      (n ? '<button class="btn pri" data-act="tstart">Test shuru karo</button>' : '<p class="muted">Is chapter me abhi MCQ nahi hain.</p>') + '</div>';
  }
  const qs = T.qs.map(id => c._q[id]).filter(Boolean);
  if (!T.done) {
    const answered = Object.keys(T.ans).length;
    return '<div class="tbar"><span class="tt" id="ttime">0:00</span><span class="muted">' + answered + '/' + qs.length + ' answered</span><span style="margin-left:auto;display:flex;gap:8px"><button class="btn" data-act="tquit">Chhodo</button><button class="btn pri" data-act="tsubmit">Submit</button></span></div><div class="qlist">' +
      qs.map((q, i) => '<article class="q" data-tq="' + q.id + '"><div class="qh"><span class="qn">Q' + (i + 1) + '</span><span class="lv lv' + q.lv + '">L' + q.lv + '</span><span>' + QT[q.type] + '</span></div><div class="stem md">' + md(q.stem, c) + '</div><ol class="opts">' +
        q.opts.map((o, j) => '<li><button class="opt' + (T.ans[q.id] === j ? ' sel' : '') + '" data-act="tans" data-q="' + q.id + '" data-o="' + j + '" aria-pressed="' + (T.ans[q.id] === j) + '"><span class="ol">' + 'abcd'[j] + '</span><span class="md">' + md(o, c) + '</span></button></li>').join('') + '</ol></article>').join('') +
      '</div><p style="margin-top:16px"><button class="btn pri" data-act="tsubmit">Submit test</button></p>';
  }
  const sc = qs.filter(q => T.ans[q.id] === q.key).length;
  const mins = Math.floor(T.secs / 60), secs = T.secs % 60;
  return '<div class="tstart" style="max-width:none"><div class="score">' + sc + '/' + qs.length + '</div><p>Time: ' + mins + ' min ' + secs + ' sec' + (best ? ' · Best: ' + best.best + '/' + best.n : '') + '</p><p>' +
    (sc / qs.length >= 0.85 ? 'Zabardast. Ye chapter board level pe ready hai. Ab L4 practice karo.' : sc / qs.length >= 0.6 ? 'Theek hai, par 85+ ke liye galat wale sawalon ke lessons dobara padho.' : 'Lessons dobara padho (khaas kar L1 aur L2), phir test do.') + '</p>' +
    '<div class="qact"><button class="btn pri" data-act="tstart">Naya test</button><button class="btn" data-act="tquit">Wapas</button></div></div><h2 class="sec-h" style="margin-top:24px">Review</h2><div class="qlist">' +
    qs.map((q, i) => {
      const a = T.ans[q.id];
      return '<article class="q"><div class="qh"><span class="qn">Q' + (i + 1) + '</span><span class="verdict ' + (a === q.key ? 'r">Sahi ✓' : 'w">' + (a == null ? 'Chhoda' : 'Galat')) + '</span></div><div class="stem md">' + md(q.stem, c) + '</div><ol class="opts">' +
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
  const ids = new Set();
  for (const k in P.q) if (P.q[k].r < 1) ids.add(k);
  for (const k in P.bm) if (P.bm[k] > 0) ids.add(k);
  const chs = [...new Set([...ids].map(k => k.split('/')[0]))].filter(id => byId[id] && byId[id].ready);
  const head = '<section class="band s-chem"><div class="wrap"><nav class="crumb"><a href="#home">Home</a><span>›</span><span>Revision</span></nav><h1>Galtiyan aur starred sawal</h1><div class="bmeta"><span>Jo sawal galat hue ya tumne ★ kiye, sab yahan. Exam se pehle ye list khatam karo.</span></div><div style="height:22px"></div></div></section>';
  if (!chs.length) { app.innerHTML = head + '<div class="wrap cbody"><div class="empty">Abhi koi galat ya starred sawal nahi. Practice karte waqt mushkil sawal pe ★ dabao, woh yahan aa jayega.</div></div>'; return; }
  app.innerHTML = head + '<div class="wrap loading">Load ho raha hai…</div>';
  Promise.all(chs.map(id => loadCh(id).catch(() => null))).then(list => {
    if (location.hash.slice(1) !== 'revise') return;
    let html = '';
    list.filter(Boolean).sort((a, b) => CHAPS.indexOf(byId[a.id]) - CHAPS.indexOf(byId[b.id])).forEach(c => {
      const qs = c._qs.filter(q => ids.has(q.id));
      if (!qs.length) return;
      const mf = byId[c.id];
      html += '<div class="s-' + mf.s + '"><h2 class="rv-ch"><a href="#' + c.id + '">' + SUBJ[mf.s].name + ' Ch ' + mf.n + ': ' + esc(mf.name) + '</a> <span class="small muted">(' + qs.length + ')</span></h2><div class="qlist">' + qs.map(q => qCard(c, q, c._qs.indexOf(q) + 1)).join('') + '</div></div>';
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
    const cnt = app.querySelector('.tbar .muted'); if (cnt) cnt.textContent = Object.keys(UI.test.ans).length + '/' + UI.test.qs.length + ' answered';
    return;
  }
  if (act === 'tsubmit' && UI.test) {
    const T = UI.test, qs = T.qs.map(id => c._q[id]).filter(Boolean);
    if (Object.keys(T.ans).length < qs.length && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = (qs.length - Object.keys(T.ans).length) + ' bache hain. Phir bhi submit?'; return; }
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
  const el = document.getElementById('lesson');
  if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
  const on = app.querySelector('.ln.on');
  if (on && window.innerWidth <= 900) on.scrollIntoView({ block: 'nearest', inline: 'center' });
}
const foot = document.getElementById('foot');
if (foot) foot.insertAdjacentHTML('beforeend', ' <span id="syncnote"></span> <span>Content updated: ' + esc(MF.updated) + '.</span>');
footNote();
route();
initSync();
}
