{
const F = PCM.F;
/* ---------- local helpers ---------- */
const tx = (x, y, html, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + (cls || '') + '" text-anchor="' + (anchor || 'middle') + '">' + html + '</text>';
const sb = (m, s, r) => m + '<tspan dy="3.5" font-size="0.75em">' + s + '</tspan>' + (r ? '<tspan dy="-3.5">' + r + '</tspan>' : '');
const fillp = (d, col) => '<path d="' + d + '" style="fill:' + col + ';stroke:none"/>';
const WAT = 'color-mix(in srgb,#2f6fde 14%,transparent)';
const SOL = 'color-mix(in srgb,var(--c) 15%,transparent)';
const axes = (x0, y0, x1, y1) => F.ar(x0, y0, x1, y0, 'k') + F.ar(x0, y0, x0, y1, 'k');
const dblv = (x, y1, y2, cls) => { const m = (y1 + y2) / 2; return F.ar(x, m, x, y1 + (y1 < y2 ? 1 : -1), cls || 'k') + F.ar(x, m, x, y2 + (y2 < y1 ? 1 : -1), cls || 'k'); };
const plot = (f, xa, xb, step) => { let d = ''; for (let x = xa; x <= xb + 0.01; x += step) d += (d ? ' L' : 'M') + x.toFixed(1) + ',' + f(x).toFixed(1); return d; };
/* ---------- figures ---------- */
const figRate = (() => {
  const yR = x => 200 - 150 * Math.exp(-(x - 60) / 130);
  let s = axes(60, 200, 424, 24) + F.p(plot(yR, 60, 410, 5), 'a');
  const xa = 80, xb = 150, ya = yR(xa), yb = yR(xb);
  s += F.ln(xa, ya, xb, ya, 'm d') + F.ln(xb, ya, xb, yb, 'm d') + F.ln(xa, ya, xb, yb, 'b') + F.dot(xa, ya) + F.dot(xb, yb);
  s += F.t(115, ya - 6, 'Δt', 'sm') + F.t(156, (ya + yb) / 2 + 4, 'Δ[R]', 'sm', 'start');
  s += F.t(172, 70, 'average rate = −Δ[R]/Δt', 'sm', 'start');
  const x0 = 250, y0 = yR(x0), m = 150 / 130 * Math.exp(-(x0 - 60) / 130);
  s += F.ln(x0 - 70, y0 - 70 * m, x0 + 80, y0 + 80 * m, 'r') + F.dot(x0, y0);
  s += F.t(230, 122, 'instantaneous rate = −d[R]/dt', 'sm', 'start') + F.t(230, 138, '(tangent ka slope)', 'sm', 'start');
  s += F.t(54, 54, '[R]₀', 'sm', 'end') + F.t(68, 30, '[R]', '', 'start') + F.t(424, 218, 't', 'it', 'end');
  return F.svg(440, 224, s, 'Reactant concentration falling with time: a chord between two times gives the average rate, and the tangent at one instant gives the instantaneous rate');
})();
const figZero = (() => {
  let s = axes(70, 190, 420, 24) + F.ln(70, 50, 330, 190, 'a') + F.dot(70, 50);
  s += F.ln(70, 120, 200, 120, 'm d') + F.ln(200, 120, 200, 190, 'm d') + F.dot(200, 120);
  s += F.ln(250, 146.9, 290, 146.9, 'm') + F.ln(290, 146.9, 290, 168.5, 'm') + F.t(298, 162, 'slope = −k', 'sm', 'start');
  s += F.t(62, 54, '[R]₀', 'sm', 'end') + F.t(62, 124, '[R]₀/2', 'sm', 'end') + F.t(200, 206, 't½', 'sm') + F.t(330, 206, '[R]₀/k', 'sm');
  s += F.t(78, 30, '[R]', '', 'start') + F.t(420, 206, 't', 'it', 'end');
  return F.svg(440, 214, s, 'Zero order reaction: concentration against time is a straight line starting at the initial concentration with slope minus k; the reactant is used up at time initial concentration divided by k');
})();
const figFirst = (() => {
  let s = axes(50, 180, 212, 24) + axes(262, 180, 424, 24);
  s += F.ln(50, 60, 196, 160, 'a') + F.dot(50, 60) + F.t(44, 64, 'ln[R]₀', 'sm', 'end') + F.t(118, 96, 'slope = −k', 'sm', 'start');
  s += F.t(58, 32, 'ln[R]', '', 'start') + F.t(212, 198, 't', 'it', 'end');
  s += F.ln(262, 180, 410, 72, 'a') + F.dot(262, 180) + F.t(276, 84, 'slope = k/2.303', 'sm', 'start');
  s += F.t(270, 32, 'log([R]₀/[R])', '', 'start') + F.t(424, 198, 't', 'it', 'end');
  s += F.t(131, 214, '(a)', 'sm') + F.t(343, 214, '(b)', 'sm');
  return F.svg(440, 220, s, 'First order reaction: (a) natural log of concentration against time is a falling straight line with slope minus k; (b) log of initial over present concentration against time is a rising straight line through the origin with slope k over 2.303');
})();
const figHalf = (() => {
  const yR = x => 200 - 160 * Math.pow(2, -(x - 60) / 80);
  let s = axes(60, 200, 424, 24) + F.p(plot(yR, 60, 410, 5), 'a') + F.dot(60, 40) + F.t(54, 44, '[R]₀', 'sm', 'end');
  [[140, 120, '[R]₀/2', 't½'], [220, 160, '[R]₀/4', '2t½'], [300, 180, '[R]₀/8', '3t½']].forEach(([x, y, a, b]) => {
    s += F.ln(60, y, x, y, 'm d') + F.ln(x, y, x, 200, 'm d') + F.dot(x, y) + F.t(54, y + 4, a, 'sm', 'end') + F.t(x, 216, b, 'sm');
  });
  s += F.t(250, 90, 'har t½ me aadha', 'ac', 'start') + F.t(68, 30, '[R]', '', 'start') + F.t(424, 216, 't', 'it', 'end');
  return F.svg(440, 224, s, 'First order decay: the concentration halves after every equal interval of one half-life, to one half, one quarter and one eighth');
})();
const profile = cat => {
  let s = axes(30, 214, 432, 14) + F.t(38, 24, 'energy', 'sm', 'start') + F.t(432, 230, 'reaction coordinate', 'sm', 'end');
  s += F.ln(150, 150, 428, 150, 'm d') + F.ln(410, 180, 428, 180, 'm d') + F.ln(60, 56, 240, 56, 'm d');
  s += F.p('M56,150 H150 C190,150 205,56 240,56 C275,56 290,180 330,180 H410', 'a');
  s += dblv(72, 150, 56) + tx(66, 107, sb('E', 'a'), '', 'end');
  s += F.ar(420, 150, 420, 179, 'k') + F.t(414, 172, 'ΔH', 'sm', 'end');
  s += F.t(240, 46, 'activated complex', 'sm') + F.t(100, 168, 'reactants', 'sm') + F.t(370, 198, 'products', 'sm');
  if (cat) {
    s += F.p('M150,150 C190,150 210,106 240,106 C270,106 290,180 330,180', 'b d');
    s += F.ln(112, 106, 240, 106, 'm d') + dblv(118, 150, 106, 'b') + tx(124, 136, sb('E', 'a', '′'), '', 'start');
    s += F.ln(300, 24, 322, 24, 'a') + F.t(328, 28, 'bina catalyst', 'sm', 'start') + F.ln(300, 40, 322, 40, 'b d') + F.t(328, 44, 'catalyst ke saath', 'sm', 'start');
  }
  return F.svg(440, 236, s, cat
    ? 'Energy profile with and without a catalyst: the catalysed path has a lower peak, so a smaller activation energy, while the reactant and product energies and so the enthalpy change stay the same'
    : 'Energy profile of an exothermic reaction: the reactants climb to the activated complex at the peak, a climb equal to the activation energy, and then fall to products lying lower by the enthalpy change');
};
const figMaxwell = (() => {
  const f = (E, T) => 1.1284 * Math.pow(T, -1.5) * Math.sqrt(E) * Math.exp(-E / T);
  const X = E => 50 + 60 * E, Y = v => 200 - 330 * v;
  const path = T => { let d = ''; for (let E = 0; E <= 6.001; E += 0.05) d += (d ? ' L' : 'M') + X(E).toFixed(1) + ',' + Y(f(E, T)).toFixed(1); return d; };
  const tail = T => { let d = 'M' + X(3.2) + ',200'; for (let E = 3.2; E <= 6.001; E += 0.05) d += ' L' + X(E).toFixed(1) + ',' + Y(f(E, T)).toFixed(1); return d + ' L' + X(6) + ',200 Z'; };
  let s = fillp(tail(1.6), WAT) + fillp(tail(1), SOL) + axes(50, 200, 424, 24) + F.p(path(1), 'a') + F.p(path(1.6), 'b');
  s += F.ln(X(3.2), 200, X(3.2), 72, 'k d') + tx(X(3.2), 64, sb('E', 'a'), '');
  s += F.ln(300, 24, 322, 24, 'a') + F.t(328, 28, 'T', 'sm', 'start') + F.ln(300, 40, 322, 40, 'b') + F.t(328, 44, 'T + 10', 'sm', 'start');
  s += F.ln(290, 126, 268, 176, 'm') + tx(282, 120, 'E ≥ ' + sb('E', 'a', ' wale molecules'), 'sm', 'start');
  s += F.t(58, 24, 'molecules ka hissa', 'sm', 'start') + F.t(424, 216, 'kinetic energy', 'sm', 'end');
  return F.svg(440, 222, s, 'Distribution of kinetic energies of molecules at T and at T plus 10: the hotter curve is flatter and shifted right, so the shaded area beyond the activation energy, the molecules that can react, is roughly doubled');
})();
const figArr = (() => {
  let s = axes(60, 190, 420, 24) + F.ln(60, 50, 380, 170, 'a') + F.dot(60, 50);
  [110, 170, 230, 290, 350].forEach(x => { s += F.c(x, 50 + (x - 60) * 0.375, 4, 'k bgf'); });
  s += F.ln(180, 95, 260, 95, 'm') + F.ln(260, 95, 260, 125, 'm') + tx(268, 114, 'slope = −' + sb('E', 'a', '/R'), 'sm', 'start');
  s += F.t(54, 54, 'ln A', 'sm', 'end') + F.t(68, 32, 'ln k', '', 'start') + F.t(420, 206, '1/T', 'it', 'end');
  return F.svg(440, 212, s, 'Arrhenius plot: natural log of the rate constant against one over temperature is a falling straight line with slope minus activation energy over R and intercept natural log of A');
})();
const figColl = (() => {
  const atom = (x, y, r, lab, cls) => F.c(x, y, r, cls) + F.t(x, y + 5, lab, 'sm');
  let s = F.t(14, 24, '(a) sahi orientation: OH⁻ Br ki ulti taraf se', 'sm', 'start');
  s += atom(44, 64, 17, 'OH⁻', 'k bgf') + F.ar(64, 64, 100, 64, 'b') + atom(124, 64, 19, 'CH₃', 'k bgf') + F.ln(143, 64, 158, 64, 'k') + atom(180, 64, 22, 'Br', 'sh');
  s += F.ar(214, 64, 254, 64, 'k') + F.t(266, 69, 'CH₃OH + Br⁻', 'ac', 'start');
  s += F.t(14, 118, '(b) galat orientation: OH⁻ Br ki taraf se', 'sm', 'start');
  s += atom(56, 158, 19, 'CH₃', 'k bgf') + F.ln(75, 158, 90, 158, 'k') + atom(112, 158, 22, 'Br', 'sh') + F.ar(176, 158, 140, 158, 'b') + atom(196, 158, 17, 'OH⁻', 'k bgf');
  s += F.ar(222, 158, 254, 158, 'k') + F.t(266, 163, 'koi reaction nahi', '', 'start');
  return F.svg(440, 190, s, 'Orientation in collisions: hydroxide hitting the carbon of methyl bromide from the side opposite bromine gives methanol and bromide; hitting from the bromine side gives no reaction');
})();

PCM.add({
id: 'chem-03',
figs: { rateconc: figRate, zero: figZero, first: figFirst, halflife: figHalf, energy: profile(false), maxwell: figMaxwell, arrhenius: figArr, catalyst: profile(true), collision: figColl },
intro: R`
Chemical Kinetics (Unit 3) ke **7 marks** hain. Ye chapter batata hai reaction **kitni tezi se** hota hai, aur use tez ya dheema kaise kar sakte hain.

## Board me kya aata hai
- Rate law, order, molecularity aur $k$ ki units (MCQ aur A-R me bahut).
- First order ke numericals: $k$, $t_{1/2}$, kitna bacha (3 marks, lagbhag har saal).
- Arrhenius equation: $E_a$ ya naye temperature pe $k$ (3 marks).
- Graphs: [R] vs t, ln[R] vs t, energy profile, energy distribution curve.

## Syllabus (2026-27)
Integrated rate equations sirf **zero aur first order** ki. Collision theory sirf **concept** ke level pe, koi maths nahi.

## Pehle se aana chahiye
- Log: $\log2 = 0.301$, $\log3 = 0.477$, $\log5 = 0.699$, $\log7 = 0.845$, aur $\ln x = 2.303\log x$.
- Graph me slope aur intercept ($y = mx + c$).

*> Is chapter me do numbers baar-baar aayenge: **2.303** (ln se log) aur **0.693** ($= 2.303\times\log2$). Inhe pakka yaad rakho.
`,
les: [
{ id: 'basics', lv: 0, t: 'Reaction ki speed: bilkul zero se', md: R`
## Kuch reactions tez, kuch dheeme
- **Bahut tez:** $\ce{AgNO3}$ aur NaCl milao, turant safed $\ce{AgCl}$ ka precipitate. Ionic reactions aksar itne hi tez hote hain.
- **Bahut dheeme:** lohe pe jung, ya diamond ka graphite banna (itna dheema ki dikhta hi nahi).
- **Beech wale:** cheeni (sucrose) ka glucose aur fructose banna, ester ka hydrolysis. Inki speed naap sakte hain.

**Chemical kinetics** padhti hai: reaction kitni tezi se hota hai (rate), rate kin cheezon se badalta hai, aur reaction kin steps me hota hai (mechanism).

> Thermodynamics batata hai reaction **hoga ya nahi** ($\Delta G < 0$). Kinetics batata hai **kitni der me** hoga. Diamond ka graphite banna thermodynamically feasible hai, phir bhi hota hua nahi dikhta: bahut hi dheema hai.

## Rate ka matlab
Gaadi ki speed = doori / time. Reaction ki speed = **concentration me badlav / time**.
- Reactant ki concentration time ke saath **ghatti** hai.
- Product ki concentration **badhti** hai.
- Rate hamesha positive likhte hain, isliye reactant wale term me minus sign lagta hai.

## Units
Concentration mol L$^{-1}$ me aur time second me, to rate ka unit **mol L$^{-1}$ s$^{-1}$**. Gases ke liye partial pressure use karte hain: atm s$^{-1}$.

=> Rate = concentration / time, isliye unit hamesha "concentration per time": mol L$^{-1}$ s$^{-1}$, mol L$^{-1}$ min$^{-1}$ ya atm s$^{-1}$.

?> Reactant ki concentration 10 s me 0.5 M se 0.4 M ho gayi. Average rate? || $(0.5 - 0.4)/10 = 0.01$ mol L$^{-1}$ s$^{-1}$.
` },
{ id: 'rate', lv: 1, t: 'Rate: average aur instantaneous', md: R`
## Average rate
Reaction $\ce{R -> P}$ me, time $\Delta t$ ke dauraan:
$$r_{av} = -\frac{\Delta[R]}{\Delta t} = \frac{\Delta[P]}{\Delta t}$$
$[R]$ matlab R ki molar concentration.

**NCERT example (butyl chloride ka hydrolysis):** $\ce{C4H9Cl + H2O -> C4H9OH + HCl}$. Concentration mol L$^{-1}$ me, average rate $10^{-4}$ mol L$^{-1}$ s$^{-1}$ me:
| Time (s) | $[\ce{C4H9Cl}]$ | Average rate |
|---|---|---|
| 0 se 50 | 0.100 se 0.0905 | 1.90 |
| 50 se 100 | 0.0905 se 0.0820 | 1.70 |
| 100 se 150 | 0.0820 se 0.0741 | 1.58 |
| 150 se 200 | 0.0741 se 0.0671 | 1.40 |
| 200 se 300 | 0.0671 se 0.0549 | 1.22 |

Rate lagaataar ghat raha hai, kyunki reactant kam hota ja raha hai.

## Instantaneous rate
Kisi ek pal ka rate: $\Delta t$ ko bahut chhota ($\to 0$) karo.
$$r_{inst} = -\frac{d[R]}{dt} = \frac{d[P]}{dt}$$
Graph pe: us pal pe [R] vs t curve ki **tangent ka slope** (minus sign ke saath).
[[fig:rateconc|Average rate (chord) aur instantaneous rate (tangent)]]

## Coefficients ka dhyaan
$\ce{2HI(g) -> H2(g) + I2(g)}$ me HI do guna tezi se khatam hota hai. Rate sabke liye ek hi ho, isliye har term ko coefficient se **bhaag** do:
$$\text{rate} = -\frac12\frac{\Delta[\ce{HI}]}{\Delta t} = \frac{\Delta[\ce{H2}]}{\Delta t} = \frac{\Delta[\ce{I2}]}{\Delta t}$$
General reaction $\ce{aA + bB -> cC + dD}$:
$$\text{rate} = -\frac1a\frac{d[A]}{dt} = -\frac1b\frac{d[B]}{dt}$$
$$= \frac1c\frac{d[C]}{dt} = \frac1d\frac{d[D]}{dt}$$

## NCERT example
$\ce{2N2O5 -> 4NO2 + O2}$ ($\ce{CCl4}$ me, 318 K): $[\ce{N2O5}]$ 184 min me 2.33 se 2.08 mol L$^{-1}$.
1. Rate $= -\dfrac12\dfrac{\Delta[\ce{N2O5}]}{\Delta t} = \dfrac12\times\dfrac{2.33 - 2.08}{184} = 6.79\times10^{-4}$ mol L$^{-1}$ min$^{-1}$.
2. Per hour: $\times60 = 4.07\times10^{-2}$; per second: $\div60 = 1.13\times10^{-5}$ mol L$^{-1}$ s$^{-1}$.
3. $\ce{NO2}$ banne ka rate: $\dfrac{\Delta[\ce{NO2}]}{\Delta t} = 4\times6.79\times10^{-4} = 2.72\times10^{-3}$ mol L$^{-1}$ min$^{-1}$.

!> Rate ke formula me coefficient se **bhaag** dete hain. Kisi ek species ka rate chahiye to ulta: rate ko uske coefficient se **guna** karo.

?> Reaction 2A → products me [A] 10 min me 0.5 se 0.4 mol L$^{-1}$ ho gaya. Rate? || $\dfrac12\times\dfrac{0.1}{10} = 5\times10^{-3}$ mol L$^{-1}$ min$^{-1}$.
` },
{ id: 'ratelaw', lv: 1, t: 'Rate law, rate constant aur order', md: R`
## Rate kin cheezon pe depend karta hai
- **Concentration:** reactants zyada, to takkar zyada aur rate zyada.
- **Temperature:** garam karne pe rate badhta hai (aage Arrhenius wala lesson).
- **Catalyst:** rate badhata hai aur khud bacha rehta hai.
- Reactants ka nature aur surface area (powder jaldi react karta hai).

## Rate law
$\ce{aA + bB -> cC + dD}$ ke liye experiment se milta hai:
$$\text{rate} = k[A]^x[B]^y$$
- $x$ aur $y$ **experiment se** milte hain; zaroori nahi ki $a$ aur $b$ ke barabar hon.
- $k$ = **rate constant**. Jab har concentration 1 mol L$^{-1}$ ho, tab rate $= k$: isliye ise **specific reaction rate** bhi kehte hain. $k$ temperature pe depend karta hai, concentration pe nahi.

**Examples:**
- $\ce{2NO + O2 -> 2NO2}$: rate $= k[\ce{NO}]^2[\ce{O2}]$ (yahan powers coefficients jaisi hi hain).
- $\ce{CHCl3 + Cl2 -> CCl4 + HCl}$: rate $= k[\ce{CHCl3}][\ce{Cl2}]^{1/2}$ (powers alag).

## Order of reaction
Rate law ki powers ka jod: order $= x + y$. Order 0, 1, 2, 3 ya fraction bhi ho sakta hai.

**NCERT example:** (a) rate $= k[A]^{1/2}[B]^{3/2}$: order $= 2$. (b) rate $= k[A]^{3/2}[B]^{-1}$: order $= 1/2$.

## Units of $k$
Order $n$ ke liye $k = \dfrac{\text{rate}}{[A]^n}$, to unit $= (\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$.
| Order | Rate law | Unit of $k$ |
|---|---|---|
| 0 | rate $= k$ | mol L$^{-1}$ s$^{-1}$ |
| 1 | rate $= k[A]$ | s$^{-1}$ |
| 2 | rate $= k[A]^2$ | L mol$^{-1}$ s$^{-1}$ |
| 3 | rate $= k[A]^3$ | L$^2$ mol$^{-2}$ s$^{-1}$ |

**NCERT example:** $k = 2.3\times10^{-5}$ L mol$^{-1}$ s$^{-1}$: second order. $k = 3\times10^{-4}$ s$^{-1}$: first order.

## Data se rate law (initial rate method)
$\ce{2NO(g) + O2(g) -> 2NO2(g)}$ ke shuruaati rates (NCERT). Concentration mol L$^{-1}$ me, rate mol L$^{-1}$ s$^{-1}$ me:
| Experiment | $[\ce{NO}]$ | $[\ce{O2}]$ | Rate |
|---|---|---|---|
| 1 | 0.30 | 0.30 | 0.096 |
| 2 | 0.60 | 0.30 | 0.384 |
| 3 | 0.30 | 0.60 | 0.192 |
| 4 | 0.60 | 0.60 | 0.768 |

1. Exp 1 aur 2: sirf $[\ce{NO}]$ double, rate 4 guna ($2^x = 4$): NO me order 2.
2. Exp 1 aur 3: sirf $[\ce{O2}]$ double, rate 2 guna: $\ce{O2}$ me order 1.
3. Rate $= k[\ce{NO}]^2[\ce{O2}]$, overall order 3.

*> Do aise experiments chuno jinme sirf **ek** concentration badli ho. Rate ka ratio $= (\text{concentration ka ratio})^{\text{order}}$.

?> Rate $= k[A]^{1/2}[B]^2$ ka order? || $1/2 + 2 = 2.5$.
` },
{ id: 'molecularity', lv: 2, t: 'Molecularity aur reaction ka mechanism', md: R`
## Elementary aur complex reactions
- **Elementary reaction:** ek hi step me poora ho jaata hai.
- **Complex reaction:** kai elementary steps ki series. Steps ki is series ko **mechanism** kehte hain.

## Molecularity
Ek elementary reaction me jitne species (atoms, ions ya molecules) **ek saath takraate** hain, unki ginti.
| Molecularity | Example |
|---|---|
| 1 (unimolecular) | $\ce{NH4NO2 -> N2 + 2H2O}$ |
| 2 (bimolecular) | $\ce{2HI -> H2 + I2}$ |
| 3 (trimolecular) | $\ce{2NO + O2 -> 2NO2}$ |

Teen se zyada molecules ka ek hi pal me, sahi energy aur sahi direction ke saath takraana lagbhag namumkin hai. Isliye molecularity 3 se zyada nahi hoti.

## Rate-determining step
Complex reaction me sabse **dheema** step poore reaction ki speed tay karta hai, jaise line me sabse dheema aadmi poori line ki speed tay karta hai. Ise **rate-determining step** kehte hain.

**Example:** alkaline medium me $\ce{I-}$ ki madad se $\ce{H2O2}$ ka decomposition, $\ce{2H2O2 -> 2H2O + O2}$. Experiment se: rate $= k[\ce{H2O2}][\ce{I-}]$. Mechanism:
1. $\ce{H2O2 + I- -> H2O + IO-}$ (slow)
2. $\ce{H2O2 + IO- -> H2O + I- + O2}$ (fast)

- Slow step me $\ce{H2O2}$ aur $\ce{I-}$ dono hain: isliye rate law me dono aaye (dono me first order, overall 2), aur is step ki molecularity 2.
- $\ce{IO-}$ = **intermediate** (banta hai, phir khatam). $\ce{I-}$ = **catalyst** (aakhir me wapas mil jaata hai).

## Order aur molecularity me fark
| Order | Molecularity |
|---|---|
| Rate law ki powers ka jod | Ek saath takraane wale species ki ginti |
| Experiment se milta hai | Theoretical (mechanism se) |
| 0 ya fraction ho sakta hai | Hamesha 1, 2 ya 3 |
| Elementary aur complex dono ke liye | Sirf elementary reaction ke liye |

!> Complex reaction ki "overall molecularity" ka koi matlab nahi. Uska order slowest step se tay hota hai.

?> $\ce{NH4NO2 -> N2 + 2H2O}$ ki molecularity? || 1: sirf ek species ($\ce{NH4NO2}$) toot rahi hai.
` },
{ id: 'zero', lv: 2, t: 'Zero order reaction', md: R`
## Rate concentration pe depend hi nahi karta
$\ce{R -> P}$ zero order ho to:
$$\text{rate} = -\frac{d[R]}{dt} = k[R]^0 = k$$

## Integrated rate equation
$d[R] = -k\,dt$. Dono taraf integrate karo: $[R] = -kt + I$.
$t = 0$ pe $[R] = [R]_0$, to $I = [R]_0$:
$$[R] = [R]_0 - kt\qquad k = \frac{[R]_0 - [R]}{t}$$
Ye $y = mx + c$ jaisa hai: [R] vs t ka graph **seedhi line**, slope $= -k$, intercept $= [R]_0$.
[[fig:zero|Zero order: [R] vs t seedhi line]]

## Half-life
$[R] = [R]_0/2$ rakho:
$$t_{1/2} = \frac{[R]_0}{2k}$$
Initial concentration double karo to half-life bhi double.

## Examples
- Garam platinum pe, high pressure pe, ammonia ka decomposition (1130 K): $\ce{2NH3 -> N2 + 3H2}$, rate $= k$. Platinum ki surface pehle se poori bhari (saturated) hai, to aur $\ce{NH3}$ dene se rate nahi badhta.
- Gold ki surface pe HI ka thermal decomposition.

## Numericals
1. $[R]_0 = 0.8$ mol L$^{-1}$, $k = 0.02$ mol L$^{-1}$ min$^{-1}$ (zero order). Poora khatam: $t = [R]_0/k = 40$ min. $t_{1/2} = 0.8/(2\times0.02) = 20$ min.
2. (NCERT exercise) Pt surface pe $\ce{NH3}$ ka zero order decomposition, $k = 2.5\times10^{-4}$ mol L$^{-1}$ s$^{-1}$. Rate $= -\dfrac12\dfrac{d[\ce{NH3}]}{dt} = \dfrac{d[\ce{N2}]}{dt} = \dfrac13\dfrac{d[\ce{H2}]}{dt} = k$, isliye:

- $\ce{N2}$ banne ka rate $= 2.5\times10^{-4}$ mol L$^{-1}$ s$^{-1}$
- $\ce{H2}$ banne ka rate $= 3\times2.5\times10^{-4} = 7.5\times10^{-4}$ mol L$^{-1}$ s$^{-1}$

!> Zero order reaction ek fixed time ($[R]_0/k$) me **poora khatam** ho jaata hai. First order kabhi poora khatam nahi hota, bas bahut kam bachta jaata hai.

?> Zero order me $[R]_0$ double karo to $t_{1/2}$? || Double ho jaati hai, kyunki $t_{1/2} = [R]_0/2k$.
` },
{ id: 'first', lv: 2, t: 'First order reaction', md: R`
## Rate concentration ke proportional
$\ce{R -> P}$ first order ho to:
$$\text{rate} = -\frac{d[R]}{dt} = k[R]$$

## Integrated rate equation
$\dfrac{d[R]}{[R]} = -k\,dt$. Integrate: $\ln[R] = -kt + I$; $t = 0$ pe $I = \ln[R]_0$:
$$\ln[R] = \ln[R]_0 - kt$$
$$k = \frac{2.303}{t}\log\frac{[R]_0}{[R]}$$
Exponential form: $[R] = [R]_0\,e^{-kt}$. (Yaad rakho: $\ln x = 2.303\log x$.)

## Graphs
[[fig:first|First order: (a) ln[R] vs t, slope $-k$; (b) $\log([R]_0/[R])$ vs t, slope $k/2.303$]]
- ln[R] vs t: seedhi line, slope $= -k$, intercept $= \ln[R]_0$.
- $\log\dfrac{[R]_0}{[R]}$ vs t: origin se guzarti seedhi line, slope $= \dfrac{k}{2.303}$.

## Examples
- Ethene ka hydrogenation: $\ce{C2H4 + H2 -> C2H6}$, rate $= k[\ce{C2H4}]$.
- Saare radioactive decay: $\ce{^{226}_{88}Ra -> ^{222}_{86}Rn + ^{4}_{2}He}$, rate $= k[\ce{Ra}]$.
- $\ce{N2O5}$ aur $\ce{N2O}$ ka decomposition.

## NCERT example
$\ce{N2O5(g) -> 2NO2(g) + 1/2O2(g)}$ (318 K): $[\ce{N2O5}]$ 60 min me $1.24\times10^{-2}$ se $0.20\times10^{-2}$ mol L$^{-1}$.
$$k = \frac{2.303}{60}\log\frac{1.24}{0.20} = \frac{2.303}{60}\times0.792$$
$k = 0.0304$ min$^{-1}$.

## Gas reactions: pressure se
$\ce{A(g) -> B(g) + C(g)}$, shuru me sirf A (pressure $P_0$). Time $t$ tak A ka pressure $x$ ghata:
- $P_A = P_0 - x$, $P_B = P_C = x$, total $P_t = P_0 + x$.
- To $x = P_t - P_0$ aur $P_A = 2P_0 - P_t$:
$$k = \frac{2.303}{t}\log\frac{P_0}{2P_0 - P_t}$$

**NCERT example:** $\ce{2N2O5(g) -> 2N2O4(g) + O2(g)}$, constant volume: $t = 0$ pe 0.5 atm, 100 s pe total 0.512 atm.
1. $\ce{N2O5}$ $2x$ ghata, $\ce{N2O4}$ $2x$ aur $\ce{O2}$ $x$ bana: $P_t = 0.5 + x = 0.512$, to $x = 0.012$ atm.
2. $P(\ce{N2O5}) = 0.5 - 2\times0.012 = 0.476$ atm.
3. $k = \dfrac{2.303}{100}\log\dfrac{0.5}{0.476} = 4.92\times10^{-4}$ s$^{-1}$ (NCERT me log ki rounding se $4.98\times10^{-4}$ likha hai).

*> Formula me sirf **ratio** $[R]_0/[R]$ aata hai: concentration, mass, moles ya reactant ka pressure, kuch bhi lo, unit cancel ho jaati hai.

?> $k = 1.15\times10^{-3}$ s$^{-1}$ (first order). 5 g reactant kitni der me 3 g reh jaayega? || $t = \dfrac{2.303}{1.15\times10^{-3}}\log\dfrac53 = 444$ s.
` },
{ id: 'halflife', lv: 2, t: 'Half-life aur radioactive decay', md: R`
## Half-life ($t_{1/2}$)
Jitne time me reactant ki concentration **aadhi** reh jaaye.
- Zero order: $t_{1/2} = \dfrac{[R]_0}{2k}$ ($[R]_0$ ke proportional).
- First order: $[R] = [R]_0/2$ rakho, $k = \dfrac{2.303}{t_{1/2}}\log2$, yaani
$$t_{1/2} = \frac{0.693}{k}$$
First order ki half-life **initial concentration pe depend nahi karti**: 10 g ho ya 100 g, aadha hone me utna hi time.

[[fig:halflife|First order: har $t_{1/2}$ me concentration aadhi]]

## n half-lives ke baad
$$[R] = \frac{[R]_0}{2^n}$$
| Half-lives | Bacha | Reaction poora |
|---|---|---|
| 1 | 50% | 50% |
| 2 | 25% | 75% |
| 3 | 12.5% | 87.5% |
| 4 | 6.25% | 93.75% |

## NCERT examples
1. $k = 5.5\times10^{-14}$ s$^{-1}$: $t_{1/2} = \dfrac{0.693}{5.5\times10^{-14}} = 1.26\times10^{13}$ s.
2. $\ce{SO2Cl2}$ 60 min me aadha (first order): $k = 0.693/60 = 1.155\times10^{-2}$ min$^{-1}$.
3. 99.9% poora hone ka time: $t = \dfrac{2.303}{k}\log1000 = \dfrac{6.909}{k}$, jo $t_{1/2}$ ($= 0.693/k$) ka lagbhag **10 guna** hai.
4. 99% aur 90%: $t_{99} = \dfrac{2.303}{k}\log100 = \dfrac{4.606}{k}$ aur $t_{90} = \dfrac{2.303}{k}\log10 = \dfrac{2.303}{k}$. To $t_{99} = 2t_{90}$.

## Radioactive decay: carbon dating
Radioactive decay first order hota hai. Jeevit ped me $\ce{^{14}C}$ ka hissa fixed rehta hai; ped kat jaaye to $\ce{^{14}C}$ ghatne lagta hai ($t_{1/2} = 5730$ saal).

**NCERT exercise:** lakdi ki ek purani cheez me jeevit ped ka sirf 80% $\ce{^{14}C}$ hai. Umar kitni?
1. $k = \dfrac{0.693}{5730} = 1.21\times10^{-4}$ year$^{-1}$.
2. $t = \dfrac{2.303\times5730}{0.693}\log\dfrac{100}{80} = 19042\times0.0969$.
3. $t\approx1845$ saal.

!> $\log\dfrac{[R]_0}{[R]}$ me **shuru wala upar** aata hai. Ulta likha to time negative aayega.

?> Cheeni (sucrose) ka $t_{1/2} = 3$ hours (first order). 9 hours baad kitna bachega? || 9 h = 3 half-lives, to $1/8$ yaani 12.5%.
` },
{ id: 'temperature', lv: 2, t: 'Temperature ka asar: Arrhenius equation', md: R`
## 10 degree ka rule
Bahut se reactions me temperature 10° badhao to rate constant lagbhag **double** ho jaata hai. Ratio $k_{T+10}/k_T$ ko **temperature coefficient** kehte hain (aam taur pe 2 se 3).

## Activation energy aur activated complex
Reactants seedhe products nahi bante. Pehle ek oonchi energy wala, pal bhar tikne wala **activated complex** banta hai; jaise $\ce{H2 + I2 -> 2HI}$ me H aur I ke beech aadhe bane, aadhe toote bonds.
[[fig:energy|Energy profile: reactants se activated complex tak ki chadhai = $E_a$]]
- Reactants ko activated complex tak pahunchane ke liye jo extra energy chahiye: **activation energy** ($E_a$).
- $E_a$ jitna zyada, reaction utna dheema.

## Temperature se kya badalta hai
[[fig:maxwell|Kinetic energy ka distribution T aur (T + 10) pe. Shaded area = $E \ge E_a$ wale molecules]]
- Har molecule ki energy alag hoti hai. Temperature badhne pe curve **chapta aur daayin taraf** khisakta hai.
- $E_a$ se zyada energy wale molecules (shaded area) lagbhag **double** ho jaate hain, isliye rate bhi lagbhag double.
- Aise molecules ka hissa $= e^{-E_a/RT}$.

## Arrhenius equation
$$k = A\,e^{-E_a/RT}$$
- $A$ = pre-exponential factor (frequency factor); iski unit $k$ wali hi.
- $R = 8.314$ J K$^{-1}$ mol$^{-1}$, $T$ kelvin me, $E_a$ J mol$^{-1}$ me.

Log lo:
$$\ln k = \ln A - \frac{E_a}{R}\cdot\frac1T$$
[[fig:arrhenius|ln k vs 1/T: seedhi line, slope $= -E_a/R$, intercept $= \ln A$]]
Do temperatures ($T_2 > T_1$) pe:
$$\log\frac{k_2}{k_1} = \frac{E_a}{2.303R}\left(\frac{T_2 - T_1}{T_1T_2}\right)$$

## NCERT examples
**1.** 500 K aur 700 K pe $k$ = 0.02 aur 0.07 s$^{-1}$. $E_a$ aur $A$?
$$\log\frac{0.07}{0.02} = \frac{E_a}{2.303\times8.314}\times\frac{200}{500\times700}$$
$0.544 = E_a\times2.98\times10^{-5}$, to $E_a = 18{,}230$ J mol$^{-1}$ $= 18.23$ kJ mol$^{-1}$.
$\log A = \log k + \dfrac{E_a}{2.303RT} = \log0.02 + \dfrac{18230}{2.303\times8.314\times500} = -1.699 + 1.904$, to $A = 10^{0.205} = 1.6$ s$^{-1}$.

**2.** 298 K se 308 K pe rate double. $E_a$?
$$0.301 = \frac{E_a}{2.303\times8.314}\times\frac{10}{298\times308}$$
$E_a = 52{,}900$ J mol$^{-1}$ $= 52.9$ kJ mol$^{-1}$.

!> $E_a$ ko **J** me daalo (kJ nahi), kyunki $R = 8.314$ J K$^{-1}$ mol$^{-1}$. Aur temperature hamesha kelvin me.

?> Ek reaction ke liye $k = A\,e^{-28000\text{ K}/T}$. $E_a$? || $E_a/R = 28000$ K, to $E_a = 28000\times8.314 = 232.8$ kJ mol$^{-1}$.
` },
{ id: 'catalyst', lv: 2, t: 'Catalyst aur collision theory', md: R`
## Catalyst
Wo padarth jo reaction ka rate badhata hai aur aakhir me khud **chemically badla hua nahi** milta. Jaise $\ce{KClO3}$ ke decomposition me $\ce{MnO2}$:
$$\ce{2KClO3 ->[MnO2] 2KCl + 3O2}$$
Rate ghataane wale padarth ko **inhibitor** kehte hain.

## Catalyst kaise kaam karta hai
Catalyst reactants ke saath ek temporary **intermediate** banata hai, jo phir product dekar catalyst ko wapas chhod deta hai. Ye naya raasta hai jiska **activation energy kam** hai.
[[fig:catalyst|Catalyst kam $E_a$ wala raasta deta hai; $\Delta H$ same rehta hai]]
- Thodi si matra kaafi hai.
- $\Delta H$ aur $\Delta G$ nahi badalta. Sirf spontaneous ($\Delta G < 0$) reactions ko tez karta hai.
- Forward aur backward dono reactions ko **barabar** tez karta hai: equilibrium constant same rehta hai, bas equilibrium jaldi aa jaata hai.

## Collision theory (sirf concept)
- Molecules ko hard spheres maano: reaction tabhi hota hai jab molecules **takraate** hain.
- Har second, per unit volume hone wali takkaron ki ginti: **collision frequency** ($Z$).

Lekin har takkar se product nahi banta. Sirf **effective collisions** se banta hai, jinme do shartein poori hon:
1. **Energy kaafi ho:** takraane wale molecules ki energy **threshold energy** ke barabar ya zyada ho. Threshold energy = average energy + $E_a$.
2. **Orientation sahi ho:** molecules sahi taraf se takraayein.

[[fig:collision|$\ce{CH3Br + OH-}$: sirf sahi orientation se $\ce{CH3OH}$ banta hai]]
$\ce{CH3Br + OH- -> CH3OH + Br-}$ me $\ce{OH-}$ ko C atom pe, Br ki **ulti taraf** se takraana padta hai. Br ki taraf se aaya to wapas uchhal jaata hai.

=> Rate badhane ke teen tareeke: concentration badhao (zyada takkar), temperature badhao (zyada molecules $E_a$ paar karte hain), catalyst daalo ($E_a$ hi kam ho jaata hai).

?> Catalyst reaction ka $\Delta G$ badalta hai? || Nahi. Sirf $E_a$ kam karta hai; $\Delta G$, $\Delta H$ aur $K$ same rehte hain.
` },
{ id: 'competency', lv: 3, t: 'Competency: graph, data aur asli zindagi', md: R`
## 1. Graph dekhke order pehchaano
| Graph | Seedhi line aaye to |
|---|---|
| [R] vs t (slope $-k$) | zero order |
| ln[R] ya log[R] vs t | first order |
| $\log([R]_0/[R])$ vs t (origin se) | first order |
| rate vs [R]: horizontal line | zero order |
| rate vs [R]: origin se seedhi line | first order |
| $t_{1/2}$ vs $[R]_0$: origin se seedhi line | zero order |
| $t_{1/2}$ vs $[R]_0$: horizontal line | first order |

## 2. Data se order (NCERT exercise)
Concentration mol L$^{-1}$ me, rate mol L$^{-1}$ s$^{-1}$ me:
| [A] | [B] | Initial rate |
|---|---|---|
| 0.20 | 0.30 | $5.07\times10^{-5}$ |
| 0.20 | 0.10 | $5.07\times10^{-5}$ |
| 0.40 | 0.05 | $1.43\times10^{-4}$ |

- Pehle do: [A] same, [B] teen guna kam, rate same: B me order **0**.
- B ka koi asar nahi, to 2nd aur 3rd: [A] double, rate $\dfrac{1.43\times10^{-4}}{5.07\times10^{-5}} = 2.82$ guna. $2^x = 2.82$, to A me order $x = 1.5$.

## 3. Rate kitna badlega (NCERT exercise)
Rate $= k[A][B]^2$: [B] teen guna to rate $3^2 = 9$ guna; A aur B dono double to $2\times2^2 = 8$ guna.

## 4. Units se order
$k$ ki unit me "mol L$^{-1}$" ki power dekho: mol L$^{-1}$ s$^{-1}$ (zero), s$^{-1}$ (first), L mol$^{-1}$ s$^{-1}$ (second).

## 5. Asli zindagi
- **Fridge:** kam temperature pe khaana kharab karne wale reactions dheeme.
- **Pressure cooker:** paani 100 °C se upar ubalta hai, to khaana jaldi pakta hai.
- **Dawai ki expiry:** decomposition aksar first order; "cool and dry place" me rakhne se rate kam.
- **Enzymes:** body ke catalyst; $E_a$ kam karke reactions ko body temperature pe chalaate hain.
- **Carbon dating:** $\ce{^{14}C}$ ki first order decay se purani lakdi ya haddi ki umar.
- **Maachis:** kaagaz ka jalna spontaneous hai par $E_a$ zyada; tili ki garmi $E_a$ deti hai.

*> Case-based sawal me pehle order pehchaano (unit, graph ya data se), phir usi order ka formula lagao.

?> Kisi reaction ke liye $t_{1/2}$ vs $[R]_0$ ka graph horizontal line hai. Order? || First order: $t_{1/2}$ concentration pe depend nahi karti.
` },
{ id: 'max', lv: 4, t: 'Max level: lambe numericals', md: R`
## 1. Pressure se k (NCERT exercise)
Azoisopropane ka decomposition (543 K), first order: $\ce{C6H14N2(g) ->}$ $\ce{N2(g) + C6H14(g)}$. Total pressure: $t = 0$ pe 35.0 mm Hg, 360 s pe 54.0, 720 s pe 63.0.
1. $P_A = 2P_0 - P_t$: 360 s pe $70 - 54 = 16$; 720 s pe $70 - 63 = 7$ mm Hg.
2. $k = \dfrac{2.303}{360}\log\dfrac{35}{16} = 2.17\times10^{-3}$ s$^{-1}$; $k = \dfrac{2.303}{720}\log\dfrac{35}{7} = 2.24\times10^{-3}$ s$^{-1}$.
3. Average $k\approx2.2\times10^{-3}$ s$^{-1}$.

## 2. Pre-exponential factor (NCERT exercise)
Ek hydrocarbon ka decomposition: $k = 2.418\times10^{-5}$ s$^{-1}$ (546 K), $E_a = 179.9$ kJ mol$^{-1}$.
$$\log A = \log k + \frac{E_a}{2.303RT}$$
$$\log A = -4.617 + \frac{179900}{2.303\times8.314\times546}$$
$$\log A = -4.617 + 17.208 = 12.59$$
To $A = 3.9\times10^{12}$ s$^{-1}$.

## 3. Kis temperature pe? (NCERT exercise)
$k = 4.5\times10^3$ s$^{-1}$ (10 °C = 283 K pe), $E_a = 60$ kJ mol$^{-1}$. Kis $T$ pe $k = 1.5\times10^4$ s$^{-1}$ hoga?
$$\log\frac{1.5\times10^4}{4.5\times10^3} = \frac{60000}{2.303\times8.314}\left(\frac{1}{283} - \frac{1}{T_2}\right)$$
$0.523 = 3134\left(\dfrac{1}{283} - \dfrac{1}{T_2}\right)$, to $\dfrac{1}{T_2} = 3.534\times10^{-3} - 1.67\times10^{-4} = 3.367\times10^{-3}$.
$T_2 = 297$ K (24 °C).

## 4. Kitne molecules ke paas $E_a$? (NCERT intext)
$\ce{2HI -> H2 + I2}$, $E_a = 209.5$ kJ mol$^{-1}$, 581 K. Fraction $x = e^{-E_a/RT}$:
$$\log x = -\frac{209500}{2.303\times8.314\times581} = -18.83$$
$x = 1.47\times10^{-19}$: bahut hi kam molecules!

## 5. Kitna bacha? (NCERT exercise)
Sucrose ka decomposition, first order, $t_{1/2} = 3.00$ h. 8 h baad kitna bachega?
$k = 0.693/3 = 0.231$ h$^{-1}$; $\log\dfrac{[R]_0}{[R]} = \dfrac{0.231\times8}{2.303} = 0.802$, to $\dfrac{[R]_0}{[R]} = 6.34$.
Bacha hissa $= 1/6.34 = 0.158$ (15.8%).

*> Arrhenius ke numericals me $2.303R = 2.303\times8.314 = 19.15$ pehle hi nikaal lo; calculation aadhi ho jaati hai.

?> First order, $k = 60$ s$^{-1}$: concentration 1/16 hone me kitna time? || 4 half-lives: $t = \dfrac{2.303}{60}\log16 = 4.62\times10^{-2}$ s.
` }
],
fs: R`
## Rate
- $r_{av} = -\dfrac{\Delta[R]}{\Delta t} = \dfrac{\Delta[P]}{\Delta t}$; $r_{inst} = -\dfrac{d[R]}{dt}$
- $\ce{aA + bB -> cC + dD}$: rate $= -\dfrac1a\dfrac{d[A]}{dt} = \dfrac1c\dfrac{d[C]}{dt}$

## Rate law
- Rate $= k[A]^x[B]^y$; order $= x + y$ (experiment se)
- Unit of $k$ $= (\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$: zero mol L$^{-1}$ s$^{-1}$, first s$^{-1}$, second L mol$^{-1}$ s$^{-1}$
- Molecularity 1, 2 ya 3 (sirf elementary); slowest step = rate-determining

## Zero order
- $[R] = [R]_0 - kt$; $t_{1/2} = \dfrac{[R]_0}{2k}$

## First order
- $k = \dfrac{2.303}{t}\log\dfrac{[R]_0}{[R]}$; $[R] = [R]_0e^{-kt}$
- $t_{1/2} = \dfrac{0.693}{k}$; $n$ half-lives ke baad $[R]_0/2^n$
- Gas, $\ce{A -> B + C}$: $k = \dfrac{2.303}{t}\log\dfrac{P_0}{2P_0 - P_t}$
- $t_{99.9\%} = 10\,t_{1/2}$; $t_{99\%} = 2\,t_{90\%}$

## Temperature aur $E_a$
- $k = Ae^{-E_a/RT}$; $\ln k = \ln A - \dfrac{E_a}{RT}$
- $\log\dfrac{k_2}{k_1} = \dfrac{E_a}{2.303R}\left(\dfrac{T_2 - T_1}{T_1T_2}\right)$
- $E \ge E_a$ wale molecules ka hissa $= e^{-E_a/RT}$
- 10° badhao to $k$ lagbhag double; catalyst $E_a$ ghataata hai, $K$ nahi badalta

## Graphs
- Zero: [R] vs t seedhi line, slope $-k$
- First: ln[R] vs t seedhi, slope $-k$; $\log([R]_0/[R])$ vs t, slope $k/2.303$
- ln k vs 1/T: slope $-E_a/R$, intercept $\ln A$
`,
qs: R`
=== L1 mcq | Unit of rate
The unit of the rate of a reaction is:
(a) mol L⁻¹ s⁻¹
(b) s⁻¹
(c) L mol⁻¹ s⁻¹
(d) L² mol⁻² s⁻¹
>> a
Rate = concentration / time.

=== L1 mcq | Unit of a first order k
The unit of the rate constant of a first order reaction is:
(a) mol L⁻¹ s⁻¹
(b) s⁻¹
(c) L mol⁻¹ s⁻¹
(d) L² mol⁻² s⁻¹
>> b
$(\text{mol L}^{-1})^{1-1}\,\text{s}^{-1} = \text{s}^{-1}$.

=== L1 mcq | Zero order rate
For a zero order reaction, the rate:
(a) is proportional to the concentration of the reactant
(b) is proportional to the square of the concentration
(c) does not depend on the concentration of the reactant
(d) depends only on the concentration of the products
>> c
Rate $= k[R]^0 = k$.

=== L1 mcq | Half-life from k
A first order reaction has $k = 0.0693$ min⁻¹. Its half-life is:
(a) 1 min
(b) 0.1 min
(c) 100 min
(d) 10 min
>> d
$t_{1/2} = 0.693/0.0693 = 10$ min.

=== L1 mcq | The slowest step
In a reaction that takes place in several steps, the overall rate is decided by:
(a) the fastest step
(b) the slowest step
(c) the first step
(d) the last step
>> b
Slowest step = rate-determining step.

=== L1 mcq | What a catalyst does
A catalyst increases the rate of a reaction by:
(a) increasing the activation energy
(b) increasing the equilibrium constant
(c) providing a path with a lower activation energy
(d) increasing the energy of the products
>> c
Naya raasta, kam $E_a$; $K$ nahi badalta.

=== L1 mcq | Molecularity
The molecularity of an elementary reaction:
(a) is always a whole number such as 1, 2 or 3
(b) can be zero
(c) can be a fraction
(d) is found only by experiment
>> a
Molecularity takraane wale species ki ginti hai: hamesha whole number.

=== L1 vsa | Rate of reaction
Define the rate of a reaction. Write the rate of $\ce{2HI(g) -> H2(g) + I2(g)}$ in terms of each species.
>>
Unit time me reactant ki concentration me kami ya product ki concentration me badhot (1).
Rate $= -\dfrac12\dfrac{\Delta[\ce{HI}]}{\Delta t} = \dfrac{\Delta[\ce{H2}]}{\Delta t} = \dfrac{\Delta[\ce{I2}]}{\Delta t}$ (1).

=== L1 vsa | Order from units
Identify the order of reaction from the unit of its rate constant: (i) L mol⁻¹ s⁻¹ (ii) mol L⁻¹ s⁻¹
>> (i) second (ii) zero
Unit $= (\text{mol L}^{-1})^{1-n}\,\text{s}^{-1}$.
(i) $1 - n = -1$, to $n = 2$: second order (1).
(ii) $1 - n = 1$, to $n = 0$: zero order (1).

=== L1 vsa | Half-life
Define the half-life of a reaction. Write its expression for a first order reaction.
>>
Jitne time me reactant ki concentration aadhi reh jaaye (1).
First order: $t_{1/2} = 0.693/k$; ye initial concentration pe depend nahi karti (1).

=== L1 vsa | Activation energy
What is activation energy? How is it related to threshold energy?
>>
Reactants ko activated complex banane ke liye apni average energy ke upar jo extra energy chahiye (1).
Threshold energy = reactants ki average energy + activation energy (1).

=== L1 vsa | Arrhenius equation
Write the Arrhenius equation and state what A and $E_a$ stand for.
>>
$k = A\,e^{-E_a/RT}$ (1).
A = pre-exponential (frequency) factor; $E_a$ = activation energy; R = gas constant; T = temperature in K (1).

=== L1 sa | Order and molecularity
Give three differences between the order and the molecularity of a reaction.
>>
(1) Order rate law ki powers ka jod hai aur experiment se milta hai; molecularity elementary step me ek saath takraane wale species ki ginti hai (theoretical).
(1) Order zero ya fraction bhi ho sakta hai; molecularity hamesha whole number (1, 2, 3), zero nahi.
(1) Order elementary aur complex dono reactions ke liye hota hai; molecularity sirf elementary reaction (ya ek step) ke liye.

=== L2 num | Decomposition of N2O5
For $\ce{2N2O5 -> 4NO2 + O2}$ in $\ce{CCl4}$ at 318 K, $[\ce{N2O5}]$ falls from 2.33 mol L⁻¹ to 2.08 mol L⁻¹ in 184 minutes. Find the average rate of the reaction in mol L⁻¹ min⁻¹ and in mol L⁻¹ s⁻¹, and the rate of formation of $\ce{NO2}$.
>> 6.79 × 10⁻⁴ mol L⁻¹ min⁻¹ = 1.13 × 10⁻⁵ mol L⁻¹ s⁻¹; NO₂: 2.72 × 10⁻³ mol L⁻¹ min⁻¹
Rate $= -\dfrac12\dfrac{\Delta[\ce{N2O5}]}{\Delta t} = \dfrac12\times\dfrac{2.33 - 2.08}{184} = 6.79\times10^{-4}$ mol L$^{-1}$ min$^{-1}$.
Per second: $6.79\times10^{-4}/60 = 1.13\times10^{-5}$ mol L$^{-1}$ s$^{-1}$.
Rate $= \dfrac14\dfrac{\Delta[\ce{NO2}]}{\Delta t}$, to $\dfrac{\Delta[\ce{NO2}]}{\Delta t} = 4\times6.79\times10^{-4} = 2.72\times10^{-3}$ mol L$^{-1}$ min$^{-1}$.

=== L2 num | Thirty percent in forty minutes
A first order reaction takes 40 min for 30% decomposition. Calculate its half-life. (log 10/7 = 0.155)
>> about 77.7 min
$k = \dfrac{2.303}{40}\log\dfrac{100}{70} = \dfrac{2.303}{40}\times0.155 = 8.92\times10^{-3}$ min$^{-1}$.
$t_{1/2} = \dfrac{0.693}{8.92\times10^{-3}} = 77.7$ min.

=== L2 num | Carbon dating
The half-life of $\ce{^{14}C}$ decay is 5730 years. An old wooden object has only 80% of the $\ce{^{14}C}$ found in a living tree. Estimate its age.
>> about 1845 years
$k = 0.693/5730 = 1.21\times10^{-4}$ year$^{-1}$.
$t = \dfrac{2.303}{k}\log\dfrac{100}{80} = \dfrac{2.303\times5730}{0.693}\times0.0969 = 19042\times0.0969$.
$t\approx1845$ years.

=== L2 num | Rate doubles on heating
The rate of a reaction doubles when the temperature rises from 298 K to 308 K. Calculate its activation energy. (R = 8.314 J K⁻¹ mol⁻¹)
>> 52.9 kJ mol⁻¹
$\log\dfrac{k_2}{k_1} = \dfrac{E_a}{2.303R}\cdot\dfrac{T_2 - T_1}{T_1T_2}$.
$0.301 = \dfrac{E_a}{2.303\times8.314}\times\dfrac{10}{298\times308}$.
$E_a = \dfrac{0.301\times19.15\times298\times308}{10} = 52{,}900$ J mol$^{-1}$ $= 52.9$ kJ mol$^{-1}$.

=== L2 num | Rate law from initial rates
For the reaction $\ce{2A + B -> C + D}$ these initial rates were measured (concentrations in mol L⁻¹, rates in mol L⁻¹ min⁻¹):
| Experiment | [A] | [B] | Initial rate |
|---|---|---|---|
| I | 0.1 | 0.1 | $6.0\times10^{-3}$ |
| II | 0.3 | 0.2 | $7.2\times10^{-2}$ |
| III | 0.3 | 0.4 | $2.88\times10^{-1}$ |
| IV | 0.4 | 0.1 | $2.40\times10^{-2}$ |

Find the rate law and the rate constant.
>> rate = k[A][B]², k = 6.0 mol⁻² L² min⁻¹
II aur III: [A] same, [B] double, rate 4 guna: B me order 2.
I aur IV: [B] same, [A] 4 guna, rate 4 guna: A me order 1.
Rate $= k[A][B]^2$; Exp I se $k = \dfrac{6.0\times10^{-3}}{0.1\times(0.1)^2} = 6.0$ mol$^{-2}$ L$^2$ min$^{-1}$.

=== L2 num | What is left after 100 s
For the reaction A → products, $k = 2.0\times10^{-2}$ s⁻¹. If the initial concentration of A is 1.0 mol L⁻¹, find its concentration after 100 s.
>> 0.135 mol L⁻¹
Unit s$^{-1}$, to first order.
$\log\dfrac{[A]_0}{[A]} = \dfrac{kt}{2.303} = \dfrac{2.0\times10^{-2}\times100}{2.303} = 0.868$, to $\dfrac{[A]_0}{[A]} = 7.39$.
$[A] = 1.0/7.39 = 0.135$ mol L$^{-1}$ (yaani $e^{-2}$).

=== L2 mcq | Changing two concentrations
For a reaction with rate $= k[A]^2[B]$, if [A] is doubled and [B] is halved, the rate becomes:
(a) 4 times
(b) 2 times
(c) half
(d) unchanged
>> b
$2^2\times\dfrac12 = 2$.

=== L2 mcq | Straight line for first order
For a first order reaction, a plot of ln[R] against t is a straight line with slope:
(a) k
(b) k/2.303
(c) −k/2.303
(d) −k
>> d
$\ln[R] = \ln[R]_0 - kt$.

=== L2 mcq | Rate of formation of NO2
For $\ce{2N2O5 -> 4NO2 + O2}$, $-\dfrac{d[\ce{N2O5}]}{dt} = 0.02$ mol L⁻¹ s⁻¹. Then $\dfrac{d[\ce{NO2}]}{dt}$ is:
(a) 0.04 mol L⁻¹ s⁻¹
(b) 0.01 mol L⁻¹ s⁻¹
(c) 0.08 mol L⁻¹ s⁻¹
(d) 0.02 mol L⁻¹ s⁻¹
>> a
$-\dfrac12\dfrac{d[\ce{N2O5}]}{dt} = \dfrac14\dfrac{d[\ce{NO2}]}{dt}$, to $\dfrac{d[\ce{NO2}]}{dt} = 2\times0.02 = 0.04$.

=== L2 vsa | Rate falls with time
Why does the rate of a reaction usually decrease as the reaction proceeds?
>>
Rate reactants ki concentration pe depend karta hai (zero order ko chhodkar) (1).
Reaction chalte-chalte reactants khatam hote jaate hain, isliye concentration ke saath rate bhi ghatta hai (1).

=== L2 vsa | Second order changes
A reaction is second order with respect to a reactant. How is its rate affected if the concentration of the reactant is (i) doubled (ii) reduced to half?
>> (i) 4 times (ii) one-fourth
Rate $= k[A]^2$ (1).
(i) $2^2 = 4$ guna; (ii) $(1/2)^2 = 1/4$ (1).

=== L2 sa | First order equation
Derive the integrated rate equation for a first order reaction.
>>
(1) $\ce{R -> P}$: rate $= -\dfrac{d[R]}{dt} = k[R]$, to $\dfrac{d[R]}{[R]} = -k\,dt$.
(1) Integrate karo: $\ln[R] = -kt + I$. $t = 0$ pe $[R] = [R]_0$, to $I = \ln[R]_0$.
(1) $\ln\dfrac{[R]_0}{[R]} = kt$, yaani $k = \dfrac{2.303}{t}\log\dfrac{[R]_0}{[R]}$.

=== L2 sa | Hydrogen peroxide with iodide
The decomposition of $\ce{H2O2}$ in alkaline medium, catalysed by $\ce{I-}$, has the rate law rate $= k[\ce{H2O2}][\ce{I-}]$. It takes place in two steps:
1. $\ce{H2O2 + I- -> H2O + IO-}$ (slow)
2. $\ce{H2O2 + IO- -> H2O + I- + O2}$ (fast)

(i) What is the overall order? (ii) What is the molecularity of the slow step? (iii) Name the intermediate and the catalyst.
>> (i) 2 (ii) 2 (iii) IO⁻ and I⁻
(i) (1) Rate law ki powers ka jod: $1 + 1 = 2$.
(ii) (1) Slow step me $\ce{H2O2}$ aur $\ce{I-}$ dono takraate hain: bimolecular, molecularity 2.
(iii) (1) Intermediate: $\ce{IO-}$ (banta hai aur khatam ho jaata hai). Catalyst: $\ce{I-}$ (shuru me lagta hai, aakhir me wapas milta hai).

=== L2 sa | Catalyst and energy
Explain with an energy diagram how a catalyst increases the rate of a reaction. Why does it not change the equilibrium constant?
>>
(1) Catalyst reactants ke saath intermediate banake naya raasta deta hai, jiska activation energy kam hai.
(1) Diagram: catalyst wala peak neeche; reactants aur products ki energy same, to $\Delta H$ same.
(1) Catalyst forward aur backward dono reactions ko barabar tez karta hai aur $\Delta G$ nahi badalta, isliye $K$ same rehta hai; equilibrium bas jaldi aa jaata hai.

=== L2 la 5 | Zero and first order in full
(a) Derive the integrated rate equation and the half-life of a zero order reaction. (b) Sketch [R] against t for a zero order reaction and ln[R] against t for a first order reaction, and give the slope of each. (c) A first order reaction is 50% complete in 30 min. Find its rate constant and the time for 87.5% completion.
>> (c) k = 0.0231 min⁻¹; 90 min
(a) (2) Rate $= -\dfrac{d[R]}{dt} = k$, to $[R] = -kt + I$; $t = 0$ pe $I = [R]_0$, to $[R] = [R]_0 - kt$. Aadha: $\dfrac{[R]_0}{2} = [R]_0 - kt_{1/2}$, to $t_{1/2} = \dfrac{[R]_0}{2k}$.
(b) (1) Zero order: [R] vs t seedhi line, slope $-k$, intercept $[R]_0$. First order: ln[R] vs t seedhi line, slope $-k$, intercept $\ln[R]_0$.
(c) (2) $k = 0.693/30 = 0.0231$ min$^{-1}$. 87.5% poora = 12.5% bacha = 1/8 = 3 half-lives, to $t = 3\times30 = 90$ min.

=== L3 ar | Heating speeds it up
**Assertion (A):** The rate of a reaction increases with temperature.
**Reason (R):** On heating, the fraction of molecules with energy equal to or more than the activation energy increases.
>> a
Zyada molecules ke paas $E_a$ jitni energy, to zyada effective collisions. R sahi wajah hai.

=== L3 ar | Half-life of first order
**Assertion (A):** The half-life of a first order reaction does not depend on the initial concentration.
**Reason (R):** For a first order reaction, $t_{1/2} = 0.693/k$.
>> a
Formula me $[R]_0$ hai hi nahi: R hi A ki wajah hai.

=== L3 ar | Radioactive decay
**Assertion (A):** All radioactive decays follow first order kinetics.
**Reason (R):** The unit of the rate constant of a first order reaction is s⁻¹.
>> b
Dono sahi, par unit A ki wajah nahi. Asli wajah: decay ka rate bache hue nuclei ki sankhya ke proportional hai.

=== L3 ar | Ten degrees
**Assertion (A):** For many reactions, the rate constant nearly doubles for a 10 °C rise in temperature.
**Reason (R):** A catalyst lowers the activation energy of a reaction.
>> b
Dono sahi, par R alag baat hai. A ki wajah: temperature badhne pe $E \ge E_a$ wale molecules lagbhag double ho jaate hain.

=== L3 ar | Catalyst and equilibrium
**Assertion (A):** A catalyst increases the rate of a reaction.
**Reason (R):** A catalyst increases the equilibrium constant of the reaction.
>> c
A sahi. R galat: catalyst forward aur backward dono ko barabar tez karta hai, $K$ nahi badalta.

=== L3 ar | Zero order half-life
**Assertion (A):** The half-life of a zero order reaction is directly proportional to the initial concentration.
**Reason (R):** The rate of a zero order reaction depends on the concentration of the reactant.
>> c
A sahi ($t_{1/2} = [R]_0/2k$). R galat: zero order ka rate concentration pe depend nahi karta.

=== L3 ar | Order and coefficients
**Assertion (A):** The order of a reaction is always equal to the sum of the coefficients in the balanced equation.
**Reason (R):** The order of a reaction is found by experiment.
>> d
A galat: jaise $\ce{CHCl3 + Cl2 -> CCl4 + HCl}$ ka order 1.5 hai. R sahi.

=== L3 ar | Fractional molecularity
**Assertion (A):** The molecularity of a reaction can be a fraction.
**Reason (R):** Molecularity is defined only for elementary reactions.
>> d
A galat: molecularity hamesha whole number (1, 2, 3) hoti hai. R sahi.

=== L3 case 4 | Case: when a medicine expires
A medicine decomposes by first order kinetics with a half-life of 693 days at room temperature. It stops working well once 30% of it has decomposed. The label says "Store below 25 °C", and a chemist notes that the rate of decomposition halves for every 10 °C fall in temperature.
(i) Calculate the rate constant of the decomposition.
(ii) How long does the medicine stay effective at room temperature? (log 10/7 = 0.155)
(iii) Why is the half-life the same whether the bottle holds 10 g or 100 g?
(iv) By about how many times does the shelf life increase if the medicine is kept 20 °C cooler?
>> (i) 1.0 × 10⁻³ day⁻¹ (ii) about 357 days (iv) about 4 times
(i) $k = 0.693/693 = 1.0\times10^{-3}$ day$^{-1}$.
(ii) $t = \dfrac{2.303}{k}\log\dfrac{100}{70} = 2303\times0.155 = 357$ days (lagbhag ek saal).
(iii) First order me $t_{1/2} = 0.693/k$: initial amount pe depend nahi karti.
(iv) 20 °C thanda = do baar rate aadha, yaani rate 1/4: shelf life lagbhag 4 guna.

=== L3 case 4 | Case: reading an Arrhenius graph
A student measures the rate constant of a reaction at several temperatures and plots log k against 1/T. The points lie on a straight line with slope −5000 K and an intercept of 12 on the log k axis (k in s⁻¹).
(i) Write the Arrhenius equation in the form used for this graph.
(ii) Calculate the activation energy. (R = 8.314 J K⁻¹ mol⁻¹)
(iii) Find the pre-exponential factor A.
(iv) Find k at 500 K.
>> (ii) about 95.7 kJ mol⁻¹ (iii) 10¹² s⁻¹ (iv) 100 s⁻¹
(i) $\log k = \log A - \dfrac{E_a}{2.303RT}$.
(ii) Slope $= -\dfrac{E_a}{2.303R} = -5000$, to $E_a = 5000\times2.303\times8.314 = 95{,}700$ J mol$^{-1}$, lagbhag 95.7 kJ mol$^{-1}$.
(iii) $\log A = 12$, to $A = 10^{12}$ s$^{-1}$.
(iv) $\log k = 12 - \dfrac{5000}{500} = 2$, to $k = 100$ s$^{-1}$.

=== L3 mcq | Half-life grows with concentration
The half-life of a reaction doubles when its initial concentration is doubled. The order of the reaction is:
(a) zero
(b) first
(c) second
(d) third
>> a
$t_{1/2} = [R]_0/2k$: sirf zero order me $[R]_0$ ke proportional.

=== L3 mcq | Seventy-five percent
75% of a first order reaction is complete in 60 min. Its half-life is:
(a) 15 min
(b) 45 min
(c) 30 min
(d) 120 min
>> c
75% = 2 half-lives (100 se 50 se 25), to $t_{1/2} = 60/2 = 30$ min.

=== L3 mcq | Orders from initial rates
In a reaction between A and B, tripling [B] at constant [A] does not change the initial rate, while doubling [A] at constant [B] makes the rate 2.82 times. The orders with respect to A and B are:
(a) 1 and 0
(b) 2 and 1
(c) 1 and 1
(d) 1.5 and 0
>> d
B: rate same, to order 0. A: $2^x = 2.82$, to $x = 1.5$.

=== L3 sa | Collision theory
State the main ideas of the collision theory of reaction rates. Why does every collision not lead to a reaction?
>>
(1) Reactant molecules hard spheres jaise hain; reaction tabhi hota hai jab ye takraate hain. Rate collision frequency pe depend karta hai.
(1) Sirf effective collisions se product banta hai: takraane wale molecules ki energy threshold energy (average energy + $E_a$) ke barabar ya zyada ho.
(1) Aur orientation sahi ho: jaise $\ce{CH3Br + OH-}$ me $\ce{OH-}$ ko C pe, Br ki ulti taraf se takraana chahiye. Isliye har collision se reaction nahi hota.

=== L3 vsa | Ammonia on hot platinum
The decomposition of ammonia on a hot platinum surface at high pressure is a zero order reaction. Explain why.
>>
High pressure pe Pt ki poori surface $\ce{NH3}$ molecules se dhak jaati hai (saturated) (1).
Aur $\ce{NH3}$ dene se bhi rate nahi badhta; rate concentration pe depend nahi karta, isliye zero order (1).

=== L3 vsa | Paper does not catch fire by itself
Burning of paper in air is spontaneous ($\Delta G < 0$), yet paper does not catch fire on its own at room temperature. Why?
>>
Is reaction ka activation energy bahut zyada hai; room temperature pe bahut kam molecules ke paas itni energy hoti hai (1).
Maachis ki tili ki garmi $E_a$ jitni energy deti hai; uske baad reaction ki apni garmi use chalaati rehti hai (1).

=== L3 la 5 | Temperature, catalyst and a numerical
(a) Draw the energy profile of an exothermic reaction with and without a catalyst; mark $E_a$ and $\Delta H$. (b) Draw the distribution of kinetic energies of molecules at T and (T + 10) K, and use it to explain why the rate increases on heating. (c) The rate constant for the decomposition of ethyl iodide, $\ce{C2H5I(g) -> C2H4(g) + HI(g)}$, is 1.60 × 10⁻⁵ s⁻¹ at 600 K, and $E_a$ = 209 kJ mol⁻¹. Calculate k at 700 K.
>> (c) about 6.35 × 10⁻³ s⁻¹
(a) (2) Reactants se ek peak (activated complex) tak chadhai = $E_a$, phir products tak utaar (products reactants se neeche). Catalyst wala peak neeche: $E_a$ kam, $\Delta H$ same.
(b) (1) (T + 10) wala curve chapta aur daayin taraf khiska hua; $E_a$ ke aage ka area, yaani $E \ge E_a$ wale molecules, lagbhag double. Isliye effective collisions aur rate badhte hain.
(c) (2) $\log\dfrac{k_2}{k_1} = \dfrac{209000}{2.303\times8.314}\left(\dfrac{1}{600} - \dfrac{1}{700}\right) = 10916\times2.38\times10^{-4} = 2.60$. $\log k_2 = \log(1.60\times10^{-5}) + 2.60 = -4.796 + 2.599 = -2.197$, to $k_2 = 6.35\times10^{-3}$ s$^{-1}$.

=== L4 mcq | Catalyst lowers the barrier
At 300 K, a catalyst lowers the activation energy of a reaction by 20 kJ mol⁻¹ (A unchanged). The rate increases by a factor of about: (R = 8.314 J K⁻¹ mol⁻¹)
(a) 20
(b) 3 × 10³
(c) 8
(d) 3 × 10⁸
>> b
$\log\dfrac{k_{cat}}{k} = \dfrac{20000}{2.303\times8.314\times300} = 3.48$, to ratio $= 10^{3.48}\approx3\times10^3$.

=== L4 mcq | Ninety-nine point nine percent
For a first order reaction, the time needed for 99.9% completion is about:
(a) 2 half-lives
(b) 3.3 half-lives
(c) 10 half-lives
(d) 100 half-lives
>> c
$t = \dfrac{2.303}{k}\log1000 = \dfrac{6.909}{k}$ aur $t_{1/2} = \dfrac{0.693}{k}$: ratio lagbhag 10.

=== L4 mcq | Pressure in a gas reaction
The first order reaction A(g) → B(g) + C(g) starts with pure A at 0.4 atm. After 50 s the total pressure is 0.6 atm. The rate constant is about:
(a) 0.0693 s⁻¹
(b) 0.0277 s⁻¹
(c) 0.00693 s⁻¹
(d) 0.0139 s⁻¹
>> d
$P_A = 2P_0 - P_t = 0.8 - 0.6 = 0.2$ atm, yaani aadha: $t_{1/2} = 50$ s, to $k = 0.693/50 = 0.0139$ s$^{-1}$.

=== L4 num | Sulphuryl chloride
The first order decomposition $\ce{SO2Cl2(g) -> SO2(g) + Cl2(g)}$ at constant volume gave a total pressure of 0.5 atm at t = 0 and 0.6 atm at t = 100 s. Calculate the rate of the reaction when the total pressure is 0.65 atm.
>> about 7.8 × 10⁻⁴ atm s⁻¹
$P(\ce{SO2Cl2}) = 2P_0 - P_t$; 100 s pe $1.0 - 0.6 = 0.4$ atm.
$k = \dfrac{2.303}{100}\log\dfrac{0.5}{0.4} = \dfrac{2.303}{100}\times0.0969 = 2.23\times10^{-3}$ s$^{-1}$.
$P_t = 0.65$ atm pe $P(\ce{SO2Cl2}) = 1.0 - 0.65 = 0.35$ atm; rate $= kP = 2.23\times10^{-3}\times0.35 = 7.8\times10^{-4}$ atm s$^{-1}$.

=== L4 num | Hydrogen peroxide equation
The rate constant for the first order decomposition of $\ce{H2O2}$ is given by $\log k = 14.34 - \dfrac{1.25\times10^4\text{ K}}{T}$. Calculate $E_a$, and the temperature at which its half-life is 256 minutes.
>> about 239 kJ mol⁻¹; about 669 K
$\log k = \log A - \dfrac{E_a}{2.303RT}$ se tulna: $\dfrac{E_a}{2.303R} = 1.25\times10^4$ K.
$E_a = 1.25\times10^4\times2.303\times8.314 = 2.39\times10^5$ J mol$^{-1}$ $= 239$ kJ mol$^{-1}$.
$k = \dfrac{0.693}{256\times60} = 4.51\times10^{-5}$ s$^{-1}$, $\log k = -4.346$.
$T = \dfrac{1.25\times10^4}{14.34 + 4.346} = 669$ K.

=== L4 num | Ten and twenty-five percent
The time for 10% completion of a first order reaction at 298 K equals the time for 25% completion at 308 K. If A = 4 × 10¹⁰ s⁻¹, calculate $E_a$ and k at 318 K.
>> about 76.7 kJ mol⁻¹; about 1.03 × 10⁻² s⁻¹
Same time: $\dfrac{k_{308}}{k_{298}} = \dfrac{\log(100/75)}{\log(100/90)} = \dfrac{0.1249}{0.0458} = 2.73$.
$\log2.73 = 0.436 = \dfrac{E_a}{2.303\times8.314}\times\dfrac{10}{298\times308}$, to $E_a = 76{,}660$ J mol$^{-1}$, lagbhag 76.7 kJ mol$^{-1}$.
$\log k_{318} = \log(4\times10^{10}) - \dfrac{76660}{2.303\times8.314\times318} = 10.602 - 12.591 = -1.989$, to $k = 1.03\times10^{-2}$ s$^{-1}$.

=== L4 num | Strontium in bones
$\ce{^{90}Sr}$ has a half-life of 28.1 years. If 1 μg of it is absorbed into the bones of a newborn baby and none is lost, how much remains after 10 years and after 60 years?
>> 0.781 μg; 0.228 μg
$k = 0.693/28.1 = 0.02466$ year$^{-1}$.
10 years: $\log\dfrac{[R]_0}{[R]} = \dfrac{0.02466\times10}{2.303} = 0.1071$, to $[R] = 1/1.28 = 0.781$ μg.
60 years: $\log\dfrac{[R]_0}{[R]} = \dfrac{0.02466\times60}{2.303} = 0.6425$, to $[R] = 1/4.39 = 0.228$ μg.

=== L4 la 5 | Arrhenius in full
(a) Write the Arrhenius equation, and show how $E_a$ and A are found from a plot of ln k against 1/T. (b) The rate constants of a reaction at 500 K and 700 K are 0.02 s⁻¹ and 0.07 s⁻¹. Calculate $E_a$ and A.
>> (b) Ea ≈ 18.2 kJ mol⁻¹, A ≈ 1.6 s⁻¹
(a) (2) $k = Ae^{-E_a/RT}$, to $\ln k = \ln A - \dfrac{E_a}{R}\cdot\dfrac1T$. ln k vs 1/T seedhi line: slope $= -E_a/R$ (to $E_a = -R\times$ slope), intercept $= \ln A$.
(b) (3) $\log\dfrac{0.07}{0.02} = 0.544 = \dfrac{E_a}{2.303\times8.314}\times\dfrac{700 - 500}{500\times700}$, to $E_a = 18{,}230$ J mol$^{-1}$, lagbhag 18.2 kJ mol$^{-1}$. $\log A = \log0.02 + \dfrac{18230}{2.303\times8.314\times500} = -1.699 + 1.904 = 0.205$, to $A = 1.6$ s$^{-1}$.
`
});
}
