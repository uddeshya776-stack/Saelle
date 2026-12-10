{
const F = PCM.F;
/* ---------- local helpers ---------- */
const pol = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
const arcP = (cx, cy, r, a1, a2, cls) => {
  const [x1, y1] = pol(cx, cy, r, a1), [x2, y2] = pol(cx, cy, r, a2);
  return F.p('M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (a2 - a1 > 180 ? 1 : 0) + ',0 ' + x2.toFixed(1) + ',' + y2.toFixed(1), cls);
};
const wave = (x1, y1, x2, y2, n, A, cls) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  let d = '';
  for (let i = 0; i <= 60; i++) {
    const t = i / 60, w = A * Math.sin(t * n * 2 * Math.PI) * (t < 0.85 ? 1 : (1 - t) / 0.15);
    d += (d ? ' L' : 'M') + (x1 + ux * L * t - uy * w).toFixed(1) + ',' + (y1 + uy * L * t + ux * w).toFixed(1);
  }
  return F.p(d, cls) + F.head(x2, y2, Math.atan2(uy, ux) * 180 / Math.PI, cls.split(' ')[0] + 'f');
};
/* ---------- figures ---------- */
const figSetup = (() => {
  const O = [220, 128];
  let s = F.c(O[0], O[1], 100, 'm d');
  s += F.rect(14, 106, 46, 44, 'mf', 5) + F.c(46, 128, 4.5, 'rf');
  s += F.t(37, 98, 'α source', 'sm') + F.t(37, 166, 'lead block', 'sm');
  s += F.rect(96, 98, 8, 24, 'mf', 1) + F.rect(96, 134, 8, 24, 'mf', 1) + F.t(100, 90, 'slit', 'sm');
  s += F.ar(50, 128, 214, 128, 'r') + F.t(160, 121, 'α beam', 'sm');
  s += F.ln(O[0], 100, O[0], 156, 'k thick') + F.t(O[0], 174, 'gold foil', 'sm');
  const ray = (a, len) => { const [x, y] = pol(O[0], O[1], len, a); return F.ar(O[0], O[1], x, y, 'r'); };
  s += ray(0, 90) + ray(-9, 88) + ray(7, 88) + ray(50, 92) + ray(150, 88);
  const u = [Math.cos(50 * Math.PI / 180), -Math.sin(50 * Math.PI / 180)], nv = [-u[1], u[0]];
  const P = (r, w) => (O[0] + u[0] * r + nv[0] * w).toFixed(1) + ',' + (O[1] + u[1] * r + nv[1] * w).toFixed(1);
  s += F.p('M' + P(96, -7) + ' L' + P(96, 7) + ' L' + P(128, 7) + ' L' + P(128, -7) + ' Z', 'k bgf');
  s += F.t(314, 30, 'microscope', 'sm', 'start') + F.t(314, 45, '(ghoom sakta hai)', 'sm', 'start');
  s += arcP(O[0], O[1], 34, 0, 50, 'm') + F.t(263, 112, 'θ', 'it');
  s += F.t(186, 84, 'kuch wapas', 'sm') + F.t(326, 132, 'zyadatar seedhe', 'sm', 'start');
  s += F.t(304, 206, 'ZnS screen (gol)', 'sm', 'start') + F.t(220, 248, 'poora setup vacuum chamber me', 'sm');
  return F.svg(440, 254, s, 'Geiger-Marsden experiment seen from above: alpha beam from a source in a lead block passes a slit and hits a thin gold foil; a circular zinc sulphide screen with a rotating microscope counts alpha particles at each angle theta; most go straight, a few come back');
})();
const figAngle = (() => {
  const X = th => 60 + th * 2, Y = n => 172 - Math.log10(n) * 28;
  let s = F.ar(60, 172, 432, 172, 'k') + F.ar(60, 172, 60, 20, 'k');
  let d = '';
  for (let th = 10; th <= 180; th += 2) { const n = 1 / Math.pow(Math.sin(th * Math.PI / 360), 4); d += (d ? ' L' : 'M') + X(th).toFixed(1) + ',' + Y(n).toFixed(1); }
  s += F.p(d, 'a');
  [[1, '1'], [100, '10²'], [10000, '10⁴']].forEach(([n, l]) => { s += F.ln(55, Y(n), 60, Y(n), 'k') + F.t(51, Y(n) + 4, l, 'sm', 'end'); });
  [0, 45, 90, 135, 180].forEach(th => { s += F.ln(X(th), 172, X(th), 177, 'k') + F.t(X(th), 191, th + '°', 'sm'); });
  s += F.t(66, 22, 'alpha ki ginti (log scale)', 'sm', 'start') + F.t(432, 208, 'θ (scattering angle)', 'sm', 'end');
  s += F.t(96, 50, 'chhota θ: bahut saare', 'sm', 'start') + F.t(420, 158, 'θ ≈ 180°: bahut kam', 'sm', 'end');
  return F.svg(440, 214, s, 'Number of scattered alpha particles on a log scale against scattering angle: very large at small angles and falling steeply to very few near 180 degrees');
})();
const figTraj = (() => {
  const N = [300, 150], D = 40, K = D / 2;
  const run = (b, xs) => {
    let x = xs - N[0], y = -b, vx = Math.sqrt(1 - 2 * K / Math.hypot(x, y)), vy = 0;
    let d = 'M' + (N[0] + x).toFixed(1) + ',' + (N[1] + y).toFixed(1);
    for (let i = 1; i < 9000; i++) {
      const r = Math.hypot(x, y), a = K / (r * r * r);
      vx += a * x * 0.5; vy += a * y * 0.5; x += vx * 0.5; y += vy * 0.5;
      const X = N[0] + x, Y = N[1] + y;
      if (i % 10 === 0) d += ' L' + X.toFixed(1) + ',' + Y.toFixed(1);
      if (X < 8 || X > 432 || Y < 12 || Y > 256) break;
    }
    return F.p(d + ' L' + (N[0] + x).toFixed(1) + ',' + (N[1] + y).toFixed(1), 'b') + F.head(N[0] + x, N[1] + y, Math.atan2(vy, vx) * 180 / Math.PI, 'bf');
  };
  let s = run(78, 10) + run(15, 70) + run(-40, 70);
  s += F.ln(10, N[1], N[0] - D, N[1], 'b') + F.head(120, N[1], 0, 'bf') + F.head(190, N[1], 180, 'bf') + F.dot(N[0] - D, N[1], 'bf');
  s += F.t(60, 170, 'b = 0: seedha wapas (θ = 180°)', 'sm', 'start');
  s += F.ln(N[0] - D, 156, N[0] - D, 168, 'm') + F.ln(N[0], 156, N[0], 168, 'm') + F.ln(N[0] - D, 162, N[0], 162, 'm') + F.t(N[0] - D / 2, 180, 'r₀', 'sm');
  s += F.ln(36, 72, 36, N[1], 'm') + F.ln(31, 72, 41, 72, 'm') + F.ln(31, N[1], 41, N[1], 'm') + F.t(42, 115, 'b', 'it', 'start');
  s += F.c(N[0], N[1], 7, 'rf') + F.t(N[0] + 12, N[1] + 5, 'nucleus', 'sm', 'start');
  s += F.t(434, 60, 'b bada: θ chhota', 'sm', 'end') + F.t(222, 24, 'b chhota: θ bada', 'sm', 'end');
  return F.svg(440, 268, s, 'Paths of alpha particles near a nucleus: a path with large impact parameter b bends a little, a path with small b bends a lot, and a head-on particle stops at distance r0 and comes straight back');
})();
const figOrbit = (() => {
  let s = F.c(112, 98, 68, 'm') + F.c(112, 98, 7, 'rf') + F.t(112, 122, 'nucleus', 'sm');
  const [ex, ey] = pol(112, 98, 68, 35);
  s += F.ar(ex, ey, ex - 30 * Math.cos(35 * Math.PI / 180), ey + 30 * Math.sin(35 * Math.PI / 180), 'r') + F.t(140, 92, 'F', 'it');
  s += F.ar(ex, ey, ex - 34 * Math.sin(35 * Math.PI / 180), ey - 34 * Math.cos(35 * Math.PI / 180), 'b') + F.t(141, 30, 'v', 'it', 'end');
  s += F.c(ex, ey, 5, 'bf') + F.t(ex + 9, ey - 4, 'e⁻', 'sm', 'start');
  s += F.t(112, 196, '(a) Coulomb force = centripetal force', 'sm');
  let d = '';
  for (let p = 0; p <= 1260; p += 5) { const r = 68 * (1 - 0.9 * p / 1260), [x, y] = pol(330, 98, r, p); d += (d ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }
  s += F.p(d, 'b') + F.c(330, 98, 7, 'rf') + F.c(398, 98, 5, 'bf');
  s += wave(...pol(330, 98, 76, 30), ...pol(330, 98, 112, 30), 3, 4, 'r') + wave(...pol(330, 98, 76, -40), ...pol(330, 98, 110, -40), 3, 4, 'r');
  s += F.t(436, 36, 'EM waves', 'sm', 'end');
  s += F.t(330, 196, '(b) classical: spiral karke andar', 'sm');
  return F.svg(440, 204, s, 'Left: electron in a circular orbit with the Coulomb force towards the nucleus and velocity along the tangent. Right: classical prediction, the electron radiates electromagnetic waves and spirals into the nucleus');
})();
const figLevels = (() => {
  const L = [[1, 300, '−13.6'], [2, 150, '−3.4'], [3, 96, '−1.51'], [4, 70, '−0.85'], [5, 54, '−0.54'], [0, 26, '0']];
  const Y = n => L.find(l => l[0] === n)[1];
  let s = '';
  L.forEach(([n, y, e]) => { s += F.ln(72, y, 338, y, n ? 'k' : 'k d') + F.t(64, y + 4, 'n = ' + (n || '∞'), 'sm', 'end') + F.t(344, y + 4, e + ' eV', 'sm', 'start'); });
  s += F.t(344, 318, '(ground state)', 'sm', 'start');
  const grp = (to, from, x0, cls) => from.map((n, i) => F.ar(x0 + i * 12, Y(n), x0 + i * 12, Y(to) - 1, cls)).join('');
  s += grp(1, [2, 3, 4, 5, 0], 92, 'a') + grp(2, [3, 4, 5, 0], 190, 'r') + grp(3, [4, 5, 0], 262, 'b') + grp(4, [5, 0], 312, 'm');
  s += F.t(116, 320, 'Lyman (UV)', 'sm') + F.t(208, 168, 'Balmer (visible)', 'sm') + F.t(274, 114, 'Paschen (IR)', 'sm') + F.t(318, 88, 'Brackett', 'sm');
  return F.svg(440, 330, s, 'Energy level diagram of hydrogen from n = 1 at minus 13.6 eV up to n = infinity at 0 eV, with downward arrows for the Lyman series ending at n = 1, Balmer at n = 2, Paschen at n = 3 and Brackett at n = 4');
})();
const figStanding = (() => {
  const loop = (cx, cy, R, A, k, cls) => { let d = ''; for (let i = 0; i <= 360; i += 2) { const r = R + A * Math.sin(k * i * Math.PI / 180), [x, y] = pol(cx, cy, r, i); d += (d ? ' L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); } return F.p(d, cls); };
  let s = F.c(110, 90, 62, 'm d') + loop(110, 90, 62, 9, 4, 'a') + F.c(110, 90, 5, 'rf');
  s += F.c(330, 90, 62, 'm d') + loop(330, 90, 62, 9, 4.3, 'r') + F.c(330, 90, 5, 'rf') + F.c(397, 90, 11, 'm');
  s += F.t(110, 184, '(a) 2πr = 4λ: wave khud se milti', 'sm') + F.t(330, 184, '(b) 2πr ≠ nλ: wave nahi milti', 'sm');
  return F.svg(440, 192, s, 'Left: an electron wave of four whole wavelengths fits around the orbit and joins itself. Right: a wave that is not a whole number of wavelengths does not join up, so that orbit is not allowed');
})();

PCM.add({
id: 'phy-12',
figs: { setup: figSetup, angle: figAngle, traj: figTraj, orbit: figOrbit, levels: figLevels, standing: figStanding },
intro: R`
Atoms chhota, formula wala aur **bahut scoring** chapter hai. Unit VII + VIII (Dual Nature + Atoms + Nuclei) ke 12 marks me se aam taur pe **4-5 marks** yahin se aate hain. Bohr model ki derivation aur energy level wale numericals har saal ke favourite hain.

## Board me kya aata hai
- **Alpha scattering experiment:** observations, conclusions, impact parameter, distance of closest approach.
- Rutherford model aur uski do kamiyan.
- **Bohr ke postulates** aur $r_n$, $v_n$, $E_n$ ki **derivation** (3 ya 5 marks).
- Energy level diagram, transitions, photon ka wavelength.
- Hydrogen spectrum ki series: kaunsi series kis region me.

## Syllabus ki baat
Hydrogen spectrum sirf **qualitative** hai. Rydberg formula ratne ki zaroorat nahi; wavelength energy levels se nikaal lo.

## Pehle se aana chahiye
- Circular motion: centripetal force $\dfrac{mv^2}r$.
- Coulomb force $F = \dfrac{kq_1q_2}{r^2}$, potential energy $U = \dfrac{kq_1q_2}r$, $k = 9\times10^9$ N m²/C².
- Ch 11: photon energy $E(\text{eV}) = \dfrac{1240}{\lambda(\text{nm})}$.

*> Ek number yaad kar lo: $ke^2 = 1.44$ eV nm $= 1.44$ MeV fm. Closest approach aur energy wale sawal isse do line me ban jaate hain.
`,
les: [
{ id: 'basics', lv: 0, t: 'Atom ke andar: bilkul zero se', md: R`
## Atom kitna chhota
Atom ka size lagbhag $10^{-10}$ m (1 Å) hota hai. Ek baal ki motai me lagbhag 5 lakh atoms ek line me aa jaayein.

## Andar kya hai
- **Electron** (1897, J.J. Thomson): charge $-e$, mass $9.1\times10^{-31}$ kg.
- Atom neutral hai, to utna hi positive charge bhi andar kahin hai.
- Electron bahut halka hai, to atom ka lagbhag saara mass positive hisse me hai.
- Sawal ye tha: positive charge aur mass atom me **kaise phaile** hain? Isi ka jawab atom models dete hain.

## Thomson model (1898)
**Plum pudding (tarbooz) model:** positive charge poore atom me barabar phaila hua, aur electrons usme aise dabe hue jaise tarbooz me beej.

## Spectrum kya hai
Garam gas ya electric discharge wali gas jo light deti hai, use prism se todo to kuch **alag-alag chamakti lines** dikhti hain: **line spectrum**. Har element ki lines alag, jaise fingerprint. Sahi atom model wahi jo in lines ko samjha sake.

=> Is chapter ki kahani: Thomson model, phir Rutherford (nucleus ki khoj), phir Bohr (fixed orbits, fixed energies), aur line spectrum samajh aaya.

?> Atom ka zyadatar mass kis hisse me hota hai? || Positive hisse me (baad me pata chala: nucleus). Electron proton se lagbhag 1836 guna halka hai.
` },
{ id: 'scattering', lv: 1, t: 'Alpha scattering: nucleus ki khoj', md: R`
[[fig:setup|Geiger-Marsden experiment (upar se dekha hua)]]
## Experiment (1911)
Rutherford ke kehne pe Geiger aur Marsden ne ye experiment kiya:
- **Source:** $^{214}_{83}\text{Bi}$ se 5.5 MeV ke alpha particles; lead block aur slit se patli beam.
- **Target:** bahut patli gold foil (motai $2.1\times10^{-7}$ m).
- **Detector:** zinc sulphide (ZnS) screen. Alpha takraaye to chhota sa flash. Microscope ghuma ke har angle $\theta$ pe flashes gine.
- Sab kuch **vacuum** me, taaki alpha hawa ke molecules se na takraayen.

## Kya mila
1. Zyadatar alpha **seedhe nikal gaye**, bina mude.
2. Sirf lagbhag **0.14%** alpha $1^\circ$ se zyada mude.
3. Lagbhag **8000 me se 1** alpha $90^\circ$ se zyada mud gaya; kuch to lagbhag seedhe wapas aaye.

[[fig:angle|Kitne alpha kis angle pe: angle badhne pe ginti bahut tezi se girti hai]]
## Iska matlab
- Zyadatar seedhe gaye: atom ka **zyadatar hissa khaali** hai.
- Kuch bahut zyada mude: saara positive charge aur lagbhag saara mass ek **bahut chhoti jagah** me hai, jahan force bahut tez hai. Ye hai **nucleus**.
- Bade angle pe bahut kam: nucleus bahut chhota hai, uske itne paas se kam hi alpha guzarte hain.
- Nucleus ka size $10^{-15}$ se $10^{-14}$ m, atom ka $10^{-10}$ m. Yaani nucleus atom se $10^4$ se $10^5$ guna chhota.

> Thomson model me positive charge poore atom me phaila tha, to field kamzor hota aur alpha bas thoda sa mudta. Alpha ka wapas aana Rutherford ke shabdon me aisa tha jaise tissue paper pe tope ka gola maaro aur wo wapas aa jaaye.

!> Alpha particle electron se lagbhag 7300 guna bhaari hai. Electrons alpha ko mod nahi sakte; bada deflection sirf bhaari nucleus se hota hai.

?> Gold foil ki jagah solid hydrogen ki foil lo to kya hoga? || Hydrogen ka nucleus (proton) alpha se halka hai, to alpha ko bade angle pe nahi mod sakta. Lagbhag saare alpha chhote angle pe hi mudenge.
` },
{ id: 'trajectory', lv: 2, t: 'Impact parameter aur closest approach', md: R`
[[fig:traj|Alpha ke raaste: b jitna chhota, deflection utna zyada]]
## Impact parameter (b)
Alpha ki shuruaati line se nucleus ki **perpendicular doori** ko impact parameter $b$ kehte hain.
- $b$ bada: alpha door se guzarta hai, thoda mudta hai ($\theta$ chhota).
- $b$ chhota: zyada mudta hai ($\theta$ bada).
- $b = 0$ (head-on): alpha ruk ke **seedha wapas** aata hai, $\theta = 180^\circ$.

=> Nucleus bahut chhota hai, to bahut kam alpha ka $b$ itna chhota hota hai. Isiliye bade angle pe ginti itni kam.

## Distance of closest approach ($r_0$)
Head-on takkar me alpha nucleus ke sabse paas $r_0$ tak aata hai aur wahan ek pal ke liye ruk jaata hai. Us waqt saari KE potential energy ban chuki hoti hai:
$$K = \frac{1}{4\pi\varepsilon_0}\frac{(2e)(Ze)}{r_0}$$
$$r_0 = \frac{2kZe^2}{K}$$
Nucleus ka radius $r_0$ se chhota hi hoga. Yaani $r_0$ nucleus ke size ki **upper limit** deta hai.

## Example (NCERT)
7.7 MeV ka alpha, gold nucleus ($Z = 79$):
$$r_0 = \frac{2\times79\times1.44\text{ MeV fm}}{7.7\text{ MeV}} = 29.5\text{ fm}$$
Yaani lagbhag $3\times10^{-14}$ m. (1 fm $= 10^{-15}$ m.)

## Kis cheez pe depend karta hai
- $r_0\propto\dfrac ZK$: KE double karo to $r_0$ aadha.
- Alpha ki jagah proton (charge $e$), same KE: $r_0$ aadha.

*> Joule me karna ho to MeV ko $1.6\times10^{-13}$ se guna karo aur $k = 9\times10^9$, $e = 1.6\times10^{-19}$ C daalo. Jawab same aayega.

?> Alpha ki KE 4 guna kar di. $r_0$ kitna hoga? || $r_0\propto1/K$: pehle ka chautha hissa.
` },
{ id: 'rutherford', lv: 1, t: 'Rutherford ka model aur uski kamiyan', md: R`
## Model
- Beech me chhota, bhaari, positive **nucleus**.
- Electrons uske chaaron taraf ghoomte hain, jaise sooraj ke chaaron taraf planets.
- Ghoomne ke liye zaroori centripetal force Coulomb attraction deta hai.

[[fig:orbit|(a) Coulomb force hi centripetal force deta hai; (b) classical theory ke hisaab se electron spiral karke nucleus me gir jaata]]
## Hydrogen me electron ki energy
$$\frac{mv^2}r = \frac{ke^2}{r^2}$$
$$K = \frac12mv^2 = \frac{ke^2}{2r}$$
Potential energy $U = -\dfrac{ke^2}r$. Total:
$$E = K + U = -\frac{ke^2}{2r}$$
Energy negative hai: electron nucleus se **bound** hai. Use bahar nikaalne ke liye $|E|$ dena padega.

**NCERT example:** hydrogen ko proton aur electron me todne ke liye 13.6 eV chahiye, to $E = -13.6$ eV.
- $r = \dfrac{ke^2}{2|E|} = \dfrac{1.44\text{ eV nm}}{27.2\text{ eV}} = 0.053$ nm $= 5.3\times10^{-11}$ m.
- $v = \sqrt{\dfrac{ke^2}{mr}} = 2.2\times10^6$ m/s.

## Do badi kamiyan
1. **Stability nahi samjhaata:** ghoomta electron accelerated hai (direction badalti rehti hai). Classical EM theory kehti hai ki accelerated charge EM waves ke roop me energy chhodta hai. Energy ghategi, orbit chhota hoga, aur electron spiral karke nucleus me gir jaayega. Par atoms stable hain.
2. **Line spectrum nahi samjhaata:** spiral karte electron ki frequency lagataar badalti, to **continuous** spectrum aana chahiye. Par atoms **line** spectrum dete hain.

*> Board me "Rutherford model ki do limitations" 2 marks ka sawal hai. Dono point "classical theory kehti hai ..., par asal me ..." format me likho.

?> Speed constant hai to electron ko accelerated kyun kehte hain? || Circular motion me velocity ki direction lagataar badalti hai: centripetal acceleration $v^2/r$ hota hai.
` },
{ id: 'postulates', lv: 1, t: 'Bohr ke teen postulates', md: R`
Niels Bohr (1913) ne Rutherford model me quantum idea joda. Hydrogen jaise ek electron wale atom ke liye unke teen postulates:

## Postulate 1: stationary orbits
Electron kuch khaas orbits me hi ghoom sakta hai, aur in orbits me ghoomte hue **energy radiate nahi karta**. Inhe stationary states kehte hain; har ek ki energy fixed hai.

## Postulate 2: angular momentum quantised
Sirf wahi orbits allowed hain jinme angular momentum $h/2\pi$ ka poora multiple ho:
$$L = mvr = \frac{nh}{2\pi},\quad n = 1, 2, 3, \dots$$
$n$ ko **principal quantum number** kehte hain.

## Postulate 3: jump pe photon
Electron upar ke orbit (energy $E_i$) se neeche ke orbit ($E_f$) me jump kare to ek photon nikalta hai:
$$h\nu = E_i - E_f$$
Ulta bhi: sahi energy ka photon absorb karke electron upar jaata hai.

| | Rutherford | Bohr |
|---|---|---|
| Orbits | koi bhi radius | sirf $L = nh/2\pi$ wale |
| Radiation | ghoomte hue lagataar | sirf jump pe, ek photon |
| Stability | nahi samjhaata | stationary orbits: stable |
| Spectrum | continuous (galat) | line spectrum (sahi) |

!> Photon ki frequency $\nu = (E_i - E_f)/h$ hai. Ye electron ke ghoomne ki frequency nahi hai.

?> Teesre orbit me electron ka angular momentum kitna? || $L = \dfrac{3h}{2\pi} = 3\times1.055\times10^{-34} = 3.17\times10^{-34}$ J s.
` },
{ id: 'derivation', lv: 2, t: 'Derivation: radius, speed aur energy', md: R`
Do equations se teen results. Ye derivation board me 3 ya 5 marks ki aati hai, to har step likho.

## Do starting equations
(i) Coulomb force = centripetal force:
$$\frac{mv^2}r = \frac{1}{4\pi\varepsilon_0}\frac{e^2}{r^2}$$
(ii) Bohr ka quantisation: $mvr = \dfrac{nh}{2\pi}$, yaani $v = \dfrac{nh}{2\pi mr}$.

## 1. Radius
(i) ko $mv^2r = \dfrac{e^2}{4\pi\varepsilon_0}$ likho aur (ii) se $v$ daalo:
$$m\left(\frac{nh}{2\pi mr}\right)^2r = \frac{e^2}{4\pi\varepsilon_0}$$
$$r_n = \frac{n^2h^2\varepsilon_0}{\pi me^2}$$
$n = 1$ pe ye **Bohr radius** hai: $a_0 = 0.529\times10^{-10}$ m $\approx 0.53$ Å. To $r_n = a_0n^2$.

## 2. Speed
$r_n$ ko (ii) me daalo:
$$v_n = \frac{e^2}{2\varepsilon_0nh}$$
$v_1 = 2.18\times10^6$ m/s, jo $c/137$ ke barabar hai. Aur $v_n = v_1/n$.

## 3. Energy
$K = \dfrac12mv^2 = \dfrac{e^2}{8\pi\varepsilon_0r}$ aur $U = -\dfrac{e^2}{4\pi\varepsilon_0r}$, to
$$E = K + U = -\frac{e^2}{8\pi\varepsilon_0r_n}$$
$r_n$ daalo:
$$E_n = -\frac{me^4}{8\varepsilon_0^2n^2h^2}$$
$$E_n = -\frac{13.6}{n^2}\text{ eV}$$

| $n$ | $r_n$ | $v_n$ (m/s) | $E_n$ (eV) |
|---|---|---|---|
| 1 | 0.53 Å | $2.18\times10^6$ | $-13.6$ |
| 2 | 2.12 Å | $1.09\times10^6$ | $-3.4$ |
| 3 | 4.77 Å | $0.73\times10^6$ | $-1.51$ |

=> $r\propto n^2$, $v\propto\dfrac1n$, $E\propto-\dfrac1{n^2}$. Aur $K = -E$, $U = 2E$: ground state me $K = 13.6$ eV aur $U = -27.2$ eV.

*> Derivation me har step ke saath chhoti si line likho, jaise "using Bohr's quantisation condition". Final result ko box karo.

?> $n = 2$ se $n = 4$ jaane pe radius kitne guna? || $r\propto n^2$: $16/4 = 4$ guna.
` },
{ id: 'levels', lv: 2, t: 'Energy levels: excitation, ionisation aur photon', md: R`
[[fig:levels|Hydrogen ke energy levels aur spectral series (scale pe nahi)]]
## Energy level diagram
$E_n = -13.6/n^2$ eV ko seedhi lines se dikhaate hain.
- Sabse neeche $n = 1$: **ground state** (sabse kam energy, sabse stable).
- Upar $n = 2, 3, \dots$: **excited states**. $n = 2$ first excited state, $n = 3$ second excited state.
- $n\to\infty$ pe $E = 0$: electron free.
- Upar jaate hue levels paas-paas aate jaate hain.

## Teen zaroori energies
- **Ionisation energy:** ground state se electron poora nikaalna: $0 - (-13.6) = 13.6$ eV. **Ionisation potential** 13.6 V.
- **Excitation energy:** $n = 1$ se $n = 2$: $-3.4 - (-13.6) = 10.2$ eV. $n = 1$ se $n = 3$: 12.09 eV.
- $n = 2$ wale atom ko ionise karna: sirf 3.4 eV.

## Photon ka wavelength
$$\Delta E = E_i - E_f$$
$$\lambda\text{ (nm)} = \frac{1240}{\Delta E\text{ (eV)}}$$
1. $n = 3\to2$: $\Delta E = 3.4 - 1.51 = 1.89$ eV, $\lambda = 656$ nm (laal).
2. $n = 2\to1$: $\Delta E = 10.2$ eV, $\lambda = 122$ nm (UV).
3. **NCERT:** ground state se $n = 4$ tak le jaane wala photon: $\Delta E = 13.6\left(1 - \dfrac1{16}\right) = 12.75$ eV, $\lambda\approx97$ nm, $\nu = \dfrac{\Delta E}h = 3.1\times10^{15}$ Hz.

## Kitni lines
Agar sample ke bahut saare atoms $n$ level tak excited hain, to neeche aate hue lines ki ginti $\dfrac{n(n-1)}2$. Jaise $n = 4$: 6 lines. (Ek akela atom ek baar me zyada se zyada $n - 1$ lines de sakta hai.)

## Emission vs absorption
- **Emission:** electron neeche aata hai, photon nikalta hai: dark background pe chamakti lines.
- **Absorption:** continuous light gas se guzre to sirf sahi energy wale photons absorb hote hain: rainbow pe kaali lines. Room temperature pe lagbhag saare hydrogen atoms ground state me hote hain, to sirf **Lyman** (UV) lines absorb hoti hain.

!> Photon tabhi absorb hota hai jab uski energy **bilkul** do levels ke farq jitni ho. 11 eV ka photon ground state hydrogen ko excite nahi karega (10.2 aur 12.09 ke beech hai). Par 11 eV ka **electron** kar sakta hai: wo 10.2 eV de ke baaki energy le ke aage nikal jaata hai.

?> 12.5 eV ke electrons ground state hydrogen pe maare. Atom kahan tak excite hoga? || $n = 3$ tak (12.09 eV chahiye). $n = 4$ ke liye 12.75 eV chahiye, jo 12.5 se zyada hai.
` },
{ id: 'spectrum', lv: 2, t: 'Hydrogen spectrum ki series (qualitative)', md: R`
## Series ka matlab
Jo lines ek hi **neeche wale level** pe khatam hoti hain, wo milke ek series banaati hain.

| Series | Electron kahan aata hai | Region |
|---|---|---|
| Lyman | $n = 1$ | ultraviolet |
| Balmer | $n = 2$ | visible (thoda near UV) |
| Paschen | $n = 3$ | infrared |
| Brackett | $n = 4$ | infrared |
| Pfund | $n = 5$ | infrared |

## Balmer: dikhne wali lines
| Line | Jump | $\lambda$ (nm) | Rang |
|---|---|---|---|
| $H_\alpha$ | $3\to2$ | 656.3 | laal |
| $H_\beta$ | $4\to2$ | 486.1 | blue-green |
| $H_\gamma$ | $5\to2$ | 434.1 | violet |
| $H_\delta$ | $6\to2$ | 410.2 | violet |

Upar ke levels se aane wali lines paas-paas hoti jaati hain aur ek **series limit** pe ruk jaati hain ($n = \infty$ se jump).

## Har series ki sabse lambi aur sabse chhoti wavelength
- **Longest** $\lambda$ = sabse chhota jump (bilkul agle level se). Lyman: $2\to1$, 121.6 nm. Balmer: $3\to2$, 656 nm.
- **Shortest** $\lambda$ = series limit ($\infty$ se). Lyman: 13.6 eV, 91.2 nm. Balmer: 3.4 eV, 365 nm. Paschen: 1.51 eV, 820 nm.

=> Lyman ke saare photons Balmer ke photons se zyada energy wale hain: isliye Lyman UV me aur Balmer visible me.

> Rydberg formula $\dfrac1\lambda = R\left(\dfrac1{n_f^2} - \dfrac1{n_i^2}\right)$, jahan $R = 1.097\times10^7$ m$^{-1}$, energy levels wale tareeke ka hi doosra roop hai. Syllabus qualitative hai, to $1240/\Delta E$ wala tareeka kaafi hai.

?> Balmer series ki pehli line kis jump se aati hai, aur kis region me hai? || $n = 3\to2$ ($H_\alpha$, 656 nm): visible, laal rang.
` },
{ id: 'debroglie', lv: 2, t: 'de Broglie se Bohr ka quantisation', md: R`
Bohr ne $L = nh/2\pi$ bas maan liya tha. Iski wajah de Broglie (1924) ne di.

[[fig:standing|Orbit pe electron ki wave: poori wavelengths fit hon tabhi wave khud se milti hai]]
## Standing wave ka idea
Electron ek wave bhi hai ($\lambda = h/mv$). Orbit ek band raasta hai. Wave wahan tabhi tik sakti hai (standing wave) jab orbit ki lambai me **poori** wavelengths aayein:
$$2\pi r_n = n\lambda,\qquad n = 1, 2, 3, \dots$$
$\lambda = \dfrac h{mv_n}$ daalo:
$$2\pi r_n = \frac{nh}{mv_n}$$
$$mv_nr_n = \frac{nh}{2\pi}$$
Yahi Bohr ka doosra postulate hai.

- Wave fit na ho to har chakkar me wo khud se takra ke (destructive interference) mit jaati hai. Wo orbit allowed nahi.
- $n$ = orbit me fit hone wali wavelengths ki ginti.

*> 2-3 marks ka sawal: orbit pe wave ka chitra + $2\pi r = n\lambda$ + $\lambda = h/mv$. Itna likhne pe poore marks.

?> Teesre orbit me kitni de Broglie wavelengths fit hoti hain? || Teen ($n = 3$).
` },
{ id: 'competency', lv: 3, t: 'Competency: data, diagram aur reasoning', md: R`
## Thomson vs Rutherford (NCERT jaisa)
| Sawal | Thomson | Rutherford |
|---|---|---|
| Atom ka size | lagbhag same | lagbhag same |
| Ground state me electron | stable equilibrium (net force zero) | hamesha net force (centripetal) |
| Classical physics me | stable | collapse ho jaata |
| Mass ka phailaav | lagbhag barabar | ek chhoti jagah (nucleus) me |
| Zyada mass | positive hisse me | positive hisse (nucleus) me |

## Scale ka andaaza (NCERT)
Nucleus lagbhag $10^{-15}$ m aur electron orbit $10^{-10}$ m: ratio $10^5$. Agar solar system bhi isi ratio me hota (sooraj ka radius $7\times10^8$ m), to dharti $7\times10^{13}$ m door hoti. Asli doori $1.5\times10^{11}$ m hai, to ye lagbhag **470 guna** zyada. Atom solar system se bhi zyada khaali hai.

## Electron beam se excitation (NCERT)
12.5 eV ke electrons ground state hydrogen pe: atoms $n = 3$ tak excite (12.09 eV). Wapas aate hue 3 lines:
- $3\to1$: 102.6 nm (Lyman)
- $2\to1$: 121.6 nm (Lyman)
- $3\to2$: 656 nm (Balmer)

## Bohr model ki limitations
- Sirf **ek electron** wale atoms (H, He$^+$, Li$^{2+}$) pe kaam karta hai; electrons ke beech ki force shaamil nahi.
- Lines ki **intensity** (koi line tez, koi dheemi) nahi samjhaata.

## Roz ki zindagi
- Har element ka spectrum alag hai. **Spectroscopy** se pata chalta hai ki taaron aur nebula me kaunse elements hain. Nebula ki tasveeron ka laal rang hydrogen ki $H_\alpha$ line se aata hai.
- Sodium street light ka peela rang aur neon sign ki light bhi atoms ke transitions se aati hai.

*> "Kitni lines dikhengi" wale sawal me dekho: ek atom hai ya bahut saare? Sample (bahut saare atoms) ho to $n(n-1)/2$.

?> Room temperature pe hydrogen ke absorption spectrum me Balmer lines kyun nahi dikhti? || Balmer absorption ke liye electron $n = 2$ me hona chahiye. Room temperature pe lagbhag saare atoms ground state ($n = 1$) me hote hain.
` },
{ id: 'max', lv: 4, t: 'Max level: ratio, ions aur cross-chapter', md: R`
## 1. Sab kuch $n$ ke saath
| Quantity | $n$ pe dependence |
|---|---|
| Radius $r$ | $n^2$ |
| Speed $v$ | $1/n$ |
| Energy $E$, KE, PE | $1/n^2$ |
| Angular momentum $L$ | $n$ |
| Time period $T = 2\pi r/v$ | $n^3$ |
| Revolution frequency $f$ | $1/n^3$ |

**NCERT:** $T_1 = 1.53\times10^{-16}$ s, to $T_2 = 8T_1 = 1.22\times10^{-15}$ s aur $T_3 = 27T_1 = 4.1\times10^{-15}$ s.

## 2. Hydrogen jaise ions
He$^+$ ($Z = 2$), Li$^{2+}$ ($Z = 3$) me bhi ek hi electron hai. Derivation me $e^2$ ki jagah $Ze^2$ aata hai:
- $r_n = 0.53\,\dfrac{n^2}Z$ Å
- $v_n = 2.18\times10^6\,\dfrac Zn$ m/s
- $E_n = -13.6\,\dfrac{Z^2}{n^2}$ eV

He$^+$ ka ground state: $-54.4$ eV. Li$^{2+}$ ka first excited state ($n = 2$): $-13.6\times9/4 = -30.6$ eV.

## 3. Ghoomta electron = current loop (Ch 4 se jod)
Ground state me $f = \dfrac{v_1}{2\pi r_1} = 6.6\times10^{15}$ Hz. Current $I = ef\approx1.06$ mA. Nucleus pe magnetic field $B = \dfrac{\mu_0I}{2r}\approx12.5$ T. Bahut tez field!

## 4. Bade objects pe Bohr ka rule (NCERT)
10 kg ka satellite, radius 8000 km, period 2 h: $v = \dfrac{2\pi r}T = 6.98\times10^3$ m/s aur $n = \dfrac{2\pi mvr}h = 5.3\times10^{45}$. Itne bade $n$ pe levels itne paas hain ki energy continuous lagti hai: bade objects me quantisation dikhti nahi.

## 5. Closest approach ke ratios
General form: $r_0 = \dfrac{kq_1q_2}K$.
- Alpha ki jagah proton (same KE): charge aadha, to $r_0$ aadha.
- Gold ki jagah silver ($Z = 47$): $r_0$ ghat ke $47/79$ guna.

## 6. Lines ka hisaab
$n = 5$ tak excited atoms ka sample: $5\times4/2 = 10$ lines. Sabse chhota $\lambda$: $5\to1$ (95 nm). Sabse lamba: $5\to4$ (Brackett, lagbhag 4.05 μm).

*> Ratio wale sawal me pehle proportionality likho ($E\propto Z^2/n^2$), phir ratio lo. Constants likhne ki zaroorat nahi.

?> He$^+$ ke $n = 2$ orbit ki energy hydrogen ke kis level ke barabar hai? || $-13.6\times4/4 = -13.6$ eV: hydrogen ke ground state jitni.
` }
],
fs: R`
## Alpha scattering
- Closest approach: $r_0 = \dfrac{2kZe^2}K$; $ke^2 = 1.44$ eV nm $= 1.44$ MeV fm
- $b = 0$: $\theta = 180^\circ$; $b$ chhota, $\theta$ bada
- Nucleus $10^{-15}$ se $10^{-14}$ m; atom $10^{-10}$ m

## Bohr ke postulates
- Stationary orbits: radiation nahi
- $mvr = \dfrac{nh}{2\pi}$
- $h\nu = E_i - E_f$

## Hydrogen (Bohr)
- $r_n = \dfrac{n^2h^2\varepsilon_0}{\pi me^2} = 0.53\,n^2$ Å
- $v_n = \dfrac{e^2}{2\varepsilon_0nh} = \dfrac{2.18\times10^6}n$ m/s
- $E_n = -\dfrac{me^4}{8\varepsilon_0^2n^2h^2} = -\dfrac{13.6}{n^2}$ eV
- $K = -E$, $U = 2E$

## Levels aur photons
- $E_1, E_2, E_3, E_4 = -13.6, -3.4, -1.51, -0.85$ eV
- Ionisation 13.6 eV; $1\to2$ excitation 10.2 eV
- $\lambda\text{ (nm)} = \dfrac{1240}{\Delta E\text{ (eV)}}$; lines $= \dfrac{n(n-1)}2$
- Lyman ($\to1$) UV; Balmer ($\to2$) visible; Paschen ($\to3$), Brackett ($\to4$), Pfund ($\to5$) IR

## de Broglie aur max level
- $2\pi r_n = n\lambda$
- $r\propto n^2$, $v\propto1/n$, $E\propto1/n^2$, $T\propto n^3$
- Ions: $r\propto n^2/Z$, $v\propto Z/n$, $E\propto Z^2/n^2$
`,
qs: R`
=== L1 mcq | Most alphas go straight
In the Geiger–Marsden experiment, most alpha particles passed straight through the gold foil. This shows that:
(a) the nucleus is negatively charged
(b) most of the atom is empty space
(c) electrons are very heavy
(d) the gold foil was too thick
>> b
Zyadatar alpha bina mude nikle: atom ka zyadatar hissa khaali hai.

=== L1 mcq | Bohr quantisation
According to Bohr, the angular momentum of an electron in the $n$th orbit is:
(a) $\dfrac{nh}{2\pi}$
(b) $\dfrac{2\pi n}h$
(c) $nh$
(d) $\dfrac h{2\pi n}$
>> a
Bohr ka doosra postulate: $mvr = nh/2\pi$.

=== L1 mcq | Ground state energy
The energy of the electron in the ground state of a hydrogen atom is:
(a) $+13.6$ eV
(b) $-3.4$ eV
(c) $-13.6$ eV
(d) zero
>> c
$E_1 = -13.6/1^2 = -13.6$ eV. Negative, kyunki electron bound hai.

=== L1 mcq | Radius and n
The radius of the $n$th Bohr orbit of hydrogen is proportional to:
(a) $n$
(b) $1/n$
(c) $1/n^2$
(d) $n^2$
>> d
$r_n = a_0n^2$.

=== L1 mcq | Balmer region
The Balmer series of hydrogen lies mainly in the:
(a) ultraviolet region
(b) infrared region
(c) X-ray region
(d) visible region
>> d
Balmer me electron $n\ge3$ se $n = 2$ pe aata hai; photons 1.9 se 3.4 eV ke: visible (thoda near UV).

=== L1 mcq | Head-on collision
For a head-on collision of an alpha particle with a nucleus, the impact parameter and the scattering angle are:
(a) zero and $0^\circ$
(b) maximum and $0^\circ$
(c) zero and $180^\circ$
(d) maximum and $180^\circ$
>> c
Head-on: $b = 0$ aur alpha seedha wapas, $\theta = 180^\circ$.

=== L1 mcq | Ionisation energy
The minimum energy needed to ionise a hydrogen atom in its ground state is:
(a) 10.2 eV
(b) 13.6 eV
(c) 3.4 eV
(d) 27.2 eV
>> b
$0 - (-13.6) = 13.6$ eV.

=== L1 mcq | Thomson model
In Thomson's model of the atom:
(a) the positive charge is spread uniformly over the whole atom
(b) the positive charge is concentrated in a tiny nucleus
(c) electrons revolve in fixed orbits
(d) the atom has no electrons
>> a
Plum pudding model: positive charge poore atom me phaila, electrons usme dabe hue.

=== L1 vsa | Impact parameter
Define impact parameter. What is the scattering angle of an alpha particle whose impact parameter is zero?
>> $180^\circ$
Alpha ki shuruaati velocity ki line se nucleus ki perpendicular doori (1).
$b = 0$: head-on takkar, alpha seedha wapas: $\theta = 180^\circ$ (1).

=== L1 vsa | Kinetic and potential energy
The ground state energy of hydrogen is $-13.6$ eV. Find the kinetic and potential energies of the electron in this state.
>> KE $= 13.6$ eV, PE $= -27.2$ eV
$K = -E = 13.6$ eV (1).
$U = 2E = -27.2$ eV (1).

=== L1 vsa | Radii of orbits
The radius of the innermost electron orbit of hydrogen is $5.3\times10^{-11}$ m. Find the radii of the $n = 2$ and $n = 3$ orbits.
>> $2.12\times10^{-10}$ m, $4.77\times10^{-10}$ m
$r\propto n^2$ (1).
$r_2 = 4\times5.3\times10^{-11} = 2.12\times10^{-10}$ m; $r_3 = 9\times5.3\times10^{-11} = 4.77\times10^{-10}$ m (1).

=== L1 vsa | Limits of Rutherford's model
State two limitations of Rutherford's model of the atom.
>>
(1) Stability: ghoomta electron accelerated hai, EM waves chhod ke energy khoyega aur spiral karke nucleus me girega; par atom stable hai.
(1) Spectrum: is model se continuous spectrum aana chahiye; par atoms line spectrum dete hain.

=== L1 sa | Bohr's postulates
State the three postulates of Bohr's model of the hydrogen atom.
>>
(1) Electron kuch khaas (stationary) orbits me hi ghoomta hai aur unme energy radiate nahi karta.
(1) Sirf wahi orbits allowed jinme $mvr = \dfrac{nh}{2\pi}$, $n = 1, 2, 3, \dots$
(1) Ek orbit se doosre me jump pe photon nikalta ya absorb hota hai: $h\nu = E_i - E_f$.

=== L2 num | Closest approach
In a Geiger–Marsden experiment, find the distance of closest approach to a gold nucleus ($Z = 79$) of an alpha particle of kinetic energy 7.7 MeV. (Take $\dfrac{e^2}{4\pi\varepsilon_0} = 1.44$ MeV fm.)
>> 29.5 fm, about $3\times10^{-14}$ m
Rukne pe saari KE potential energy: $K = \dfrac{k(2e)(Ze)}{r_0}$.
$r_0 = \dfrac{2\times79\times1.44}{7.7} = 29.5$ fm $= 2.95\times10^{-14}$ m.
Gold nucleus ka radius isse chhota hai.

=== L2 num | Orbit from ionisation energy
It takes 13.6 eV to separate a hydrogen atom into a proton and an electron. Find the orbital radius and the speed of the electron in the hydrogen atom.
>> $5.3\times10^{-11}$ m, $2.2\times10^6$ m/s
$E = -\dfrac{ke^2}{2r}$, to $r = \dfrac{ke^2}{2|E|} = \dfrac{9\times10^9\times(1.6\times10^{-19})^2}{2\times13.6\times1.6\times10^{-19}} = 5.3\times10^{-11}$ m.
$v = \sqrt{\dfrac{ke^2}{mr}} = \sqrt{\dfrac{2.3\times10^{-28}}{9.1\times10^{-31}\times5.3\times10^{-11}}} = 2.2\times10^6$ m/s.

=== L2 num | Photon to reach n = 4
A hydrogen atom in its ground state absorbs a photon and is excited to the $n = 4$ level. Find the wavelength and the frequency of the photon.
>> about 97 nm, $3.1\times10^{15}$ Hz
$\Delta E = 13.6\left(1 - \dfrac1{16}\right) = 12.75$ eV $= 2.04\times10^{-18}$ J.
$\lambda = \dfrac{1240}{12.75}\approx97$ nm.
$\nu = \dfrac{\Delta E}h = \dfrac{2.04\times10^{-18}}{6.63\times10^{-34}} = 3.1\times10^{15}$ Hz.

=== L2 num | Speeds and periods
Using Bohr's model, find (a) the speed of the electron in the $n = 1, 2, 3$ levels of hydrogen, (b) the orbital period in each. (Take $v_1 = 2.18\times10^6$ m/s, $r_1 = 5.3\times10^{-11}$ m.)
>> (a) $2.18\times10^6$, $1.09\times10^6$, $7.3\times10^5$ m/s (b) $1.53\times10^{-16}$, $1.22\times10^{-15}$, $4.1\times10^{-15}$ s
(a) $v_n = v_1/n$: $2.18\times10^6$, $1.09\times10^6$ aur $7.27\times10^5$ m/s.
(b) $T_1 = \dfrac{2\pi r_1}{v_1} = \dfrac{2\pi\times5.3\times10^{-11}}{2.18\times10^6} = 1.53\times10^{-16}$ s.
$T\propto n^3$: $T_2 = 8T_1 = 1.22\times10^{-15}$ s, $T_3 = 27T_1 = 4.1\times10^{-15}$ s.

=== L2 vsa | Frequency from an energy gap
Two energy levels of an atom are 2.3 eV apart. Find the frequency of the radiation emitted when the atom goes from the upper to the lower level.
>> $5.6\times10^{14}$ Hz
$\nu = \dfrac{\Delta E}h = \dfrac{2.3\times1.6\times10^{-19}}{6.63\times10^{-34}}$ (1)
$= 5.6\times10^{14}$ Hz (1).

=== L2 num | Electron beam of 12.5 eV
A 12.5 eV electron beam bombards hydrogen gas at room temperature. Up to which level are the atoms excited? Find the wavelengths of the lines emitted.
>> up to $n = 3$; 102.6 nm, 121.6 nm, 656 nm
$E_3 - E_1 = 12.09$ eV $< 12.5$ eV $< E_4 - E_1 = 12.75$ eV: atoms $n = 3$ tak.
$3\to1$: $1240/12.09 = 102.6$ nm (Lyman).
$2\to1$: $1240/10.2 = 121.6$ nm (Lyman).
$3\to2$: $1240/1.89 = 656$ nm (Balmer).

=== L2 vsa | Shortest Paschen wavelength
Find the shortest wavelength in the Paschen series of hydrogen.
>> about 820 nm
Shortest = series limit: $n = \infty\to3$, $\Delta E = 13.6/9 = 1.511$ eV (1).
$\lambda = 1240/1.511\approx820$ nm, infrared (1).

=== L2 mcq | Kinetic to potential energy
For an electron in a Bohr orbit, the ratio of its kinetic energy to its potential energy is:
(a) $1 : 2$
(b) $-1 : 2$
(c) $2 : 1$
(d) $-2 : 1$
>> b
$K = -E$ aur $U = 2E$, to $K/U = -1/2$.

=== L2 mcq | Highest frequency photon
Which transition in a hydrogen atom emits the photon of the highest frequency?
(a) $n = 2\to1$
(b) $n = 6\to2$
(c) $n = 4\to3$
(d) $n = 5\to4$
>> a
$\Delta E$: 10.2, 3.02, 0.66 aur 0.31 eV. Sabse zyada $2\to1$ ka.

=== L2 mcq | Number of lines
Hydrogen atoms in a sample are excited to the $n = 4$ level. The number of different spectral lines they can emit is:
(a) 3
(b) 4
(c) 10
(d) 6
>> d
$n(n-1)/2 = 4\times3/2 = 6$.

=== L2 mcq | Longest Balmer line
The longest-wavelength line of the Balmer series comes from the transition:
(a) $n = \infty\to2$
(b) $n = 4\to2$
(c) $n = 3\to1$
(d) $n = 3\to2$
>> d
Longest $\lambda$ = sabse kam energy = sabse chhota jump: $3\to2$ ($H_\alpha$, 656 nm).

=== L2 mcq | Doubling the kinetic energy
If the kinetic energy of an alpha particle is doubled, its distance of closest approach to a given nucleus becomes:
(a) double
(b) half
(c) four times
(d) one-fourth
>> b
$r_0 = \dfrac{2kZe^2}K\propto\dfrac1K$.

=== L2 sa | Radius derivation
Using Bohr's postulates, derive the expression for the radius of the $n$th orbit of the electron in a hydrogen atom.
>> $r_n = \dfrac{n^2h^2\varepsilon_0}{\pi me^2}$
(1) Coulomb force = centripetal force: $\dfrac{mv^2}r = \dfrac{e^2}{4\pi\varepsilon_0r^2}$, yaani $mv^2r = \dfrac{e^2}{4\pi\varepsilon_0}$.
(1) Quantisation: $mvr = \dfrac{nh}{2\pi}$, to $v = \dfrac{nh}{2\pi mr}$.
(1) Daalo: $m\dfrac{n^2h^2}{4\pi^2m^2r^2}r = \dfrac{e^2}{4\pi\varepsilon_0}$, to $r_n = \dfrac{n^2h^2\varepsilon_0}{\pi me^2}$; $r_1 = 0.53$ Å.

=== L2 sa | de Broglie and Bohr
Using de Broglie's hypothesis, explain Bohr's second postulate of quantisation of angular momentum.
>>
(1) Orbit me electron ek standing wave ki tarah hai. Wave tabhi tikti hai jab orbit ki lambai me poori wavelengths aayein: $2\pi r_n = n\lambda$.
(1) de Broglie: $\lambda = \dfrac h{mv_n}$, to $2\pi r_n = \dfrac{nh}{mv_n}$.
(1) Yaani $mv_nr_n = \dfrac{nh}{2\pi}$: yahi Bohr ka doosra postulate hai. (Orbit pe wave ka chitra bhi banao.)

=== L2 la 5 | Bohr model: energy
(a) State Bohr's postulates. (b) Using them, derive the expression for the total energy of the electron in the $n$th orbit of hydrogen and show that $E_n = -\dfrac{13.6}{n^2}$ eV. (c) Find the wavelength of the photon emitted when the electron jumps from $n = 3$ to $n = 2$, and name the series.
>> (c) 656 nm, Balmer
(a) (1) Stationary orbits (radiation nahi); $mvr = nh/2\pi$; $h\nu = E_i - E_f$.
(b) (3) $\dfrac{mv^2}r = \dfrac{e^2}{4\pi\varepsilon_0r^2}$ se $K = \dfrac{e^2}{8\pi\varepsilon_0r}$; $U = -\dfrac{e^2}{4\pi\varepsilon_0r}$; to $E = -\dfrac{e^2}{8\pi\varepsilon_0r}$.
Quantisation se $r_n = \dfrac{n^2h^2\varepsilon_0}{\pi me^2}$. Daalo: $E_n = -\dfrac{me^4}{8\varepsilon_0^2n^2h^2}$.
Values daal ke $E_1 = -2.18\times10^{-18}$ J $= -13.6$ eV, to $E_n = -13.6/n^2$ eV.
(c) (1) $\Delta E = 3.4 - 1.51 = 1.89$ eV; $\lambda = 1240/1.89 = 656$ nm: Balmer series ($H_\alpha$).

=== L3 ar | Few large-angle deflections
**Assertion (A):** Only a very small fraction of alpha particles is scattered through large angles.
**Reason (R):** The nucleus occupies a very small part of the volume of the atom.
>> a
Nucleus chhota hai, to bahut kam alpha uske itne paas (chhota $b$) se guzarte hain ki bahut mud sakein.

=== L3 ar | Stability problem
**Assertion (A):** Rutherford's model cannot explain the stability of an atom.
**Reason (R):** An accelerated charged particle radiates electromagnetic energy.
>> a
Ghoomta electron accelerated hai, energy kho ke spiral karke girna chahiye: R hi A ki wajah hai.

=== L3 ar | Helium and Bohr
**Assertion (A):** Bohr's model cannot explain the spectrum of the helium atom.
**Reason (R):** Bohr's model does not include the electrostatic force between electrons.
>> a
Helium me do electron hain; unke beech ki force Bohr model me nahi hai.

=== L3 ar | Empty atom
**Assertion (A):** Most alpha particles pass through a thin gold foil undeflected.
**Reason (R):** The gold nucleus carries a positive charge.
>> b
Dono sahi. Par seedhe nikalne ki wajah atom ka khaali hona hai, nucleus ka positive hona nahi.

=== L3 ar | Lyman in the ultraviolet
**Assertion (A):** The Lyman series lies in the ultraviolet region.
**Reason (R):** The hydrogen atom has only one electron.
>> b
Dono sahi. Lyman UV me isliye hai kyunki $n = 1$ tak ke jump bade (10.2 se 13.6 eV) hain.

=== L3 ar | Balmer lines
**Assertion (A):** The Balmer series lies mainly in the visible region.
**Reason (R):** Balmer lines are produced when electrons jump to the $n = 1$ level.
>> c
A sahi. R galat: Balmer me electron $n = 2$ pe aate hain; $n = 1$ wali series Lyman hai.

=== L3 ar | Negative total energy
**Assertion (A):** The total energy of the electron in a hydrogen atom is negative.
**Reason (R):** The kinetic energy of the electron is greater than the magnitude of its potential energy.
>> c
A sahi (electron bound hai). R galat: $K = |U|/2$, yaani KE chhoti hai; isiliye $E = K + U < 0$.

=== L3 ar | Jumping down
**Assertion (A):** An electron that jumps from $n = 3$ to $n = 2$ absorbs energy.
**Reason (R):** The energy of the electron in a hydrogen atom increases as $n$ increases.
>> d
A galat: upar se neeche aane pe energy **nikalti** hai (photon). R sahi: $E_n = -13.6/n^2$ eV, $n$ badhe to $E$ badhti hai (kam negative).

=== L3 case 4 | Case: the Geiger–Marsden experiment
In 1911, Geiger and Marsden fired 5.5 MeV alpha particles at a gold foil about $2.1\times10^{-7}$ m thick, inside a vacuum chamber, and counted the flashes on a zinc sulphide screen at different angles. Most alpha particles went straight through; about 1 in 8000 was deflected by more than $90^\circ$. (Take $\dfrac{e^2}{4\pi\varepsilon_0} = 1.44$ MeV fm and $Z = 79$ for gold.)
(i) What does the fact that most alpha particles went straight through tell us?
(ii) What does the deflection of a few through more than $90^\circ$ tell us?
(iii) Find the distance of closest approach of these alpha particles to a gold nucleus.
(iv) Why was the experiment done in vacuum, with a very thin foil?
>> (iii) about 41 fm
(i) Atom ka zyadatar hissa khaali hai.
(ii) Saara positive charge aur lagbhag saara mass ek bahut chhoti jagah (nucleus) me hai, jahan force bahut tez hai.
(iii) $r_0 = \dfrac{2\times79\times1.44}{5.5} = 41$ fm $= 4.1\times10^{-14}$ m.
(iv) Vacuum: alpha hawa ke molecules se na takraayen. Patli foil: har alpha zyada se zyada ek hi baar scatter ho.

=== L3 case 4 | Case: the red glow of nebulae
Photographs of nebulae such as Orion often show a red glow. It comes from hydrogen atoms that are excited by starlight and then emit the $H_\alpha$ line of the Balmer series. Astronomers identify the elements in distant objects from such lines.
(i) Which transition gives the $H_\alpha$ line?
(ii) Find the energy (in eV) and the wavelength of an $H_\alpha$ photon.
(iii) Cold hydrogen gas in space absorbs mainly ultraviolet light. Why?
(iv) Hydrogen atoms in a sample are excited to the $n = 5$ level. How many different lines can the sample emit?
>> (ii) 1.89 eV, 656 nm (iv) 10
(i) $n = 3\to2$.
(ii) $\Delta E = 3.4 - 1.51 = 1.89$ eV; $\lambda = 1240/1.89 = 656$ nm (laal).
(iii) Thande atoms ground state ($n = 1$) me hote hain. Wahan se upar jaane ke liye 10.2 eV ya zyada chahiye: Lyman (UV) absorption.
(iv) $n(n-1)/2 = 5\times4/2 = 10$.

=== L3 mcq | Angle distribution
In the alpha-scattering experiment, the number of alpha particles scattered through an angle $\theta$:
(a) increases as $\theta$ increases
(b) is the same at all angles
(c) is maximum at $90^\circ$
(d) decreases sharply as $\theta$ increases
>> d
Bade angle ke liye bahut chhota $b$ chahiye, aur aise alpha bahut kam hote hain: ginti tezi se girti hai.

=== L3 mcq | Level after absorption
A hydrogen atom in its ground state absorbs a photon of energy 12.75 eV. The electron goes to the level:
(a) $n = 2$
(b) $n = 3$
(c) $n = 4$
(d) $n = 5$
>> c
$-13.6 + 12.75 = -0.85$ eV $= E_4$.

=== L3 mcq | Absorption at room temperature
At room temperature, hydrogen gas strongly absorbs only the lines of the:
(a) Balmer series
(b) Lyman series
(c) Paschen series
(d) Pfund series
>> b
Lagbhag saare atoms $n = 1$ me hain, to sirf $n = 1$ se upar wale jump (Lyman) hote hain.

=== L3 sa | Energy level diagram
Draw the energy level diagram of hydrogen for $n = 1$ to $4$ and show the transitions of the Lyman and Balmer series. Among the transitions shown, which gives the shortest wavelength and which the longest?
>> shortest $4\to1$ (about 97 nm), longest $3\to2$ (656 nm)
(1) Levels: $-13.6$, $-3.4$, $-1.51$, $-0.85$ eV (upar ke levels paas-paas).
(1) Lyman: $2, 3, 4\to1$; Balmer: $3, 4\to2$ (neeche ki taraf arrows).
(1) Shortest $\lambda$ = sabse bada jump $4\to1$ (12.75 eV, 97 nm); longest = sabse chhota jump $3\to2$ (1.89 eV, 656 nm).

=== L3 vsa | Hydrogen foil
The alpha-scattering experiment is repeated with a thin sheet of solid hydrogen instead of gold foil. What result do you expect? Why?
>> almost no large-angle scattering
Hydrogen ka nucleus (proton) alpha se lagbhag 4 guna halka hai aur uska charge bhi kam hai (1).
Halka target bhaari alpha ko bade angle pe nahi mod sakta, to lagbhag saare alpha chhote angle pe hi mudenge (1).

=== L3 vsa | Photon versus electron
An 11 eV electron can excite a hydrogen atom in its ground state, but an 11 eV photon cannot. Explain.
>>
Photon poora absorb hota hai, to uski energy bilkul kisi $E_n - E_1$ (10.2 eV, 12.09 eV, ...) ke barabar honi chahiye; 11 eV kisi se match nahi karti (1).
Electron takkar me sirf 10.2 eV de ke baaki 0.8 eV KE le ke aage nikal sakta hai (1).

=== L3 la 5 | Alpha scattering in full
(a) Describe the Geiger–Marsden alpha-scattering experiment and state its main observations. (b) What conclusions did Rutherford draw about the structure of the atom? (c) Derive the expression for the distance of closest approach of an alpha particle of kinetic energy $K$ to a nucleus of atomic number $Z$, and state how it changes if $K$ is doubled.
>> (c) $r_0 = \dfrac{2Ze^2}{4\pi\varepsilon_0K}$; it becomes half
(a) (2) 5.5 MeV alpha beam (lead block + slit) patli gold foil pe, vacuum me; ghoomne wali ZnS screen aur microscope se har angle pe flashes gine. Zyadatar alpha seedhe gaye; sirf 0.14% $1^\circ$ se zyada mude; lagbhag 8000 me 1, $90^\circ$ se zyada.
(b) (1) Atom zyadatar khaali hai; saara positive charge aur lagbhag saara mass ek chhote nucleus ($10^{-15}$ se $10^{-14}$ m) me hai; electrons bahar ghoomte hain.
(c) (2) Closest approach pe alpha ruk jaata hai: $K = \dfrac1{4\pi\varepsilon_0}\dfrac{(2e)(Ze)}{r_0}$, to $r_0 = \dfrac{2Ze^2}{4\pi\varepsilon_0K}$. $K$ double: $r_0$ aadha.

=== L4 mcq | Orbital periods
The ratio of the orbital periods of the electron in the first and second Bohr orbits of hydrogen is:
(a) $1 : 2$
(b) $1 : 4$
(c) $1 : 8$
(d) $8 : 1$
>> c
$T = \dfrac{2\pi r}v\propto\dfrac{n^2}{1/n} = n^3$: $1 : 8$.

=== L4 mcq | Helium ion
The ground state energy of the He$^+$ ion is:
(a) $-13.6$ eV
(b) $-27.2$ eV
(c) $-122.4$ eV
(d) $-54.4$ eV
>> d
$E = -13.6\,Z^2/n^2 = -13.6\times4 = -54.4$ eV.

=== L4 mcq | Proton versus alpha
A proton and an alpha particle with the same kinetic energy are fired head-on at the same nucleus. The ratio of their distances of closest approach, $r_p : r_\alpha$, is:
(a) $1 : 2$
(b) $2 : 1$
(c) $1 : 1$
(d) $1 : 4$
>> a
$r_0 = \dfrac{kq(Ze)}K\propto q$: proton ka charge alpha ka aadha, to $r_p : r_\alpha = 1 : 2$.

=== L4 num | Orbiting electron as a current
The electron in the ground state of hydrogen moves in a circle of radius $5.3\times10^{-11}$ m at $2.2\times10^6$ m/s. Find (a) its frequency of revolution, (b) the equivalent current, (c) the magnetic field it produces at the nucleus.
>> (a) $6.6\times10^{15}$ Hz (b) about 1.06 mA (c) about 12.5 T
(a) $f = \dfrac v{2\pi r} = \dfrac{2.2\times10^6}{2\pi\times5.3\times10^{-11}} = 6.6\times10^{15}$ Hz.
(b) $I = ef = 1.6\times10^{-19}\times6.6\times10^{15} = 1.06\times10^{-3}$ A.
(c) $B = \dfrac{\mu_0I}{2r} = \dfrac{4\pi\times10^{-7}\times1.06\times10^{-3}}{2\times5.3\times10^{-11}}\approx12.5$ T.

=== L4 num | Earth's quantum number
Assuming Bohr's quantisation applies to the Earth's motion around the Sun (orbit radius $1.5\times10^{11}$ m, speed $3\times10^4$ m/s, mass $6\times10^{24}$ kg), find the quantum number of its orbit. What does the answer suggest?
>> $2.6\times10^{74}$
$L = mvr = 6\times10^{24}\times3\times10^4\times1.5\times10^{11}$ $= 2.7\times10^{40}$ kg m²/s.
$n = \dfrac{2\pi L}h = \dfrac{2\pi\times2.7\times10^{40}}{6.63\times10^{-34}} = 2.6\times10^{74}$.
Itne bade $n$ pe levels itne paas hain ki energy continuous lagti hai: bade objects me quantisation dikhti nahi.

=== L4 num | Series limits
Find the longest and the shortest wavelengths of (a) the Lyman series, (b) the Balmer series of hydrogen. ($hc = 1240$ eV nm)
>> (a) 121.6 nm, 91.2 nm (b) 656 nm, 365 nm
(a) Longest: $2\to1$, $\Delta E = 10.2$ eV, $\lambda = 121.6$ nm. Shortest: $\infty\to1$, 13.6 eV, $\lambda = 91.2$ nm.
(b) Longest: $3\to2$, 1.89 eV, $\lambda = 656$ nm. Shortest: $\infty\to2$, 3.4 eV, $\lambda = 365$ nm.

=== L4 num | Doubly ionised lithium
For the Li$^{2+}$ ion ($Z = 3$), find (a) the energy needed to remove its electron from the ground state, (b) the wavelength of the photon emitted in the jump $n = 2\to1$.
>> (a) 122.4 eV (b) 13.5 nm
(a) $E_1 = -13.6\,Z^2 = -122.4$ eV, to 122.4 eV chahiye.
(b) $\Delta E = 122.4\left(1 - \dfrac14\right) = 91.8$ eV; $\lambda = 1240/91.8 = 13.5$ nm (far UV).

=== L4 la 5 | Radius, speed and a check
(a) Derive expressions for the radius and the speed of the electron in the $n$th orbit of hydrogen. (b) Show that the orbital period $T_n\propto n^3$. (c) Find the de Broglie wavelength of the electron in the first orbit ($v_1 = 2.18\times10^6$ m/s) and show that it equals the circumference $2\pi r_1$ ($r_1 = 0.53$ Å).
>> (c) about $3.3\times10^{-10}$ m in both cases
(a) (2) $\dfrac{mv^2}r = \dfrac{e^2}{4\pi\varepsilon_0r^2}$ aur $mvr = \dfrac{nh}{2\pi}$ se: $r_n = \dfrac{n^2h^2\varepsilon_0}{\pi me^2}$ aur $v_n = \dfrac{e^2}{2\varepsilon_0nh}$.
(b) (1) $T_n = \dfrac{2\pi r_n}{v_n}$; $r_n\propto n^2$ aur $v_n\propto1/n$, to $T_n\propto n^3$.
(c) (2) $\lambda_1 = \dfrac h{mv_1} = \dfrac{6.63\times10^{-34}}{9.1\times10^{-31}\times2.18\times10^6} = 3.34\times10^{-10}$ m.
$2\pi r_1 = 2\pi\times0.53\times10^{-10} = 3.33\times10^{-10}$ m: dono barabar ($n = 1$ ke liye $2\pi r = \lambda$).
`
});
}
