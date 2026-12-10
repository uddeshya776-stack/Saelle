/* parse.js: shared by the site and the build validator.
   Chapter files call PCM.add({...}); text fields use R`...` (String.raw) so LaTeX backslashes survive. */
(function (G) {
  'use strict';
  const PCM = G.PCM = G.PCM || { chapters: {} };
  G.R = String.raw;
  PCM.add = function (c) { PCM.chapters[c.id] = c; };

  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = PCM.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ESC[c]);

  PCM.hash = function (s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  };

  const dedent = PCM.dedent = function (s) {
    s = String(s || '').replace(/\r/g, '').replace(/^\s*\n/, '').replace(/\s+$/, '');
    const lines = s.split('\n');
    let min = Infinity;
    for (const l of lines) { if (!l.trim()) continue; const m = l.match(/^[ \t]*/)[0].length; if (m < min) min = m; }
    if (!isFinite(min) || min === 0) return s;
    return lines.map(l => l.slice(min)).join('\n');
  };

  let mathFn = (tex, display) => (display ? '<div class="tex">' : '<code class="tex">') + esc(tex) + (display ? '</div>' : '</code>');
  PCM.setMath = f => { mathFn = f; };

  const CALL = { note: 'Samjho', warn: 'Galti mat karna', tip: 'Board tip', key: 'Yaad rakho' };
  const CALLRE = [[/^!>\s?(.*)$/, 'warn'], [/^\*>\s?(.*)$/, 'tip'], [/^=>\s?(.*)$/, 'key'], [/^>\s?(.*)$/, 'note']];

  /* Mini markdown: ## h3, ### h4, - bullets (2-space nest), 1. lists, | tables |, callouts (> !> *> =>),
     ?> question || answer, [[fig:key|caption]], $inline$, $$display$$, **bold**, ==mark==, -> arrows.
     Lines of a paragraph keep their line breaks (good for step-by-step working). */
  PCM.md = function (src, ctx) {
    ctx = ctx || {};
    const maths = [];
    let s = dedent(src);
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => { maths.push([t.trim(), true]); return '\n\u0001D' + (maths.length - 1) + '\u0001\n'; });
    s = s.replace(/\$([^$\n]+?)\$/g, (m, t) => { maths.push([t.trim(), false]); return '\u0001I' + (maths.length - 1) + '\u0001'; });
    const tok = t => t.replace(/\u0001([DI])(\d+)\u0001/g, (m, k, i) => mathFn(maths[+i][0], maths[+i][1]));
    const inl = t => tok(esc(t)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/==(.+?)==/g, '<mark>$1</mark>')
      .replace(/(^|\s)&lt;-&gt;(?=\s|$)/g, '$1⇌')
      .replace(/(^|\s)-&gt;(?=\s|$)/g, '$1→')
      .replace(/(^|\s)=&gt;(?=\s|$)/g, '$1⇒'));
    const out = [];
    let para = [], list = null, table = null, call = null;
    const flushList = () => {
      if (!list) return;
      let html = '', stack = [];
      for (const it of list) {
        while (stack.length > it.d + 1) html += '</li></' + stack.pop() + '>';
        if (stack.length === it.d + 1 && stack[stack.length - 1] !== it.t) html += '</li></' + stack.pop() + '>';
        if (stack.length < it.d + 1) { html += '<' + it.t + (it.n > 1 ? ' start="' + it.n + '"' : '') + '>'; stack.push(it.t); }
        else html += '</li>';
        html += '<li>' + inl(it.x);
      }
      while (stack.length) html += '</li></' + stack.pop() + '>';
      out.push(html); list = null;
    };
    const flush = () => {
      if (para.length) { out.push('<p>' + para.map(inl).join('<br>') + '</p>'); para = []; }
      flushList();
      if (table) {
        const rows = table.filter(r => !/^\|?\s*:?-{2,}/.test(r)).map(r => r.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(x => x.trim()));
        const head = rows.shift() || [];
        out.push('<div class="tw"><table><thead><tr>' + head.map(h => '<th>' + inl(h) + '</th>').join('') + '</tr></thead><tbody>' +
          rows.map(r => '<tr>' + r.map((x, i) => '<td data-l="' + esc(head[i] || '') + '">' + inl(x) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
        table = null;
      }
      if (call) { out.push('<div class="call ' + call.k + '"><b class="ct">' + CALL[call.k] + '</b><div>' + call.lines.map(inl).join('<br>') + '</div></div>'); call = null; }
    };
    for (const raw of s.split('\n')) {
      const line = raw.replace(/\s+$/, '');
      let m;
      if (!line.trim()) { flush(); continue; }
      if ((m = line.match(/^\s*\u0001D(\d+)\u0001$/))) { flush(); out.push('<div class="mb">' + tok(line.trim()) + '</div>'); continue; }
      if ((m = line.match(/^(#{2,3})\s+(.*)$/))) { flush(); out.push(m[1].length === 2 ? '<h3>' + inl(m[2]) + '</h3>' : '<h4>' + inl(m[2]) + '</h4>'); continue; }
      if (line === '---') { flush(); out.push('<hr>'); continue; }
      if ((m = line.match(/^\[\[fig:([\w-]+)(?:\|(.*))?\]\]$/))) {
        flush();
        const svg = ctx.figs && ctx.figs[m[1]];
        if (ctx.strict && !svg) throw new Error('Missing figure: ' + m[1]);
        out.push('<figure class="fg">' + (svg || '') + (m[2] ? '<figcaption>' + inl(m[2]) + '</figcaption>' : '') + '</figure>');
        continue;
      }
      if ((m = line.match(/^\?>\s?(.*)$/))) {
        flush();
        const [q, a] = m[1].split(' || ');
        if (ctx.strict && !a) throw new Error('Quick check without answer: ' + m[1]);
        out.push('<details class="qc"><summary><span class="qct">Khud check karo</span> ' + inl(q) + '</summary><div>' + inl(a || '') + '</div></details>');
        continue;
      }
      let ck = null;
      for (const [re, k] of CALLRE) { const mm = line.match(re); if (mm) { ck = [k, mm[1]]; break; } }
      if (ck) {
        if (call && call.k === ck[0]) { call.lines.push(ck[1]); continue; }
        flush(); call = { k: ck[0], lines: [ck[1]] }; continue;
      }
      if (line.trim().startsWith('|')) { if (!table) flush(); table = table || []; table.push(line.trim()); continue; }
      if ((m = line.match(/^(\s*)(-|\d+[.)])\s+(.*)$/))) {
        if (!list) flush();
        list = list || [];
        list.push({ d: Math.min(2, Math.floor(m[1].length / 2)), t: m[2] === '-' ? 'ul' : 'ol', x: m[3], n: m[2] === '-' ? 1 : parseInt(m[2], 10) });
        continue;
      }
      if (list && /^\s{2,}\S/.test(raw)) { list[list.length - 1].x += ' ' + line.trim(); continue; }
      if (list || table || call) flush();
      para.push(line.trim());
    }
    flush();
    return out.join('\n');
  };

  /* SVG diagram helpers for chapter figures (classes styled in index.html: k line, a accent, m muted, d dashed, sh shaded) */
  const F = PCM.F = {};
  const r1 = v => Math.round(v * 10) / 10;
  F.svg = (w, h, body, label) => '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + esc(label || 'diagram') + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
  F.ln = (x1, y1, x2, y2, cls) => '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" class="' + (cls || 'k') + '"/>';
  F.head = (x, y, ang, cls, s) => {
    s = s || 9; const a = ang * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
    const bx = x - s * c, by = y - s * sn;
    return '<polygon points="' + r1(x) + ',' + r1(y) + ' ' + r1(bx + s * .45 * sn) + ',' + r1(by - s * .45 * c) + ' ' + r1(bx - s * .45 * sn) + ',' + r1(by + s * .45 * c) + '" class="' + (cls || 'kf') + '"/>';
  };
  F.ar = (x1, y1, x2, y2, cls) => F.ln(x1, y1, x2, y2, cls) + F.head(x2, y2, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI, (cls || 'k').split(' ')[0] + 'f');
  F.p = (d, cls) => '<path d="' + d + '" class="' + (cls || 'k') + '"/>';
  F.c = (x, y, r, cls) => '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" class="' + (cls || 'k') + '"/>';
  F.e = (x, y, rx, ry, cls) => '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + rx + '" ry="' + ry + '" class="' + (cls || 'k') + '"/>';
  F.rect = (x, y, w, h, cls, rx) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + ' class="' + (cls || 'k') + '"/>';
  F.t = (x, y, s, cls, anchor) => '<text x="' + r1(x) + '" y="' + r1(y) + '" class="' + (cls || '') + '" text-anchor="' + (anchor || 'middle') + '">' + esc(s) + '</text>';
  F.q = (x, y, sign, r) => F.c(x, y, r || 11, sign > 0 ? 'pos' : 'neg') + '<text x="' + r1(x) + '" y="' + r1(y + 5) + '" class="qs" text-anchor="middle">' + (sign > 0 ? '+' : '−') + '</text>';
  /* point on cubic bezier + tangent angle (deg) at t, for arrowheads on curved field lines */
  F.bz = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
    const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
    const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
    const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
    return [x, y, Math.atan2(dy, dx) * 180 / Math.PI];
  };
  F.curve = (p0, p1, p2, p3, cls, at) => {
    let s = F.p('M' + p0.map(r1) + ' C' + p1.map(r1) + ' ' + p2.map(r1) + ' ' + p3.map(r1), cls);
    if (at != null) { const b = F.bz(p0, p1, p2, p3, at); s += F.head(b[0], b[1], b[2], (cls || 'k').split(' ')[0] + 'f'); }
    return s;
  };

  /* circuit parts drawn between two points (any direction): wire + symbol + wire */
  const sg = (x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1; return { x1, y1, L, ux: dx / L, uy: dy / L, nx: -dy / L, ny: dx / L }; };
  const at = (s, a, b) => [s.x1 + s.ux * a + s.nx * b, s.y1 + s.uy * a + s.ny * b];
  const lnp = (p, q, cls) => F.ln(p[0], p[1], q[0], q[1], cls);
  F.res = (x1, y1, x2, y2, cls, w) => {
    const s = sg(x1, y1, x2, y2); w = w || Math.min(44, s.L * .6); const a0 = (s.L - w) / 2;
    let d = 'M' + r1(x1) + ',' + r1(y1); const P = (a, b) => { const p = at(s, a, b); d += ' L' + r1(p[0]) + ',' + r1(p[1]); };
    P(a0, 0); for (let i = 0; i < 6; i++) P(a0 + w * (i + .5) / 6, i % 2 ? -6 : 6); P(a0 + w, 0); P(s.L, 0);
    return F.p(d, cls || 'k');
  };
  const plates = (x1, y1, x2, y2, h1, c1, h2, c2, gap, wire) => {
    const s = sg(x1, y1, x2, y2), m = s.L / 2, g = gap / 2;
    return lnp([x1, y1], at(s, m - g, 0), wire) + lnp(at(s, m + g, 0), [x2, y2], wire) +
      lnp(at(s, m - g, -h1), at(s, m - g, h1), c1) + lnp(at(s, m + g, -h2), at(s, m + g, h2), c2);
  };
  /* capacitor: two equal plates; cell: long thin (+) plate on the (x1,y1) side, short thick (-) plate */
  F.cap = (x1, y1, x2, y2, cls) => plates(x1, y1, x2, y2, 13, (cls || 'k') + ' thick', 13, (cls || 'k') + ' thick', 10, cls || 'k');
  F.cell = (x1, y1, x2, y2, cls) => plates(x1, y1, x2, y2, 14, cls || 'k', 7, (cls || 'k') + ' thick', 8, cls || 'k');
  F.ind = (x1, y1, x2, y2, cls, n) => {
    n = n || 4; const s = sg(x1, y1, x2, y2), w = Math.min(48, s.L * .6), a0 = (s.L - w) / 2, st = w / n, r = st / 2;
    let p = at(s, a0, 0), d = 'M' + r1(p[0]) + ',' + r1(p[1]);
    for (let i = 1; i <= n; i++) { p = at(s, a0 + st * i, 0); d += ' A' + r1(r) + ',' + r1(r) + ' 0 0 1 ' + r1(p[0]) + ',' + r1(p[1]); }
    return lnp([x1, y1], at(s, a0, 0), cls) + F.p(d, cls || 'k') + lnp(at(s, a0 + w, 0), [x2, y2], cls);
  };
  /* diode: arrow points from (x1,y1) to (x2,y2) = forward current direction */
  F.diode = (x1, y1, x2, y2, cls) => {
    const s = sg(x1, y1, x2, y2), m = s.L / 2, A = at(s, m - 8, -9), B = at(s, m - 8, 9), T = at(s, m + 8, 0);
    return lnp([x1, y1], at(s, m - 8, 0), cls) + lnp(T, [x2, y2], cls) +
      '<polygon points="' + [A, B, T].map(q => r1(q[0]) + ',' + r1(q[1])).join(' ') + '" class="' + (cls || 'k') + '"/>' +
      lnp(at(s, m + 8, -9), at(s, m + 8, 9), (cls || 'k') + ' thick');
  };
  F.dot = (x, y, cls) => F.c(x, y, 3.2, cls || 'kf');
  F.acs = (x, y, r, cls) => F.c(x, y, r || 13, cls || 'k') + F.p('M' + r1(x - 8) + ',' + r1(y) + ' q4,-9 8,0 t8,0', cls || 'k');
  F.meter = (x, y, s, r) => F.c(x, y, r || 13, 'k bgf') + F.t(x, y + 5, s);
  /* box from points list, e.g. wires of a circuit loop */
  F.wire = (pts, cls) => F.p('M' + pts.map(q => r1(q[0]) + ',' + r1(q[1])).join(' L'), cls || 'k');

  const AR = [
    'Both A and R are true, and R is the correct explanation of A.',
    'Both A and R are true, but R is not the correct explanation of A.',
    'A is true, but R is false.',
    'A is false, but R is true.'
  ];
  const DEFMARKS = { mcq: 1, ar: 1, vsa: 2, sa: 3, la: 5, case: 4, num: 3 };
  PCM.AR = AR;

  /* Question bank format:
     === L2 mcq | topic tag        (level 1-4, type mcq|ar|vsa|sa|la|case|num, optional marks)
     stem lines ...
     (a) option  (b) ... (one per line; ar questions may omit options)
     >> b          (answer key for mcq/ar; short final answer or blank for others)
     solution lines ... */
  PCM.parseQs = function (src, chId) {
    const blocks = dedent(src).split(/^===[ \t]*/m).slice(1);
    const seen = {};
    return blocks.map(b => {
      const nl = b.indexOf('\n');
      const head = b.slice(0, nl).trim(), body = b.slice(nl + 1);
      const hm = head.match(/^L([1-4])\s+(mcq|ar|vsa|sa|la|case|num)(?:\s+(\d+))?\s*(?:\|\s*(.*))?$/);
      if (!hm) throw new Error('Bad question header: "' + head + '"');
      const lv = +hm[1], type = hm[2], marks = hm[3] ? +hm[3] : DEFMARKS[type], tag = (hm[4] || '').trim();
      const lines = body.split('\n');
      const ki = lines.findIndex(l => /^>>/.test(l));
      if (ki < 0) throw new Error('No ">>" answer line in: ' + head);
      const pre = lines.slice(0, ki), key = lines[ki].slice(2).trim(), sol = lines.slice(ki + 1).join('\n').trim();
      const opts = [], stem = [];
      const isObj = type === 'mcq' || type === 'ar';
      for (const l of pre) {
        const m = isObj && l.match(/^\(([a-d])\)\s+(.*)$/);
        if (m) { opts.push(m[2]); continue; }
        if (opts.length && l.trim()) throw new Error('Text after options in: ' + head + ' -> ' + l);
        stem.push(l);
      }
      if (type === 'ar' && !opts.length) opts.push(...AR);
      if (isObj) {
        if (opts.length !== 4) throw new Error('Need 4 options in: ' + head + ' / ' + stem.join(' ').slice(0, 60));
        if (!/^[a-d]$/.test(key)) throw new Error('Bad key "' + key + '" in: ' + head + ' / ' + stem.join(' ').slice(0, 60));
      }
      if (!sol) throw new Error('Missing solution in: ' + head + ' / ' + stem.join(' ').slice(0, 60));
      const st = stem.join('\n').trim();
      if (!st) throw new Error('Empty stem in: ' + head);
      let id = chId + '/' + PCM.hash(type + st);
      if (seen[id]) throw new Error('Duplicate question: ' + st.slice(0, 60));
      seen[id] = 1;
      return { id, lv, type, marks, tag, stem: st, opts, key: isObj ? 'abcd'.indexOf(key) : -1, ans: isObj ? '' : key, sol };
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
