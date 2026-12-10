{
const F = PCM.F;
/* ---------- local helpers ---------- */
const tx = (x, y, html, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + (cls || '') + '" text-anchor="' + (anchor || 'middle') + '">' + html + '</text>';
const sb = (m, s, r) => m + '<tspan dy="3.5" font-size="0.75em">' + s + '</tspan>' + (r ? '<tspan dy="-3.5">' + r + '</tspan>' : '');
const sbp = (m, s) => m + '<tspan dy="3.5" font-size="0.75em">' + s + '</tspan><tspan dy="-9" font-size="0.75em">0</tspan>';
const fillp = (d, col) => '<path d="' + d + '" style="fill:' + col + ';stroke:none"/>';
const WAT = 'color-mix(in srgb,#2f6fde 14%,transparent)';
const SOL = 'color-mix(in srgb,var(--c) 16%,transparent)';
const dbl = (x, y1, y2, cls) => { const m = (y1 + y2) / 2; return F.ar(x, m, x, y1 + 1, cls || 'k') + F.ar(x, m, x, y2 - 1, cls || 'k'); };
const dblh = (y, x1, x2, cls) => { const m = (x1 + x2) / 2; return F.ar(m, y, x1 + 1, y, cls || 'k') + F.ar(m, y, x2 - 1, y, cls || 'k'); };
/* ---------- figures ---------- */
const figHenry = (() => {
  const cyl = (x0, pist, mol) => {
    let s = fillp('M' + (x0 + 1) + ',150 H' + (x0 + 89) + ' V199 H' + (x0 + 1) + ' Z', WAT) + F.ln(x0, 150, x0 + 90, 150, 'm');
    s += F.p('M' + x0 + ',26 V200 H' + (x0 + 90) + ' V26', 'k');
    s += F.rect(x0 + 2, pist - 7, 86, 8, 'k bgf') + F.ln(x0 + 45, pist - 7, x0 + 45, 14, 'k thick');
    mol.forEach(([x, y]) => { s += F.c(x0 + x, y, 3.2, 'rf'); });
    return s;
  };
  let s = cyl(20, 50, [[18, 66], [52, 60], [74, 78], [30, 96], [64, 108], [16, 124], [48, 136], [80, 140], [22, 172], [56, 186], [78, 162]]);
  s += cyl(140, 102, [[16, 112], [44, 110], [70, 116], [28, 128], [58, 132], [82, 136], [12, 140], [40, 144], [16, 160], [44, 168], [72, 158], [26, 184], [56, 180], [82, 176], [64, 194]]);
  s += F.ar(208, 30, 208, 88, 'r');
  s += F.t(65, 220, '(a) kam pressure', 'sm') + F.t(65, 236, 'kam gas ghuli', 'sm') + F.t(185, 220, '(b) zyada pressure', 'sm') + F.t(185, 236, 'zyada gas ghuli', 'sm');
  s += F.ar(270, 196, 432, 196, 'k') + F.ar(270, 196, 270, 28, 'k') + F.ln(270, 196, 418, 56, 'a');
  s += F.t(278, 36, 'p', 'it', 'start') + F.t(430, 214, 'x (gas, solution me)', 'sm', 'end');
  s += tx(336, 104, 'p = ' + sb('K', 'H', ' x'), 'ac', 'end') + tx(360, 172, 'slope = ' + sb('K', 'H'), 'sm', 'start');
  return F.svg(440, 244, s, 'Henry law: a gas above water in a cylinder with a piston; at higher pressure more gas molecules dissolve. A graph of partial pressure against mole fraction of the dissolved gas is a straight line through the origin with slope K_H');
})();
const figRaoult = (() => {
  const L = 70, R = 390, B = 220, P1 = 120, P2 = 50;
  let s = F.ln(L, B, R, B, 'k') + F.ar(L, B, L, 24, 'k') + F.ar(R, B, R, 24, 'k');
  s += F.ln(L, P1, R, B, 'b d') + F.ln(L, B, R, P2, 'r d') + F.ln(L, P1, R, P2, 'a');
  s += F.dot(L, P1) + F.dot(R, P2) + F.t(L - 8, P1 + 5, 'p₁⁰', '', 'end') + F.t(R + 8, P2 + 5, 'p₂⁰', '', 'start');
  s += F.t(170, 76, 'p (total)', 'sm ac') + F.t(300, 178, 'p₁ = x₁p₁⁰', 'sm', 'start') + F.t(312, 112, 'p₂ = x₂p₂⁰', 'sm', 'start');
  s += F.t(L, 238, 'x₁ = 1', 'sm') + F.t(L, 254, 'x₂ = 0', 'sm') + F.t(R, 238, 'x₁ = 0', 'sm') + F.t(R, 254, 'x₂ = 1', 'sm');
  s += F.t(230, 246, 'mole fraction x₂ →', 'sm') + F.t(L + 8, 22, 'vapour pressure', 'sm', 'start');
  return F.svg(440, 262, s, 'Ideal solution of two volatile liquids: partial pressure p1 falls in a straight line from p1 zero to nothing, p2 rises in a straight line, and the total vapour pressure is a straight line from p1 zero to p2 zero');
})();
const figDeviation = (() => {
  const panel = (ox, sg, lab1, lab2) => {
    const W = 160, B = 190, P1 = 120, P2 = 70;
    let s = F.ln(ox, B, ox + W, B, 'k') + F.ln(ox, B, ox, 44, 'k') + F.ln(ox + W, B, ox + W, 44, 'k');
    s += F.ln(ox, P1, ox + W, B, 'm d') + F.ln(ox, B, ox + W, P2, 'm d') + F.ln(ox, P1, ox + W, P2, 'm d');
    const q = (y0, cy, y1, cls) => F.p('M' + ox + ',' + y0 + ' Q' + (ox + W / 2) + ',' + cy + ' ' + (ox + W) + ',' + y1, cls);
    s += q(P1, (P1 + B) / 2 + sg * 34, B, 'b') + q(B, (B + P2) / 2 + sg * 34, P2, 'r') + q(P1, (P1 + P2) / 2 + sg * 48, P2, 'a');
    s += F.t(ox + W / 2, 212, lab1, 'sm') + F.t(ox + W / 2, 228, lab2, 'sm');
    return s;
  };
  let s = panel(40, -1, '(a) positive deviation', 'ethanol + acetone') + panel(240, 1, '(b) negative deviation', 'chloroform + acetone');
  s += F.ln(40, 18, 60, 18, 'a') + F.t(66, 22, 'total', 'sm', 'start') + F.ln(120, 18, 140, 18, 'b') + F.t(146, 22, 'p₁', 'sm', 'start');
  s += F.ln(180, 18, 200, 18, 'r') + F.t(206, 22, 'p₂', 'sm', 'start') + F.ln(250, 18, 270, 18, 'm d') + F.t(276, 22, 'Raoult (ideal)', 'sm', 'start');
  return F.svg(440, 236, s, 'Non-ideal solutions: with positive deviation the partial and total vapour pressure curves lie above the straight Raoult lines; with negative deviation they lie below them');
})();
const figVp = (() => {
  const box = (x0, solute, vap, up, lab) => {
    let s = fillp('M' + (x0 + 1) + ',100 H' + (x0 + 149) + ' V162 Q' + (x0 + 149) + ',169 ' + (x0 + 142) + ',169 H' + (x0 + 8) + ' Q' + (x0 + 1) + ',169 ' + (x0 + 1) + ',162 Z', WAT);
    s += F.ln(x0, 100, x0 + 150, 100, 'm') + F.rect(x0, 20, 150, 150, 'k', 8);
    for (let r = 0; r < 4; r++) for (let k = 0; k < 8; k++) {
      const x = x0 + 12 + k * 18 + (r % 2) * 6, y = 108 + r * 16;
      s += solute.indexOf(r * 8 + k) >= 0 ? F.c(x, y, 5, 'af') : F.c(x, y, 3, 'bf');
    }
    vap.forEach(([x, y]) => { s += F.c(x0 + x, y, 3, 'bf'); });
    up.forEach(x => { s += F.ar(x0 + x, 96, x0 + x, 78, 'b'); });
    return s + F.t(x0 + 75, 190, lab, 'sm');
  };
  let s = box(30, [], [[20, 40], [52, 32], [88, 46], [120, 36], [36, 66], [70, 58], [104, 72], [134, 60]], [30, 84, 128], '(a) pure solvent: zyada vapour');
  s += box(260, [1, 4, 6, 10, 16, 21, 27], [[30, 44], [90, 36], [60, 68], [124, 58]], [48], '(b) solution: kam vapour');
  s += F.c(120, 205, 3, 'bf') + F.t(128, 209, 'solvent', 'sm', 'start') + F.c(216, 205, 5, 'af') + F.t(226, 209, 'solute (non-volatile)', 'sm', 'start');
  return F.svg(440, 216, s, 'Two closed vessels: over pure solvent many molecules escape into the vapour; in the solution some surface places are taken by solute particles, so fewer solvent molecules escape and the vapour pressure is lower');
})();
const figBpFp = (() => {
  const Y0 = 210, A = 150, T0 = 150, H0 = 42, DX = 55;
  const hL = x => H0 * Math.exp((x - T0) / A), hS = x => H0 * Math.exp((x - T0 - DX) / A), hC = x => H0 * Math.exp((x - T0) / (A / 2));
  const cv = (f, x1, x2, cls) => { let d = ''; for (let x = x1; x <= x2 + 0.01; x += 2.5) d += (d ? ' L' : 'M') + x.toFixed(1) + ',' + (Y0 - f(x)).toFixed(1); return F.p(d, cls); };
  const Tf = T0 - DX, Tb0 = T0 + A * Math.log(140 / H0), Tb = Tb0 + DX, YA = Y0 - 140;
  let s = F.ar(50, Y0, 434, Y0, 'k') + F.ar(50, Y0, 50, 14, 'k') + F.ln(50, YA, 420, YA, 'm d');
  s += cv(hC, 60, 185, 'b') + cv(hL, 135, 355, 'k') + cv(hS, 85, 410, 'a');
  [[Tf, Y0 - hS(Tf)], [T0, Y0 - H0], [Tb0, YA], [Tb, YA]].forEach(([x, y]) => { s += F.ln(x, y, x, Y0, 'm d') + F.dot(x, y); });
  s += tx(Tf.toFixed(1), 228, sb('T', 'f'), 'sm') + tx(T0, 228, sbp('T', 'f'), 'sm') + tx(Tb0.toFixed(1), 228, sbp('T', 'b'), 'sm') + tx(Tb.toFixed(1), 228, sb('T', 'b'), 'sm');
  s += dblh(244, Tf, T0) + dblh(244, Tb0, Tb) + tx(((Tf + T0) / 2).toFixed(1), 260, 'Δ' + sb('T', 'f'), 'sm') + tx(((Tb0 + Tb) / 2).toFixed(1), 260, 'Δ' + sb('T', 'b'), 'sm');
  s += F.t(56, YA - 6, '1 atm', 'sm', 'start') + F.t(58, 22, 'vapour pressure', 'sm', 'start') + F.t(432, Y0 - 8, 'T', 'it', 'end');
  s += F.t(190, 134, 'solid', 'sm', 'start') + F.t(296, 88, 'pure solvent', 'sm', 'end') + F.t(322, 160, 'solution', 'sm', 'end');
  return F.svg(440, 266, s, 'Vapour pressure against temperature: the solution curve lies below the pure solvent curve, so it reaches 1 atm at a higher temperature (boiling point rises by delta Tb) and meets the solid curve at a lower temperature (freezing point falls by delta Tf)');
})();
const figOsmosis = (() => {
  const ut = (ox, yL, yR) => {
    let s = fillp('M' + (ox + 1) + ',' + yL + ' H' + (ox + 39) + ' V181 H' + (ox + 70) + ' V209 H' + (ox + 1) + ' Z', WAT);
    s += fillp('M' + (ox + 70) + ',181 H' + (ox + 101) + ' V' + yR + ' H' + (ox + 139) + ' V209 H' + (ox + 70) + ' Z', SOL);
    s += F.p('M' + ox + ',40 V210 H' + (ox + 140) + ' V40 M' + (ox + 40) + ',40 V180 H' + (ox + 100) + ' V40', 'k');
    s += F.ln(ox, yL, ox + 40, yL, 'b') + F.ln(ox + 100, yR, ox + 140, yR, 'a') + F.ln(ox + 70, 181, ox + 70, 209, 'k d thick');
    [[110, yR + 14], [128, yR + 30], [114, 150], [130, 168], [100, 196], [116, 188], [130, 200], [118, 204]].forEach(([x, y]) => { s += F.c(ox + x, y, 3.2, 'af'); });
    return s + F.t(ox + 70, 228, 'SPM', 'sm');
  };
  let s = ut(30, 96, 60) + F.ar(82, 195, 118, 195, 'b');
  s += F.ln(70, 96, 188, 96, 'm d') + dbl(182, 60, 96) + F.t(188, 82, 'h', 'it', 'start');
  s += F.t(50, 30, 'solvent', 'sm') + F.t(150, 30, 'solution', 'sm') + F.t(100, 250, '(a) osmosis', 'sm');
  s += ut(240, 64, 84) + F.ar(328, 195, 292, 195, 'b');
  s += F.rect(342, 76, 36, 8, 'k bgf') + F.ln(360, 76, 360, 50, 'k thick') + F.ar(360, 14, 360, 46, 'r') + F.t(368, 32, 'P > π', 'sm', 'start');
  s += F.t(260, 30, 'pure paani', 'sm') + F.t(386, 140, 'solution', 'sm', 'start') + F.t(310, 250, '(b) reverse osmosis', 'sm');
  return F.svg(440, 258, s, 'Osmosis in a U-tube with a semipermeable membrane at the bottom: solvent flows from the pure solvent side into the solution, whose level rises by h. In reverse osmosis a pressure greater than the osmotic pressure pushes water from the solution side back to the pure water side');
})();
const figCells = (() => {
  const arrows = (cx, cy, r1, r2) => [45, 135, 225, 315].map(a => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return F.ar(cx + r1 * c, cy + r1 * n, cx + r2 * c, cy + r2 * n, 'b'); }).join('');
  let s = F.c(75, 74, 30, 'sh') + F.ar(18, 74, 40, 74, 'b') + F.ar(110, 74, 132, 74, 'b');
  let d = '';
  for (let i = 0; i <= 96; i++) { const th = i / 96 * 2 * Math.PI, r = 21 + 2.6 * Math.cos(12 * th); d += (d ? ' L' : 'M') + (220 + r * Math.cos(th)).toFixed(1) + ',' + (74 + r * Math.sin(th)).toFixed(1); }
  s += F.p(d + ' Z', 'sh') + arrows(220, 74, 28, 48) + F.c(365, 74, 40, 'sh') + arrows(365, 74, 66, 46);
  s += F.t(75, 146, '(a) isotonic', 'sm') + F.t(75, 162, '0.9% NaCl: normal', 'sm');
  s += F.t(220, 146, '(b) hypertonic', 'sm') + F.t(220, 162, '> 0.9%: sikudti', 'sm');
  s += F.t(365, 146, '(c) hypotonic', 'sm') + F.t(365, 162, '< 0.9%: phoolti', 'sm');
  return F.svg(440, 170, s, 'Red blood cells: normal in 0.9 percent salt solution, shrunken as water flows out in a stronger solution, and swollen as water flows in in a weaker solution');
})();

PCM.add({
id: 'chem-01',
figs: { henry: figHenry, raoult: figRaoult, deviation: figDeviation, vplower: figVp, bpfp: figBpFp, osmosis: figOsmosis, cells: figCells },
intro: R`
Solutions (Unit 1) ke lagbhag **7 marks** hain. Physical Chemistry (23 marks) ka ye sabse scoring chapter hai: zyadatar sawal seedhe formula wale numericals hain.

## Board me kya aata hai
- Concentration terms: molarity, molality, mole fraction (1-2 marks).
- Henry's law, Raoult's law, ideal aur non-ideal solutions, azeotropes (2-3 marks).
- **Colligative properties ke numericals:** $\Delta T_b$, $\Delta T_f$, osmotic pressure, molar mass (3 marks, har saal).
- **van't Hoff factor** aur abnormal molar mass (2-3 marks, aur 5 marks wale sawal ka hissa).
- Osmosis, reverse osmosis aur isotonic solutions pe case-based sawal.

## Syllabus
Is chapter se koi bada topic delete nahi hua. Pura chapter padhna hai.

## Pehle se aana chahiye
- Mole concept: moles $= \dfrac{\text{mass}}{\text{molar mass}}$ (Class 11, Ch 1).
- Intermolecular forces: H-bond, dipole-dipole, London forces (Class 11).

*> Har numerical me pehle formula likho, phir values units ke saath (K kg mol$^{-1}$, bar, L). Step marking me formula ka bhi mark milta hai.
`,
les: [
{ id: 'basics', lv: 0, t: 'Solution: bilkul zero se', md: R`
## Solution kya hai
Do ya zyada cheezon ka **homogeneous mixture**, yaani har jagah ek jaisa: namak ka paani, chini ka sharbat, hawa.
- **Solvent:** jo zyada maatra me ho (aksar paani).
- **Solute:** jo kam maatra me ho (namak, chini).
- Is chapter me zyadatar **binary solutions** (sirf do components) padhenge.

## Mole concept, ek baar phir
$$n = \frac{w}{M}$$
$n$ = moles, $w$ = mass (g), $M$ = molar mass (g/mol). Jaise 18 g glucose ($M = 180$ g/mol) = 0.1 mol.

Ye molar masses baar-baar aayenge:
| Cheez | Formula | $M$ (g/mol) |
|---|---|---|
| Paani | $\ce{H2O}$ | 18 |
| Glucose | $\ce{C6H12O6}$ | 180 |
| Urea | $\ce{NH2CONH2}$ | 60 |
| Sucrose | $\ce{C12H22O11}$ | 342 |
| Namak | $\ce{NaCl}$ | 58.5 |
| Ethylene glycol | $\ce{C2H6O2}$ | 62 |

## Types of solutions
Solvent aur solute ki state (solid, liquid, gas) ke hisaab se 9 types:
| Solution | Solute | Example |
|---|---|---|
| Gaseous | gas | oxygen aur nitrogen (hawa) |
| Gaseous | liquid | nitrogen gas me chloroform ki vapour |
| Gaseous | solid | nitrogen gas me camphor |
| Liquid | gas | paani me ghuli oxygen |
| Liquid | liquid | paani me ethanol |
| Liquid | solid | paani me glucose |
| Solid | gas | palladium me hydrogen |
| Solid | liquid | sodium me mercury (amalgam) |
| Solid | solid | gold me copper (alloy) |

=> Solution ka type **solvent** ki state se tay hota hai. Solid solution = solvent solid ho, jaise alloys.

## Colligative ka idea (aage kaam aayega)
Kuch properties sirf is pe depend karti hain ki solute ke **kitne** particles hain; wo **kaun** se hain, is pe nahi. Paani me namak dalo ya chini, dono boiling point badhate hain. Yahi is chapter ka dil hai.

?> 9 g glucose me kitne moles hain? || $n = 9/180 = 0.05$ mol.
` },
{ id: 'concentration', lv: 1, t: 'Concentration ke tareeke', md: R`
Solution kitna gaadha hai, ye batane ke kai tareeke hain. Board me **molarity, molality aur mole fraction** sabse zaroori hain.

## Mass aur volume wale
- **Mass percentage:** $w\% = \dfrac{\text{solute ka mass}}{\text{solution ka mass}}\times100$. Jaise 10% glucose = 10 g glucose + 90 g paani.
- **Volume percentage:** solute ka volume, 100 mL solution me. Jaise 35% (v/v) ethylene glycol: car radiator ka antifreeze.
- **Mass by volume:** 100 mL solution me solute ke grams (medicine aur pharmacy me).
- **ppm (parts per million):** bahut kam maatra ke liye, $\dfrac{\text{solute ke parts}}{\text{solution ke parts}}\times10^6$. Jaise samundar ke paani me ghuli oxygen lagbhag 5.8 ppm ($10^6$ g me 5.8 g).

## Mole wale (sabse zaroori)
**Mole fraction ($x$):**
$$x_A = \frac{n_A}{n_A + n_B}$$
Saare mole fractions ka jod 1 hota hai: $x_A + x_B = 1$.

**Molarity ($M$):** 1 litre **solution** me solute ke moles.
$$M = \frac{n_B}{V\text{ (L)}} = \frac{w_B\times1000}{M_B\times V\text{ (mL)}}$$
Unit: mol L$^{-1}$ (M).

**Molality ($m$):** 1 kg **solvent** me solute ke moles.
$$m = \frac{n_B}{\text{solvent (kg)}} = \frac{w_B\times1000}{M_B\times w_A\text{ (g)}}$$
Unit: mol kg$^{-1}$ (m).

!> Molarity me **solution** ka volume, molality me **solvent** ka mass. Ye mix-up sabse common galti hai.

## Temperature ka asar
Temperature badhne pe liquid phailta hai: volume badhta hai aur **molarity ghatti** hai. Mass temperature se nahi badalta, isliye **molality, mole fraction aur mass %** temperature pe depend nahi karte.

=> Colligative properties (jahan temperature badalta hai) me isliye molality use karte hain.

## NCERT examples
1. **20% (mass) ethylene glycol ka mole fraction:** 100 g me 20 g glycol aur 80 g paani. $n_{glycol} = 20/62 = 0.322$, $n_{water} = 80/18 = 4.444$.
$$x_{glycol} = \frac{0.322}{0.322 + 4.444} = 0.068$$
Aur $x_{water} = 1 - 0.068 = 0.932$.
2. **5 g NaOH, 450 mL solution:** $n = 5/40 = 0.125$ mol, to $M = 0.125/0.450 = 0.278$ M.
3. **2.5 g ethanoic acid (60 g/mol), 75 g benzene me:** $n = 2.5/60 = 0.0417$ mol, to $m = 0.0417/0.075 = 0.556$ mol kg$^{-1}$.

## Molarity se molality (density ke saath)
Density $d$ (g/mL) aur molarity $M$ diye hon to 1 L solution maano: solution ka mass $1000d$ g, solute $M\times M_B$ g, solvent $1000d - MM_B$ g.
$$m = \frac{1000\,M}{1000d - MM_B}$$

*> Numerical ki pehli line likho: "100 g solution maana" ya "1 L solution maana". Steps saaf dikhte hain aur poore marks milte hain.

?> 0.5 mol urea 500 g paani me hai. Molality? || $m = 0.5/0.5 = 1$ mol kg$^{-1}$.
` },
{ id: 'solubility', lv: 1, t: 'Solubility aur Henry ka law', md: R`
**Solubility:** kisi temperature pe solvent ki ek fixed maatra me solute ki zyada se zyada kitni maatra ghul sakti hai.

## Solid ki liquid me solubility
- **Like dissolves like:** polar solute polar solvent me (namak, chini paani me), non-polar solute non-polar solvent me (naphthalene, anthracene benzene me).
- Ghulna aur wapas jamna (crystallisation) saath-saath chalte hain. Dono ki speed barabar: **saturated solution** (dynamic equilibrium). Ab aur solute nahi ghulega.
- **Temperature:** ghulna endothermic ($\Delta_{sol}H > 0$) ho to temperature badhne pe solubility badhti hai; exothermic ho to ghatti hai (Le Chatelier).
- **Pressure:** solids aur liquids lagbhag dabte nahi, to pressure ka khaas asar nahi.

## Gas ki liquid me solubility
[[fig:henry|Pressure badhao to zyada gas ghulti hai; graph seedhi line: $p = K_Hx$]]
Gas ka pressure badhao to zyada molecules surface se takrate hain aur ghulte hain.

**Henry's law:** constant temperature pe gas ki liquid me solubility uske partial pressure ke directly proportional hai. Mole fraction ke roop me:
$$p = K_H\,x$$
$p$ = gas ka partial pressure, $x$ = solution me gas ka mole fraction, $K_H$ = Henry's law constant (har gas ka alag, temperature pe depend).

=> $K_H$ **jitna zyada**, gas ki solubility **utni kam** (same pressure pe $x = p/K_H$).

## Temperature ka asar
Gas ka ghulna exothermic hai, to temperature badhne pe solubility **ghatti** hai ($K_H$ badhta hai). Isliye machhliyaan aur aquatic jeev **thande paani** me aaram se rehte hain: wahan zyada oxygen ghuli hoti hai.

## Roz ki zindagi me Henry's law
- **Soda aur cold drinks:** bottle high pressure pe $\ce{CO2}$ ke saath band hoti hai. Kholte hi pressure girta hai aur gas bulbule banke nikalti hai.
- **Scuba divers aur bends:** gehre paani me zyada pressure se khoon me zyada $\ce{N2}$ ghulti hai. Jaldi upar aane pe $\ce{N2}$ bulbule banke capillaries rokti hai: dardnaak aur khatarnak **bends**. Isliye tanks me helium milayi hawa hoti hai (11.7% He, 56.2% N₂, 32.1% O₂).
- **Pahaad pe anoxia:** unchaai pe oxygen ka partial pressure kam, to khoon me kam oxygen: kamzori aur sochne me dikkat.

**NCERT example:** 293 K pe $\ce{N2}$ ka partial pressure 0.987 bar aur $K_H = 76.48$ kbar. 1 L paani me kitne mmol $\ce{N2}$ ghulega?
$$x = \frac{p}{K_H} = \frac{0.987}{76480} = 1.29\times10^{-5}$$
1 L paani = 55.5 mol. $x$ bahut chhota hai, to $n\approx x\times55.5 = 7.16\times10^{-4}$ mol = **0.716 mmol**.

!> $p$ aur $K_H$ ki units same rakho: 76.48 kbar = 76480 bar.

?> Garmi me talaab ki machhliyaan upar aake saans kyun leti hain? || Garam paani me oxygen kam ghulti hai (gas ki solubility temperature badhne pe ghatti hai).
` },
{ id: 'raoult', lv: 1, t: 'Vapour pressure aur Raoult ka law', md: R`
## Vapour pressure kya hai
Band bartan me liquid ke kuch molecules ud ke vapour bante hain aur kuch wapas aate hain. Dono barabar hon to equilibrium: us waqt vapour ka pressure = **vapour pressure**. Temperature badhe to vapour pressure badhta hai.

## Do volatile liquids ka solution
**Raoult's law:** volatile liquids ke solution me har component ka partial vapour pressure uske mole fraction ke proportional hai.
$$p_1 = x_1p_1^0\qquad p_2 = x_2p_2^0$$
$p_1^0$, $p_2^0$ = pure liquids ke vapour pressures.

**Dalton's law** se total:
$$p_{total} = p_1 + p_2 = x_1p_1^0 + x_2p_2^0$$
$x_1 = 1 - x_2$ rakho:
$$p_{total} = p_1^0 + (p_2^0 - p_1^0)\,x_2$$
Ye seedhi line hai: total pressure $p_1^0$ se $p_2^0$ tak seedha badhta hai.

[[fig:raoult|Ideal solution: partial aur total vapour pressure, mole fraction ke saath seedhi lines]]
## Vapour ka composition
Vapour phase me mole fraction ($y$), Dalton se:
$$y_1 = \frac{p_1}{p_{total}}\qquad y_2 = \frac{p_2}{p_{total}}$$
=> Vapour me **zyada volatile** component (jiska $p^0$ zyada) ka hissa liquid se **zyada** hota hai.

**NCERT example:** 298 K pe $p^0(\ce{CHCl3}) = 200$ mm Hg aur $p^0(\ce{CH2Cl2}) = 415$ mm Hg. 25.5 g $\ce{CHCl3}$ (119.5 g/mol) aur 40 g $\ce{CH2Cl2}$ (85 g/mol) milaye.
1. Moles: $\ce{CH2Cl2}$ = 40/85 = 0.47, $\ce{CHCl3}$ = 25.5/119.5 = 0.213; total 0.683.
2. $x(\ce{CH2Cl2}) = 0.47/0.683 = 0.688$, $x(\ce{CHCl3}) = 0.312$.
3. $p_{total} = 200 + (415 - 200)\times0.688 = 347.9$ mm Hg.
4. Vapour: $y(\ce{CH2Cl2}) = \dfrac{0.688\times415}{347.9} = 0.82$, $y(\ce{CHCl3}) = 0.18$.

## Raoult's law, Henry's law ka special case
Henry: $p = K_Hx$. Raoult: $p_1 = p_1^0x_1$. Dono ek hi shakal ke hain; Raoult me $K_H$ ki jagah $p_1^0$ hai.

## Non-volatile solute wala solution
Chini ya namak jaise solute ki apni vapour nahi hoti. To vapour sirf solvent ki:
$$p_1 = x_1p_1^0$$
$x_1 < 1$, isliye solution ki vapour pressure pure solvent se **kam** hoti hai. Surface ki kuch jagah solute ke particles le lete hain, to kam solvent molecules ud paate hain.

[[fig:vplower|Solute surface ki kuch jagah gher leta hai: vapour kam]]

?> Do liquids ke $p^0$ 450 aur 700 mm Hg hain. Total vapour pressure 600 mm Hg ho to 700 wale liquid ka mole fraction? || $600 = 450 + 250x_2$, to $x_2 = 0.6$.
` },
{ id: 'ideal', lv: 2, t: 'Ideal, non-ideal aur azeotropes', md: R`
## Ideal solution
Jo **har composition pe Raoult's law** follow kare. Iske liye:
- $\Delta_{mix}H = 0$: milane pe na garmi nikle, na lage.
- $\Delta_{mix}V = 0$: volume seedha jud jaaye.
- A–B attraction lagbhag A–A aur B–B jitna.

Examples: n-hexane + n-heptane, bromoethane + chloroethane, benzene + toluene.

## Non-ideal solution
Raoult's law follow nahi karta: vapour pressure Raoult wali line se upar (**positive deviation**) ya neeche (**negative deviation**).

[[fig:deviation|Dashed lines Raoult's law (ideal) hain; asli curves upar ya neeche]]
## Positive deviation
- A–B attraction **kamzor** hai A–A ya B–B se. Molecules aasaani se udte hain: vapour pressure **zyada**.
- $\Delta_{mix}H > 0$ (thanda hota hai), $\Delta_{mix}V > 0$ (volume badhta hai).
- Examples: **ethanol + acetone** (acetone ethanol ke H-bonds tod deta hai), carbon disulphide + acetone.

## Negative deviation
- A–B attraction **zyada mazboot**: vapour pressure **kam**.
- $\Delta_{mix}H < 0$ (garmi nikalti hai), $\Delta_{mix}V < 0$.
- Examples: **chloroform + acetone** (dono ke beech naya H-bond), phenol + aniline, nitric acid + paani.

| | Ideal | Positive | Negative |
|---|---|---|---|
| Raoult's law | follow | nahi | nahi |
| A–B attraction | A–A, B–B jaisa | kamzor | mazboot |
| $\Delta_{mix}H$ | 0 | $> 0$ | $< 0$ |
| $\Delta_{mix}V$ | 0 | $> 0$ | $< 0$ |
| Vapour pressure | Raoult jitna | zyada | kam |

## Azeotropes
Aise binary mixtures jo ek fixed composition pe **bina composition badle** boil karte hain: liquid aur vapour ka composition same. Inhe fractional distillation se alag nahi kar sakte.
- **Minimum boiling azeotrope:** bade positive deviation wale. Jaise ethanol-paani, lagbhag 95% ethanol (volume se) pe. Isliye fermentation wale ethanol ko distil karke 95% se zyada shuddh nahi kar sakte.
- **Maximum boiling azeotrope:** bade negative deviation wale. Jaise nitric acid (68%) aur paani (32%) mass se, jo 393.5 K pe boil karta hai.

!> Positive deviation se **minimum** boiling azeotrope (vapour pressure zyada, to boiling point kam). Negative se **maximum** boiling. Ulta mat likhna.

*> Yaad karne ka tareeka: acetone + ethanol = positive (H-bond toota), acetone + chloroform = negative (naya H-bond bana).

?> Chloroform aur acetone milane pe mixture garam kyun hota hai? || Dono ke beech naya H-bond banta hai (A–B attraction mazboot): negative deviation, $\Delta_{mix}H < 0$.
` },
{ id: 'rlvp', lv: 2, t: 'Colligative properties aur vapour pressure ka girna', md: R`
## Colligative properties
Dilute solution ki wo properties jo sirf **solute particles ki ginti** pe depend karti hain, solute kaunsa hai is pe nahi. Chaar hain:
1. Relative lowering of vapour pressure (RLVP)
2. Elevation of boiling point ($\Delta T_b$)
3. Depression of freezing point ($\Delta T_f$)
4. Osmotic pressure ($\pi$)

Sabki jad ek hi hai: non-volatile solute solvent ki vapour pressure kam kar deta hai.

## Relative lowering
Raoult se $p_1 = x_1p_1^0$. Lowering: $p_1^0 - p_1 = p_1^0(1 - x_1) = p_1^0x_2$. To
$$\frac{p_1^0 - p_1}{p_1^0} = x_2$$
**Relative lowering of vapour pressure = solute ka mole fraction.** Ye Raoult's law ka doosra roop hai.

## Molar mass nikaalna
Dilute solution me $n_2\ll n_1$, to $x_2\approx n_2/n_1$:
$$\frac{p_1^0 - p_1}{p_1^0} = \frac{w_2M_1}{M_2w_1}$$
1 = solvent, 2 = solute; $w$ = mass, $M$ = molar mass.

**NCERT example:** benzene ($M_1 = 78$) ki $p^0 = 0.850$ bar. 0.5 g non-volatile solute, 39.0 g benzene me: $p = 0.845$ bar. Solute ka molar mass?
$$\frac{0.850 - 0.845}{0.850} = \frac{0.5\times78}{M_2\times39}$$
$$M_2 = \frac{0.5\times78\times0.850}{39\times0.005} = 170\text{ g mol}^{-1}$$

## Ek aur example (NCERT exercise)
850 g paani (vapour pressure 23.8 mm Hg) me 50 g urea. $n_2 = 50/60 = 0.833$, $n_1 = 850/18 = 47.2$:
$$x_2 = \frac{0.833}{0.833 + 47.2} = 0.017$$
Relative lowering = 0.017, aur $p = 23.8\times(1 - 0.017) = 23.4$ mm Hg.

!> RLVP ek ratio hai, iski koi unit nahi. Lowering ($p_1^0 - p_1$) ki unit pressure wali hai.

?> 1 mol glucose 99 mol paani me hai. RLVP kitni? || $x_2 = 1/100 = 0.01$.
` },
{ id: 'bpfp', lv: 2, t: 'Boiling point badhna, freezing point girna', md: R`
[[fig:bpfp|Solution ki vapour pressure kam: boiling point upar, freezing point neeche]]
## Elevation of boiling point
Liquid tab boil karta hai jab uski vapour pressure bahar ke pressure (1 atm = 1.013 bar) ke barabar ho. Solution ki vapour pressure kam hai, to use **zyada garam** karna padta hai: $T_b > T_b^0$.
$$\Delta T_b = T_b - T_b^0 = K_b\,m$$
$K_b$ = **ebullioscopic constant** (molal elevation constant), unit K kg mol$^{-1}$. Paani ka $K_b = 0.52$ K kg mol$^{-1}$.

$m = \dfrac{w_2\times1000}{M_2\times w_1}$ daalke molar mass:
$$M_2 = \frac{K_b\times w_2\times1000}{\Delta T_b\times w_1}$$

**NCERT example 1:** 18 g glucose, 1 kg paani me: $m = 0.1$, $\Delta T_b = 0.52\times0.1 = 0.052$ K. Boiling point $= 373.15 + 0.052 = 373.202$ K.

**NCERT example 2:** benzene ($T_b^0 = 353.23$ K, $K_b = 2.53$) ke 90 g me 1.80 g solute: $T_b = 354.11$ K, to $\Delta T_b = 0.88$ K.
$$M_2 = \frac{2.53\times1.8\times1000}{0.88\times90} = 58\text{ g mol}^{-1}$$

## Depression of freezing point
Freezing point pe liquid aur solid ki vapour pressure barabar hoti hai. Solution ki vapour pressure kam hai, to ye barabari **kam temperature** pe aati hai: $T_f < T_f^0$.
$$\Delta T_f = T_f^0 - T_f = K_f\,m$$
$K_f$ = **cryoscopic constant** (molal depression constant). Paani ka $K_f = 1.86$ K kg mol$^{-1}$.
$$M_2 = \frac{K_f\times w_2\times1000}{\Delta T_f\times w_1}$$

**NCERT example 3:** 45 g ethylene glycol (62 g/mol), 600 g paani me. $n = 0.726$ mol, $m = 0.726/0.6 = 1.21$ mol kg$^{-1}$.
$\Delta T_f = 1.86\times1.21 = 2.25$ K, to freezing point $= 273.15 - 2.25 = 270.9$ K.

**NCERT example 4:** 1.00 g solute, 50 g benzene ($K_f = 5.12$) me, $\Delta T_f = 0.40$ K:
$$M_2 = \frac{5.12\times1.00\times1000}{0.40\times50} = 256\text{ g mol}^{-1}$$

## Roz ki zindagi
- **Antifreeze:** car radiator me ethylene glycol, taaki thand me paani na jame.
- Barf wali sadkon pe **namak** daalte hain: freezing point girta hai aur barf pighal jaati hai.

## Constants kahan se aate hain
$$K_b = \frac{R\,M_1\,T_b^2}{1000\,\Delta_{vap}H}\qquad K_f = \frac{R\,M_1\,T_f^2}{1000\,\Delta_{fus}H}$$
$M_1$ = solvent ka molar mass (g/mol). Matlab $K_b$ aur $K_f$ sirf **solvent** pe depend karte hain, solute pe nahi.

| Solvent | $K_b$ (K kg mol$^{-1}$) | $K_f$ (K kg mol$^{-1}$) |
|---|---|---|
| Paani | 0.52 | 1.86 |
| Benzene | 2.53 | 5.12 |
| Ethanol | 1.20 | 1.99 |
| Acetic acid | 3.07 | 3.90 |

!> $\Delta T$ ka value K aur °C me same hai (sirf farq hai). Par $T_b$ ya $T_f$ khud likhte waqt K = °C + 273.15.

*> Pehle $m$ alag se nikaalo, phir $\Delta T = K\cdot m$ me daalo. Sab ek line me ghusaane se calculation ki galti hoti hai.

?> 0.1 m urea aur 0.1 m glucose: kiska freezing point kam? || Barabar. Dono non-electrolytes hain aur particles barabar hain.
` },
{ id: 'osmosis', lv: 2, t: 'Osmosis aur osmotic pressure', md: R`
## Osmosis
Kuch membranes (jaise jaanwaron ki jhilli, cellophane) sirf chhote solvent molecules ko jaane deti hain, bade solute molecules ko nahi: **semipermeable membrane (SPM)**.

SPM ke ek taraf pure solvent aur doosri taraf solution ho, to solvent molecules **solvent se solution ki taraf** behte hain. Isi ko **osmosis** kehte hain.

[[fig:osmosis|(a) Osmosis: solvent SPM se solution me jaata hai. (b) Reverse osmosis: pressure lagake paani ulti taraf.]]
## Osmotic pressure ($\pi$)
Solution pe lagaya jaane wala wo **extra pressure jo osmosis ko rok de**. Dilute solutions ke liye:
$$\pi = CRT = \frac{n_2}{V}RT$$
$C$ = molarity, $V$ = volume (L), $T$ = temperature (K), $R = 0.083$ L bar mol$^{-1}$ K$^{-1}$ (ya 0.0821 L atm mol$^{-1}$ K$^{-1}$).

Molar mass:
$$M_2 = \frac{w_2RT}{\pi V}$$

**NCERT example:** 200 cm³ solution me 1.26 g protein; 300 K pe $\pi = 2.57\times10^{-3}$ bar.
$$M_2 = \frac{1.26\times0.083\times300}{2.57\times10^{-3}\times0.200}$$
$$M_2\approx61{,}000\text{ g mol}^{-1}$$

## Proteins aur polymers ke liye ye method best kyun
- Pressure room temperature pe naapte hain: biomolecules garmi me kharab ho jaate hain, yahan safe.
- Molality ki jagah molarity chal jaati hai.
- Bahut dilute solution me bhi $\pi$ ka value bada aata hai, jabki bade molar mass ke liye $\Delta T_b$ aur $\Delta T_f$ bahut chhote hote hain.

## Isotonic, hypertonic, hypotonic
- **Isotonic:** same temperature pe same osmotic pressure. Inke beech osmosis nahi hota.
- Khoon ki cells ke andar ka fluid **0.9% (mass/volume) NaCl** ke isotonic hai. Ise **normal saline** kehte hain; drip me isi liye.
- **Hypertonic** (0.9% se zyada): cell se paani bahar, cell **sikud** jaati hai.
- **Hypotonic** (0.9% se kam): paani andar, cell **phool** ke phat sakti hai.

[[fig:cells|Red blood cell teen tarah ke solutions me; neele arrows paani ki disha]]
## Roz ki zindagi
- Kachcha aam namak ke paani me sikud jaata hai: paani bahar nikalta hai.
- Murjhaye phool aur dheele gaajar taaze paani me phir tight ho jaate hain.
- Zyada namak khaane se tissues me paani rukta hai: soojan (**edema**).
- Namak ya chini me rakha meat aur fal jaldi kharab nahi hota: bacteria ka paani osmosis se nikal jaata hai.

## Reverse osmosis (RO)
Solution ki taraf **osmotic pressure se zyada pressure** lagao, to solvent ulti disha me (solution se bahar) behta hai. Isse samundar ke paani se peene ka paani banta hai (**desalination**). Membrane aksar **cellulose acetate** ki: paani jaane deti hai, ions aur impurities nahi. Ghar ke RO purifier isi pe chalte hain.

!> Osmosis me **solvent** chalta hai, kam concentration se zyada concentration ki taraf. Solute nahi chalta.

?> 0.9% NaCl drip ki jagah pure paani nas me chadha dein to kya hoga? || Pure paani hypotonic hai: paani RBCs me ghusega aur cells phool ke phat sakti hain.
` },
{ id: 'vanthoff', lv: 2, t: "Abnormal molar mass aur van't Hoff factor", md: R`
## Gadbad kahan hoti hai
Colligative property particles ki ginti pe chalti hai. Agar solute paani me **toot jaaye** (dissociation) ya benzene jaise solvent me **jud jaaye** (association), to particles ki ginti badal jaati hai, aur nikala hua molar mass galat (**abnormal**) aata hai.
- **Dissociation:** $\ce{KCl -> K+ + Cl-}$. 1 mol KCl se 2 mol particles: effect double, molar mass aadha aata hai.
- **Association:** ethanoic acid benzene me H-bond se **dimer** banata hai: 2 molecules se 1 particle. Effect aadha, molar mass double aata hai.

## van't Hoff factor ($i$)
$$i = \frac{\text{normal molar mass}}{\text{abnormal molar mass}}$$
$$i = \frac{\text{observed colligative property}}{\text{calculated colligative property}}$$
$$i = \frac{\text{baad ke total moles}}{\text{shuru ke moles}}$$
- Dissociation: $i > 1$ (KCl me lagbhag 2, $\ce{K2SO4}$ me lagbhag 3).
- Association: $i < 1$ (ethanoic acid benzene me lagbhag 0.5).
- Na toote na jude (glucose, urea): $i = 1$.

## Modified formulas
$$\frac{p_1^0 - p_1}{p_1^0} = i\,\frac{n_2}{n_1}\qquad\Delta T_b = iK_bm$$
$$\Delta T_f = iK_fm\qquad\pi = iCRT$$

## Degree of dissociation aur association
Ek formula unit $n$ particles me toote, degree $\alpha$:
$$i = 1 + (n - 1)\alpha$$
$n$ molecules jud ke ek particle banaayein (association), degree $\alpha$:
$$i = 1 - \alpha\left(1 - \frac1n\right)$$
Dimer ($n = 2$) ke liye $i = 1 - \alpha/2$.

**NCERT example:** 2 g benzoic acid (122 g/mol), 25 g benzene me: $\Delta T_f = 1.62$ K, $K_f = 4.9$. Acid dimer banata hai; association kitna %?
1. Observed molar mass: $M_2 = \dfrac{4.9\times2\times1000}{25\times1.62} = 241.98$ g mol$^{-1}$.
2. $i = \dfrac{122}{241.98} = 0.504$.
3. $0.504 = 1 - \dfrac{\alpha}2$, to $\alpha = 0.992$: **99.2% association**.

!> Strong electrolytes ke liye question me kuch na diya ho to poora dissociation maano: NaCl $i = 2$, $\ce{CaCl2}$ $i = 3$, $\ce{K2SO4}$ $i = 3$, $\ce{Al2(SO4)3}$ $i = 5$.

*> Equimolal solutions ka comparison: jiska $i\times m$ zyada, uska $\Delta T_b$, $\Delta T_f$ aur $\pi$ zyada, aur vapour pressure aur freezing point kam.

?> 0.1 m $\ce{K2SO4}$ (poora dissociated) ka $\Delta T_f$, 0.1 m glucose ke mukable kitne guna? || 3 guna ($i = 3$).
` },
{ id: 'competency', lv: 3, t: 'Competency: comparison, graphs aur roz ki chemistry', md: R`
## 1. Freezing point ka order (equimolal)
0.1 m solutions, poora dissociation maano:
| Solute | $i$ | $i\times m$ |
|---|---|---|
| Glucose | 1 | 0.1 |
| NaCl | 2 | 0.2 |
| $\ce{CaCl2}$ | 3 | 0.3 |
| $\ce{AlCl3}$ | 4 | 0.4 |

$\Delta T_f$: glucose < NaCl < $\ce{CaCl2}$ < $\ce{AlCl3}$. To **freezing point** $\ce{AlCl3}$ ka sabse kam, glucose ka sabse zyada. Boiling point ka order ulta: $\ce{AlCl3}$ ka sabse zyada.

## 2. Acid ki strength aur $\Delta T_f$ (NCERT)
Same maatra lene pe $\Delta T_f$: acetic acid < trichloroacetic acid < trifluoroacetic acid. Kyun? F sabse zyada electronegative hai, to $\ce{CF3COOH}$ sabse strong acid hai aur sabse zyada dissociate hota hai: zyada particles, zyada $i$.

## 3. Graph padhna
- Total vapour pressure vs mole fraction **seedhi line**: ideal.
- Line ke **upar** curve: positive deviation (minimum boiling azeotrope ban sakta hai).
- Line ke **neeche** curve: negative deviation (maximum boiling azeotrope).

## 4. Ek property se doosri
Same solution me $m$ same hai, to
$$\frac{\Delta T_b}{\Delta T_f} = \frac{K_b}{K_f}$$
Jaise paani me $\Delta T_f = 0.186$ K ho to $m = 0.1$, aur $\Delta T_b = 0.052$ K.

## 5. Asli zindagi ke cases
- **IV drip:** 0.9% NaCl isotonic. Hypertonic se cells sikudti, hypotonic se phoolti hain.
- **RO purifier:** membrane pe osmotic pressure se zyada pressure.
- **Scuba:** helium milayi hawa, bends se bachne ke liye.
- **Cold drink:** high $p(\ce{CO2})$ pe pack; garam hone pe gas aur nikalti hai ($K_H$ badhta hai).

## 6. Molality ya molarity: kab kya
- Temperature badalne wale kaam ($\Delta T_b$, $\Delta T_f$): molality.
- Room temperature pe (osmotic pressure): molarity chal jaati hai.

*> Comparison wale MCQ me har option ke liye $i\times m$ (ya $i\times C$) likho. 10 second me answer mil jaata hai.

?> 0.1 M glucose ke isotonic NaCl solution ki molarity kitni hogi? || $iC$ barabar hona chahiye: $2C = 0.1$, to $C = 0.05$ M.
` },
{ id: 'max', lv: 4, t: 'Max level: tough numericals', md: R`
## 1. Composition: Raoult + Dalton (NCERT)
A aur B ke $p^0$ = 450 aur 700 mm Hg; total = 600 mm Hg.
$$600 = 450 + (700 - 450)\,x_B$$
$x_B = 0.6$, $x_A = 0.4$. Vapour me $y_A = \dfrac{0.4\times450}{600} = 0.3$ aur $y_B = 0.7$.

## 2. Weak acid: $i$ se $K_a$ (NCERT)
0.6 mL acetic acid (density 1.06 g/mL) 1 L paani me; $\Delta T_f = 0.0205$ °C.
1. Mass $= 0.6\times1.06 = 0.636$ g, $n = 0.636/60 = 0.0106$ mol, $m\approx0.0106$ mol kg$^{-1}$.
2. Calculated $\Delta T_f = 1.86\times0.0106 = 0.0197$ K.
3. $i = 0.0205/0.0197 = 1.041$, to $\alpha = i - 1 = 0.041$.
4. $K_a = \dfrac{c\alpha^2}{1 - \alpha} = \dfrac{0.0106\times(0.041)^2}{0.959} = 1.86\times10^{-5}$.

## 3. Do compounds se atomic masses (NCERT)
20 g benzene ($K_f = 5.1$) me 1 g $\mathrm{AB_2}$ se $\Delta T_f = 2.3$ K, aur 1 g $\mathrm{AB_4}$ se 1.3 K.
- $M(\mathrm{AB_2}) = \dfrac{5.1\times1\times1000}{2.3\times20} = 110.87$ aur $M(\mathrm{AB_4}) = \dfrac{5.1\times1000}{1.3\times20} = 196.15$.
- $a + 2b = 110.87$ aur $a + 4b = 196.15$: $2b = 85.28$, to $b = 42.64$ aur $a = 25.59$.

## 4. Ek freezing point se doosra (NCERT)
5% cane sugar (342 g/mol) ka freezing point 271 K hai. 5% glucose (180 g/mol) ka?
$\Delta T_f$(sugar) $= 273.15 - 271 = 2.15$ K. Dono me 5 g solute 95 g paani me, to $\Delta T_f\propto\dfrac1M$:
$$\Delta T_f(\text{glucose}) = 2.15\times\frac{342}{180} = 4.085\text{ K}$$
Freezing point $= 273.15 - 4.085 = 269.07$ K.

## 5. Osmotic pressure se concentration (NCERT)
300 K pe 36 g glucose per litre ka $\pi = 4.98$ bar. Jis glucose solution ka $\pi = 1.52$ bar ho, uska concentration? $\pi\propto C$ aur pehle wala $C = 36/180 = 0.2$ M:
$$C = 0.2\times\frac{1.52}{4.98} = 0.061\text{ M}$$

## 6. $i$ ke saath osmotic pressure (NCERT)
$\ce{CaCl2}$ ($i = 2.47$) kitna 2.5 L paani me gholein ki 27 °C pe $\pi = 0.75$ atm ho?
$$n = \frac{\pi V}{iRT} = \frac{0.75\times2.5}{2.47\times0.0821\times300} = 0.0308\text{ mol}$$
Mass $= 0.0308\times111 = 3.42$ g.

*> Lambe numericals me har step ka beech wala answer likho (moles, molality, $i$). Final galat ho jaaye tab bhi step marks milte hain.

?> 1 kg paani me 0.01 mol NaCl (poora dissociated) aur 0.01 mol glucose ek saath ghole. $\Delta T_f$? || Particles $= 0.02 + 0.01 = 0.03$ mol kg$^{-1}$; $\Delta T_f = 1.86\times0.03 = 0.056$ K.
` }
],
fs: R`
## Concentration
- $x_A = \dfrac{n_A}{n_A + n_B}$; $x_A + x_B = 1$
- Molarity $M = \dfrac{n_2}{V\text{ (L)}}$ (temperature se badalti hai)
- Molality $m = \dfrac{n_2\times1000}{w_1\text{ (g)}}$ (temperature se nahi badalti)
- ppm $= \dfrac{\text{solute}}{\text{solution}}\times10^6$

## Henry aur Raoult
- Henry: $p = K_Hx$ ($K_H$ zyada to solubility kam; T badhe to $K_H$ badhe)
- Raoult: $p_1 = x_1p_1^0$; $p_{total} = p_1^0 + (p_2^0 - p_1^0)x_2$
- Vapour me: $y_1 = p_1/p_{total}$

## Ideal aur non-ideal
- Ideal: $\Delta_{mix}H = 0$, $\Delta_{mix}V = 0$
- Positive: A–B kamzor, $\Delta_{mix}H > 0$; minimum boiling azeotrope (ethanol + acetone)
- Negative: A–B mazboot, $\Delta_{mix}H < 0$; maximum boiling azeotrope (chloroform + acetone; 68% $\ce{HNO3}$)

## Colligative properties
- RLVP: $\dfrac{p_1^0 - p_1}{p_1^0} = x_2\approx\dfrac{w_2M_1}{M_2w_1}$
- $\Delta T_b = K_bm$; $\Delta T_f = K_fm$; $M_2 = \dfrac{K\times w_2\times1000}{\Delta T\times w_1}$
- $\pi = CRT$; $M_2 = \dfrac{w_2RT}{\pi V}$
- Paani: $K_b = 0.52$, $K_f = 1.86$ K kg mol$^{-1}$
- $R = 0.083$ L bar = 0.0821 L atm = 8.314 J (per mol per K)

## van't Hoff factor
- $i = \dfrac{\text{normal }M}{\text{abnormal }M} = \dfrac{\text{observed}}{\text{calculated}}$
- Dissociation: $i = 1 + (n - 1)\alpha$; association: $i = 1 - \alpha(1 - 1/n)$
- $\Delta T_f = iK_fm$, $\Delta T_b = iK_bm$, $\pi = iCRT$
- 0.9% (mass/volume) NaCl = normal saline (blood ke isotonic)
`,
qs: R`
=== L1 mcq | Molality
Molality of a solution is the number of moles of solute present in:
(a) 1 L of solution
(b) 1 kg of solution
(c) 1 kg of solvent
(d) 1 L of solvent
>> c
Molality: 1 kg **solvent** me moles. Molarity: 1 L **solution** me.

=== L1 mcq | Temperature-dependent unit
Which of these concentration terms changes with temperature?
(a) molality
(b) mole fraction
(c) mass percentage
(d) molarity
>> d
Molarity me volume hai, aur volume temperature ke saath badalta hai.

=== L1 mcq | Meaning of a large K_H
At the same partial pressure and temperature, a gas with a larger Henry's law constant $K_H$ has:
(a) a higher solubility
(b) a lower solubility
(c) the same solubility as any other gas
(d) a solubility that does not depend on pressure
>> b
$x = p/K_H$: $K_H$ zyada to $x$ (solubility) kam.

=== L1 mcq | What colligative properties depend on
Colligative properties depend on:
(a) the number of solute particles
(b) the nature of the solute particles
(c) the colour of the solution
(d) the molar mass of the solvent only
>> a
Sirf particles ki ginti; solute kaunsa hai, is pe nahi.

=== L1 mcq | Gas in a solid
Which is a solid solution in which the solute is a gas?
(a) amalgam of mercury with sodium
(b) copper dissolved in gold
(c) camphor in nitrogen gas
(d) hydrogen in palladium
>> d
Palladium (solid solvent) me hydrogen (gas). (a) liquid in solid, (b) solid in solid, (c) gaseous solution.

=== L1 mcq | Not colligative
Which of the following is NOT a colligative property?
(a) osmotic pressure
(b) elevation of boiling point
(c) vapour pressure
(d) depression of freezing point
>> c
Vapour pressure khud colligative nahi; uska **relative lowering** colligative hai.

=== L1 mcq | Normal saline
Normal saline, which is isotonic with the fluid inside blood cells, is:
(a) 0.9% (mass/volume) NaCl
(b) 9% (mass/volume) NaCl
(c) 0.09% (mass/volume) NaCl
(d) 1.9% (mass/volume) NaCl
>> a
0.9% (mass/volume) NaCl isotonic hai; isliye drip me yahi.

=== L1 vsa | Molality over molarity
Why is molality preferred over molarity in colligative property calculations?
>>
Molality solvent ke **mass** se banti hai, aur mass temperature se nahi badalta (1).
Molarity me volume hai jo temperature ke saath badalta hai; $\Delta T_b$, $\Delta T_f$ me temperature badalta hai, isliye molality (1).

=== L1 vsa | Mole fraction of glucose
18 g of glucose ($\ce{C6H12O6}$) is dissolved in 90 g of water. Find the mole fraction of glucose.
>> 0.0196
$n_{glucose} = 18/180 = 0.1$ mol, $n_{water} = 90/18 = 5$ mol (1).
$x = \dfrac{0.1}{0.1 + 5} = 0.0196$ (1).

=== L1 vsa | Henry's law
State Henry's law. Give one application of it.
>>
Constant temperature pe gas ki liquid me solubility uske partial pressure ke proportional hai: $p = K_Hx$ (1).
Application: soda bottle high pressure pe $\ce{CO2}$ ke saath band karte hain (ya scuba tanks me helium milayi hawa) (1).

=== L1 vsa | Fish in cold water
Why are aquatic species more comfortable in cold water than in warm water?
>>
Gas ka ghulna exothermic hai, to temperature badhne pe gas ki solubility ghatti hai ($K_H$ badhta hai) (1).
Thande paani me zyada oxygen ghuli hoti hai, isliye jeev aaram se saans lete hain (1).

=== L1 vsa | Raoult's law
State Raoult's law for a solution of two volatile liquids. Write the expression for its total vapour pressure.
>>
Har component ka partial vapour pressure uske mole fraction ke proportional: $p_1 = x_1p_1^0$, $p_2 = x_2p_2^0$ (1).
$p_{total} = x_1p_1^0 + x_2p_2^0 = p_1^0 + (p_2^0 - p_1^0)x_2$ (1).

=== L1 sa | Three definitions
Define: (i) ideal solution, (ii) azeotrope, (iii) osmotic pressure.
>>
(i) (1) Jo har composition pe Raoult's law follow kare; $\Delta_{mix}H = 0$, $\Delta_{mix}V = 0$.
(ii) (1) Binary mixture jo ek fixed composition pe constant temperature pe boil kare, aur liquid aur vapour ka composition same rahe.
(iii) (1) Solution pe lagaya jaane wala wo extra pressure jo SPM se solvent ka solution me aana (osmosis) rok de; $\pi = CRT$.

=== L2 num | Mass percentage
22 g of benzene is dissolved in 122 g of carbon tetrachloride. Calculate the mass percentage of each.
>> benzene 15.28%, CCl₄ 84.72%
Solution ka mass $= 22 + 122 = 144$ g.
Benzene $= \dfrac{22}{144}\times100 = 15.28\%$.
$\ce{CCl4} = 100 - 15.28 = 84.72\%$.

=== L2 num | Aqueous KI in three units
A 20% (mass/mass) aqueous solution of KI has a density of 1.202 g mL$^{-1}$. Calculate (a) its molality, (b) its molarity, (c) the mole fraction of KI. (K = 39, I = 127)
>> (a) 1.51 m (b) 1.45 M (c) 0.0264
100 g solution maano: KI 20 g, paani 80 g. $n_{KI} = 20/166 = 0.1205$ mol.
(a) $m = \dfrac{0.1205}{0.080} = 1.51$ mol kg$^{-1}$.
(b) Volume $= \dfrac{100}{1.202} = 83.2$ mL; $M = \dfrac{0.1205}{0.0832} = 1.45$ M.
(c) $n_{water} = 80/18 = 4.444$; $x_{KI} = \dfrac{0.1205}{0.1205 + 4.444} = 0.0264$.

=== L2 num | CO2 in soda water
Henry's law constant for $\ce{CO2}$ in water is $1.67\times10^8$ Pa at 298 K. Calculate the mass of $\ce{CO2}$ in 500 mL of soda water packed under 2.5 atm $\ce{CO2}$ pressure at 298 K. (1 atm $= 1.013\times10^5$ Pa)
>> about 1.85 g
$p = 2.5\times1.013\times10^5 = 2.53\times10^5$ Pa.
$x = \dfrac{p}{K_H} = \dfrac{2.53\times10^5}{1.67\times10^8} = 1.52\times10^{-3}$.
500 mL paani $= 500$ g $= 27.8$ mol; $n(\ce{CO2})\approx x\times27.8 = 0.0421$ mol.
Mass $= 0.0421\times44 = 1.85$ g.

=== L2 num | Lowering by glucose
The vapour pressure of water at 293 K is 17.535 mm Hg. Calculate the vapour pressure of water at 293 K when 25 g of glucose is dissolved in 450 g of water.
>> 17.44 mm Hg
$n_2 = 25/180 = 0.139$ mol, $n_1 = 450/18 = 25$ mol.
$x_2 = \dfrac{0.139}{25.139} = 5.53\times10^{-3}$.
$p = p^0(1 - x_2) = 17.535\times(1 - 0.00553) = 17.44$ mm Hg.

=== L2 num | Sucrose to reach 100 °C
The boiling point of water at 750 mm Hg is 99.63 °C. How much sucrose ($\ce{C12H22O11}$) must be added to 500 g of water so that it boils at 100 °C? ($K_b = 0.52$ K kg mol$^{-1}$)
>> about 121.7 g
$\Delta T_b = 100 - 99.63 = 0.37$ K; $m = \dfrac{0.37}{0.52} = 0.712$ mol kg$^{-1}$.
500 g paani me moles $= 0.712\times0.5 = 0.356$ mol.
Mass $= 0.356\times342 = 121.7$ g.

=== L2 num | Vitamin C in acetic acid
Calculate the mass of ascorbic acid (vitamin C, $\ce{C6H8O6}$) that must be dissolved in 75 g of acetic acid to lower its melting point by 1.5 °C. ($K_f = 3.9$ K kg mol$^{-1}$)
>> about 5.08 g
$m = \dfrac{\Delta T_f}{K_f} = \dfrac{1.5}{3.9} = 0.385$ mol kg$^{-1}$.
Moles $= 0.385\times0.075 = 0.0288$ mol; $M(\ce{C6H8O6}) = 176$ g mol$^{-1}$.
Mass $= 0.0288\times176 = 5.08$ g.

=== L2 num | Osmotic pressure of a polymer
Calculate the osmotic pressure in pascals of a solution of 1.0 g of a polymer of molar mass 185,000 g mol$^{-1}$ in 450 mL of water at 37 °C. ($R = 8.314$ J K$^{-1}$ mol$^{-1}$)
>> about 31 Pa
$n = \dfrac{1.0}{185000} = 5.41\times10^{-6}$ mol; $V = 450$ mL $= 4.5\times10^{-4}$ m³; $T = 310$ K.
$\pi = \dfrac{nRT}{V} = \dfrac{5.41\times10^{-6}\times8.314\times310}{4.5\times10^{-4}} = 31$ Pa.

=== L2 vsa | Ethanol and acetone
What type of deviation from Raoult's law does a mixture of ethanol and acetone show? Why?
>> positive deviation
Positive deviation (1).
Acetone ethanol ke molecules ke beech ke H-bonds tod deta hai; A–B attraction kamzor, molecules aasaani se udte hain, vapour pressure zyada (1).

=== L2 vsa | Cells in salt solutions
What happens when red blood cells are placed in (a) 0.5% NaCl solution, (b) 2% NaCl solution?
>>
(a) 0.5% hypotonic hai: paani cells me ghusega, cells phoolengi aur phat bhi sakti hain (1).
(b) 2% hypertonic hai: paani cells se bahar niklega, cells sikud jaayengi (1).

=== L2 mcq | Chloroform and acetone
A mixture of chloroform and acetone shows:
(a) positive deviation, with $\Delta_{mix}H > 0$
(b) ideal behaviour
(c) negative deviation, with $\Delta_{mix}H < 0$
(d) positive deviation, with $\Delta_{mix}V > 0$
>> c
Chloroform ka H aur acetone ka O H-bond banate hain: attraction badhta hai, garmi nikalti hai.

=== L2 mcq | Factor for K2SO4
Assuming complete dissociation, the van't Hoff factor of $\ce{K2SO4}$ is:
(a) 1
(b) 2
(c) 4
(d) 3
>> d
$\ce{K2SO4 -> 2K+ + SO4^2-}$: 3 ions.

=== L2 mcq | Lowest freezing point
Which aqueous solution has the lowest freezing point?
(a) 0.1 m glucose
(b) 0.1 m $\ce{CaCl2}$
(c) 0.1 m NaCl
(d) 0.1 m urea
>> b
$i\times m$: glucose 0.1, $\ce{CaCl2}$ 0.3, NaCl 0.2, urea 0.1. Sabse zyada $\Delta T_f$ $\ce{CaCl2}$ ka.

=== L2 sa | Boiling point goes up
Explain why the boiling point of a solution of a non-volatile solute is higher than that of the pure solvent. Draw the vapour pressure–temperature graph and write the relation between $\Delta T_b$ and molality.
>>
(1) Non-volatile solute vapour pressure kam karta hai. Boil hone ke liye vapour pressure ko 1 atm tak pahunchna hai, to solution ko zyada temperature chahiye.
(1) Graph: solution ka curve pure solvent ke curve ke neeche; 1 atm line ko $T_b^0$ ke baad $T_b$ pe kaatta hai.
(1) $\Delta T_b = T_b - T_b^0 = K_bm$; $K_b$ = ebullioscopic constant.

=== L2 sa | Two kinds of azeotrope
What are minimum boiling and maximum boiling azeotropes? Give one example of each and the type of deviation each shows.
>>
(1) Azeotrope: binary mixture jo fixed composition pe bina composition badle boil kare; distillation se alag nahi hote.
(1) Minimum boiling: bada positive deviation; ethanol-paani (lagbhag 95% ethanol).
(1) Maximum boiling: bada negative deviation; nitric acid (68%) aur paani, 393.5 K pe.

=== L2 la 5 | Osmosis and protein molar mass
(a) What is osmotic pressure? Write its expression for a dilute solution. (b) Why is osmotic pressure the best colligative property for finding the molar mass of proteins? (c) A solution of 1.5 g of a protein in 250 mL of water has an osmotic pressure of $3.0\times10^{-3}$ bar at 300 K. Find the molar mass of the protein. ($R = 0.083$ L bar mol$^{-1}$ K$^{-1}$)
>> (c) about 49,800 g mol⁻¹
(a) (1) Wo extra pressure jo solution pe lagane se osmosis ruk jaaye; $\pi = CRT = \dfrac{n_2}{V}RT$.
(b) (2) Room temperature pe naapte hain (biomolecules garmi me kharab hote hain); molarity chalti hai; bahut dilute solution me bhi $\pi$ bada aata hai, jabki $\Delta T_b$, $\Delta T_f$ bahut chhote hote hain.
(c) (2) $M_2 = \dfrac{w_2RT}{\pi V} = \dfrac{1.5\times0.083\times300}{3.0\times10^{-3}\times0.250} = 49{,}800$ g mol$^{-1}$.

=== L3 ar | Cold water and fish
**Assertion (A):** Aquatic species are more comfortable in cold water than in warm water.
**Reason (R):** The solubility of oxygen in water decreases as the temperature rises.
>> a
Thande paani me zyada oxygen ghuli hoti hai: R hi wajah hai.

=== L3 ar | Molality and temperature
**Assertion (A):** The molality of a solution does not change with temperature.
**Reason (R):** Molality is defined using the mass of the solvent, and mass does not change with temperature.
>> a
R sahi wajah batata hai.

=== L3 ar | Salt and glucose
**Assertion (A):** A 0.1 m NaCl solution shows nearly twice the freezing point depression of a 0.1 m glucose solution.
**Reason (R):** NaCl dissociates into two ions in water, so its van't Hoff factor is nearly 2.
>> a
Particles double, to $\Delta T_f$ bhi lagbhag double.

=== L3 ar | Proteins and osmotic pressure
**Assertion (A):** Osmotic pressure is the preferred method for finding the molar masses of proteins.
**Reason (R):** Osmotic pressure is a colligative property.
>> b
Dono sahi. Asli wajah: room temperature pe naap, aur dilute solution me bhi bada value. Sirf colligative hona wajah nahi (baaki teen bhi colligative hain).

=== L3 ar | Boiling and colligative
**Assertion (A):** Elevation of boiling point is a colligative property.
**Reason (R):** A liquid boils when its vapour pressure becomes equal to the external pressure.
>> b
Dono sahi, par R boiling ki definition hai. Colligative isliye hai kyunki $\Delta T_b$ sirf particles ki ginti pe depend karta hai.

=== L3 ar | Ethanol and acetone
**Assertion (A):** A mixture of ethanol and acetone shows positive deviation from Raoult's law.
**Reason (R):** In this mixture, the ethanol–acetone attractions are stronger than the ethanol–ethanol and acetone–acetone attractions.
>> c
A sahi. R galat: acetone ethanol ke H-bonds todta hai, to A–B attraction **kamzor** hai.

=== L3 ar | Ethanoic acid in benzene
**Assertion (A):** The van't Hoff factor of ethanoic acid in benzene is less than 1.
**Reason (R):** Ethanoic acid dissociates into ions in benzene.
>> c
A sahi. R galat: benzene me ethanoic acid H-bond se **dimer** banata hai (association); ions nahi banta.

=== L3 ar | Molarity and temperature
**Assertion (A):** The molarity of a solution does not change with temperature.
**Reason (R):** The volume of a solution changes with temperature.
>> d
A galat: volume badalne se molarity badalti hai. R sahi.

=== L3 case 4 | Case: RO water purifier
Sea water contains about 3.5% dissolved salts. To make drinking water from it, a pressure larger than its osmotic pressure is applied on the sea-water side of a membrane, so that pure water is pushed out through it. Home RO purifiers work the same way, using membranes such as cellulose acetate.
(i) What is osmosis, and in which direction does the solvent flow in it?
(ii) Why must the applied pressure be more than the osmotic pressure of sea water?
(iii) Treat sea water as 0.6 M NaCl with $i = 2$. Estimate its osmotic pressure at 300 K. ($R = 0.083$ L bar mol$^{-1}$ K$^{-1}$)
(iv) Why is a cellulose acetate membrane suitable?
>> (iii) about 30 bar
(i) SPM se solvent ka pure solvent (ya dilute solution) se zyada concentrated solution ki taraf jaana.
(ii) $\pi$ se kam pressure pe paani ulta solution ki taraf hi aayega; $\pi$ se zyada pressure se hi paani solution se bahar dhakela jaata hai (reverse osmosis).
(iii) $\pi = iCRT = 2\times0.6\times0.083\times300 = 29.9$ bar, lagbhag 30 bar.
(iv) Ye paani ke molecules ko jaane deti hai par salts ke ions aur impurities ko rok deti hai.

=== L3 case 4 | Case: antifreeze in a car
In cold places, ethylene glycol ($\ce{C2H6O2}$, 62 g mol$^{-1}$) is added to the water in car radiators so that it does not freeze. In some places salt is spread on icy roads. (For water: $K_f = 1.86$ and $K_b = 0.52$ K kg mol$^{-1}$)
(i) Which colligative property is used here?
(ii) 62 g of ethylene glycol is added to 500 g of water. Find the freezing point of the solution.
(iii) Why does the same solution also help in summer?
(iv) Per mole, why is NaCl more effective than ethylene glycol in lowering the freezing point?
>> (ii) −3.72 °C (269.43 K)
(i) Depression of freezing point.
(ii) $m = \dfrac{62/62}{0.5} = 2$ mol kg$^{-1}$; $\Delta T_f = 1.86\times2 = 3.72$ K; freezing point $= -3.72$ °C (269.43 K).
(iii) Boiling point bhi badhta hai ($\Delta T_b = 0.52\times2 = 1.04$ K), to garmi me paani jaldi ubal ke kam nahi hota.
(iv) NaCl do ions deta hai ($i\approx2$): same moles se double particles, to double $\Delta T_f$.

=== L3 mcq | Highest osmotic pressure
Which 0.1 M aqueous solution has the highest osmotic pressure at the same temperature? (Assume complete dissociation.)
(a) glucose
(b) NaCl
(c) $\ce{K2SO4}$
(d) urea
>> c
$\pi = iCRT$; $i$ = 1, 2, 3, 1. $\ce{K2SO4}$ ka sabse zyada.

=== L3 mcq | Composition from total pressure
Liquids A and B form an ideal solution. At 350 K, $p_A^0 = 450$ mm Hg and $p_B^0 = 700$ mm Hg. If the total vapour pressure is 600 mm Hg, the mole fraction of A in the liquid is:
(a) 0.6
(b) 0.4
(c) 0.3
(d) 0.7
>> b
$600 = 450 + 250x_B$, to $x_B = 0.6$ aur $x_A = 0.4$. (0.3 to vapour me A ka mole fraction hai.)

=== L3 mcq | Mango in brine
A raw mango placed in a concentrated salt solution shrivels because:
(a) water leaves the mango cells by osmosis
(b) salt enters the mango cells
(c) water enters the mango cells
(d) the mango cells burst
>> a
Bahar ka namak wala paani hypertonic hai: cells ka paani bahar nikalta hai.

=== L3 sa | Everyday osmosis
Give reasons: (i) People who eat too much salt may suffer from swelling (edema). (ii) Wilted flowers revive when placed in fresh water. (iii) Salting is used to preserve meat.
>>
(i) (1) Zyada namak se tissues ke beech ka fluid concentrated hota hai; osmosis se paani wahan rukta hai: soojan (edema).
(ii) (1) Fresh paani cells ke fluid se hypotonic hai: paani osmosis se andar jaata hai aur cells phir tight ho jaati hain.
(iii) (1) Namak me bacteria ka paani osmosis se nikal jaata hai; wo mar jaate hain ya badh nahi paate.

=== L3 vsa | Acids and freezing point
The depression in freezing point of water for the same amount of acetic acid, trichloroacetic acid and trifluoroacetic acid increases in this order. Explain briefly.
>>
F sabse zyada electronegative, Cl usse kam: acidic strength $\ce{CF3COOH}$ > $\ce{CCl3COOH}$ > $\ce{CH3COOH}$ (1).
Zyada strong acid zyada dissociate hota hai: zyada ions, zyada $i$, zyada $\Delta T_f$ (1).

=== L3 vsa | Pure ethanol from distillation
Why can't 100% ethanol be obtained by fractional distillation of an ethanol–water mixture?
>>
Ethanol-paani minimum boiling azeotrope banata hai, lagbhag 95% ethanol (volume se) pe (1).
Azeotrope ka liquid aur vapour composition same hota hai, to aage distillation se composition nahi badalta (1).

=== L3 la 5 | Raoult's law and deviations
(a) State Raoult's law for a solution of two volatile liquids and show that $p_{total} = p_1^0 + (p_2^0 - p_1^0)x_2$. (b) Draw vapour pressure–composition graphs for solutions showing positive and negative deviation, and give one example of each with the reason. (c) Benzene and toluene form an ideal solution. At 300 K, $p^0$(benzene) $= 50.71$ mm Hg and $p^0$(toluene) $= 32.06$ mm Hg. Find the mole fraction of benzene in the vapour when 80 g of benzene is mixed with 100 g of toluene.
>> (c) about 0.60
(a) (1) $p_1 = x_1p_1^0$, $p_2 = x_2p_2^0$; $p_{total} = x_1p_1^0 + x_2p_2^0$. $x_1 = 1 - x_2$ rakhne pe $p_{total} = p_1^0 + (p_2^0 - p_1^0)x_2$.
(b) (2) Positive: curves Raoult line ke upar; ethanol + acetone (A–B attraction kamzor). Negative: curves neeche; chloroform + acetone (naya H-bond, A–B mazboot).
(c) (2) $n_b = 80/78 = 1.026$, $n_t = 100/92 = 1.087$; $x_b = 0.486$. $p_b = 0.486\times50.71 = 24.6$, $p_t = 0.514\times32.06 = 16.5$; total 41.1 mm Hg. $y_b = \dfrac{24.6}{41.1} = 0.60$.

=== L4 mcq | Weak acid from freezing point
A 1.0 m aqueous solution of a weak monobasic acid HX freezes at −2.04 °C. ($K_f = 1.86$ K kg mol$^{-1}$) The degree of dissociation of HX is about:
(a) 0.05
(b) 0.10
(c) 0.20
(d) 1.10
>> b
$i = \dfrac{2.04}{1.86\times1.0} = 1.097$; $\alpha = i - 1 = 0.097\approx0.10$. (1.10 to $i$ hai, $\alpha$ nahi.)

=== L4 mcq | Doubled molar mass
In benzene, the molar mass of benzoic acid (normal value 122 g mol$^{-1}$) is found to be 244 g mol$^{-1}$. The percentage of acid molecules that have formed dimers is:
(a) 25%
(b) 50%
(c) 75%
(d) 100%
>> d
$i = 122/244 = 0.5 = 1 - \alpha/2$, to $\alpha = 1$: 100%.

=== L4 mcq | Isotonic pair
Which pair of aqueous solutions is isotonic at the same temperature? (Strong electrolytes dissociate completely.)
(a) 0.1 M glucose and 0.1 M NaCl
(b) 0.1 M NaCl and 0.1 M $\ce{CaCl2}$
(c) 0.1 M urea and 0.1 M $\ce{CaCl2}$
(d) 0.1 M urea and 0.05 M NaCl
>> d
$iC$: urea $1\times0.1 = 0.1$, NaCl $2\times0.05 = 0.1$. Barabar, to isotonic.

=== L4 num | Fluoroacetic acid
19.5 g of fluoroacetic acid ($\ce{CH2FCOOH}$, 78 g mol$^{-1}$) is dissolved in 500 g of water. The depression in the freezing point is 1.0 °C. Calculate the van't Hoff factor and the dissociation constant of the acid. ($K_f = 1.86$ K kg mol$^{-1}$)
>> $i = 1.075$, $K_a\approx3.07\times10^{-3}$
$m = \dfrac{19.5/78}{0.5} = 0.5$ mol kg$^{-1}$; calculated $\Delta T_f = 1.86\times0.5 = 0.93$ K.
$i = \dfrac{1.0}{0.93} = 1.0753$, to $\alpha = 0.0753$.
$K_a = \dfrac{c\alpha^2}{1 - \alpha} = \dfrac{0.5\times(0.0753)^2}{0.9247} = 3.07\times10^{-3}$ (yahan $c\approx m$).

=== L4 num | Air dissolved in water
Air is about 20% oxygen and 79% nitrogen by volume. Water at 298 K is in equilibrium with air at a total pressure of 10 atm. Henry's law constants at 298 K are $3.30\times10^7$ mm Hg for oxygen and $6.51\times10^7$ mm Hg for nitrogen. Find the mole fractions of oxygen and nitrogen dissolved in the water.
>> $x(\ce{O2}) = 4.6\times10^{-5}$, $x(\ce{N2}) = 9.2\times10^{-5}$
Total $= 10$ atm $= 7600$ mm Hg. Volume % = mole %, to $p(\ce{O2}) = 0.20\times7600 = 1520$ mm Hg aur $p(\ce{N2}) = 0.79\times7600 = 6004$ mm Hg.
$x(\ce{O2}) = \dfrac{1520}{3.30\times10^7} = 4.6\times10^{-5}$.
$x(\ce{N2}) = \dfrac{6004}{6.51\times10^7} = 9.2\times10^{-5}$.

=== L4 num | A weak acid in water
10 g of 2-chlorobutanoic acid ($\ce{CH3CH2CHClCOOH}$, 122.5 g mol$^{-1}$) is added to 250 g of water. Its $K_a = 1.4\times10^{-3}$. Find the depression in the freezing point of water. ($K_f = 1.86$ K kg mol$^{-1}$; take molarity ≈ molality)
>> about 0.65 K
$m = \dfrac{10/122.5}{0.25} = 0.327$ mol kg$^{-1}$.
$K_a = \dfrac{c\alpha^2}{1 - \alpha}$ se $0.327\alpha^2 + 1.4\times10^{-3}\alpha - 1.4\times10^{-3} = 0$, to $\alpha = 0.063$.
$i = 1 + \alpha = 1.063$; $\Delta T_f = iK_fm = 1.063\times1.86\times0.327 = 0.65$ K.

=== L4 num | Vapour pressure of pure A
100 g of liquid A (molar mass 140 g mol$^{-1}$) is dissolved in 1000 g of liquid B (molar mass 180 g mol$^{-1}$). The vapour pressure of pure B is 500 torr. If the total vapour pressure of the solution is 475 torr, find the vapour pressure of pure A and its partial vapour pressure in the solution.
>> $p_A^0\approx281$ torr, $p_A\approx32$ torr
$n_A = 100/140 = 0.714$, $n_B = 1000/180 = 5.556$; $x_A = \dfrac{0.714}{6.270} = 0.114$, $x_B = 0.886$.
$p_B = 0.886\times500 = 443$ torr, to $p_A = 475 - 443 = 32$ torr.
$p_A^0 = \dfrac{p_A}{x_A} = \dfrac{32}{0.114} = 281$ torr.

=== L4 la 5 | van't Hoff factor in depth
(a) What are abnormal molar masses? Define the van't Hoff factor and explain, with one example each, why it is more than 1 for some solutes and less than 1 for others. (b) A solute $\mathrm{A_xB_y}$ dissociates into $x$ cations and $y$ anions with degree of dissociation $\alpha$. Show that $i = 1 + (n - 1)\alpha$, where $n = x + y$. (c) 1.2 g of an organic acid (molar mass 60 g mol$^{-1}$) dissolved in 100 g of benzene lowers its freezing point by 0.60 K. The acid forms dimers in benzene. Find $i$ and the percentage association. ($K_f = 5.12$ K kg mol$^{-1}$)
>> (c) $i\approx0.586$, about 83% association
(a) (2) Dissociation ya association se particles ki ginti badalti hai, to colligative property se nikala molar mass galat (abnormal) aata hai. $i = \dfrac{\text{normal molar mass}}{\text{abnormal molar mass}}$. KCl paani me $\ce{K+}$ aur $\ce{Cl-}$ deta hai: $i\approx2$. Ethanoic acid benzene me dimer banata hai: $i\approx0.5$.
(b) (1) 1 mol se: bina toote $(1 - \alpha)$ mol aur ions $n\alpha$ mol. Total $= 1 - \alpha + n\alpha$, to $i = 1 + (n - 1)\alpha$.
(c) (2) Calculated: $m = \dfrac{1.2/60}{0.1} = 0.2$ mol kg$^{-1}$, $\Delta T_f = 5.12\times0.2 = 1.024$ K. $i = \dfrac{0.60}{1.024} = 0.586$. Dimer ke liye $i = 1 - \dfrac{\alpha}2$, to $\alpha = 2(1 - 0.586) = 0.83$: lagbhag 83% association.
`
});
}
