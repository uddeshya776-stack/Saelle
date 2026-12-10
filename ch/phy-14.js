{
const F = PCM.F;
/* ---------- local helpers ---------- */
const tx = (x, y, html, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + (cls || '') + '" text-anchor="' + (anchor || 'middle') + '">' + html + '</text>';
const sb = (m, s, r) => m + '<tspan dy="3.5" font-size="0.75em">' + s + '</tspan>' + (r ? '<tspan dy="-3.5">' + r + '</tspan>' : '');
const dbl = (x, y1, y2, cls) => { const m = (y1 + y2) / 2; return F.ar(x, m, x, y1 + 1, cls || 'k') + F.ar(x, m, x, y2 - 1, cls || 'k'); };
const ion = (x, y, sg) => F.c(x, y, 7, 'k bgf') + F.t(x, y + 4.5, sg, 'sm');
const hole = (x, y) => F.c(x, y, 3.6, 'k bgf');
const elec = (x, y) => F.c(x, y, 3.2, 'bf');
const bond = (x1, y1, x2, y2, r, mode) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, a = r + 1, b = L - r - 1;
  let s = '';
  [-3, 3].forEach(o => { s += F.ln(x1 + ux * a + nx * o, y1 + uy * a + ny * o, x1 + ux * b + nx * o, y1 + uy * b + ny * o, 'm'); });
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  s += elec(mx - ux * 6, my - uy * 6) + (mode === 'hole' ? hole(mx + ux * 6, my + uy * 6) : elec(mx + ux * 6, my + uy * 6));
  return s;
};
const stub = (x, y, dx, dy, len, r) => [-3, 3].map(o => F.ln(x + dx * (r + 1) - dy * o, y + dy * (r + 1) + dx * o, x + dx * len - dy * o, y + dy * len + dx * o, 'm')).join('');
const lat = (cx, cy, sp, r, centre, holeBond) => {
  let s = '';
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const x = cx + i * sp, y = cy + j * sp;
    if (i < 1) s += bond(x, y, x + sp, y, r, holeBond === i + ',' + j + ',h' ? 'hole' : '');
    if (j < 1) s += bond(x, y, x, y + sp, r, holeBond === i + ',' + j + ',v' ? 'hole' : '');
    if (i === -1) s += stub(x, y, -1, 0, sp * 0.38, r);
    if (i === 1) s += stub(x, y, 1, 0, sp * 0.38, r);
    if (j === -1) s += stub(x, y, 0, -1, sp * 0.38, r);
    if (j === 1) s += stub(x, y, 0, 1, sp * 0.38, r);
  }
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const x = cx + i * sp, y = cy + j * sp, c = i === 0 && j === 0 ? centre : 'Si';
    s += F.c(x, y, r, c === 'Si' ? 'sh' : 'k bgf') + F.t(x, y + 4.5, c, c === 'Si' ? 'sm' : 'sm ac');
  }
  return s;
};
const wavePath = (x0, y0, w, A, cycles, mode) => {
  let d = '', c = 0;
  for (let i = 0; i <= 320; i++) {
    const t = i / 320; let v = Math.sin(t * cycles * 2 * Math.PI);
    if (mode === 'half') v = Math.max(0, v);
    if (mode === 'full') v = Math.abs(v);
    if (mode === 'filt') { v = Math.abs(v); c = Math.max(v, c - 0.0045); v = c; }
    d += (d ? ' L' : 'M') + (x0 + t * w).toFixed(1) + ',' + (y0 - A * v).toFixed(1);
  }
  return d;
};
/* ---------- figures ---------- */
const figBands = (() => {
  let s = F.ar(14, 196, 14, 24, 'k') + F.t(20, 30, 'E', 'it', 'start');
  const band = (x, y1, y2, filled, label) => F.rect(x - 52, y1, 104, y2 - y1, filled ? 'sh' : 'k', 3) + F.t(x, (y1 + y2) / 2 + 4, label, 'sm');
  s += band(80, 120, 170, true, 'VB') + band(80, 70, 132, false, 'CB');
  s += band(220, 60, 100, false, 'CB') + band(220, 140, 180, true, 'VB') + dbl(220, 100, 140) + tx(228, 125, sb('E', 'g', ' &lt; 3 eV'), 'sm', 'start');
  s += band(360, 36, 76, false, 'CB') + band(360, 150, 190, true, 'VB') + dbl(360, 76, 150) + tx(368, 118, sb('E', 'g', ' &gt; 3 eV'), 'sm', 'start');
  s += F.t(80, 214, '(a) metal: overlap', 'sm') + F.t(220, 214, '(b) semiconductor', 'sm') + F.t(360, 214, '(c) insulator', 'sm');
  return F.svg(440, 222, s, 'Energy bands: in a metal the valence and conduction bands overlap; a semiconductor has a small band gap of less than 3 eV; an insulator has a large band gap of more than 3 eV');
})();
const figIntrinsic = (() => {
  let s = lat(170, 118, 80, 16, 'Si', '0,0,h');
  s += elec(222, 86) + F.ln(214, 112, 220, 93, 'm d') + F.t(210, 70, 'free e⁻', 'sm') + F.t(212, 152, 'hole', 'sm');
  s += elec(306, 60) + F.t(316, 64, 'electron', 'sm', 'start') + hole(306, 84) + F.t(316, 88, 'hole (khaali jagah)', 'sm', 'start');
  s += F.c(306, 110, 8, 'sh') + F.t(318, 114, 'Si atom (4 bonds)', 'sm', 'start');
  s += F.t(300, 150, 'Garmi se ek bond toota:', 'sm', 'start') + F.t(300, 168, '1 free electron + 1 hole', 'sm', 'start');
  return F.svg(440, 236, s, 'Silicon crystal drawn flat: each silicon atom shares electron pairs with four neighbours; one bond has broken, giving a free electron and leaving a hole');
})();
const figDoping = (() => {
  let s = lat(104, 96, 56, 13, 'As', '') + F.c(132, 68, 4, 'rf') + F.ln(137, 68, 186, 68, 'm') + F.t(190, 72, 'extra e⁻', 'sm', 'start');
  s += lat(330, 96, 56, 13, 'B', '0,0,h') + F.t(358, 128, 'hole', 'sm');
  s += F.t(104, 198, '(a) n-type: As (5 valence e⁻)', 'sm') + F.t(330, 198, '(b) p-type: B (3 valence e⁻)', 'sm');
  return F.svg(440, 206, s, 'Doping: an arsenic atom in the silicon crystal uses four electrons in bonds and its fifth electron is free; a boron atom has only three electrons, so one bond has a hole');
})();
const figDopedBands = (() => {
  let s = F.rect(30, 30, 160, 34, 'k', 3) + F.rect(30, 140, 160, 34, 'sh', 3) + F.t(38, 51, 'CB', 'sm', 'start') + F.t(38, 161, 'VB', 'sm', 'start');
  [80, 105, 130, 155, 178].forEach(x => { s += elec(x, 47); });
  [100, 150].forEach(x => { s += hole(x, 157); });
  s += F.ln(40, 76, 180, 76, 'b d') + tx(196, 80, sb('E', 'D', ' (donor)'), 'sm', 'start');
  s += F.rect(250, 30, 160, 34, 'k', 3) + F.rect(250, 140, 160, 34, 'sh', 3) + F.t(258, 51, 'CB', 'sm', 'start') + F.t(258, 161, 'VB', 'sm', 'start');
  [320, 370].forEach(x => { s += elec(x, 47); });
  [296, 320, 344, 368, 392].forEach(x => { s += hole(x, 157); });
  s += F.ln(260, 128, 400, 128, 'r d') + tx(330, 120, sb('E', 'A', ' (acceptor)'), 'sm');
  s += F.t(110, 198, '(a) n-type', 'sm') + F.t(330, 198, '(b) p-type', 'sm');
  return F.svg(440, 206, s, 'Energy bands of doped silicon: in n-type a donor level lies just below the conduction band, which holds many electrons; in p-type an acceptor level lies just above the valence band, which holds many holes');
})();
const figJunction = (() => {
  let s = F.rect(190, 34, 60, 84, 'sh') + F.rect(40, 34, 360, 84, 'k', 4) + F.ln(220, 34, 220, 118, 'm d');
  s += F.t(115, 24, 'p-side', 'sm') + F.t(220, 24, 'depletion region', 'sm') + F.t(325, 24, 'n-side', 'sm');
  [52, 76, 100].forEach((y, r) => {
    [58, 86, 114, 142, 170].forEach(x => { s += hole(x + (r % 2) * 12, y); });
    [262, 290, 318, 346, 374].forEach(x => { s += elec(x + (r % 2) * 12, y); });
    s += ion(205, y, '−') + ion(235, y, '+');
  });
  s += F.ar(248, 134, 192, 134, 'r') + F.t(220, 152, 'E (n se p)', 'sm');
  s += F.p('M40,232 L190,232 C215,232 225,184 250,184 L400,184', 'a') + F.t(40, 176, 'potential V(x)', 'sm', 'start');
  s += dbl(414, 184, 232, 'k') + tx(406, 214, sb('V', '0', ' (barrier)'), 'sm', 'end');
  return F.svg(440, 244, s, 'p-n junction: holes on the p side, electrons on the n side, and a depletion region in the middle holding only fixed negative ions on the p side and positive ions on the n side; the field points from n to p and the potential rises by V0 from p to n');
})();
const figBias = (() => {
  let s = F.rect(104, 30, 12, 50, 'sh') + F.rect(30, 30, 160, 50, 'k', 3) + F.t(66, 60, 'p', 'ac') + F.t(154, 60, 'n', 'ac');
  s += F.wire([[30, 55], [16, 55], [16, 140], [70, 140]]) + F.cell(70, 140, 110, 140) + F.wire([[110, 140], [204, 140], [204, 55], [190, 55]]);
  s += F.t(84, 124, '+', 'sm') + F.t(97, 124, '−', 'sm') + F.head(16, 96, -90, 'rf') + F.t(24, 104, 'I', 'it', 'start');
  s += F.t(110, 176, '(a) forward: barrier kam', 'sm') + F.t(110, 192, 'depletion patli, I zyada (mA)', 'sm');
  s += F.rect(310, 30, 40, 50, 'sh') + F.rect(250, 30, 160, 50, 'k', 3) + F.t(280, 60, 'p', 'ac') + F.t(382, 60, 'n', 'ac');
  s += F.wire([[410, 55], [424, 55], [424, 140], [390, 140]]) + F.cell(390, 140, 350, 140) + F.wire([[350, 140], [236, 140], [236, 55], [250, 55]]);
  s += F.t(368, 124, '−', 'sm') + F.t(382, 124, '+', 'sm');
  s += F.t(330, 176, '(b) reverse: barrier zyada', 'sm') + F.t(330, 192, 'depletion moti, I bahut kam (μA)', 'sm');
  return F.svg(440, 200, s, 'Forward bias: battery positive to p, thin depletion region, large current. Reverse bias: battery positive to n, wide depletion region, tiny current');
})();
const figIV = (() => {
  const O = [250, 150];
  let s = F.ar(24, O[1], 432, O[1], 'k') + F.ar(O[0], 250, O[0], 18, 'k');
  let d = '';
  for (let V = 0; V <= 0.7548; V += 0.004) { const I = 20 / Math.exp(15) * (Math.exp(V / 0.05) - 1); d += (d ? ' L' : 'M') + (O[0] + V * 150).toFixed(1) + ',' + (O[1] - I * 5.5).toFixed(1); }
  s += F.p(d, 'a');
  let r = 'M' + O[0] + ',' + O[1];
  for (let x = O[0]; x >= 86; x -= 2) r += ' L' + x + ',' + (O[1] + 18 * (1 - Math.exp(-(O[0] - x) / 6))).toFixed(1);
  s += F.p(r + ' C80,170 76,200 72,246', 'a');
  s += F.ln(355, 146, 355, 154, 'k') + F.t(355, 170, '≈ 0.7 V (Si)', 'sm');
  s += F.ln(84, 146, 84, 154, 'k') + tx(84, 140, sb('V', 'br', ' (breakdown)'), 'sm');
  s += F.t(256, 24, 'I (mA)', 'sm', 'start') + F.t(256, 250, 'I (μA)', 'sm', 'start') + F.t(432, 142, 'V', 'it', 'end');
  s += F.t(300, 70, 'forward bias', 'sm') + F.t(170, 198, 'reverse: sirf μA', 'sm');
  return F.svg(440, 258, s, 'Diode I-V characteristic: in forward bias the current stays near zero until about 0.7 V and then rises steeply in milliamperes; in reverse bias a tiny almost constant current in microamperes flows until breakdown, where it rises sharply');
})();
const figHalf = (() => {
  let s = F.ind(40, 50, 40, 130, 'k', 4) + F.ind(72, 130, 72, 50, 'k', 4) + F.ln(54, 50, 54, 130, 'k') + F.ln(58, 50, 58, 130, 'k');
  s += F.acs(14, 90, 11) + F.wire([[14, 79], [14, 50], [40, 50]]) + F.wire([[14, 101], [14, 130], [40, 130]]);
  s += F.wire([[72, 50], [100, 50]]) + F.diode(100, 50, 160, 50) + F.wire([[160, 50], [200, 50]]) + F.res(200, 50, 200, 130) + F.wire([[200, 130], [72, 130]]);
  s += F.t(130, 32, 'D', 'it') + tx(212, 94, sb('R', 'L'), 'sm', 'start') + F.t(56, 152, 'transformer', 'sm');
  s += F.ln(250, 60, 432, 60, 'm') + F.p(wavePath(250, 60, 180, 26, 2, 'sin'), 'b') + F.t(250, 22, 'input (AC)', 'sm', 'start');
  s += F.ln(250, 170, 432, 170, 'm') + F.p(wavePath(250, 170, 180, 26, 2, 'half'), 'r') + F.t(250, 126, 'output (half-wave)', 'sm', 'start');
  s += F.t(272, 188, 'D on', 'sm') + F.t(318, 188, 'D off', 'sm');
  return F.svg(440, 196, s, 'Half-wave rectifier: a transformer feeds a diode in series with a load resistor; the output keeps only the positive half cycles of the input sine wave');
})();
const figFull = (() => {
  let s = F.ind(40, 40, 40, 200, 'k', 6) + F.ind(72, 120, 72, 40, 'k', 3) + F.ind(72, 200, 72, 120, 'k', 3) + F.ln(54, 40, 54, 200, 'k') + F.ln(58, 40, 58, 200, 'k');
  s += F.acs(14, 120, 11) + F.wire([[14, 109], [14, 40], [40, 40]]) + F.wire([[14, 131], [14, 200], [40, 200]]);
  s += F.wire([[72, 40], [96, 40]]) + F.diode(96, 40, 150, 40) + F.wire([[150, 40], [196, 40], [196, 200], [150, 200]]) + F.diode(96, 200, 150, 200) + F.wire([[96, 200], [72, 200]]);
  s += F.res(196, 120, 120, 120) + F.wire([[120, 120], [72, 120]]) + F.dot(196, 120) + F.dot(72, 120);
  s += tx(123, 26, sb('D', '1'), 'sm') + tx(123, 228, sb('D', '2'), 'sm') + tx(158, 146, sb('R', 'L'), 'sm') + F.t(86, 104, 'centre tap', 'sm', 'start');
  s += F.t(78, 34, 'A', 'sm', 'start') + F.t(78, 216, 'B', 'sm', 'start');
  s += F.ln(250, 50, 432, 50, 'm') + F.p(wavePath(250, 50, 180, 24, 2, 'sin'), 'b') + F.t(250, 18, 'input (AC)', 'sm', 'start');
  s += F.ln(250, 150, 432, 150, 'm') + F.p(wavePath(250, 150, 180, 24, 2, 'full'), 'r') + F.t(250, 112, 'output (full-wave)', 'sm', 'start');
  [[272, '1'], [318, '2'], [362, '1'], [408, '2']].forEach(([x, n]) => { s += tx(x, 168, sb('D', n), 'sm'); });
  s += F.ln(250, 254, 432, 254, 'm') + F.p(wavePath(250, 254, 180, 24, 2, 'filt'), 'a') + F.t(250, 212, 'capacitor filter ke baad', 'sm', 'start');
  return F.svg(440, 262, s, 'Full-wave rectifier with a centre-tap transformer and two diodes D1 and D2 joined at one end of the load; D1 conducts in one half cycle and D2 in the other, so the output has a hump in every half cycle, and a capacitor smooths it to nearly steady DC');
})();

PCM.add({
id: 'phy-14',
figs: { bands: figBands, intrinsic: figIntrinsic, doping: figDoping, dopedbands: figDopedBands, junction: figJunction, bias: figBias, iv: figIV, half: figHalf, full: figFull },
intro: R`
Semiconductor Electronics (Unit IX) ke **7 marks** hain, aur is saal syllabus chhota hai: bands, semiconductors, p-n junction, diode aur rectifier. Kam padhai, poore marks.

## Board me kya aata hai
- Energy bands: metal, semiconductor aur insulator ka fark (diagram).
- Intrinsic, n-type, p-type: kaun majority carrier, kaunsa dopant.
- p-n junction: depletion region aur barrier kaise bante hain (3 marks).
- Forward/reverse bias aur **I-V graph** (3 marks).
- **Rectifier:** half-wave aur full-wave, circuit aur waveforms (3-5 marks).

## Is saal syllabus me nahi
Zener diode, LED, photodiode, solar cell, transistor aur logic gates.

## Pehle se aana chahiye
- Ch 3: current, resistance, Ohm ka niyam. Ch 7: AC aur transformer.
- Ch 12: atom me energy levels.

*> Har diagram (bands, junction, I-V graph, rectifier circuit) ko 2-3 baar haath se bana ke dekho. Is chapter ke aadhe marks diagrams ke hain.
`,
les: [
{ id: 'basics', lv: 0, t: 'Semiconductor: bilkul zero se', md: R`
## Teen tarah ke solids
| Type | Resistivity $\rho$ ($\Omega$ m) | Example |
|---|---|---|
| Metals | $10^{-8}$ se $10^{-2}$ | copper, aluminium |
| Semiconductors | $10^{-5}$ se $10^{6}$ | silicon, germanium |
| Insulators | $10^{11}$ se $10^{19}$ | glass, rubber, diamond |

## Semiconductors khaas kyun
- Inki conductivity ko **doping** (bahut thodi si milawat) se lakhon guna badal sakte hain.
- Garmi, light aur voltage se bhi conductivity badalti hai.
- Isi se diode, transistor, chips, solar cells aur LEDs bante hain: mobile, laptop sab inhi pe chalte hain.

## Kaunse semiconductors
- **Elemental:** Si, Ge (chaar valence electrons wale).
- **Compound:** GaAs, CdS, GaN wagaira.

## Is chapter ki kahani
Bands se samjhenge ki Si beech wala kyun hai. Phir doping se n-type aur p-type, dono ko jodke p-n junction (diode), aur diode se AC ko DC banana (rectifier).

?> Resistivity $10^3\ \Omega$ m wala material kaunsa hai? || Semiconductor ($10^{-5}$ se $10^6\ \Omega$ m ki range me).
` },
{ id: 'bands', lv: 1, t: 'Energy bands: VB, CB aur band gap', md: R`
## Levels se bands
Akele atom me electron ki energy fixed levels me hoti hai. Solid me karodon atom paas-paas hain, to har level phail ke ek **band** ban jaata hai (bahut saare paas-paas levels).
- **Valence band (VB):** valence electrons wala, sabse upar ka bhara band.
- **Conduction band (CB):** usse upar ka band; yahan ke electrons free hain aur current chala sakte hain.
- **Band gap ($E_g$):** VB ke top aur CB ke bottom ke beech ki energy, jahan koi electron state nahi hoti.

[[fig:bands|Energy bands: (a) metal, (b) semiconductor, (c) insulator]]
## Teeno me farq
| | Band gap | Kya hota hai |
|---|---|---|
| Metal | gap nahi (bands overlap) | bahut free electrons: achha conductor |
| Semiconductor | chhota, $E_g < 3$ eV | room temperature pe kuch electrons CB me: thoda conduction |
| Insulator | bada, $E_g > 3$ eV | electrons CB tak nahi pahunchte |

Si: $E_g\approx1.1$ eV, Ge: $\approx0.7$ eV, diamond (C): $\approx5.4$ eV.

## Temperature ka asar
- Semiconductor: temperature badhe to zyada electrons CB me: **conductivity badhti** hai.
- Metal: temperature badhe to collisions badhte hain: resistance badhta hai.
- 0 K pe semiconductor ka CB khaali: wo **insulator** jaisa hai.

> C, Si aur Ge teeno ka crystal structure same hai. Par C ke bonding electrons doosre orbit me (nucleus ke paas, kas ke bandhe), Si ke teesre aur Ge ke chauthe orbit me. Isliye band gap C > Si > Ge, aur C insulator hai (NCERT example).

!> Band gap ek energy range hai jisme koi allowed state nahi. "Electron band gap me rehta hai" likhna galat hai.

?> Room temperature pe pure Ge aur pure Si me kiski conductivity zyada? || Ge ki: band gap kam (0.7 eV), to zyada electrons CB tak pahunchte hain.
` },
{ id: 'intrinsic', lv: 1, t: 'Intrinsic semiconductor: electrons aur holes', md: R`
## Si ka crystal
Har Si atom ke 4 valence electrons hain. Wo 4 padosiyon ke saath ek-ek electron share karta hai: **covalent bonds**. 0 K pe saare electrons bonds me bandhe rehte hain: koi free electron nahi.

[[fig:intrinsic|Garmi se ek bond toota: ek free electron aur ek hole bane]]
## Garmi se electron-hole pair
Room temperature pe kuch bonds toot jaate hain:
- Bahar nikla electron **free electron** ban jaata hai (CB me).
- Bond me bachi khaali jagah **hole** kehlati hai. Ye $+e$ charge jaisa behave karti hai.

Pure (intrinsic) semiconductor me har toota bond ek electron aur ek hole deta hai:
$$n_e = n_h = n_i$$
$n_i$ = intrinsic carrier concentration. Si me room temperature pe ye lagbhag $1.5\times10^{16}$ m$^{-3}$ hai, jabki atoms $5\times10^{28}$ m$^{-3}$.

## Hole kaise chalta hai
Paas ke bond ka electron hole me kood jaata hai, to hole peeche wali jagah pe aa jaata hai. Electric field me electrons ek taraf aur holes ulti taraf (field ki disha me) chalte hain. Dono ke currents jud jaate hain:
$$I = I_e + I_h$$

## Recombination
Kabhi koi free electron kisi hole se mil jaata hai (recombination). Equilibrium me banne aur milne ki rate barabar hoti hai, to $n_i$ us temperature pe fixed rehta hai.

!> Hole koi asli particle nahi, electron ki kami hai. Par ginti aur current me use $+e$ charge wala particle maan ke chalte hain.

?> Intrinsic semiconductor me 10 lakh free electrons hain. Holes kitne? || Utne hi, 10 lakh: $n_e = n_h$.
` },
{ id: 'extrinsic', lv: 1, t: 'Doping: n-type aur p-type', md: R`
## Doping kya hai
Pure Si me bahut thodi si (lagbhag **1 ppm**, yaani 10 lakh Si atoms me ek) doosre element ki milawat. Dopant atom ka size Si jaisa hona chahiye taaki crystal na bigde.

[[fig:doping|(a) arsenic se n-type, (b) boron se p-type]]
## n-type: pentavalent dopant
As, Sb, P (5 valence electrons). 4 electrons bonds me lag jaate hain; **5vaan electron** bahut dheela hai aur room temperature pe hi free ho jaata hai. Ye dopant **donor** kehlate hain.
- Majority carriers: **electrons**; minority: holes.
- Bacha As ion positive hai, par crystal me bandha hai: chal nahi sakta.

## p-type: trivalent dopant
In, B, Al, Ga (3 valence electrons). Ek bond me ek electron kam reh jaata hai: **hole**. Paas ka electron is hole me aa sakta hai. Ye dopant **acceptor** kehlate hain.
- Majority carriers: **holes**; minority: electrons.

## Mass action law
Equilibrium me:
$$n_en_h = n_i^2$$
Ek ki ginti badhao to doosre ki ghat jaati hai.

**NCERT example:** Si ($5\times10^{28}$ atoms/m³) me 1 ppm As: $n_e\approx N_D = 5\times10^{22}$ m$^{-3}$. To
$$n_h = \frac{n_i^2}{n_e} = \frac{(1.5\times10^{16})^2}{5\times10^{22}} = 4.5\times10^9\text{ m}^{-3}$$

=> Sirf 1 ppm doping se free electrons $1.5\times10^{16}$ se $5\times10^{22}$: lagbhag **33 lakh guna**!

## Band diagram
[[fig:dopedbands|Doped semiconductors ke energy bands]]
- n-type: **donor level** $E_D$ CB ke bilkul neeche (Si me ~0.05 eV, Ge me ~0.01 eV): electrons aasaani se CB me chale jaate hain.
- p-type: **acceptor level** $E_A$ VB ke bilkul upar: VB ke electrons aasaani se usme jaake VB me holes chhodte hain.

| | n-type | p-type |
|---|---|---|
| Dopant | pentavalent (As, Sb, P) | trivalent (In, B, Al) |
| Naam | donor | acceptor |
| Majority | electrons | holes |
| Minority | holes | electrons |
| Extra level | $E_D$, CB ke neeche | $E_A$, VB ke upar |

!> n-type aur p-type dono **electrically neutral** hain. Har free electron ke peeche ek positive donor ion hai, aur har hole ke peeche ek negative acceptor ion.

?> Ge me indium milaya. Kaunsa type bana, majority carrier kaun? || p-type (indium trivalent hai); majority carriers holes.
` },
{ id: 'junction', lv: 2, t: 'p-n junction: depletion region aur barrier', md: R`
## Kaise banta hai
Ek hi crystal ke ek hisse ko p-type aur doosre ko n-type banate hain. Do alag slabs ko sirf chipkane se junction nahi banta: surface ki khurdurahat atoms ke beech ki doori se kahin zyada hoti hai, aur carriers ka raasta toot jaata hai.

[[fig:junction|p-n junction: depletion region, electric field aur barrier potential]]
## Step by step
1. **Diffusion:** p side pe holes zyada, n side pe electrons zyada. Concentration ke farq se holes n ki taraf aur electrons p ki taraf jaate hain: **diffusion current** (p se n).
2. Junction ke paas electrons aur holes mil ke khatam (recombine). Peeche fixed ions bachte hain: p side pe negative (acceptor) ions, n side pe positive (donor) ions.
3. Ye ions wala patla hissa, jisme free carriers nahi: **depletion region** (motai lagbhag $10^{-7}$ m).
4. Ions ek **electric field** banate hain, n se p ki taraf. Ye aur diffusion ko rokta hai, aur minority carriers ko ulti disha me dhakelta hai: **drift current** (n se p).
5. Jab diffusion aur drift barabar ho jaate hain: equilibrium, net current zero.

## Barrier potential ($V_0$)
Depletion region ke aar-paar potential ka farq: n side upar, p side neeche. Si me lagbhag 0.7 V aur Ge me lagbhag 0.2 V.

=> **Diffusion** majority carriers ka (p se n), **drift** minority carriers ka (n se p). Equilibrium me dono barabar.

*> Board me ye 3 marks ka sawal hai: diagram (ions, depletion region) + diffusion + drift + barrier. Chaaron cheezein likho.

?> Depletion region me free electrons aur holes kyun nahi hote? || Junction ke paas wale electrons aur holes recombine ho chuke hain; wahan sirf fixed ions bache hain.
` },
{ id: 'bias', lv: 2, t: 'Forward aur reverse bias', md: R`
## Diode ka symbol
Arrow p side (anode) se n side (cathode) ki taraf hota hai: forward bias me conventional current isi disha me behta hai.

[[fig:bias|(a) forward bias aur (b) reverse bias]]
## Forward bias: p ko +, n ko −
- Lagaya voltage $V$ barrier ke ulta: barrier ghat ke $V_0 - V$.
- Depletion region **patli** ho jaati hai.
- Majority carriers junction paar karte hain (minority carrier injection): current **mA** me, aur voltage ke saath tezi se badhta hai.

## Reverse bias: p ko −, n ko +
- Voltage barrier ke saath: barrier badh ke $V_0 + V$.
- Depletion region **moti** ho jaati hai.
- Majority carriers ruk jaate hain; sirf minority carriers drift karte hain: bahut chhota current (**μA**), jo voltage pe lagbhag depend nahi karta: **reverse saturation current**.
- Bahut zyada reverse voltage ($V_{br}$) pe current achanak bahut badhta hai: **breakdown**.

| | Forward | Reverse |
|---|---|---|
| Connection | p ko +, n ko − | p ko −, n ko + |
| Barrier | $V_0 - V$ (kam) | $V_0 + V$ (zyada) |
| Depletion width | ghatti | badhti |
| Current | mA, majority carriers | μA, minority carriers |

!> Forward bias pehchaanne ka tareeka: p side ka potential n side se zyada ho. Jaise p pe 0 V aur n pe $-2$ V: forward.

?> Reverse current voltage badhane pe bhi lagbhag same kyun rehta hai? || Ye minority carriers se banta hai, jinki ginti bahut kam aur (temperature fixed ho to) fixed hai; voltage badhane se naye carriers paida nahi hote.
` },
{ id: 'characteristics', lv: 2, t: 'Diode ka I-V graph', md: R`
[[fig:iv|p-n junction diode ki I-V characteristics (forward mA me, reverse μA me)]]
## Forward
- Shuru me current lagbhag zero, jab tak voltage barrier paar na kare.
- **Threshold (knee ya cut-in) voltage** ke baad current tezi se (exponential) badhta hai: Si ~0.7 V, Ge ~0.2 V.

## Reverse
- Bahut chhota, lagbhag constant current (μA): reverse saturation current.
- Breakdown voltage $V_{br}$ pe achanak bahut current.

## Dynamic resistance
Graph seedhi line nahi hai, to resistance har point pe alag hai:
$$r_d = \frac{\Delta V}{\Delta I}$$
**NCERT example:** Si diode me current 10 mA se 20 mA hota hai jab voltage 0.7 V se 0.8 V: $r_{fb} = \dfrac{0.1\text{ V}}{10\text{ mA}} = 10\ \Omega$. Reverse me $-10$ V pe current $-1\ \mu$A: $r_{rb} = \dfrac{10}{10^{-6}} = 10^7\ \Omega$.

=> Forward me resistance kam, reverse me bahut zyada: diode current ko **ek hi disha** me jaane deta hai, jaise ek-tarfa valve.

## Circuit numericals
Diode forward me ho to uske across ~0.7 V (Si); baaki voltage resistor pe:
$$I = \frac{V - 0.7}{R}$$
Jaise 5 V battery aur 1 kΩ resistor: $I = 4.3/1000 = 4.3$ mA. Ideal diode (zero drop) maano to 5 mA. Reverse me $I\approx0$.

*> Graph me dono quadrants ke alag scale (mA aur μA) zaroor likho, aur knee voltage aur $V_{br}$ mark karo.

?> Ideal diode forward aur reverse me kaisa behave karta hai? || Forward me band switch (zero resistance), reverse me khula switch (infinite resistance).
` },
{ id: 'rectifier', lv: 2, t: 'Diode as rectifier: AC se DC', md: R`
Ghar ki bijli AC hai (50 Hz), par mobile charger, laptop aur radio ko DC chahiye. **Rectifier** diode ki ek-tarfa chaal se AC ko ek disha wala current banata hai.

## Half-wave rectifier
[[fig:half|Half-wave rectifier: circuit aur waveforms]]
- Transformer se zaroori AC voltage, phir ek diode aur load resistor $R_L$ series me.
- Positive half cycle: diode forward, current $R_L$ me: output milta hai.
- Negative half cycle: diode reverse, current nahi: output zero.
- Output me sirf positive halves. Output frequency = input frequency (50 Hz input pe **50 Hz**).
- Aadhi cycle bekaar jaati hai.

## Full-wave rectifier (centre-tap)
[[fig:full|Full-wave rectifier: circuit aur waveforms]]
- Centre-tap transformer aur do diodes $D_1$, $D_2$. Centre tap ke hisaab se A aur B ke voltages hamesha ulte hote hain.
- Ek half cycle me A positive: $D_1$ forward. Doosre half me B positive: $D_2$ forward.
- Dono halves me current $R_L$ me **ek hi disha** me: output me har half cycle ka hump.
- Output frequency = **2 × input** (50 Hz input pe 100 Hz).

## Filter
Rectifier ka output ek hi disha ka hai, par "pulsating" (upar-neeche hota) hai. $R_L$ ke across ek **capacitor** lagao: wo peak pe charge hota hai aur beech me dheere-dheere discharge karke voltage sambhaale rakhta hai. Output lagbhag seedha DC ban jaata hai (thoda ripple bachta hai). Bada $C$, kam ripple.

!> Half-wave ka output frequency = input (50 Hz); full-wave ka = double (100 Hz). Ye 1 mark ka pakka sawal hai (NCERT exercise).

?> Full-wave rectifier ka ek diode kharab (open) ho jaaye to output kaisa hoga? || Half-wave jaisa: sirf ek half cycle ka hump, frequency 50 Hz.
` },
{ id: 'competency', lv: 3, t: 'Competency: circuits, data aur reasoning', md: R`
## Forward ya reverse? (potentials se)
| p pe | n pe | Bias |
|---|---|---|
| 0 V | $-2$ V | forward (p upar) |
| $-3$ V | 0 V | reverse |
| 5 V | 5 V | bias nahi (current zero) |
| $-1$ V | $-4$ V | forward |

## Do diodes wale circuits
- Do Si diodes series me forward, 5 V aur 1 kΩ: $I = \dfrac{5 - 1.4}{1000} = 3.6$ mA.
- Ek forward aur ek reverse series me: current lagbhag zero (reverse wala rokta hai).
- Parallel me ulte lage do diodes: sirf forward biased wale me current.

## Data padhna
NCERT Example jaisa: graph se do points lo aur $r_d = \Delta V/\Delta I$ nikaalo. Forward me kuch ohm, reverse me megaohms.

## Roz ki zindagi
- Mobile charger ya adapter: transformer (ya switching circuit) + rectifier + filter.
- Bike aur car ke alternator ka AC bhi diodes se DC banta hai.

## Si zyada kyun use hota hai
- Band gap (1.1 eV) Ge (0.7 eV) se zyada: reverse leakage current kam, aur zyada temperature pe bhi theek chalta hai.
- Ret (\ce{SiO2}) me bahut milta hai, aur \ce{SiO2} ki parat chips banane me kaam aati hai.

*> Circuit wale MCQ me pehle har diode ka bias decide karo, phir reverse wale ko "khula switch" maan ke circuit hal karo.

?> Do diodes parallel me ulte lage hain aur 5 V battery se jude hain. Current kis diode me chalega? || Sirf forward biased wale me; reverse wale me lagbhag zero.
` },
{ id: 'max', lv: 4, t: 'Max level: numericals aur gehri baatein', md: R`
## 1. Do dopants ek saath (NCERT)
Si ($5\times10^{28}$ atoms/m³) me $5\times10^{22}$ As aur $5\times10^{20}$ In per m³. Acceptors kuch donor electrons le lete hain:
$$n_e = N_D - N_A$$
$$n_e = 5\times10^{22} - 5\times10^{20} = 4.95\times10^{22}\text{ m}^{-3}$$
$n_h = \dfrac{n_i^2}{n_e} = \dfrac{2.25\times10^{32}}{4.95\times10^{22}} = 4.5\times10^9$ m$^{-3}$: material **n-type** hai.

## 2. Temperature se conductivity (NCERT)
$n_i = n_0e^{-E_g/2k_BT}$ aur $E_g = 1.2$ eV. 600 K aur 300 K pe conductivity ka ratio (mobility fixed):
$$\frac{\sigma_{600}}{\sigma_{300}} = \exp\left[\frac{E_g}{2k_B}\left(\frac1{300} - \frac1{600}\right)\right]$$
$$\frac{\sigma_{600}}{\sigma_{300}} = e^{11.6}\approx1.1\times10^5$$
Sirf temperature double karne se conductivity 1 lakh guna!

## 3. Depletion region ka field
Barrier 0.7 V aur motai $10^{-7}$ m: $E\approx\dfrac{0.7}{10^{-7}} = 7\times10^6$ V/m. Ek electron pe force $eE = 1.1\times10^{-12}$ N. Chhoti si jagah me bahut tez field.

## 4. Diode, resistor aur battery
Si diode, $R = 230\ \Omega$, 3 V forward: $I = \dfrac{3 - 0.7}{230} = 10$ mA. Battery ulti karo: $I\approx0$ (sirf μA).

## 5. Ripple
Full-wave ka ripple 100 Hz ka, half-wave ka 50 Hz ka hota hai. Same capacitor ke saath full-wave ka ripple kam, kyunki discharge ka time aadha hai.

*> $n_en_h = n_i^2$ sirf equilibrium me aur ek temperature pe. Doping ke sawal me pehle majority carriers nikalo (lagbhag dopant concentration), phir minority $= n_i^2/\text{majority}$.

?> $n_i = 1.5\times10^{16}$ m$^{-3}$ wale Si me $10^{22}$ donors/m³ hain. Holes kitne? || $n_h = \dfrac{2.25\times10^{32}}{10^{22}} = 2.25\times10^{10}$ m$^{-3}$.
` }
],
fs: R`
## Bands
- Metal: overlap; semiconductor $E_g < 3$ eV; insulator $E_g > 3$ eV
- $E_g$: C 5.4 eV, Si 1.1 eV, Ge 0.7 eV
- Temperature badhe: semiconductor ki conductivity badhti

## Carriers
- Intrinsic: $n_e = n_h = n_i$; $I = I_e + I_h$
- $n_en_h = n_i^2$
- n-type: pentavalent (As, Sb, P), donors, electrons majority, $E_D$ CB ke neeche
- p-type: trivalent (In, B, Al), acceptors, holes majority, $E_A$ VB ke upar

## p-n junction
- Diffusion (majority, p se n) aur drift (minority, n se p)
- Depletion region: sirf fixed ions; field n se p
- Barrier: Si ~0.7 V, Ge ~0.2 V

## Bias aur graph
- Forward: p ko +; barrier $V_0 - V$; depletion patli; mA
- Reverse: n ko +; barrier $V_0 + V$; depletion moti; μA; breakdown at $V_{br}$
- $r_d = \Delta V/\Delta I$; circuit: $I = (V - 0.7)/R$

## Rectifier
- Half-wave: 1 diode, output frequency = input (50 Hz)
- Full-wave (centre-tap): 2 diodes, output frequency = 2 × input (100 Hz)
- Capacitor filter: pulsating DC ko smooth karta hai
`,
qs: R`
=== L1 mcq | n-type silicon
In n-type silicon, which statement is true?
(a) Electrons are majority carriers and trivalent atoms are the dopants.
(b) Electrons are minority carriers and pentavalent atoms are the dopants.
(c) Holes are minority carriers and pentavalent atoms are the dopants.
(d) Holes are majority carriers and trivalent atoms are the dopants.
>> c
n-type: pentavalent dopant; electrons majority, holes minority.

=== L1 mcq | p-type silicon
In p-type silicon:
(a) holes are majority carriers and trivalent atoms are the dopants
(b) holes are minority carriers and pentavalent atoms are the dopants
(c) electrons are majority carriers and trivalent atoms are the dopants
(d) electrons are majority carriers and pentavalent atoms are the dopants
>> a
p-type: trivalent (acceptor) dopant; holes majority.

=== L1 mcq | Order of band gaps
Carbon, silicon and germanium each have four valence electrons. Their band gaps satisfy:
(a) $(E_g)_{Si} < (E_g)_{Ge} < (E_g)_C$
(b) $(E_g)_C < (E_g)_{Ge} < (E_g)_{Si}$
(c) $(E_g)_C > (E_g)_{Si} > (E_g)_{Ge}$
(d) $(E_g)_C = (E_g)_{Si} = (E_g)_{Ge}$
>> c
C 5.4 eV, Si 1.1 eV, Ge 0.7 eV.

=== L1 mcq | Why holes diffuse
In an unbiased p-n junction, holes diffuse from the p-region to the n-region because:
(a) free electrons in the n-region attract them
(b) the hole concentration is higher in the p-region
(c) the potential difference pushes them across
(d) all of the above
>> b
Diffusion concentration ke farq se hota hai.

=== L1 mcq | Forward bias
When a p-n junction is forward biased, it:
(a) raises the potential barrier
(b) reduces the majority carrier current to zero
(c) none of these
(d) lowers the potential barrier
>> d
Forward voltage barrier ke ulta lagta hai: barrier $V_0 - V$.

=== L1 mcq | Silicon at absolute zero
At 0 K, pure silicon behaves as:
(a) a metal
(b) an insulator
(c) a superconductor
(d) an n-type semiconductor
>> b
0 K pe koi bond nahi tootta, CB khaali: insulator.

=== L1 mcq | Dopant for p-type
Which dopant makes silicon p-type?
(a) arsenic
(b) phosphorus
(c) antimony
(d) boron
>> d
Boron trivalent hai (3 valence electrons): acceptor.

=== L1 mcq | Insulator band gap
For an insulator, the band gap is typically:
(a) zero
(b) less than 1 eV
(c) about 1 eV
(d) more than 3 eV
>> d
Insulator: $E_g > 3$ eV (diamond 5.4 eV).

=== L1 vsa | Output frequency
The input frequency of a rectifier is 50 Hz. What is the output frequency of (a) a half-wave rectifier, (b) a full-wave rectifier?
>> (a) 50 Hz (b) 100 Hz
(a) Har cycle me ek hump: 50 Hz (1).
(b) Har cycle me do hump: 100 Hz (1).

=== L1 vsa | Intrinsic versus extrinsic
Distinguish between intrinsic and extrinsic semiconductors (two points).
>>
Intrinsic: bilkul shuddh (Si, Ge); $n_e = n_h$; room temperature pe conductivity bahut kam (1).
Extrinsic: doped; n-type me $n_e\gg n_h$, p-type me $n_h\gg n_e$; conductivity bahut zyada aur doping se control hoti hai (1).

=== L1 vsa | What is a hole
What is a hole in a semiconductor? How does it move?
>>
Covalent bond se electron nikalne par bachi khaali jagah; ye $+e$ charge jaisa behave karti hai (1).
Paas ke bond ka electron isme aata hai to hole peeche wali jagah chala jaata hai; field me hole field ki disha me chalta hai (1).

=== L1 vsa | Temperature and conductivity
How does the conductivity of a semiconductor change with temperature? Why?
>> it increases
Temperature badhne pe conductivity badhti hai (1).
Zyada covalent bonds tootte hain, to zyada electron-hole pairs bante hain (1).

=== L1 sa | Energy band diagrams
Draw energy band diagrams of a conductor, a semiconductor and an insulator, and use them to explain the difference in their conductivities.
>>
(1) Conductor: VB aur CB overlap (ya CB aadha bhara): bahut saare free electrons.
(1) Semiconductor: chhota gap ($E_g < 3$ eV); room temperature pe kuch electrons CB me: thoda conduction.
(1) Insulator: bada gap ($E_g > 3$ eV); electrons CB tak nahi pahunchte: lagbhag zero conduction.

=== L2 num | Carriers in doped silicon
A pure silicon crystal has $5\times10^{28}$ atoms per m³. It is doped with arsenic at 1 ppm. Find the numbers of electrons and holes per m³. ($n_i = 1.5\times10^{16}$ m$^{-3}$)
>> $n_e = 5\times10^{22}$ m$^{-3}$, $n_h = 4.5\times10^9$ m$^{-3}$
1 ppm: $N_D = 5\times10^{28}\times10^{-6} = 5\times10^{22}$ m$^{-3}$; har As ek electron deta hai, to $n_e\approx5\times10^{22}$ m$^{-3}$.
$n_h = \dfrac{n_i^2}{n_e} = \dfrac{(1.5\times10^{16})^2}{5\times10^{22}} = 4.5\times10^9$ m$^{-3}$.

=== L2 num | Diode with a resistor
A silicon diode (drop 0.7 V) is connected in series with a 1 kΩ resistor and a 5 V battery. Find the current when the diode is (a) forward biased, (b) reverse biased. What would the current in (a) be for an ideal diode?
>> (a) 4.3 mA (b) nearly zero; ideal diode 5 mA
(a) $I = \dfrac{5 - 0.7}{1000} = 4.3$ mA.
(b) Reverse: sirf μA jitna, lagbhag zero.
Ideal diode (zero drop): $I = 5/1000 = 5$ mA.

=== L2 num | Resistance from the graph
For a silicon diode, the current rises from 10 mA to 20 mA when the forward voltage rises from 0.7 V to 0.8 V. At a reverse voltage of 10 V, the reverse current is 1 μA. Find the forward dynamic resistance and the reverse resistance.
>> 10 Ω and $10^7$ Ω
$r_{fb} = \dfrac{\Delta V}{\Delta I} = \dfrac{0.1}{10\times10^{-3}} = 10\ \Omega$.
$r_{rb} = \dfrac{10}{1\times10^{-6}} = 10^7\ \Omega$.

=== L2 num | Battery the other way
A 2 V battery, a silicon diode (drop 0.7 V) and a 100 Ω resistor are in series, with the diode forward biased. (a) Find the current. (b) What is the current if the battery is reversed? (c) Find the voltage across the resistor in each case.
>> (a) 13 mA (b) nearly zero (c) 1.3 V and nearly zero
(a) $I = \dfrac{2 - 0.7}{100} = 0.013$ A $= 13$ mA.
(b) Diode reverse biased: sirf μA jitna, lagbhag zero.
(c) Forward: $V_R = IR = 0.013\times100 = 1.3$ V. Reverse: lagbhag 0; poora 2 V diode ke across.

=== L2 vsa | Field in the depletion region
The barrier potential of a silicon p-n junction is 0.7 V and the width of its depletion region is $1\times10^{-7}$ m. Estimate the electric field in the depletion region.
>> $7\times10^6$ V/m
$E\approx\dfrac{V_0}d$ (1)
$= \dfrac{0.7}{10^{-7}} = 7\times10^6$ V/m (1).

=== L2 vsa | Diffusion and drift
Name the two processes that take place during the formation of a p-n junction, and the carriers involved in each.
>>
Diffusion: majority carriers (holes p se n, electrons n se p), concentration ke farq se (1).
Drift: minority carriers, depletion region ke electric field se, ulti disha me (1).

=== L2 mcq | Depletion region contents
The depletion region of a p-n junction contains:
(a) only free electrons
(b) only holes
(c) immobile ions
(d) equal numbers of free electrons and holes
>> c
Free carriers recombine ho chuke; sirf fixed donor (+) aur acceptor (−) ions bache.

=== L2 mcq | Reverse current
The small current in a reverse-biased p-n junction is due to:
(a) drift of minority carriers
(b) diffusion of majority carriers
(c) breakdown of the junction
(d) recombination of carriers
>> a
Reverse bias me barrier majority carriers ko rokta hai; sirf minority carriers field se drift karte hain.

=== L2 mcq | Threshold of silicon
The forward threshold (knee) voltage of a silicon diode is about:
(a) 0.07 V
(b) 0.7 V
(c) 7 V
(d) 0.2 V
>> b
Si ~0.7 V; Ge ~0.2 V.

=== L2 mcq | Width under reverse bias
When a p-n junction is reverse biased, the depletion region:
(a) becomes narrower
(b) disappears
(c) stays the same
(d) becomes wider
>> d
Reverse voltage barrier ke saath lagta hai: barrier $V_0 + V$, depletion moti.

=== L2 mcq | Diodes conducting at a time
In a centre-tap full-wave rectifier, the number of diodes conducting at any instant (except when the input is zero) is:
(a) zero
(b) two
(c) one
(d) it depends on the load
>> c
Ek half cycle me $D_1$, doosre me $D_2$: kisi bhi waqt sirf ek diode conduct karta hai.

=== L2 sa | Formation of the junction
Explain, with a diagram, how the depletion region and the barrier potential are formed in a p-n junction.
>>
(1) p me holes, n me electrons zyada: concentration ke farq se holes n ki taraf aur electrons p ki taraf diffuse karke junction ke paas recombine hote hain.
(1) Peeche fixed ions bachte hain: p side negative, n side positive. Free carriers rahit ye patla hissa depletion region hai.
(1) Ions ka field (n se p) aur diffusion rokta hai aur minority carriers ka drift karata hai. Equilibrium me potential difference $V_0$ (barrier) ban jaata hai (Si ~0.7 V).

=== L2 sa | I-V characteristics
Draw the circuit to study the I-V characteristics of a p-n junction diode in forward and reverse bias. Draw the characteristic curves and explain their shape.
>>
(1) Circuit: battery aur rheostat (potential divider), diode, milliammeter (forward) ya microammeter (reverse), aur diode ke across voltmeter.
(1) Forward: threshold (~0.7 V Si) tak current lagbhag zero, phir tezi se (exponential) badhta hai.
(1) Reverse: bahut chhota, lagbhag constant current (μA) minority carriers se; breakdown voltage pe achanak bahut zyada.

=== L2 sa | Full-wave rectifier
With a labelled circuit diagram, explain the working of a full-wave rectifier. Draw the input and output waveforms.
>>
(1) Centre-tap transformer, do diodes $D_1$, $D_2$ (cathodes jud ke $R_L$ ke ek sire pe), aur $R_L$ ka doosra sira centre tap pe.
(1) Ek half me A positive: $D_1$ forward, $D_2$ reverse; doosre half me B positive: $D_2$ forward. Dono halves me $R_L$ me current ek hi disha me.
(1) Waveforms: input sine; output me har half cycle ka positive hump (frequency double).

=== L2 la 5 | The p-n junction diode
(a) Explain the formation of the depletion region and the barrier potential in a p-n junction. (b) Explain what happens to the barrier and the depletion width in forward and in reverse bias. (c) Draw the I-V characteristics. On the forward curve, the current changes from 10 mA to 20 mA when the voltage changes from 0.70 V to 0.75 V. Find the dynamic resistance.
>> (c) 5 Ω
(a) (2) Diffusion se holes aur electrons junction paar karke recombine; fixed ions (p me −, n me +) depletion region banate hain; inka field drift karata hai; equilibrium me barrier $V_0$.
(b) (1) Forward: barrier $V_0 - V$, depletion patli, current mA. Reverse: barrier $V_0 + V$, depletion moti, current μA.
(c) (2) Graph: forward me knee ke baad tez rise; reverse me chhota constant current aur breakdown. $r_d = \dfrac{0.05}{10\times10^{-3}} = 5\ \Omega$.

=== L3 ar | Hotter conducts better
**Assertion (A):** The conductivity of a semiconductor increases with temperature.
**Reason (R):** At higher temperature, more covalent bonds break and more electron-hole pairs are produced.
>> a
Zyada carriers, zyada conductivity: R hi wajah hai.

=== L3 ar | Steady reverse current
**Assertion (A):** Below breakdown, the reverse current of a diode is nearly independent of the reverse voltage.
**Reason (R):** The reverse current is limited by the small number of minority carriers.
>> a
Minority carriers ki ginti kam aur fixed hai; voltage badhane se nahi badhti.

=== L3 ar | Pressing two slabs
**Assertion (A):** A p-n junction cannot be made just by pressing a p-type slab against an n-type slab.
**Reason (R):** The roughness of the surfaces breaks the continuity of the crystal needed for carriers to flow.
>> a
Surface ki khurdurahat atomic doori se bahut zyada hai; carriers ka raasta toot jaata hai.

=== L3 ar | Neutral n-type
**Assertion (A):** An n-type semiconductor is electrically neutral.
**Reason (R):** In an n-type semiconductor, electrons are the majority carriers.
>> b
Dono sahi. Neutral isliye hai kyunki har free electron ke peeche ek positive donor ion hai; majority carrier hone se neutrality nahi samjhti.

=== L3 ar | Reverse bias width and current
**Assertion (A):** The depletion region becomes wider in reverse bias.
**Reason (R):** The current in reverse bias is very small.
>> b
Dono sahi. Width lagaye voltage se badhti hai (barrier badhta hai); chhota current iska nateeja hai, wajah nahi.

=== L3 ar | Making p-type
**Assertion (A):** Holes are the majority carriers in a p-type semiconductor.
**Reason (R):** A p-type semiconductor is made by adding a pentavalent impurity.
>> c
A sahi. R galat: p-type ke liye trivalent impurity (B, In, Al) chahiye.

=== L3 ar | Full-wave frequency
**Assertion (A):** The output frequency of a full-wave rectifier is twice the input frequency.
**Reason (R):** A full-wave rectifier uses only one diode.
>> c
A sahi (dono halves ka output). R galat: centre-tap full-wave me do diodes hote hain.

=== L3 ar | Intrinsic counts
**Assertion (A):** In an intrinsic semiconductor, there are more holes than free electrons.
**Reason (R):** In an intrinsic semiconductor, each broken bond produces one free electron and one hole.
>> d
A galat: intrinsic me $n_e = n_h$. R sahi.

=== L3 case 4 | Case: inside a phone charger
A simple phone charger steps 230 V, 50 Hz AC down to about 6 V AC with a transformer, converts it to one-way current with a full-wave rectifier, and smooths it with a capacitor connected across the output.
(i) Why is a transformer used before the rectifier?
(ii) What is the frequency of the pulsating output of the rectifier?
(iii) What does the capacitor do?
(iv) If one diode of the rectifier stops working (open circuit), what happens to the output?
>> (ii) 100 Hz
(i) 230 V ko kam (lagbhag 6 V) karne ke liye, jo phone ke liye chahiye.
(ii) Full-wave: $2\times50 = 100$ Hz.
(iii) Peak pe charge aur beech me discharge karke voltage sambhaalta hai: ripple kam, lagbhag seedha DC.
(iv) Sirf ek half cycle me current: half-wave jaisa output, frequency 50 Hz (aur ripple zyada).

=== L3 case 4 | Case: doping silicon
Pure silicon has $5\times10^{28}$ atoms per m³ and $n_i = 1.5\times10^{16}$ m$^{-3}$ at room temperature. A sample is doped with indium at 1 atom per $10^6$ silicon atoms.
(i) Is the doped sample n-type or p-type? Why?
(ii) Find the hole concentration.
(iii) Find the electron concentration.
(iv) Which are the majority and minority carriers?
>> (ii) $5\times10^{22}$ m$^{-3}$ (iii) $4.5\times10^9$ m$^{-3}$
(i) p-type: indium trivalent hai (acceptor).
(ii) $n_h\approx N_A = 5\times10^{28}\times10^{-6} = 5\times10^{22}$ m$^{-3}$.
(iii) $n_e = \dfrac{n_i^2}{n_h} = \dfrac{2.25\times10^{32}}{5\times10^{22}} = 4.5\times10^9$ m$^{-3}$.
(iv) Majority: holes; minority: electrons.

=== L3 mcq | Which diode is forward biased
In which case is a p-n junction diode forward biased?
(a) p-side at 0 V, n-side at $-2$ V
(b) p-side at $-3$ V, n-side at 0 V
(c) p-side at 2 V, n-side at 5 V
(d) p-side at $-1$ V, n-side at $-1$ V
>> a
Forward: p ka potential n se zyada. Sirf (a) me ($0 > -2$).

=== L3 mcq | Current in a simple circuit
A 3 V battery, a silicon diode (0.7 V drop) in forward bias and a 230 Ω resistor are in series. The current is:
(a) 13 mA
(b) 10 mA
(c) 3 mA
(d) zero
>> b
$I = \dfrac{3 - 0.7}{230} = 0.01$ A $= 10$ mA.

=== L3 mcq | Dynamic resistance beyond the knee
Beyond the knee, the dynamic resistance of a forward-biased diode:
(a) is very high
(b) is small and decreases as the current increases
(c) is constant
(d) is infinite
>> b
Curve aur steep hota jaata hai: $\Delta V/\Delta I$ ghatta jaata hai.

=== L3 sa | Bands of doped semiconductors
Draw the energy band diagrams of n-type and p-type semiconductors at room temperature. Mark the donor and acceptor levels and explain their role.
>>
(1) n-type: donor level $E_D$ CB ke bilkul neeche; CB me bahut electrons, VB me thode holes.
(1) p-type: acceptor level $E_A$ VB ke bilkul upar; VB me bahut holes, CB me thode electrons.
(1) Donor level ke electrons thodi si energy (0.01 se 0.05 eV) se CB me chale jaate hain; VB ke electrons thodi energy se acceptor level me jaake VB me holes chhodte hain.

=== L3 vsa | Germanium versus silicon diode
Why is the threshold voltage of a germanium diode (about 0.2 V) lower than that of a silicon diode (about 0.7 V)?
>>
Ge ka band gap (0.7 eV) Si (1.1 eV) se kam hai, to uska barrier potential bhi kam banta hai (1).
Isliye kam forward voltage pe hi barrier paar ho jaata hai aur current shuru ho jaata hai (1).

=== L3 vsa | Smoothing with a capacitor
How does a capacitor connected across the load smooth the output of a rectifier?
>>
Voltage badhte waqt capacitor peak tak charge hota hai (1).
Voltage girte waqt wo load me dheere discharge hota hai aur voltage ko zyada girne nahi deta: output lagbhag seedha DC (1).

=== L3 la 5 | Rectifiers
(a) With a circuit diagram, explain how a half-wave rectifier works and draw its input and output waveforms. (b) Draw the circuit of a full-wave rectifier and its output waveform. (c) For a 50 Hz input, give the output frequency of each, and explain why a capacitor is connected across the load.
>> (c) 50 Hz and 100 Hz
(a) (2) Transformer secondary, diode aur $R_L$ series me. Positive half: diode forward, output milta hai; negative half: reverse, output zero. Output me sirf positive halves.
(b) (2) Centre-tap transformer, $D_1$, $D_2$, aur $R_L$ centre tap aur jude cathodes ke beech. Dono halves me $R_L$ me ek hi disha me current: har half ka hump.
(c) (1) Half-wave 50 Hz, full-wave 100 Hz. Capacitor pulsating output ko smooth karke lagbhag seedha DC deta hai.

=== L4 mcq | Minority carriers after doping
Silicon with $n_i = 1.5\times10^{16}$ m$^{-3}$ is doped with $10^{22}$ donor atoms per m³. The hole concentration becomes about:
(a) $1.5\times10^{16}$ m$^{-3}$
(b) $10^{22}$ m$^{-3}$
(c) $2.25\times10^{10}$ m$^{-3}$
(d) $2.25\times10^{32}$ m$^{-3}$
>> c
$n_h = \dfrac{n_i^2}{n_e} = \dfrac{2.25\times10^{32}}{10^{22}} = 2.25\times10^{10}$ m$^{-3}$.

=== L4 mcq | Two diodes in series
Two identical silicon diodes (0.7 V each) are connected in series in forward bias with a 5 V battery and a 1 kΩ resistor. The current is:
(a) 5 mA
(b) 4.3 mA
(c) 1.4 mA
(d) 3.6 mA
>> d
$I = \dfrac{5 - 1.4}{1000} = 3.6$ mA.

=== L4 mcq | One diode fails
In a full-wave rectifier fed with 50 Hz AC, one diode burns out and becomes an open circuit. The output frequency becomes:
(a) 50 Hz
(b) 100 Hz
(c) 25 Hz
(d) zero
>> a
Sirf ek diode chalta hai: half-wave, 50 Hz.

=== L4 mcq | Two branches in parallel
A 5 V battery is connected across two parallel branches. Branch 1 has a forward-biased silicon diode (0.7 V) in series with 430 Ω. Branch 2 has a reverse-biased silicon diode in series with 100 Ω. The current drawn from the battery is about:
(a) 53 mA
(b) 60 mA
(c) 43 mA
(d) 10 mA
>> d
Branch 1: $I_1 = \dfrac{5 - 0.7}{430} = 0.01$ A $= 10$ mA. Branch 2: diode reverse biased, current lagbhag zero. Total $\approx10$ mA.

=== L4 num | Two dopants together
Silicon ($5\times10^{28}$ atoms/m³) is doped at the same time with $5\times10^{22}$ arsenic atoms per m³ and $5\times10^{20}$ indium atoms per m³. Find the electron and hole concentrations, and say whether the material is n-type or p-type. ($n_i = 1.5\times10^{16}$ m$^{-3}$)
>> $n_e = 4.95\times10^{22}$ m$^{-3}$, $n_h = 4.5\times10^9$ m$^{-3}$; n-type
$n_e = N_D - N_A = 5\times10^{22} - 5\times10^{20} = 4.95\times10^{22}$ m$^{-3}$.
$n_h = \dfrac{n_i^2}{n_e} = \dfrac{2.25\times10^{32}}{4.95\times10^{22}} = 4.5\times10^9$ m$^{-3}$.
Electrons majority: n-type.

=== L4 num | Conductivity at double temperature
In an intrinsic semiconductor with $E_g = 1.2$ eV, $n_i\propto e^{-E_g/2k_BT}$ and the mobilities do not change with temperature. Find the ratio of the conductivity at 600 K to that at 300 K. ($k_B = 8.62\times10^{-5}$ eV/K)
>> about $1.1\times10^5$
$\dfrac{\sigma_{600}}{\sigma_{300}} = \exp\left[\dfrac{E_g}{2k_B}\left(\dfrac1{300} - \dfrac1{600}\right)\right]$
$\dfrac{E_g}{2k_B} = \dfrac{1.2}{2\times8.62\times10^{-5}} = 6961$ K; ise $\dfrac1{600}$ se guna karo: 11.6.
Ratio $= e^{11.6}\approx1.1\times10^5$.

=== L4 num | Force in the depletion region
The barrier potential of a junction is 0.7 V and the depletion width is $1\times10^{-7}$ m. Find (a) the average electric field in the depletion region, (b) the force on an electron there, (c) the minimum kinetic energy an electron from the n-side needs to cross the barrier.
>> (a) $7\times10^6$ V/m (b) $1.1\times10^{-12}$ N (c) 0.7 eV
(a) $E = \dfrac{0.7}{10^{-7}} = 7\times10^6$ V/m.
(b) $F = eE = 1.6\times10^{-19}\times7\times10^6 = 1.1\times10^{-12}$ N.
(c) $K = eV_0 = 0.7$ eV $= 1.12\times10^{-19}$ J.

=== L4 la 5 | Doping in depth
(a) Explain how doping silicon with a pentavalent impurity produces an n-type semiconductor, with a diagram of the crystal. (b) Draw its energy band diagram. (c) Silicon ($5\times10^{28}$ atoms/m³, $n_i = 1.5\times10^{16}$ m$^{-3}$) is doped with phosphorus at 1 ppm. By what factor does the number of free electrons increase compared with pure silicon? Find the hole concentration.
>> (c) about $3.3\times10^6$ times; $n_h = 4.5\times10^9$ m$^{-3}$
(a) (2) P ke 5 valence electrons: 4 Si padosiyon se bonds, 5vaan electron dheela aur room temperature pe free; P ion positive aur fixed. Electrons majority.
(b) (1) Donor level $E_D$ CB ke bilkul neeche; CB me bahut electrons.
(c) (2) $n_e = 5\times10^{22}$ m$^{-3}$; factor $= \dfrac{5\times10^{22}}{1.5\times10^{16}} = 3.3\times10^6$. $n_h = \dfrac{2.25\times10^{32}}{5\times10^{22}} = 4.5\times10^9$ m$^{-3}$.
`
});
}
