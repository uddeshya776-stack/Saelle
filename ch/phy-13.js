{
const F = PCM.F;
/* ---------- local helpers ---------- */
const tx = (x, y, html, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '">' + html + '</text>';
const link = (x1, y1, r1, x2, y2, r2, cls) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  return F.ar(x1 + ux * (r1 + 2), y1 + uy * (r1 + 2), x2 - ux * (r2 + 3), y2 - uy * (r2 + 3), cls || 'm');
};
const nuc = (x, y, parts) => parts.map(([dx, dy, t]) => F.c(x + dx, y + dy, 7, t === 'p' ? 'rf' : 'mf')).join('');
/* ---------- figures ---------- */
const figSizes = (() => {
  let s = tx(12, 24, 'R = R₀A<tspan dy="-6" font-size="0.72em">1/3</tspan>', 'ac', 'start');
  [[48, 4, '⁴He'], [156, 56, '⁵⁶Fe'], [330, 238, '²³⁸U']].forEach(([x, A, l]) => {
    const R = 1.2 * Math.cbrt(A);
    s += F.c(x, 100, R * 10, 'sh') + F.t(x, 198, l + ' (A = ' + A + ')', 'sm') + F.t(x, 214, 'R = ' + R.toFixed(1) + ' fm', 'sm');
  });
  s += nuc(48, 100, [[-5, -5, 'p'], [5, -5, 'n'], [-5, 5, 'n'], [5, 5, 'p']].map(([a, b, t]) => [a, b, t])).replace(/r="7"/g, 'r="4.5"');
  return F.svg(440, 222, s, 'Three nuclei drawn to scale: helium-4 of radius 1.9 fm, iron-56 of radius 4.6 fm and uranium-238 of radius 7.4 fm; the mass number grows 60 times but the radius only about 4 times');
})();
const figBE = (() => {
  const X = A => 50 + A * 1.55, Y = b => 232 - b * 22;
  let s = F.ar(50, 232, 432, 232, 'k') + F.ar(50, 232, 50, 20, 'k');
  [0, 60, 120, 180, 240].forEach(A => { s += F.ln(X(A), 232, X(A), 237, 'k') + F.t(X(A), 251, String(A), 'sm'); });
  [2, 4, 6, 8].forEach(b => { s += F.ln(45, Y(b), 50, Y(b), 'k') + F.t(41, Y(b) + 4, String(b), 'sm', 'end'); });
  const pts = [[2, 1.11], [3, 2.57], [6, 5.33], [7, 5.61], [9, 6.46], [11, 6.93], [14, 7.48], [19, 7.78], [20, 8.03], [24, 8.26], [28, 8.45], [32, 8.49], [40, 8.55], [56, 8.79], [62, 8.79], [84, 8.72], [107, 8.55], [120, 8.5], [140, 8.38], [165, 8.15], [197, 7.92], [208, 7.87], [238, 7.57]];
  s += F.p('M' + pts.map(([A, b]) => X(A).toFixed(1) + ',' + Y(b).toFixed(1)).join(' L'), 'a');
  [[4, 7.07], [56, 8.79], [238, 7.57]].forEach(([A, b]) => { s += F.c(X(A), Y(b), 3.8, 'rf'); });
  s += F.ln(X(4) + 3, Y(7.07) + 4, 82, 116, 'm') + F.t(84, 128, '⁴He: 7.1 (zyada stable)', 'sm', 'start');
  s += F.t(142, 26, '⁵⁶Fe: 8.8 MeV (peak, sabse stable)', 'sm', 'start') + F.t(418, 86, '²³⁸U: 7.6', 'sm', 'end');
  s += F.t(236, 70, 'beech me lagbhag 8 MeV', 'sm');
  s += F.ar(74, 178, 132, 178, 'r') + F.t(103, 170, 'fusion', 'sm') + F.ar(404, 122, 292, 122, 'r') + F.t(348, 114, 'fission', 'sm');
  s += F.t(56, 22, 'BE/A (MeV)', 'sm', 'start') + F.t(432, 268, 'mass number A', 'sm', 'end');
  return F.svg(440, 274, s, 'Binding energy per nucleon against mass number: rises steeply for light nuclei, peaks at about 8.8 MeV near iron-56, stays near 8 MeV in the middle and falls to about 7.6 MeV for uranium-238; fusion moves light nuclei and fission moves heavy nuclei towards the peak');
})();
const figForce = (() => {
  const X = r => 60 + r * 120, Y = U => 96 - U * 0.9;
  let s = F.ar(60, 222, 60, 16, 'k') + F.ar(60, 96, 432, 96, 'k');
  let d = '';
  for (let r = 0.516; r <= 3.01; r += 0.02) { const e = Math.exp(-3 * (r - 0.8)), U = 100 * ((1 - e) * (1 - e) - 1); d += (d ? ' L' : 'M') + X(r).toFixed(1) + ',' + Y(U).toFixed(1); }
  s += F.p(d, 'a');
  [1, 2, 3].forEach(r => { s += F.ln(X(r), 92, X(r), 100, 'k') + F.t(X(r), 86, String(r), 'sm'); });
  s += F.ln(X(0.8), 96, X(0.8), 186, 'm d') + F.t(X(0.8), 206, 'r₀ ≈ 0.8 fm (minimum)', 'sm');
  s += F.t(116, 146, 'repulsive', 'sm', 'end') + F.t(238, 150, 'attractive', 'sm', 'start');
  s += F.t(66, 20, 'U (potential energy)', 'sm', 'start') + F.t(432, 114, 'r (fm)', 'sm', 'end') + F.t(52, 100, '0', 'sm', 'end');
  return F.svg(440, 226, s, 'Potential energy of a pair of nucleons against their separation: a steep repulsive wall below about 0.8 fm, a deep minimum near 0.8 fm, and an attractive region that dies away within a few fermi');
})();
const figFission = (() => {
  let s = F.c(22, 100, 6, 'mf') + F.t(22, 86, 'n', 'sm') + F.ar(32, 100, 62, 100, 'k');
  s += F.c(100, 100, 34, 'sh') + F.t(100, 105, '²³⁵U', 'sm') + F.ar(138, 100, 166, 100, 'k');
  s += F.e(212, 100, 42, 28, 'sh') + F.t(212, 105, '²³⁶U*', 'sm') + F.t(212, 150, 'kaanpta, lamba hota', 'sm');
  s += F.ar(256, 88, 294, 68, 'k') + F.ar(256, 112, 296, 134, 'k');
  s += F.c(324, 54, 27, 'sh') + F.t(324, 59, '¹⁴⁴Ba', 'sm') + F.c(324, 152, 23, 'sh') + F.t(324, 157, '⁸⁹Kr', 'sm');
  [302, 318, 334].forEach(x => { s += F.c(x, 100, 5, 'mf'); }) ;
  s += F.ar(343, 100, 368, 100, 'k') + F.t(318, 120, '3 n', 'sm');
  s += F.t(438, 132, '+ ~200 MeV', 'ac', 'end');
  return F.svg(440, 184, s, 'Fission of uranium-235: a neutron is absorbed, the excited uranium-236 nucleus wobbles and splits into barium-144 and krypton-89, releasing three neutrons and about 200 MeV');
})();
const figChain = (() => {
  let s = F.c(14, 123, 5, 'mf') + link(14, 123, 5, 58, 123, 13) + F.c(58, 123, 13, 'sh');
  const c2 = [55, 123, 191], c3 = [];
  for (let k = 0; k < 9; k++) c3.push(32 + k * 22.75);
  c2.forEach((y, i) => {
    s += link(58, 123, 13, 170, y, 11) + F.c(170, y, 11, 'sh');
    for (let j = 0; j < 3; j++) { const y3 = c3[i * 3 + j]; s += link(170, y, 11, 290, y3, 8) + F.c(290, y3, 8, 'sh'); }
  });
  s += F.t(58, 14, '1 fission', 'ac') + F.t(170, 14, '3', 'ac') + F.t(290, 14, '9', 'ac');
  s += F.t(312, 118, '→ 27 → 81 ...', 'sm', 'start') + F.t(312, 136, '(control na ho to)', 'sm', 'start');
  return F.svg(440, 226, s, 'Chain reaction: one fission releases neutrons that cause three more fissions, which cause nine, and so on, growing very fast unless controlled');
})();
const figFusion = (() => {
  let s = nuc(40, 62, [[-7, 0, 'p'], [7, 0, 'n']]) + F.t(40, 98, '²H', 'sm') + F.t(40, 113, 'deuterium', 'sm');
  s += F.t(78, 67, '+', 'ac') + nuc(118, 62, [[-7, -5, 'p'], [7, -5, 'n'], [0, 7, 'n']]) + F.t(118, 98, '³H', 'sm') + F.t(118, 113, 'tritium', 'sm');
  s += F.ar(152, 62, 196, 62, 'k');
  s += nuc(236, 62, [[-7, -7, 'p'], [7, -7, 'n'], [-7, 7, 'n'], [7, 7, 'p']]) + F.t(236, 98, '⁴He', 'sm');
  s += F.t(274, 67, '+', 'ac') + F.c(302, 62, 7, 'mf') + F.ar(312, 62, 334, 62, 'm') + F.t(302, 98, 'n', 'sm');
  s += F.t(436, 67, '+ 17.6 MeV', 'ac', 'end');
  s += F.c(150, 134, 5, 'rf') + F.t(160, 138, 'proton', 'sm', 'start') + F.c(232, 134, 5, 'mf') + F.t(242, 138, 'neutron', 'sm', 'start');
  return F.svg(440, 146, s, 'Fusion of deuterium and tritium into helium-4 and a neutron, releasing 17.6 MeV; red circles are protons and grey circles are neutrons');
})();

PCM.add({
id: 'phy-13',
figs: { sizes: figSizes, be: figBE, force: figForce, fission: figFission, chain: figChain, fusion: figFusion },
intro: R`
Nuclei chhota aur seedha chapter hai. Unit VII + VIII (Dual Nature + Atoms + Nuclei) ke 12 marks me se aam taur pe **3-4 marks** yahan se aate hain. Binding energy ke numericals aur BE/A ka graph sabse zaroori hain.

## Board me kya aata hai
- Nucleus ka size $R = R_0A^{1/3}$ aur density sabki same kyun.
- **Mass defect aur binding energy** ke numericals (1 u = 931.5 MeV).
- **BE per nucleon vs A graph** aur usse fission, fusion samjhaana (3 marks).
- Nuclear force ki properties aur potential energy graph.
- Fission aur fusion: reactions, energy, fark.

## Is saal syllabus me nahi
Radioactivity: alpha, beta, gamma decay, half-life aur decay law. Inke sawal nahi aayenge.

## Pehle se aana chahiye
- Ch 12: nucleus chhota, bhaari aur positive hai.
- 1 MeV $= 1.6\times10^{-13}$ J; Avogadro number $6.02\times10^{23}$.

*> Sabse kaam ka number: **1 u = 931.5 MeV**. Mass defect u me nikaalo aur 931.5 se guna karo: binding energy MeV me.
`,
les: [
{ id: 'basics', lv: 0, t: 'Nucleus: bilkul zero se', md: R`
## Nucleus kya hai
Atom ke beech ka chhota, bhaari hissa. Atom ka 99.9% se zyada mass yahin hai, par size atom ka sirf $10^{-4}$ se $10^{-5}$ guna.

## Andar do tarah ke particles (nucleons)
- **Proton:** charge $+e$.
- **Neutron:** koi charge nahi; mass proton se thoda sa zyada.

## Naam likhne ka tareeka
$^A_Z\text{X}$: $Z$ = **atomic number** (protons), $A$ = **mass number** (protons + neutrons), neutrons $N = A - Z$.
- $^{16}_8\text{O}$: 8 protons, 8 neutrons.
- $^{235}_{92}\text{U}$: 92 protons, 143 neutrons.

## Units
- Size: **fermi** (fm), $1\text{ fm} = 10^{-15}$ m.
- Mass: **atomic mass unit** (u). Energy: **MeV**.

## Sabse bada sawal
Protons positive hain aur itne paas hain ki ek doosre ko bahut zor se dhakelte hain. Phir nucleus tikta kaise hai? Jawab: ek bahut tez **nuclear force**. Aur nucleus bante waqt thoda sa **mass gayab** hota hai jo energy ban jaata hai. Yahi sooraj aur nuclear power ki energy ka raaz hai.

?> $^{56}_{26}\text{Fe}$ me kitne protons aur neutrons? || 26 protons aur $56 - 26 = 30$ neutrons.
` },
{ id: 'composition', lv: 1, t: 'Nucleus ke andar: protons, neutrons aur isotopes', md: R`
## Atomic mass unit (u)
1 u = ek $^{12}$C atom ke mass ka 1/12 hissa $= 1.66\times10^{-27}$ kg.

| Particle | Mass (u) |
|---|---|
| Proton | 1.00727 |
| Neutron | 1.00866 |
| Electron | 0.00055 |
| Hydrogen atom | 1.00783 |

## Isotopes, isobars, isotones
| Naam | Kya same | Example |
|---|---|---|
| Isotopes | $Z$ (protons) | $^1_1\text{H}$, $^2_1\text{H}$, $^3_1\text{H}$ |
| Isobars | $A$ | $^3_1\text{H}$ aur $^3_2\text{He}$ |
| Isotones | $N$ (neutrons) | $^{198}_{80}\text{Hg}$ aur $^{197}_{79}\text{Au}$ (118 neutrons) |

Isotopes ki chemistry same hoti hai (electrons same), sirf mass alag.

## Average atomic mass
Element me isotopes mile hote hain, to periodic table wala mass unka weighted average hai.
**NCERT:** chlorine me 75.4% $^{35}$Cl (34.98 u) aur 24.6% $^{37}$Cl (36.98 u):
$$m = 0.754\times34.98 + 0.246\times36.98$$
$$m = 35.47\text{ u}$$

## Neutron ki khoj
1932 me Chadwick ne beryllium pe alpha maar ke ek neutral aur bhaari radiation dekha: **neutron**. Free neutron unstable hai (lagbhag 1000 s me proton, electron aur antineutrino me badal jaata hai), par nucleus ke andar stable rehta hai.

!> Mass number $A$ ek ginti hai (koi unit nahi). Atomic mass u me hota hai aur decimal wala number hai: $^{16}$O ka $A = 16$, par mass 15.995 u.

?> $^{40}_{18}\text{Ar}$ aur $^{40}_{20}\text{Ca}$ kya hain? || Isobars: $A$ same (40), $Z$ alag.
` },
{ id: 'size', lv: 1, t: 'Nucleus ka size aur density', md: R`
## Size ka formula
Scattering experiments se pata chala:
$$R = R_0A^{1/3},\qquad R_0 = 1.2\text{ fm}$$
[[fig:sizes|Teen nuclei apne size ke hisaab se: A 60 guna, par R sirf 4 guna]]
## Density sabki same
Volume $V = \dfrac43\pi R^3 = \dfrac43\pi R_0^3A$, yaani $V\propto A$. Mass lagbhag $Am_u$ ($m_u$ = 1 u). To
$$\rho = \frac{Am_u}{\frac43\pi R_0^3A} = \frac{3m_u}{4\pi R_0^3}$$
Isme $A$ hai hi nahi: **har nucleus ki density lagbhag same**, lagbhag $2.3\times10^{17}$ kg/m³. Paani ($10^3$ kg/m³) se $10^{14}$ guna zyada!

## Example (NCERT)
Iron, $A = 56$, mass 55.85 u:
- $R = 1.2\times56^{1/3} = 4.59$ fm.
- $\rho = \dfrac{55.85\times1.66\times10^{-27}}{\frac43\pi(4.59\times10^{-15})^3} = 2.3\times10^{17}$ kg/m³.

=> Neutron stars poore ke poore lagbhag is density pe hote hain: unka ek chammach bhar hissa lagbhag 100 crore tonne ka!

## Ratio wale sawal
$\dfrac{R_1}{R_2} = \left(\dfrac{A_1}{A_2}\right)^{1/3}$. Jaise $^{27}$Al ($R = 3.6$ fm) se $^{125}$Te: $R = 3.6\times\left(\dfrac{125}{27}\right)^{1/3} = 3.6\times\dfrac53 = 6$ fm.

!> Density ka ratio poochha jaaye to jawab hamesha **1 : 1**. Mass number ka koi asar nahi.

?> Kis nucleus ka radius $^8$Be ka double hoga? || $R\propto A^{1/3}$: $A = 8\times2^3 = 64$.
` },
{ id: 'massenergy', lv: 1, t: 'Mass-energy: E = mc²', md: R`
## Einstein ka relation
$$E = mc^2$$
Mass bhi energy ka ek roop hai. Thoda sa mass bahut saari energy ke barabar hai, kyunki $c^2 = 9\times10^{16}$ m²/s².

**NCERT:** 1 g ka energy equivalent $= 10^{-3}\times9\times10^{16} = 9\times10^{13}$ J. Ye lagbhag 2.5 crore unit (kWh) bijli hai.

## 1 u kitni energy
$$E = 1.6605\times10^{-27}\times(2.998\times10^8)^2$$
$$E = 1.4924\times10^{-10}\text{ J} = 931.5\text{ MeV}$$
=> **1 u = 931.5 MeV**. Ye conversion har numerical me lagega.

## Mass-energy conservation
Nuclear reaction me sirf mass conserve nahi hota; **mass + energy** milke conserve hote hain. Reaction ke baad mass kam ho to wo kami energy ban ke nikalti hai:
$$Q = (m_{\text{pehle}} - m_{\text{baad}})c^2$$
$Q > 0$ matlab energy nikalti hai.

> Chemical reactions me bhi mass thoda badalta hai, par itna kam ($\sim10^{-10}$ hissa) ki naap nahi sakte. Nuclear reactions me ye badlav lakhon guna zyada hota hai.

?> 1 mg mass poora energy ban jaaye to kitni energy? || $E = 10^{-6}\times9\times10^{16} = 9\times10^{10}$ J.
` },
{ id: 'binding', lv: 2, t: 'Mass defect aur binding energy', md: R`
## Mass defect
Nucleus ka mass uske saare protons aur neutrons ke alag-alag mass ke jod se **kam** hota hai. Ye kami **mass defect** hai:
$$\Delta m = [Zm_p + (A - Z)m_n] - M$$

## Binding energy
Nucleus banate waqt $\Delta m$ energy ban ke nikal jaata hai. Ulta, nucleus ko poora todne (saare nucleons alag karne) ke liye utni hi energy deni padegi:
$$E_b = \Delta m\,c^2 = \Delta m\text{ (u)}\times931.5\text{ MeV}$$

## Example 1: oxygen-16 (NCERT)
8 protons, 8 neutrons; nucleus ka mass 15.99053 u.
$$\Delta m = 8(1.00727) + 8(1.00866) - 15.99053$$
$$\Delta m = 0.13691\text{ u}$$
$E_b = 0.13691\times931.5 = 127.5$ MeV. **Per nucleon:** $127.5/16 = 7.97$ MeV.

## Atomic mass diya ho to
Tables me aksar **atom** ka mass hota hai (electrons ke saath). Tab proton ki jagah **hydrogen atom** ka mass (1.007825 u) lo; electrons apne aap cancel ho jaate hain:
$$\Delta m = Zm_H + (A - Z)m_n - M_{\text{atom}}$$

## Example 2: deuteron
$\Delta m = 1.007825 + 1.008665 - 2.014102 = 0.002388$ u, to $E_b = 2.22$ MeV. Deuteron todne ke liye kam se kam 2.22 MeV ka gamma photon chahiye.

## BE per nucleon
$E_b/A$ = har nucleon ko bandhe rakhne wali average energy. **Jitna zyada BE/A, utna stable nucleus.**

!> Mass defect hamesha positive hota hai: "alag nucleons ka mass $-$ nucleus ka mass". Masses ko 5-6 decimal tak likho, jaldi round mat karo.

?> $^{56}$Fe ke liye $\Delta m = 0.528$ u. $E_b$ aur BE/A? || $E_b = 0.528\times931.5 = 492$ MeV; BE/A $= 492/56 = 8.79$ MeV.
` },
{ id: 'curve', lv: 2, t: 'BE per nucleon ka graph', md: R`
[[fig:be|Binding energy per nucleon vs mass number]]
## Graph ki khaas baatein
1. Halke nuclei ($A < 30$) me BE/A tezi se badhta hai. $^4$He (7.1 MeV) apne aas-paas walon se kaafi upar: bahut stable.
2. $30 < A < 170$ me lagbhag **constant, ~8 MeV**.
3. **Peak** lagbhag $A = 56$ pe ($^{56}$Fe, 8.8 MeV): sabse stable nuclei.
4. Bhaari nuclei me dheere-dheere ghatta hai: $^{238}$U pe ~7.6 MeV.

## Ye graph kya batata hai
- **Beech me constant BE/A:** nuclear force **short range** hai. Har nucleon sirf apne paas ke kuch nucleons ko kheenchta hai (**saturation**). Agar har nucleon sabko kheenchta, to BE/A $A$ ke saath badhta hi rehta.
- **Fission:** bhaari nucleus ($A\approx240$, 7.6 MeV) toot ke do beech wale ($A\approx120$, 8.5 MeV) banaye, to har nucleon ~0.9 MeV zyada bandh jaata hai: energy nikalti hai.
- **Fusion:** halke nuclei jud ke bhaari bane (jaise $^2$H ke 1.1 MeV se $^4$He ke 7.1 MeV tak): bahut energy nikalti hai.

=> Energy tab nikalti hai jab products ka BE/A zyada ho. Dono taraf se **Fe ki taraf** jaana fayde ka sauda hai.

*> Graph banao to axes (A aur BE/A in MeV), peak (~8.8 MeV, $A\approx56$), aur fission, fusion wale hisse zaroor dikhao.

?> Fission me energy kyun nikalti hai, graph se ek line me? || Bhaari nucleus ka BE/A (~7.6 MeV) tukdon ke BE/A (~8.5 MeV) se kam hai; tukde zyada kas ke bandhe hain, to farq energy ban ke nikalta hai.
` },
{ id: 'force', lv: 1, t: 'Nuclear force', md: R`
## Kyun chahiye
Nucleus me protons $10^{-15}$ m ki doori pe hain: Coulomb repulsion bahut tez. Gravity to bahut hi kamzor hai. Phir bhi nucleus tikta hai, to ek aur force honi chahiye: **nuclear (strong) force**.

[[fig:force|Do nucleons ki potential energy vs unki doori]]
## Properties
1. **Sabse tez:** Coulomb force se bhi kahin zyada tez, gravity se to bahut hi zyada.
2. **Short range:** sirf kuch fermi tak. Thoda door jaate hi khatam. Isi se saturation aur constant BE/A.
3. **Charge independent:** p-p, n-n aur n-p ke beech lagbhag barabar.
4. **Attraction aur repulsion:** ~0.8 fm se zyada doori pe attractive, usse kam pe bahut repulsive. Isliye nucleons ek doosre me ghus nahi jaate.
5. Gravity ya Coulomb jaisa koi simple formula nahi hai.

| | Gravity | Coulomb | Nuclear |
|---|---|---|---|
| Kitni tez | sabse kamzor | beech me | sabse tez |
| Range | infinite | infinite | kuch fm |
| Kin pe | mass wale sab | charged particles | nucleons |

!> Potential energy graph me minimum ($r_0\approx0.8$ fm) pe force zero hai. $r < r_0$: repulsion; $r > r_0$: attraction.

?> Nuclear force charge independent hai, iska matlab? || Do protons, do neutrons, ya ek proton aur ek neutron: teeno pairs ke beech nuclear force lagbhag barabar hai.
` },
{ id: 'fission', lv: 2, t: 'Nuclear fission aur chain reaction', md: R`
## Kya hota hai
Bhaari nucleus ko slow neutron maaro to wo do lagbhag barabar tukdon me toot jaata hai, saath me 2-3 neutron aur bahut energy (1938, Hahn aur Strassmann).
[[fig:fission|Uranium-235 ka fission]]
$$^1_0\text{n} + {}^{235}_{92}\text{U}\to{}^{236}_{92}\text{U}^*$$
$$^{236}_{92}\text{U}^*\to{}^{144}_{56}\text{Ba} + {}^{89}_{36}\text{Kr} + 3\,{}^1_0\text{n}$$
Ye aur tareekon se bhi tootta hai, jaise $^{140}_{54}\text{Xe} + {}^{94}_{38}\text{Sr} + 2\,{}^1_0\text{n}$. Har baar $Z$ aur $A$ dono ka jod barabar rehta hai.

## Kitni energy
BE/A: uranium ka ~7.6 MeV, tukdon ka ~8.5 MeV. Har nucleon ~0.9 MeV zyada bandha:
$$E\approx235\times0.9\approx200\text{ MeV per fission}$$
**1 kg $^{235}$U:** nuclei $= \dfrac{1000}{235}\times6.02\times10^{23} = 2.56\times10^{24}$. Energy $= 2.56\times10^{24}\times200$ MeV $\approx8\times10^{13}$ J. 1 kg koyla jalane se sirf ~$3\times10^7$ J milta hai: lagbhag **30 lakh guna** kam.

## Chain reaction
[[fig:chain|Chain reaction: har fission se naye neutron, unse aur fission]]
Har fission se 2-3 neutron nikalte hain. Ye aur uranium nuclei ko tod sakte hain, unse aur neutron... fissions ki ginti tezi se badhti hai: **chain reaction**.
- **Uncontrolled:** pal bhar me bahut energy: atom bomb.
- **Controlled:** har fission ke baad average **ek** neutron hi agla fission kare: nuclear reactor. **Moderator** (heavy water, graphite) tez neutrons ko slow karta hai; **control rods** (cadmium, boron) faltu neutrons absorb karte hain.

> Bharat ke nuclear power plants (jaise Tarapur, Kudankulam) isi controlled fission se bijli banate hain. Reactor ki details board me nahi poochi jaati, par idea samajhna zaroori hai.

!> Fission ke liye neutron hi kyun? Neutron neutral hai, to nucleus ki Coulomb repulsion use nahi rokti.

?> Fission ki energy zyadatar kis roop me milti hai? || Tukdon (aur neutrons) ki kinetic energy ke roop me, jo aas-paas ke material ko garam karti hai.
` },
{ id: 'fusion', lv: 2, t: 'Nuclear fusion: taaron ki energy', md: R`
## Kya hota hai
Do halke nuclei jud ke ek bhaari nucleus banaate hain, aur energy nikalti hai (product ka BE/A zyada hai).
[[fig:fusion|Deuterium aur tritium ka fusion]]
## Kuch reactions
- $^1_1\text{H} + {}^1_1\text{H}\to{}^2_1\text{H} + e^+ + \nu + 0.42\text{ MeV}$
- $^2_1\text{H} + {}^2_1\text{H}\to{}^3_2\text{He} + n + 3.27\text{ MeV}$
- $^2_1\text{H} + {}^2_1\text{H}\to{}^3_1\text{H} + {}^1_1\text{H} + 4.03\text{ MeV}$
- $^2_1\text{H} + {}^3_1\text{H}\to{}^4_2\text{He} + n + 17.6\text{ MeV}$

## Itni garmi kyun chahiye
Dono nuclei positive hain; judne ke liye unhe Coulomb repulsion ki deewar paar karni padti hai. Do deuterons (radius ~2 fm) bas chhoo jaayen, tab repulsion energy:
$$U = \frac{ke^2}{4\text{ fm}} = \frac{1.44\text{ MeV fm}}{4\text{ fm}} = 0.36\text{ MeV}$$
Itni KE ke liye bahut zyada temperature (crore kelvin me) chahiye. Isliye ise **thermonuclear fusion** kehte hain.

## Sooraj ki energy
Sooraj ke core me (~$1.5\times10^7$ K) hydrogen helium me badalta hai (**proton-proton cycle**):
$$4\,{}^1_1\text{H} + 2e^-\to{}^4_2\text{He} + 2\nu + 6\gamma$$
Har cycle me 26.7 MeV nikalta hai. Sooraj har second lagbhag 42 lakh tonne mass energy me badalta hai.

## Dharti pe fusion
Itna garam plasma kisi bartan me nahi rakh sakte; use magnetic field se pakad ke rakhne ki koshish (tokamak, jaise ITER) chal rahi hai. Bijli ke liye controlled fusion abhi tayyar nahi hai.

| | Fission | Fusion |
|---|---|---|
| Kya hota hai | bhaari nucleus tootta | halke nuclei judte |
| Example | $^{235}$U + n | $^2$H + $^3$H |
| Energy per nucleon | ~0.85 MeV | ~3.5 MeV (D-T) |
| Shart | slow neutron | bahut zyada temperature |
| Kachra | radioactive tukde | lagbhag saaf (helium) |
| Kahan | reactor, atom bomb | taare, hydrogen bomb |

?> Fusion ko thermonuclear kyun kehte hain? || Coulomb repulsion paar karne ke liye nuclei ko bahut KE chahiye, jo sirf bahut zyada temperature (crore kelvin) pe milti hai.
` },
{ id: 'competency', lv: 3, t: 'Competency: data, graph aur reasoning', md: R`
## BE/A values padhna
$^2$H 1.11, $^4$He 7.07, $^{16}$O 7.98, $^{56}$Fe 8.79, $^{238}$U 7.57 (sab MeV me).
- Sabse stable: $^{56}$Fe (sabse zyada BE/A).
- $^4$He ka BE/A apne aas-paas walon se bahut zyada: isliye alpha particle itna stable hai.

## Energy ka hisaab BE se
Reaction me nikli energy = (products ki total BE) $-$ (reactants ki total BE).

**Example:** $A = 240$ (BE/A 7.6 MeV) wala nucleus do $A = 120$ (8.5 MeV) me toote:
$$Q = 2\times120\times8.5 - 240\times7.6$$
$$Q = 2040 - 1824 = 216\text{ MeV}$$

## Fusion vs fission, per kg
D-T fusion: 17.6 MeV har 5 nucleons pe, yaani ~3.5 MeV per nucleon. Uranium fission: 200 MeV har 236 nucleons pe, yaani ~0.85 MeV per nucleon. Same mass ke fuel se fusion lagbhag **4 guna** zyada energy deta hai.

## Roz ki zindagi aur samaaj
- Nuclear power: koyle ki tarah dhuaan aur \ce{CO2} nahi, par radioactive kachra sambhal ke rakhna padta hai.
- Sooraj ki roshni aur garmi, aur isliye dharti pe zindagi, sab fusion se.

*> Case-based sawal me aksar BE/A ki table ya graph hota hai. Pehle dekho process kaunsa hai (fission ya fusion), phir "products ki BE $-$ reactants ki BE" lagao.

?> Do deuterons (1.11 MeV per nucleon) jud ke $^4$He (7.07 MeV per nucleon) banein to kitni energy? || $Q = 4\times7.07 - 2\times(2\times1.11) = 28.28 - 4.44 = 23.8$ MeV.
` },
{ id: 'max', lv: 4, t: 'Max level: Q-value aur bade numericals', md: R`
## 1. Q-value masses se
$Q = (\text{reactants ka mass} - \text{products ka mass})\times931.5$ MeV.
**D-T:** $^2$H 2.014102 u, $^3$H 3.016049 u, $^4$He 4.002603 u, n 1.008665 u.
$$\Delta m = 5.030151 - 5.011268 = 0.018883\text{ u}$$
$Q = 0.018883\times931.5 = 17.6$ MeV.

## 2. Ek coin ke saare nucleons alag karna (NCERT)
3 g ka coin, poora $^{63}_{29}$Cu (62.92960 u):
- Ek atom: $\Delta m = 29(1.007825) + 34(1.008665) - 62.92960 = 0.591935$ u, to $E_b = 551.4$ MeV.
- Atoms $= \dfrac3{62.93}\times6.02\times10^{23} = 2.87\times10^{22}$.
- Total $= 1.58\times10^{25}$ MeV $= 2.5\times10^{12}$ J.

## 3. Deuterium se bulb (NCERT)
2 kg deuterium, reaction $^2$H + $^2$H → $^3$He + n + 3.27 MeV.
- Deuterons $= \dfrac{2000}2\times6.02\times10^{23} = 6.02\times10^{26}$; har reaction me do, to reactions $= 3.01\times10^{26}$.
- Energy $= 3.01\times10^{26}\times3.27\times1.6\times10^{-13} = 1.6\times10^{14}$ J.
- 100 W bulb: $1.6\times10^{12}$ s, yaani lagbhag **50,000 saal**!

## 4. Bijli ke liye kitna uranium (NCERT)
20,000 MW bijli, efficiency 25%: heat power $8\times10^{10}$ W.
- Ek saal: $8\times10^{10}\times3.15\times10^7 = 2.5\times10^{18}$ J.
- Fissions $= \dfrac{2.5\times10^{18}}{200\times1.6\times10^{-13}} = 7.9\times10^{28}$.
- Mass $= \dfrac{7.9\times10^{28}}{6.02\times10^{23}}\times235$ g $\approx3\times10^4$ kg har saal.

## 5. Stability: total BE nahi, BE/A
$^{238}$U ka total BE 1802 MeV, $^{56}$Fe ka sirf 492 MeV. Phir bhi Fe zyada stable, kyunki uska BE/A (8.79) U ke (7.57) se zyada hai.

*> Mass ke numbers decimal ke baad 5-6 digits tak likho. Mass defect ek chhota sa farq hai; jaldi round kiya to jawab bigad jaata hai.

?> $^{27}$Al ka radius 3.6 fm hai. $^{64}$Cu ka? || $R = 3.6\times(64/27)^{1/3} = 3.6\times\dfrac43 = 4.8$ fm.
` }
],
fs: R`
## Nucleus
- $^A_Z\text{X}$: $Z$ protons, $N = A - Z$ neutrons
- 1 u $= 1.66\times10^{-27}$ kg $= 931.5$ MeV; 1 fm $= 10^{-15}$ m
- $m_p = 1.00727$ u, $m_n = 1.00866$ u, $m_H = 1.00783$ u
- Isotopes: same $Z$; isobars: same $A$; isotones: same $N$

## Size
- $R = R_0A^{1/3}$, $R_0 = 1.2$ fm
- $\rho = \dfrac{3m_u}{4\pi R_0^3}\approx2.3\times10^{17}$ kg/m³ (sabki same)

## Mass-energy
- $E = mc^2$; $Q = (m_{\text{pehle}} - m_{\text{baad}})c^2$
- $\Delta m = Zm_p + (A - Z)m_n - M$
- $E_b = \Delta m\times931.5$ MeV; BE/A $= E_b/A$

## BE/A graph
- Peak ~8.8 MeV at $A\approx56$ (Fe); ~8 MeV for $30 < A < 170$; U ~7.6 MeV
- Fission (bhaari) aur fusion (halke): dono me BE/A badhta hai, energy nikalti hai

## Nuclear force
- Sabse tez, short range (kuch fm), charge independent
- $r < 0.8$ fm repulsive, $r > 0.8$ fm attractive

## Fission aur fusion
- $^{235}$U + n: ~200 MeV per fission; chain reaction
- $^2$H + $^3$H → $^4$He + n + 17.6 MeV; sooraj: 4 H → He + 26.7 MeV
`,
qs: R`
=== L1 mcq | Neutrons in uranium
The number of neutrons in a $^{235}_{92}\text{U}$ nucleus is:
(a) 92
(b) 235
(c) 143
(d) 327
>> c
$N = A - Z = 235 - 92 = 143$.

=== L1 mcq | Size and mass number
The radius $R$ of a nucleus of mass number $A$ varies as:
(a) $A^{1/3}$
(b) $A$
(c) $A^2$
(d) $A^{2/3}$
>> a
$R = R_0A^{1/3}$ with $R_0 = 1.2$ fm.

=== L1 mcq | Isotopes
Nuclei with the same number of protons but different numbers of neutrons are called:
(a) isobars
(b) isotopes
(c) isotones
(d) isomers
>> b
Isotopes: same $Z$, alag $N$ (isliye alag $A$).

=== L1 mcq | Energy of 1 u
The energy equivalent of 1 atomic mass unit is about:
(a) 9.315 MeV
(b) 931.5 keV
(c) 1.6 MeV
(d) 931.5 MeV
>> d
$1\text{ u}\times c^2 = 1.49\times10^{-10}$ J $= 931.5$ MeV.

=== L1 mcq | Nuclear density
The density of nuclear matter:
(a) increases with mass number
(b) decreases with mass number
(c) is nearly the same for all nuclei
(d) is about equal to that of water
>> c
$\rho = \dfrac{3m_u}{4\pi R_0^3}$: $A$ pe depend nahi; lagbhag $2.3\times10^{17}$ kg/m³.

=== L1 mcq | Most stable nucleus
Which of these nuclei has the highest binding energy per nucleon?
(a) $^4\text{He}$
(b) $^{238}\text{U}$
(c) $^{16}\text{O}$
(d) $^{56}\text{Fe}$
>> d
BE/A ka peak $A\approx56$ pe (8.8 MeV).

=== L1 mcq | Nature of nuclear force
The nuclear force is:
(a) long range and weak
(b) short range and very strong
(c) long range and very strong
(d) short range and weak
>> b
Sabse tez force, par sirf kuch fermi tak.

=== L1 mcq | Energy of the Sun
The Sun's energy comes mainly from:
(a) fission of uranium
(b) fusion of hydrogen into helium
(c) chemical burning of hydrogen
(d) radioactive decay
>> b
Core me proton-proton cycle: 4 H se ek He aur 26.7 MeV.

=== L1 vsa | Isotopes and isobars
Define isotopes and isobars, with one example of each.
>>
Isotopes: same $Z$, alag $A$; jaise $^{35}_{17}\text{Cl}$ aur $^{37}_{17}\text{Cl}$ (1).
Isobars: same $A$, alag $Z$; jaise $^3_1\text{H}$ aur $^3_2\text{He}$ (1).

=== L1 vsa | Why density is constant
Using $R = R_0A^{1/3}$, show that the density of nuclear matter does not depend on the mass number.
>>
Mass $\approx Am_u$ aur volume $= \dfrac43\pi R_0^3A$ (1).
$\rho = \dfrac{Am_u}{\frac43\pi R_0^3A} = \dfrac{3m_u}{4\pi R_0^3}$: isme $A$ nahi, to density sab nuclei ki same (1).

=== L1 vsa | Mass defect and binding energy
Define mass defect and binding energy of a nucleus. How are they related?
>> $E_b = \Delta m\,c^2$
Mass defect: alag-alag nucleons ke mass ke jod aur nucleus ke mass ka farq, $\Delta m = Zm_p + (A - Z)m_n - M$ (1).
Binding energy: nucleus ko saare nucleons me todne ki energy, $E_b = \Delta m\,c^2$ (1).

=== L1 vsa | Energy in one gram
Calculate the energy equivalent of 1 g of matter.
>> $9\times10^{13}$ J
$E = mc^2 = 10^{-3}\times(3\times10^8)^2$ (1)
$= 9\times10^{13}$ J (1).

=== L1 sa | Properties of nuclear force
State three properties of the nuclear force. Sketch the potential energy of a pair of nucleons against their separation and mark the attractive and repulsive regions.
>>
(1) Bahut tez (Coulomb se kahin zyada); short range (kuch fm).
(1) Charge independent (p-p, n-n, n-p barabar); saturation dikhata hai.
(1) Graph: $r_0\approx0.8$ fm pe minimum; $r < r_0$ repulsive (curve tezi se upar), $r > r_0$ attractive, kuch fm ke baad lagbhag zero.

=== L2 vsa | Lithium's atomic mass
Lithium has two stable isotopes: $^6$Li (6.01512 u, 7.5%) and $^7$Li (7.01600 u, 92.5%). Find the atomic mass of lithium.
>> 6.941 u
$m = 0.075\times6.01512 + 0.925\times7.01600$ (1)
$= 0.451 + 6.490 = 6.941$ u (1).

=== L2 num | Boron's isotopes
Boron has two stable isotopes, $^{10}$B (10.01294 u) and $^{11}$B (11.00931 u). Its atomic mass is 10.811 u. Find the abundance of each isotope.
>> $^{10}$B 19.9%, $^{11}$B 80.1%
Maan lo $^{10}$B ka fraction $x$ hai.
$10.01294x + 11.00931(1 - x) = 10.811$
$x = \dfrac{11.00931 - 10.811}{11.00931 - 10.01294} = \dfrac{0.19831}{0.99637} = 0.199$
Yaani $^{10}$B 19.9% aur $^{11}$B 80.1%.

=== L2 num | Binding energy of nitrogen
Find the binding energy of $^{14}_7\text{N}$. Given: $m(^{14}\text{N}) = 14.00307$ u, $m_H = 1.00783$ u, $m_n = 1.00867$ u, 1 u $= 931.5$ MeV.
>> 104.7 MeV
$\Delta m = 7(1.00783) + 7(1.00867) - 14.00307$
$= 7.05481 + 7.06069 - 14.00307 = 0.11243$ u.
$E_b = 0.11243\times931.5 = 104.7$ MeV (BE/A $= 7.48$ MeV).

=== L2 num | Iron versus bismuth
Find the binding energy per nucleon of $^{56}_{26}\text{Fe}$ (55.934939 u) and $^{209}_{83}\text{Bi}$ (208.980388 u). Which is more stable? ($m_H = 1.007825$ u, $m_n = 1.008665$ u)
>> Fe 8.79 MeV, Bi 7.85 MeV; Fe is more stable
Fe: $\Delta m = 26(1.007825) + 30(1.008665) - 55.934939 = 0.528461$ u; $E_b = 492.3$ MeV; BE/A $= 8.79$ MeV.
Bi: $\Delta m = 83(1.007825) + 126(1.008665) - 208.980388 = 1.760877$ u; $E_b = 1640.3$ MeV; BE/A $= 7.85$ MeV.
Fe ka BE/A zyada hai: Fe zyada stable.

=== L2 num | Density of an iron nucleus
The mass of an iron nucleus ($A = 56$) is 55.85 u. Find its nuclear density. ($R_0 = 1.2$ fm, 1 u $= 1.66\times10^{-27}$ kg)
>> $2.3\times10^{17}$ kg/m³
$R = 1.2\times56^{1/3} = 4.59$ fm.
$V = \dfrac43\pi R^3 = 4.05\times10^{-43}$ m³; $m = 55.85\times1.66\times10^{-27} = 9.27\times10^{-26}$ kg.
$\rho = m/V = 2.3\times10^{17}$ kg/m³.

=== L2 num | Fission energy from the curve
A nucleus of mass number 240 (binding energy per nucleon 7.6 MeV) splits into two nuclei of mass number 120 each (8.5 MeV per nucleon). Find the energy released.
>> about 216 MeV
BE pehle $= 240\times7.6 = 1824$ MeV.
BE baad $= 2\times120\times8.5 = 2040$ MeV.
Energy $= 2040 - 1824 = 216$ MeV.

=== L2 num | One kilogram of uranium
About 200 MeV is released per fission of $^{235}$U. Find the energy released by the complete fission of 1 kg of $^{235}$U.
>> about $8.2\times10^{13}$ J
Nuclei $= \dfrac{1000}{235}\times6.02\times10^{23} = 2.56\times10^{24}$.
Energy $= 2.56\times10^{24}\times200 = 5.1\times10^{26}$ MeV.
$= 5.1\times10^{26}\times1.6\times10^{-13} = 8.2\times10^{13}$ J.

=== L2 vsa | 1 u in MeV
Show that 1 u is equivalent to about 931.5 MeV. (1 u $= 1.6605\times10^{-27}$ kg)
>>
$E = mc^2 = 1.6605\times10^{-27}\times(2.998\times10^8)^2 = 1.4924\times10^{-10}$ J (1).
$\dfrac{1.4924\times10^{-10}}{1.602\times10^{-13}} = 931.5$ MeV (1).

=== L2 mcq | Radius of tellurium
The radius of $^{27}$Al is 3.6 fm. The radius of $^{125}$Te is about:
(a) 6.0 fm
(b) 4.8 fm
(c) 10 fm
(d) 16.7 fm
>> a
$R\propto A^{1/3}$: $3.6\times(125/27)^{1/3} = 3.6\times5/3 = 6$ fm.

=== L2 mcq | Missing fission product
In the reaction $^1_0\text{n} + {}^{235}_{92}\text{U}\to{}^{141}_{56}\text{Ba} + X + 3\,{}^1_0\text{n}$, the nucleus $X$ is:
(a) $^{91}_{36}\text{Kr}$
(b) $^{92}_{38}\text{Sr}$
(c) $^{94}_{36}\text{Kr}$
(d) $^{92}_{36}\text{Kr}$
>> d
Charge: $92 = 56 + Z$, to $Z = 36$ (Kr). Mass: $236 = 141 + A + 3$, to $A = 92$.

=== L2 mcq | Energy from a mass defect
The mass defect of a nucleus is 0.1 u. Its binding energy is about:
(a) 9.315 MeV
(b) 931.5 MeV
(c) 93.15 MeV
(d) 0.9315 MeV
>> c
$0.1\times931.5 = 93.15$ MeV.

=== L2 mcq | D-T fusion energy
The energy released in the fusion reaction $^2_1\text{H} + {}^3_1\text{H}\to{}^4_2\text{He} + n$ is about:
(a) 3.27 MeV
(b) 200 MeV
(c) 26.7 MeV
(d) 17.6 MeV
>> d
D-T fusion: har reaction me 17.6 MeV.

=== L2 sa | The BE/A curve
Draw the graph of binding energy per nucleon against mass number. Using it, explain why energy is released in (i) fission of heavy nuclei, (ii) fusion of light nuclei.
>>
(1) Graph: halke nuclei me tezi se badhta; peak ~8.8 MeV at $A\approx56$; beech me ~8 MeV; $A = 238$ pe ~7.6 MeV.
(1) Fission: bhaari nucleus (BE/A ~7.6 MeV) ke tukde (~8.5 MeV) zyada kas ke bandhe hain; total BE badhti hai aur farq energy ban ke nikalta hai.
(1) Fusion: halke nuclei (jaise $^2$H, 1.1 MeV) jud ke zyada BE/A wala nucleus ($^4$He, 7.1 MeV) banaate hain: energy nikalti hai.

=== L2 sa | Fission versus fusion
Distinguish between nuclear fission and nuclear fusion (three points), and give one example reaction of each.
>>
(1) Fission me bhaari nucleus tootta hai; fusion me halke nuclei judte hain.
(1) Fission slow neutron se ho jaata hai; fusion ke liye bahut zyada temperature chahiye. Per nucleon energy fusion me zyada (D-T ~3.5 MeV, fission ~0.85 MeV).
(1) $^1_0\text{n} + {}^{235}_{92}\text{U}\to{}^{144}_{56}\text{Ba} + {}^{89}_{36}\text{Kr} + 3\,{}^1_0\text{n}$; $^2_1\text{H} + {}^3_1\text{H}\to{}^4_2\text{He} + n + 17.6$ MeV.

=== L2 la 5 | Binding energy and the curve
(a) Define mass defect and binding energy. (b) Draw the curve of binding energy per nucleon against mass number and state two conclusions from it. (c) Find the binding energy and the binding energy per nucleon of $^4_2\text{He}$ (4.002603 u). ($m_H = 1.007825$ u, $m_n = 1.008665$ u)
>> (c) 28.3 MeV, 7.07 MeV per nucleon
(a) (1) $\Delta m = Zm_p + (A - Z)m_n - M$; $E_b = \Delta m\,c^2$ = nucleus todne ki energy.
(b) (2) Curve (peak ~8.8 MeV at $A\approx56$). Conclusions: beech me BE/A lagbhag constant, to nuclear force short range hai (saturation); bhaari nuclei ka fission aur halke nuclei ka fusion energy dete hain.
(c) (2) $\Delta m = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377$ u. $E_b = 0.030377\times931.5 = 28.3$ MeV; BE/A $= 7.07$ MeV.

=== L3 ar | Same density
**Assertion (A):** The density of nuclear matter is nearly the same for all nuclei.
**Reason (R):** The volume of a nucleus is proportional to its mass number.
>> a
$V\propto R^3\propto A$ aur mass bhi $\propto A$: density me $A$ cancel ho jaata hai. R hi wajah hai.

=== L3 ar | Energy in fission
**Assertion (A):** Energy is released when a heavy nucleus undergoes fission.
**Reason (R):** The fragments have a greater binding energy per nucleon than the heavy nucleus.
>> a
Tukde zyada kas ke bandhe hain; BE badhne ka farq energy ban ke nikalta hai.

=== L3 ar | Hot fusion
**Assertion (A):** Nuclear fusion needs a very high temperature.
**Reason (R):** Nuclei must overcome their Coulomb repulsion to come within the range of the nuclear force.
>> a
Repulsion ki deewar paar karne ke liye bahut KE chahiye, jo bahut zyada temperature se milti hai.

=== L3 ar | Neutron as projectile
**Assertion (A):** Neutrons are used to cause the fission of $^{235}$U.
**Reason (R):** A neutron has nearly the same mass as a proton.
>> b
Dono sahi. Par neutron isliye use hota hai kyunki wo neutral hai (Coulomb repulsion nahi), mass ki wajah se nahi.

=== L3 ar | Flat middle of the curve
**Assertion (A):** The binding energy per nucleon is nearly constant for $30 < A < 170$.
**Reason (R):** The nuclear force is nearly charge independent.
>> b
Dono sahi. Constant BE/A ki wajah nuclear force ka short range hona (saturation) hai, charge independence nahi.

=== L3 ar | Lighter than its parts
**Assertion (A):** The mass of a nucleus is less than the sum of the masses of its nucleons.
**Reason (R):** Mass is never converted into energy in nuclear processes.
>> c
A sahi (mass defect). R galat: nucleus bante waqt yahi mass binding energy ban ke nikalta hai.

=== L3 ar | Iron's stability
**Assertion (A):** $^{56}$Fe is one of the most stable nuclei.
**Reason (R):** $^{56}$Fe has the largest total binding energy of all nuclei.
>> c
A sahi. R galat: Fe ka **BE per nucleon** sabse zyada hai; total BE to bhaari nuclei (jaise $^{238}$U, 1802 MeV) ka zyada hai.

=== L3 ar | Isobars
**Assertion (A):** Isobars have the same number of protons.
**Reason (R):** Isobars have the same mass number.
>> d
A galat: isobars me $Z$ alag hota hai. R sahi.

=== L3 case 4 | Case: inside a nuclear power plant
In a nuclear power plant, $^{235}$U nuclei split when they absorb slow neutrons, for example $^1_0\text{n} + {}^{235}_{92}\text{U}\to{}^{144}_{56}\text{Ba} + {}^{89}_{36}\text{Kr} + 3\,{}^1_0\text{n}$, releasing about 200 MeV per fission. A moderator slows the neutrons down and control rods absorb some of them, so that the chain reaction stays steady.
(i) Why are neutrons, and not protons, used to cause fission?
(ii) How can one fission lead to a chain reaction?
(iii) Find the energy released by the fission of 1 g of $^{235}$U.
(iv) What would happen if the control rods were pulled out?
>> (iii) about $8.2\times10^{10}$ J
(i) Neutron neutral hai: nucleus ki Coulomb repulsion use nahi rokti.
(ii) Har fission se 2-3 neutron nikalte hain, jo aur nuclei ko tod sakte hain.
(iii) Nuclei $= \dfrac1{235}\times6.02\times10^{23} = 2.56\times10^{21}$; energy $= 2.56\times10^{21}\times200\times1.6\times10^{-13} = 8.2\times10^{10}$ J.
(iv) Neutrons ki ginti badhti jaayegi aur fissions tezi se badhenge: reaction uncontrolled ho jaayega (khatarnak garmi).

=== L3 case 4 | Case: reading binding energies
Binding energy per nucleon (in MeV) of some nuclei: $^2$H 1.11, $^4$He 7.07, $^{56}$Fe 8.79, $^{119}$Sn 8.50, $^{238}$U 7.57.
(i) Which of these is the most stable nucleus?
(ii) Find the energy released when two $^2$H nuclei fuse to form $^4$He.
(iii) Find the energy released if $^{238}$U splits into two equal nuclei with BE/A 8.50 MeV.
(iv) Why can't nuclei near $A = 56$ give energy by fission or fusion?
>> (ii) 23.8 MeV (iii) about 221 MeV
(i) $^{56}$Fe (sabse zyada BE/A).
(ii) $4\times7.07 - 2\times(2\times1.11) = 28.28 - 4.44 = 23.8$ MeV.
(iii) $2\times119\times8.50 - 238\times7.57 = 2023 - 1801.7\approx221$ MeV.
(iv) Unka BE/A pehle se peak pe hai; todne ya jodne se BE/A ghatega, to energy milne ki jagah deni padegi.

=== L3 mcq | Flat region
On the binding energy per nucleon curve, the value is nearly constant (about 8 MeV) for:
(a) $A < 20$
(b) $30 < A < 170$
(c) $A > 220$
(d) all values of $A$
>> b
Beech wale nuclei: short range force ki saturation.

=== L3 mcq | Fusion versus fission per kilogram
Per kilogram of fuel, D-T fusion releases about how much energy compared with uranium fission?
(a) much less
(b) about the same
(c) about 4 times more
(d) about 1000 times more
>> c
Fusion: $17.6/5\approx3.5$ MeV per nucleon; fission: $200/236\approx0.85$ MeV per nucleon. Ratio lagbhag 4.

=== L3 mcq | Very close nucleons
The potential energy of two nucleons is minimum at a separation of about 0.8 fm. For separations smaller than this, the nuclear force between them is:
(a) repulsive
(b) attractive
(c) zero
(d) gravitational
>> a
$r < r_0$ pe force bahut repulsive hai: nucleons ek doosre me ghus nahi paate.

=== L3 sa | Why iron is not a fuel
Using the binding energy curve, explain why both fission of heavy nuclei and fusion of light nuclei release energy, but nuclei near iron cannot be used as nuclear fuel.
>>
(1) Energy tab nikalti hai jab products ka BE/A reactants se zyada ho.
(1) Bhaari nuclei (~7.6 MeV) ke tootne pe aur halke nuclei (1 se 7 MeV) ke judne pe, dono ka BE/A Fe ki taraf (peak 8.8 MeV) badhta hai.
(1) Fe ke paas BE/A pehle se peak pe hai; todo ya jodo, BE/A ghatega, to energy milne ki jagah deni padegi.

=== L3 vsa | Barrier for two deuterons
Two deuterons, each of radius about 2.0 fm, collide head-on. Find the height of the Coulomb barrier, that is, their potential energy when they just touch. ($\dfrac{e^2}{4\pi\varepsilon_0} = 1.44$ MeV fm)
>> 0.36 MeV (360 keV)
Chhoone pe centres ki doori $2 + 2 = 4$ fm (1).
$U = \dfrac{1.44}4 = 0.36$ MeV $= 360$ keV (1).

=== L3 vsa | Neutron for fission
Why is a neutron the best projectile for causing nuclear fission? Why should it be slow for $^{235}$U?
>>
Neutron neutral hai, to nucleus ki Coulomb repulsion use nahi rokti (1).
Slow neutron nucleus ke paas zyada der rehta hai, to $^{235}$U use absorb kar leta hai aur fission ke chance badhte hain (1).

=== L3 la 5 | Fission and chain reaction
(a) What is nuclear fission? Write one fission reaction of $^{235}$U. (b) Using binding energies per nucleon of 7.6 MeV for $^{235}$U and about 8.5 MeV for the fragments, estimate the energy released per fission. (c) Explain the chain reaction and how it is controlled in a reactor. (d) Find the energy from the fission of 1 kg of $^{235}$U.
>> (b) about 200 MeV (d) about $8\times10^{13}$ J
(a) (1) Bhaari nucleus slow neutron se toot ke do beech wale nuclei, 2-3 neutron aur energy deta hai: $^1_0\text{n} + {}^{235}_{92}\text{U}\to{}^{144}_{56}\text{Ba} + {}^{89}_{36}\text{Kr} + 3\,{}^1_0\text{n}$.
(b) (1) Har nucleon ~0.9 MeV zyada bandha: $235\times0.9\approx200$ MeV.
(c) (2) Nikle neutron aur fission karte hain: chain reaction. Reactor me moderator (heavy water, graphite) neutrons ko slow karta hai, aur control rods (cadmium, boron) faltu neutron absorb karke har fission se average ek hi naya fission hone dete hain.
(d) (1) $\dfrac{1000}{235}\times6.02\times10^{23}\times200\times1.6\times10^{-13}\approx8.2\times10^{13}$ J.

=== L4 mcq | Total or per nucleon
The total binding energy of $^{238}$U is about 1802 MeV and that of $^{56}$Fe is about 492 MeV. Which statement is correct?
(a) U is more stable because its total binding energy is larger
(b) Fe is more stable because its binding energy per nucleon is larger
(c) both are equally stable
(d) their stabilities cannot be compared
>> b
Fe: $492/56 = 8.79$ MeV; U: $1802/238 = 7.57$ MeV. Stability BE/A se tay hoti hai.

=== L4 mcq | Ratio of radii
The ratio of the radii of the nuclei $^{27}_{13}\text{Al}$ and $^{64}_{29}\text{Cu}$ is:
(a) $3 : 4$
(b) $27 : 64$
(c) $9 : 16$
(d) $4 : 3$
>> a
$(27/64)^{1/3} = 3/4$.

=== L4 mcq | Energy from hydrogen fusion
When hydrogen fuses into helium in the Sun, about 0.7% of the mass is converted into energy. The energy released per kilogram of hydrogen is about:
(a) $3\times10^7$ J
(b) $9\times10^{16}$ J
(c) $6.3\times10^{11}$ J
(d) $6.3\times10^{14}$ J
>> d
$E = 0.007\times1\times(3\times10^8)^2 = 6.3\times10^{14}$ J.

=== L4 num | Pulling a coin apart
A 3.0 g coin is made entirely of $^{63}_{29}\text{Cu}$ atoms (62.92960 u each). Find the energy needed to separate all its protons and neutrons. ($m_H = 1.007825$ u, $m_n = 1.008665$ u)
>> about $1.58\times10^{25}$ MeV, $2.5\times10^{12}$ J
Ek atom: $\Delta m = 29(1.007825) + 34(1.008665) - 62.92960 = 0.591935$ u; $E_b = 551.4$ MeV.
Atoms $= \dfrac3{62.93}\times6.02\times10^{23} = 2.87\times10^{22}$.
Total $= 2.87\times10^{22}\times551.4 = 1.58\times10^{25}$ MeV $= 2.5\times10^{12}$ J.

=== L4 num | A lamp powered by deuterium
How long can a 100 W lamp be kept glowing by the fusion of 2.0 kg of deuterium? Take the reaction $^2_1\text{H} + {}^2_1\text{H}\to{}^3_2\text{He} + n + 3.27$ MeV.
>> about $5\times10^4$ years
Deuterons $= \dfrac{2000}2\times6.02\times10^{23} = 6.02\times10^{26}$; har reaction me 2, to reactions $= 3.01\times10^{26}$.
Energy $= 3.01\times10^{26}\times3.27\times1.6\times10^{-13} = 1.6\times10^{14}$ J.
Time $= \dfrac{1.6\times10^{14}}{100} = 1.6\times10^{12}$ s $\approx5\times10^4$ saal.

=== L4 num | Uranium for a power target
A country wants 20,000 MW of electric power from nuclear plants that turn 25% of their heat into electricity. About 200 MeV is released per fission of $^{235}$U. How much $^{235}$U is needed per year?
>> about $3\times10^4$ kg
Heat power $= \dfrac{2\times10^{10}}{0.25} = 8\times10^{10}$ W; ek saal me $8\times10^{10}\times3.15\times10^7 = 2.5\times10^{18}$ J.
Fissions $= \dfrac{2.5\times10^{18}}{200\times1.6\times10^{-13}} = 7.9\times10^{28}$.
Mass $= \dfrac{7.9\times10^{28}}{6.02\times10^{23}}\times235$ g $\approx3.1\times10^4$ kg.

=== L4 num | Q value of D-T fusion
Find the energy released in $^2_1\text{H} + {}^3_1\text{H}\to{}^4_2\text{He} + {}^1_0\text{n}$. Masses: $^2$H 2.014102 u, $^3$H 3.016049 u, $^4$He 4.002603 u, n 1.008665 u.
>> 17.6 MeV
Pehle: $2.014102 + 3.016049 = 5.030151$ u. Baad: $4.002603 + 1.008665 = 5.011268$ u.
$\Delta m = 0.018883$ u; $Q = 0.018883\times931.5 = 17.6$ MeV.

=== L4 la 5 | Size, density and stability
(a) Using $R = R_0A^{1/3}$, show that nuclear density is independent of $A$ and estimate it ($R_0 = 1.2$ fm, $m_u = 1.66\times10^{-27}$ kg). (b) Two nuclei have mass numbers in the ratio $1 : 8$. Find the ratio of their radii and of their densities. (c) Find the binding energy per nucleon of $^{16}_8\text{O}$ (15.99491 u) and compare its stability with $^4$He (7.07 MeV per nucleon). ($m_H = 1.007825$ u, $m_n = 1.008665$ u)
>> (a) about $2.3\times10^{17}$ kg/m³ (b) $1 : 2$ and $1 : 1$ (c) 7.98 MeV; oxygen is more stable
(a) (2) $\rho = \dfrac{Am_u}{\frac43\pi R_0^3A} = \dfrac{3m_u}{4\pi R_0^3} = \dfrac{3\times1.66\times10^{-27}}{4\pi(1.2\times10^{-15})^3} = 2.3\times10^{17}$ kg/m³.
(b) (1) $R\propto A^{1/3}$: $1 : 2$. Density same: $1 : 1$.
(c) (2) $\Delta m = 8(1.007825) + 8(1.008665) - 15.99491 = 0.13701$ u; $E_b = 127.6$ MeV; BE/A $= 7.98$ MeV $> 7.07$ MeV: $^{16}$O zyada stable.
`
});
}
