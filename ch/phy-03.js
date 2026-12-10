{
const F = PCM.F;
const figDrift = (() => {
  let s = F.rect(60, 40, 320, 90, 'sh', 14);
  s += F.ar(150, 20, 290, 20, 'r') + F.t(300, 25, 'E', 'it', 'start');
  const pts = [[330, 80], [300, 55], [310, 102], [272, 110], [256, 62], [222, 76], [236, 106], [192, 96], [176, 56], [150, 80], [160, 108], [116, 90]];
  s += F.wire(pts, 'm');
  pts.slice(1, -1).forEach(q => { s += F.dot(q[0], q[1], 'mf'); });
  s += F.q(330, 80, -1, 8) + F.q(116, 90, -1, 8);
  s += F.ar(300, 148, 140, 148, 'a') + F.t(220, 168, 'net drift: E ke opposite', 'ac');
  return F.svg(420, 176, s, 'Electron path in a conductor: random collisions with slow net drift opposite to the field');
})();
const figVI = (() => {
  let s = F.ar(30, 160, 190, 160, 'k') + F.ar(30, 160, 30, 20, 'k') + F.t(196, 164, 'V', 'it', 'start') + F.t(30, 14, 'I', 'it');
  s += F.ln(30, 160, 175, 40, 'a') + F.t(110, 185, '(a) ohmic: straight line', 'sm');
  s += F.ar(220, 120, 410, 120, 'k') + F.ar(300, 176, 300, 20, 'k') + F.t(414, 124, 'V', 'it', 'start') + F.t(300, 14, 'I', 'it');
  s += F.p('M225,123 L300,121 C335,119 360,104 385,26', 'r') + F.t(320, 185, '(b) non-ohmic (diode)', 'sm');
  return F.svg(430, 192, s, 'V-I graphs: ohmic straight line and non-linear diode curve');
})();
const figRT = (() => {
  let s = F.ar(50, 170, 400, 170, 'k') + F.ar(50, 170, 50, 15, 'k') + F.t(404, 174, 'T', 'it', 'start') + F.t(50, 10, 'ρ', 'it');
  s += F.p('M55,150 C130,149 210,110 380,40', 'r') + F.t(372, 32, 'metal (Cu)', 'sm', 'end');
  s += F.p('M55,112 L380,100', 'a') + F.t(372, 92, 'alloy (nichrome)', 'sm', 'end');
  s += F.p('M58,24 C90,118 160,158 380,164', 'b') + F.t(112, 56, 'semiconductor', 'sm', 'start');
  return F.svg(420, 182, s, 'Resistivity versus temperature for a metal, an alloy and a semiconductor');
})();
const figEmf = (() => {
  let s = F.rect(44, 16, 104, 48, 'm d', 6);
  s += F.cell(52, 40, 92, 40) + F.res(92, 40, 140, 40) + F.wire([[140, 40], [200, 40]]) + F.res(200, 40, 200, 150) + F.wire([[200, 150], [24, 150], [24, 40], [52, 40]]);
  s += F.t(72, 82, 'E', 'it') + F.t(116, 82, 'r', 'it') + F.t(214, 100, 'R', 'it', 'start') + F.ar(90, 150, 134, 150, 'r') + F.t(112, 170, 'I', 'it');
  s += F.dot(44, 40) + F.dot(148, 40) + F.t(96, 112, 'V = E − Ir', 'ac');
  s += F.ar(270, 170, 420, 170, 'k') + F.ar(270, 170, 270, 18, 'k') + F.t(280, 26, 'V', 'it', 'start') + F.t(424, 174, 'I', 'it', 'start');
  s += F.ln(270, 45, 395, 170, 'a') + F.t(262, 50, 'E', 'it', 'end') + F.t(395, 190, 'E/r', 'it') + F.t(338, 100, 'slope = −r', 'sm', 'start');
  return F.svg(440, 196, s, 'Cell with internal resistance driving a resistor, and terminal voltage V versus current I');
})();
const figCells = (() => {
  let s = F.cell(20, 60, 64, 60) + F.res(64, 60, 112, 60) + F.cell(112, 60, 156, 60) + F.res(156, 60, 204, 60);
  s += F.dot(20, 60) + F.dot(112, 60) + F.dot(204, 60) + F.t(20, 86, 'A') + F.t(112, 86, 'B') + F.t(204, 86, 'C');
  s += F.t(42, 36, 'E₁', 'sm') + F.t(88, 42, 'r₁', 'sm') + F.t(134, 36, 'E₂', 'sm') + F.t(180, 42, 'r₂', 'sm') + F.t(112, 128, '(a) series');
  s += F.wire([[240, 90], [258, 90]]) + F.wire([[400, 90], [420, 90]]) + F.dot(258, 90) + F.dot(400, 90) + F.t(250, 84, 'B₁', '', 'end') + F.t(408, 84, 'B₂', '', 'start');
  s += F.wire([[258, 90], [258, 46], [282, 46]]) + F.cell(282, 46, 322, 46) + F.res(322, 46, 372, 46) + F.wire([[372, 46], [400, 46], [400, 90]]);
  s += F.wire([[258, 90], [258, 134], [282, 134]]) + F.cell(282, 134, 322, 134) + F.res(322, 134, 372, 134) + F.wire([[372, 134], [400, 134], [400, 90]]);
  s += F.t(302, 24, 'E₁', 'sm') + F.t(347, 30, 'r₁', 'sm') + F.t(302, 166, 'E₂', 'sm') + F.t(347, 158, 'r₂', 'sm') + F.t(330, 94, '(b) parallel', 'sm');
  return F.svg(430, 176, s, 'Two cells in series and two cells in parallel');
})();
const figKirch = (() => {
  let s = F.wire([[40, 62], [40, 30], [320, 30], [320, 62]]) + F.wire([[40, 138], [40, 170], [320, 170], [320, 138]]);
  s += F.cell(40, 62, 40, 100) + F.res(40, 100, 40, 138) + F.cell(320, 62, 320, 100) + F.res(320, 100, 320, 138);
  s += F.res(180, 30, 180, 170) + F.dot(180, 30) + F.dot(180, 170);
  s += F.t(26, 86, '12 V', 'sm', 'end') + F.t(30, 124, '2 Ω', 'sm', 'end') + F.t(334, 86, '6 V', 'sm', 'start') + F.t(332, 124, '2 Ω', 'sm', 'start') + F.t(194, 104, '4 Ω', 'sm', 'start');
  s += F.ar(70, 30, 112, 30, 'r') + F.t(91, 22, 'I₁', 'sm') + F.ar(290, 30, 248, 30, 'r') + F.t(269, 22, 'I₂', 'sm');
  s += F.ar(166, 44, 166, 70, 'r') + F.t(160, 62, 'I₁ + I₂', 'sm', 'end');
  s += F.t(110, 104, 'loop 1', 'ac') + F.t(250, 104, 'loop 2', 'ac');
  return F.svg(380, 182, s, 'Two-loop circuit for Kirchhoff rules');
})();
const figWheat = (() => {
  let s = F.res(50, 110, 170, 30) + F.res(170, 30, 290, 110) + F.res(50, 110, 170, 182) + F.res(170, 182, 290, 110);
  s += F.ln(170, 30, 170, 93) + F.meter(170, 106, 'G') + F.ln(170, 119, 170, 182);
  s += F.wire([[50, 110], [50, 222], [140, 222]]) + F.cell(140, 222, 200, 222) + F.wire([[200, 222], [290, 222], [290, 110]]);
  [[50, 110], [170, 30], [290, 110], [170, 182]].forEach(q => { s += F.dot(q[0], q[1]); });
  s += F.t(38, 114, 'A', '', 'end') + F.t(170, 20, 'B') + F.t(302, 114, 'C', '', 'start') + F.t(182, 200, 'D', '', 'start');
  s += F.t(96, 60, 'P', 'it') + F.t(244, 60, 'Q', 'it') + F.t(96, 166, 'R', 'it') + F.t(244, 166, 'S', 'it');
  s += F.t(134, 94, 'I₁', 'sm') + F.t(134, 140, 'I₂', 'sm') + F.t(182, 76, 'Ig', 'sm', 'start') + F.t(170, 246, 'E');
  return F.svg(340, 252, s, 'Wheatstone bridge with arms P, Q, R, S and galvanometer between B and D');
})();

PCM.add({
id: 'phy-03',
figs: { drift: figDrift, vi: figVI, rt: figRT, emf: figEmf, cells: figCells, kirch: figKirch, wheat: figWheat },
intro: R`
Ab charges ruke hue nahi, **chal rahe hain**. Is chapter me current ka microscopic picture (drift velocity), Ohm's law ka asli matlab, resistance pe temperature ka asar, cell ka emf aur internal resistance, aur circuits solve karne ke do hathiyaar: **Kirchhoff's rules** aur **Wheatstone bridge**. Unit I + II ke 16 marks me se is chapter ka hissa aam taur pe **5-7 marks**.

## Board me kya aata hai
- **Derivations:** $I = neAv_d$, $v_d = eE\tau/m$, $\rho = m/ne^2\tau$, cells in series/parallel, Wheatstone bridge ka balance condition.
- **Numericals:** drift velocity, temperature coefficient, terminal voltage, cells ke combinations, Kirchhoff se currents, power.
- **Graphs:** V-I (ohmic/non-ohmic), $\rho$-T (metal, alloy, semiconductor), terminal voltage vs current.

## Pehle se aana chahiye
- Class 10: $V = IR$, resistors series/parallel, $P = VI$. Lesson 1 me jaldi se dohra denge.
- Chapter 2: potential difference ka matlab (work per unit charge).

*> Kirchhoff ke numericals me sabse zyada marks katte hain sign galat lagane se. Lesson 9 ka sign convention table pakka kar lena.
`,
les: [
{ id: 'basics', lv: 0, t: 'Current kya hai + Class 10 recap', md: R`
## Current = charge ka flow rate
Pipe me paani jitni tezi se behta hai, wire me charge waise behta hai:
$$I = \frac{q}{t}\ \ (\text{steady}),\qquad I = \frac{dq}{dt}\ \ (\text{general})$$
- Unit: **ampere** (A) = C/s. Scalar (direction hai par vector addition nahi hota).
- **Conventional current** ki direction = positive charge ki direction. Metal me asal me electrons chalte hain, ulti direction me.
- 1 A me har second lagbhag $6.25\times10^{18}$ electrons kisi cross-section se guzarte hain ($1/1.6\times10^{-19}$).

## Current kyun behta hai
Battery wire ke andar **electric field** bana deti hai. Field electrons pe force lagata hai aur woh dheere-dheere ek direction me khisakne lagte hain. Bina potential difference ke, electrons sirf random ghoomte hain, net current zero.

## Ohm's law (Class 10 wala)
Temperature aur baaki physical conditions same rahein to $V\propto I$:
$$V = IR$$
$R$ = resistance, unit ohm ($\Omega$) = V/A.

## Resistors jodna (tool ki tarah kaam aayega)
| Series | Parallel |
|---|---|
| Same current | Same voltage |
| $R = R_1+R_2+\dots$ | $\dfrac1R = \dfrac1{R_1}+\dfrac1{R_2}+\dots$ |
| Total sabse bade se bhi bada | Total sabse chhote se bhi chhota |

> Do parallel resistors ka shortcut: $R = \dfrac{R_1R_2}{R_1+R_2}$ (product / sum). Do barabar $R$ parallel me: $R/2$.

?> 6 Ω aur 3 Ω parallel, uske series me 2 Ω. Total? || Parallel: $18/9 = 2\ \Omega$. Series me 2 Ω: **4 Ω**.
?> Wire se 2 minute me 240 C charge guzra. Current? || $I = 240/120 = 2$ A.
` },
{ id: 'drift', lv: 1, t: 'Drift velocity, relaxation time, mobility', md: R`
## Bina field ke
Metal me free electrons bahut tez (lagbhag $10^5$ m/s) **random** ghoomte hain aur ions se takraate rehte hain. Har direction barabar, to **average velocity zero**, net current zero.

## Field lagane pe
[[fig:drift|Collisions ke beech electron thoda-thoda field ke opposite khisakta hai]]
Har electron pe force $-e\vec E$, acceleration $\vec a = -\dfrac{e\vec E}{m}$. Collision ke baad electron random direction me nikalta hai, phir agli collision tak accelerate hota hai.

**Relaxation time** $\tau$: do lagataar collisions ke beech ka **average time** (copper me $\sim10^{-14}$ s).

**Drift velocity** $v_d$: field me electrons ki **average velocity**.

## Derivation: $v_d = -eE\tau/m$ (2 marks)
$i$-th electron ki velocity, uski aakhri collision ke time $t_i$ baad:
$$\vec v_i = \vec u_i - \frac{e\vec E}{m}t_i$$
Sab electrons ka average lo: $\overline{\vec u_i} = 0$ (collision ke baad random), aur $\overline{t_i} = \tau$:
$$\vec v_d = -\frac{e\vec E}{m}\tau$$
Minus sign: electrons field ke **opposite** drift karte hain.

## Derivation: $I = neAv_d$ (3 marks)
Wire: cross-section $A$, free electrons per unit volume $n$. Time $\Delta t$ me jo electrons cross-section se $v_d\Delta t$ doori ke andar hain, woh sab cross kar jaayenge.
- Volume $= Av_d\Delta t$, electrons $= nAv_d\Delta t$, charge $= neAv_d\Delta t$.
$$I = \frac{\Delta q}{\Delta t} = neAv_d$$
**Current density** $j = I/A = nev_d$ (vector, unit A/m²).

## Mobility
$$\mu = \frac{|v_d|}{E} = \frac{e\tau}{m}$$
Unit: m² V⁻¹ s⁻¹. Per unit field kitni drift velocity milti hai.

## Example (NCERT)
Copper wire, $A = 1.0\times10^{-7}$ m², $I = 1.5$ A, $n = 8.5\times10^{28}$ m⁻³:
Pehle denominator: $neA = 8.5\times10^{28}\times1.6\times10^{-19}\times10^{-7} = 1.36\times10^{3}$
$$v_d = \frac{I}{neA} = \frac{1.5}{1.36\times10^{3}} = 1.1\times10^{-3}\ \text{m/s}$$
Sirf **1 mm per second**!

!> Itni slow drift ke bawajood switch dabate hi bulb kyun jalta hai? Kyunki **electric field** poore circuit me lagbhag light ki speed se ban jaata hai, aur har jagah ke electrons ek saath drift shuru kar dete hain. Bulb ke filament ke electrons ko battery se aana nahi padta.

?> Same current, wire ka diameter double. Drift velocity? || $v_d = I/neA$, $A\propto d^2$ chaar guna, to $v_d$ **one-fourth**.
` },
{ id: 'ohm-micro', lv: 2, t: 'Ohm\'s law drift se + resistivity', md: R`
## Derivation: $\rho = \dfrac{m}{ne^2\tau}$ (3 marks, bahut important)
$I = neAv_d$ aur $v_d = \dfrac{eE\tau}{m}$ (magnitude):
$$I = neA\frac{eE\tau}{m} = \frac{ne^2\tau A}{m}E$$
Length $l$ ke wire pe potential difference $V$: $E = V/l$
$$I = \frac{ne^2\tau A}{ml}V\ \Rightarrow\ V = \left(\frac{m}{ne^2\tau}\right)\frac{l}{A}\,I$$
Ye $V = IR$ hai, jahan
$$R = \rho\frac lA,\qquad \rho = \frac{m}{ne^2\tau}$$
- **Resistivity** $\rho$: sirf **material** ($n$) aur **temperature** ($\tau$) pe depend, size/shape pe nahi. Unit $\Omega$ m.
- **Conductivity** $\sigma = 1/\rho = \dfrac{ne^2\tau}{m}$, unit S/m (siemens/metre).
- **Vector form:** $\vec j = \sigma\vec E$ (microscopic Ohm's law).

## R kis pe depend
$$R = \rho\frac lA$$
- $R\propto l$, $R\propto1/A$, material, temperature.
- **Wire ko kheencha** (volume same, $Al$ constant): length $n$ guna to area $1/n$ guna, **$R\to n^2R$**. Resistivity same.

## Example
Copper: $\rho = 1.7\times10^{-8}\ \Omega$ m, $n = 8.5\times10^{28}$. Relaxation time:
Denominator: $ne^2\rho = 8.5\times10^{28}\times(1.6\times10^{-19})^2\times1.7\times10^{-8} = 3.7\times10^{-17}$
$$\tau = \frac{m}{ne^2\rho} = \frac{9.1\times10^{-31}}{3.7\times10^{-17}} \approx 2.5\times10^{-14}\ \text{s}$$

!> "Resistance aur resistivity" ka farak exam me poochha jaata hai. Wire kaat ke aadha karo: $R$ aadha, $\rho$ same.

?> 10 Ω wire ko kheench ke length double kar di. Nayi resistance? || $n = 2$: $R = 4\times10 = 40\ \Omega$.
` },
{ id: 'vi', lv: 1, t: 'V-I characteristics: ohmic aur non-ohmic', md: R`
## Ohmic conductors
Metals (fixed temperature pe): V-I graph **straight line through origin**, slope $= 1/R$ (I vs V) ya $R$ (V vs I).

[[fig:vi|Ohmic vs non-ohmic]]

## Ohm's law kab fail hota hai (non-ohmic)
1. **V-I relation non-linear:** V double karo to I double nahi hota (e.g., filament bulb jab garam hota hai, diode).
2. **Direction pe depend:** V ka sign ulta karo to same magnitude ka current nahi milta (e.g., **p-n junction diode**: forward me zyada, reverse me lagbhag zero).
3. **Non-unique relation:** ek hi V ke liye ek se zyada I (e.g., **GaAs**, isme negative resistance region bhi hota hai jahan V badhane pe I ghatta hai).

> Ohm's law nature ka fundamental law nahi, sirf kuch materials ka **behaviour** hai. Kirchhoff's rules zyada general hain (charge aur energy conservation pe based).

## Graph se resistance
- V-I graph (V on y, I on x) me **zyada slope = zyada R**.
- Do temperatures pe same wire: zyada temperature wala graph (V vs I) **zyada steep** (metal ka R temperature ke saath badhta hai).

?> I-V graph (I on y-axis) me do lines: A ka slope zyada, B ka kam. Kiski resistance zyada? || B ki. I vs V graph ka slope $= 1/R$, to kam slope = zyada R.
` },
{ id: 'temp', lv: 1, t: 'Resistivity aur temperature', md: R`
## Metals
$$\rho_T = \rho_0\left[1+\alpha(T-T_0)\right]$$
$$R_T = R_0\left[1+\alpha(T-T_0)\right]$$
**Temperature coefficient of resistivity** $\alpha$: per degree rise me resistivity ka fractional change. Metals ke liye **positive** (copper $\approx4\times10^{-3}$ °C⁻¹).
$$\alpha = \frac{R_2-R_1}{R_1(T_2-T_1)}$$
[[fig:rt|Teen tarah ke materials]]

## Kyun? ($\rho = m/ne^2\tau$ se samjho)
- **Metal:** $n$ temperature se lagbhag nahi badalta. Garam karne pe ions zyada vibrate karte hain, collisions zyada, **$\tau$ ghatta**, $\rho$ badhta hai.
- **Semiconductor/insulator:** garam karne pe **$n$ bahut tezi se badhta** hai (bonds tootte hain), ye $\tau$ ke ghatne se zyada asar karta hai. $\rho$ **ghatta** hai, $\alpha$ negative.
- **Alloys** (nichrome, manganin, constantan): resistivity zyada aur $\alpha$ **bahut chhota**. Isliye standard resistors (manganin) aur heaters (nichrome) me use.

## Example (NCERT toaster)
Nichrome element: room temperature 27 °C pe $R = 75.3\ \Omega$. 230 V pe steady current 2.68 A. $\alpha = 1.70\times10^{-4}$ °C⁻¹. Steady temperature?
- Hot resistance $R_T = 230/2.68 = 85.8\ \Omega$.
- $T-27 = \dfrac{R_T-R_0}{R_0\alpha} = \dfrac{85.8-75.3}{75.3\times1.7\times10^{-4}} = \dfrac{10.5}{0.0128} \approx 820$ °C.
- $T\approx847$ °C.

!> $\alpha$ wale formula me $R_1$ (reference wala) denominator me aata hai. Chhota temperature range ho to $R_1$ ki jagah $R_0$ lene se answer thoda hi badlega, par exam me jo reference diya ho wahi lo.

?> Silver wire: 27.5 °C pe 2.1 Ω, 100 °C pe 2.7 Ω. α? || $\alpha = \dfrac{2.7-2.1}{2.1\times72.5} = \dfrac{0.6}{152.25} \approx 0.0039$ °C⁻¹.
` },
{ id: 'power', lv: 1, t: 'Electrical energy aur power', md: R`
## Power
Charge $q$ jab potential difference $V$ se girta hai to energy $qV$ deta hai. Per second:
$$P = VI = I^2R = \frac{V^2}{R}$$
- Unit watt (W). Resistor me ye energy **heat** banti hai (Joule heating).
- Energy $W = Pt$. Commercial unit: **1 kWh** $= 3.6\times10^6$ J (1 "unit" bijli).

## Kaun sa formula kab
| Situation | Use karo | Kyun |
|---|---|---|
| Series me (same I) | $P = I^2R$ | Zyada R, zyada power |
| Parallel me (same V) | $P = V^2/R$ | Kam R, zyada power |

## Bulb ke rating se resistance
"100 W, 220 V": $R = V^2/P = 220^2/100 = 484\ \Omega$. "60 W, 220 V": $R = 806.7\ \Omega$.
- **Series** me jodo: same current, $P = I^2R$, to **60 W wala zyada chamkega** (R zyada).
- **Parallel** me (normal ghar ki wiring): same V, $P = V^2/R$, **100 W zyada chamkega**.

## Transmission lines
Power $P$ ko line resistance $R_c$ se voltage $V$ pe bhejo: current $I = P/V$, loss $= I^2R_c = \dfrac{P^2R_c}{V^2}$. Isliye power **high voltage** pe bheji jaati hai (step-up transformer, chapter 7).

?> 1 kW heater roz 2 ghante, 30 din. Kitne unit? ₹7 per unit pe bill? || $1\times2\times30 = 60$ kWh = 60 unit. Bill ₹420.
` },
{ id: 'emf', lv: 2, t: 'EMF, internal resistance, terminal voltage', md: R`
## EMF ($\varepsilon$ ya $E$)
Cell ke andar chemical reactions charge ko low potential se high potential terminal tak "dhakel" ke le jaati hain. Unit positive charge ko poore circuit me ghumaane me cell jo kaam karta hai = **emf**. Open circuit (current zero) me terminals ke beech ka potential difference = emf.

> Naam "electromotive **force**" hai par ye force nahi, **potential difference** jaisa hai (unit volt).

## Internal resistance $r$
Cell ka electrolyte bhi current ko rokta hai. $r$ depend karta hai: electrolyte ki nature aur concentration, electrodes ke beech doori, electrodes ka area, temperature.

[[fig:emf|Cell + external resistor, aur V vs I graph]]

## Terminal voltage
External resistance $R$ jodo:
$$I = \frac{E}{R+r},\qquad V = IR = E - Ir$$
- **Discharging** (cell current de raha): $V = E - Ir < E$.
- **Charging** (bahar se current cell me ulta ghusaya): $V = E + Ir > E$.
- **Open circuit** ($I = 0$): $V = E$.
- **Short circuit** ($R = 0$): $I_{max} = E/r$, $V = 0$.
- $r = \left(\dfrac EV - 1\right)R$ (useful formula).

## V vs I graph
Straight line: **y-intercept = E**, **x-intercept = E/r** (short circuit current), **slope = $-r$**.

## Examples
1. $E = 10$ V, $r = 3\ \Omega$, current 0.5 A: $R + 3 = 20\Rightarrow R = 17\ \Omega$, terminal $V = 0.5\times17 = 8.5$ V.
2. **Charging (NCERT):** battery $E = 8$ V, $r = 0.5\ \Omega$, 120 V DC supply + series 15.5 Ω. $I = \dfrac{120-8}{15.5+0.5} = 7$ A. Terminal voltage $= E + Ir = 8 + 3.5 = 11.5$ V.

!> Charging me emf supply ke against kaam karta hai, isliye net driving voltage $120-8$ hai, $120+8$ nahi.

?> Graph: V-axis intercept 6 V, I-axis intercept 3 A. E aur r? || $E = 6$ V, $r = E/I_{sc} = 6/3 = 2\ \Omega$.
` },
{ id: 'cells', lv: 2, t: 'Cells in series aur parallel', md: R`
[[fig:cells|Do cells: series aur parallel]]
## Series (derivation)
A se C tak: $V_{AC} = V_{AB} + V_{BC} = (E_1 - Ir_1) + (E_2 - Ir_2)$
$$V_{AC} = (E_1+E_2) - I(r_1+r_2)$$
Ye ek single cell jaisa hai: $E_{eq} = E_1 + E_2$, $r_{eq} = r_1 + r_2$.
- Ek cell ulta laga ho: $E_{eq} = E_1 - E_2$ (internal resistances phir bhi add).
- $n$ identical cells series me, external $R$: $I = \dfrac{nE}{R+nr}$.

## Parallel (derivation)
$B_1$ pe current bant-ta hai: $I = I_1 + I_2$. Dono cells ke across same $V$:
$$V = E_1 - I_1r_1 = E_2 - I_2r_2$$
$$\Rightarrow\ I_1 = \frac{E_1-V}{r_1},\quad I_2 = \frac{E_2-V}{r_2}$$
Add karo: $I = \dfrac{E_1}{r_1}+\dfrac{E_2}{r_2} - V\left(\dfrac1{r_1}+\dfrac1{r_2}\right)$, to
$$V = \frac{E_1r_2+E_2r_1}{r_1+r_2} - I\frac{r_1r_2}{r_1+r_2}$$
$$E_{eq} = \frac{E_1r_2+E_2r_1}{r_1+r_2},\qquad \frac1{r_{eq}} = \frac1{r_1}+\frac1{r_2}$$
Yaad rakhne ka tareeka: $\dfrac{E_{eq}}{r_{eq}} = \dfrac{E_1}{r_1}+\dfrac{E_2}{r_2}$.
- $m$ identical cells parallel me: $E_{eq} = E$, $r_{eq} = r/m$, $I = \dfrac{E}{R + r/m}$.

## Example
$E_1 = 2$ V, $r_1 = 1\ \Omega$ aur $E_2 = 4$ V, $r_2 = 2\ \Omega$ parallel me, bahar 2 Ω:
$E_{eq} = \dfrac{2\times2+4\times1}{3} = \dfrac83$ V, $r_{eq} = \dfrac23\ \Omega$, $I = \dfrac{8/3}{2+2/3} = 1$ A.

## Kab kaunsa
- $R\gg r$: **series** (zyada emf, current badhta hai).
- $R\ll r$: **parallel** (internal resistance kam hoti hai).

?> Do identical cells (E, r) parallel me. Equivalent? || $E_{eq} = E$ (same), $r_{eq} = r/2$.
` },
{ id: 'kirchhoff', lv: 2, t: 'Kirchhoff\'s rules', md: R`
## Rule 1: Junction rule (current law)
Kisi junction pe **aane wale currents ka sum = jaane wale currents ka sum**. $\sum I = 0$.
**Basis:** charge conservation (junction pe charge jama nahi hota).

## Rule 2: Loop rule (voltage law)
Kisi bhi **closed loop** me potential changes ka algebraic sum **zero**. $\sum\Delta V = 0$.
**Basis:** energy conservation (electrostatic force conservative; ghoom ke wapas aao to potential same).

## Sign convention (loop me chalte hue)
| Element | Kis direction me chale | Potential change |
|---|---|---|
| Resistor | Current ki direction me | $-IR$ |
| Resistor | Current ke ulta | $+IR$ |
| Cell | $-$ se $+$ terminal (andar se) | $+E$ |
| Cell | $+$ se $-$ terminal | $-E$ |

## Solve karne ke steps
1. Har branch me current ki direction **maan lo** (galat nikli to answer negative aayega, koi baat nahi).
2. Junction rule se unknowns kam karo.
3. Jitne unknowns bache, utne independent loops chuno, har loop pe loop rule.
4. Equations solve karo. Negative answer = actual direction ulti.

## Worked example
[[fig:kirch|Do batteries, teen branches]]
Junction rule se middle branch me $I_1 + I_2$.
- **Loop 1** (left + middle): $12 - 2I_1 - 4(I_1+I_2) = 0\Rightarrow 3I_1 + 2I_2 = 6$
- **Loop 2** (right + middle): $6 - 2I_2 - 4(I_1+I_2) = 0\Rightarrow 2I_1 + 3I_2 = 3$
Solve: pehli $\times3$ minus doosri $\times2$: $5I_1 = 12\Rightarrow I_1 = 2.4$ A. Phir $I_2 = \dfrac{6-3(2.4)}{2} = -0.6$ A.
- $I_2$ negative: 0.6 A asal me **neeche** jaata hai 6 V battery me, yaani woh **charge ho rahi** hai.
- Middle (4 Ω): $I_1 + I_2 = 1.8$ A. Check loop 1: $12 - 4.8 - 7.2 = 0$ ✓.

!> Ek loop pe chalna shuru karo to wahi direction (clockwise ya anticlockwise) poore loop me rakho. Beech me badla to signs gadbad.

?> Junction pe 3 A aur 2 A aa rahe, ek wire se 4 A ja raha. Chauthe wire me? || $3 + 2 = 4 + I\Rightarrow I = 1$ A, **bahar** ja raha.
` },
{ id: 'wheatstone', lv: 2, t: 'Wheatstone bridge', md: R`
## Setup
Chaar resistors $P, Q, R, S$ ek diamond me; ek diagonal (A-C) pe battery, doosre (B-D) pe galvanometer.
[[fig:wheat|Wheatstone bridge]]

## Balance condition (derivation, 3 marks)
**Balanced** bridge: galvanometer me current zero, $I_g = 0$. Iska matlab B aur D same potential pe.
- $I_g = 0$, to $P$ aur $Q$ me same current $I_1$; $R$ aur $S$ me same current $I_2$.
- Loop ABDA (Kirchhoff): $-I_1P + 0\cdot G + I_2R = 0\Rightarrow I_1P = I_2R$
- Loop BCDB: $-I_1Q + I_2S + 0\cdot G = 0\Rightarrow I_1Q = I_2S$
- Divide:
$$\frac PQ = \frac RS$$
Teen resistances pata hon to chautha (unknown) nikaal sakte ho.

## Important baatein
- Balanced bridge me galvanometer wali branch **hata do** (ya koi bhi resistance rakho), kuch nahi badalta. Equivalent resistance seedha nikal jaati hai: $(P+Q)\parallel(R+S)$.
- Battery aur galvanometer **interchange** karo to bhi balance rehta hai (condition $P/R = Q/S$ wahi equation hai).
- Bridge sabse sensitive tab hota hai jab chaaron resistances lagbhag barabar hon.

## Example
$P = 10\ \Omega$, $Q = 30\ \Omega$, $R = 20\ \Omega$: balance ke liye $S = \dfrac{QR}{P} = \dfrac{30\times20}{10} = 60\ \Omega$.
Balanced bridge, $P$-$Q$ branch $= 40\ \Omega$, $R$-$S$ branch $= 80\ \Omega$, parallel: $R_{eq} = \dfrac{40\times80}{120} = 26.7\ \Omega$.

> Syllabus me Wheatstone bridge hai, par **meter bridge aur potentiometer nahi**. Meter bridge sirf practical file me aata hai.

?> 2, 4, 3, 6 Ω bridge (P, Q, R, S). Balanced? || $P/Q = 2/4 = 0.5$, $R/S = 3/6 = 0.5$. Haan, balanced.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Kya badla, kya same (drift velocity)
$v_d = \dfrac{eE\tau}{m} = \dfrac{eV\tau}{ml}$ aur $v_d = \dfrac{I}{neA}$.
| Change | $v_d$ |
|---|---|
| Same V, length double | Aadha ($E = V/l$ aadha) |
| Same V, diameter double | Same ($E$ same) |
| Same I, diameter double | One-fourth |
| Temperature badha (metal) | Ghatta ($\tau$ ghatta) |

## Pattern 2: Stretching
Length $n$ guna: $R\to n^2R$. Thoda kheencha (10%): $R\to1.21R$ (21% badhi, "double percentage" approx).

## Pattern 3: Maximum power transfer (competency)
External $R$ me power $P = \dfrac{E^2R}{(R+r)^2}$. Ye **maximum** jab $R = r$:
$$P_{max} = \frac{E^2}{4r}$$
Example: $E = 6$ V, $r = 2\ \Omega$: $P_{max} = 36/8 = 4.5$ W. (Is waqt efficiency sirf 50%.)

## Pattern 4: Ulta laga cell
$n$ identical cells series me, $m$ ulte: $E_{eq} = (n-2m)E$, $r_{eq} = nr$ (internal resistance sab ki add hoti hai, chahe ulte hon).

## Pattern 5: Symmetry (cube of 12 equal resistors)
Diagonally opposite corners ke beech: current pehle 3 barabar raston me, phir 6 me, phir 3 me bant-ta hai. $V = \dfrac I3R + \dfrac I6R + \dfrac I3R$, to
$$R_{eq} = \frac56R$$

## Pattern 6: Unbalanced bridge
$P/Q\ne R/S$ ho to galvanometer me current aata hai. Kirchhoff se teen loop equations (ya B, D ke potentials) likh ke solve karo. Bridge "almost" balanced dikhe to bhi ratio check karo.

!> Ideal ammeter: resistance zero (series me). Ideal voltmeter: resistance infinite (parallel me). Ulta jodne pe circuit badal jaata hai.
` }
],
fs: R`
## Current aur drift
- $I = dq/dt$; $I = neAv_d$; $j = I/A = nev_d$
- $v_d = \dfrac{eE\tau}{m}$; mobility $\mu = \dfrac{v_d}{E} = \dfrac{e\tau}{m}$

## Resistance
- $V = IR$; $R = \rho\dfrac lA$; $\rho = \dfrac{m}{ne^2\tau}$; $\sigma = \dfrac1\rho$; $\vec j = \sigma\vec E$
- Stretch $n$ guna: $R\to n^2R$
- $R_T = R_0[1+\alpha(T-T_0)]$; $\alpha = \dfrac{R_2-R_1}{R_1(T_2-T_1)}$
- Metal: $\alpha>0$; semiconductor: $\alpha<0$; alloy: $\alpha$ bahut chhota

## Power
- $P = VI = I^2R = V^2/R$; 1 kWh $= 3.6\times10^6$ J
- Rating se: $R = V^2/P$

## Cell
- $I = \dfrac{E}{R+r}$; $V = E - Ir$ (discharge), $E + Ir$ (charge)
- Short circuit $I = E/r$; $r = \left(\dfrac EV-1\right)R$
- Series: $E = E_1+E_2$, $r = r_1+r_2$
- Parallel: $E_{eq} = \dfrac{E_1r_2+E_2r_1}{r_1+r_2}$, $r_{eq} = \dfrac{r_1r_2}{r_1+r_2}$
- $n$ series: $I = \dfrac{nE}{R+nr}$; $m$ parallel: $I = \dfrac{E}{R+r/m}$
- Max power: $R = r$, $P_{max} = \dfrac{E^2}{4r}$

## Kirchhoff
- Junction: $\sum I = 0$ (charge conservation)
- Loop: $\sum\Delta V = 0$ (energy conservation)
- Current ki direction me resistor: $-IR$; cell $-$ se $+$: $+E$

## Wheatstone bridge
- Balance: $\dfrac PQ = \dfrac RS$, $I_g = 0$

## Board derivations
1. $v_d = eE\tau/m$ aur $I = neAv_d$
2. $\rho = m/ne^2\tau$ (Ohm's law from drift)
3. Cells in series aur parallel
4. Wheatstone bridge balance (Kirchhoff se)
`,
qs: R`
=== L1 mcq | Mobility unit
The SI unit of mobility of charge carriers is:
(a) m² V⁻¹ s⁻¹
(b) m V⁻¹ s⁻¹
(c) m² V s⁻¹
(d) V m⁻² s
>> a
$\mu = v_d/E$: (m/s)/(V/m) = m² V⁻¹ s⁻¹.

=== L1 mcq | Drift speed
The drift speed of electrons in a copper wire carrying a normal current is of the order of:
(a) $10^8$ m/s
(b) $10^5$ m/s
(c) $10^{-4}$ m/s
(d) $10^{-10}$ m/s
>> c
Drift speed bahut slow hai, $10^{-4}$ se $10^{-3}$ m/s. $10^5$ m/s random thermal speed hai.

=== L1 mcq | Resistivity depends on
The resistivity of a metallic wire depends on:
(a) its length
(b) its cross-sectional area
(c) both its length and area
(d) the material and the temperature
>> d
$\rho = m/ne^2\tau$: $n$ material pe, $\tau$ temperature pe. Size pe sirf resistance depend karti hai.

=== L1 mcq | Metal and temperature
When the temperature of a metallic conductor is increased, its resistance:
(a) decreases, because the number of free electrons increases
(b) increases, because the relaxation time decreases
(c) remains the same
(d) increases, because the number of free electrons decreases
>> b
Metal me $n$ lagbhag same rehta hai; ions zyada vibrate karte hain, collisions zyada, $\tau$ ghatta, $\rho$ badhta.

=== L1 mcq | Junction rule
Kirchhoff's junction rule is a consequence of conservation of:
(a) energy
(b) momentum
(c) charge
(d) mass
>> c
Junction pe charge jama nahi hota: jitna aata hai utna jaata hai.

=== L1 mcq | Terminal voltage
A cell of emf $E$ and internal resistance $r$ supplies a current $I$. Its terminal voltage is:
(a) $E - Ir$
(b) $E + Ir$
(c) $E$
(d) $Ir$
>> a
Discharge ke time internal resistance pe $Ir$ drop hota hai, to $V = E - Ir$.

=== L1 mcq | Standard resistors
Which material is most suitable for making standard resistance coils?
(a) copper
(b) silicon
(c) iron
(d) manganin
>> d
Manganin (alloy): resistivity zyada aur temperature coefficient bahut chhota, to resistance temperature se lagbhag nahi badalti.

=== L1 mcq | Stretched wire
A wire of resistance $R$ is stretched to twice its original length. Its new resistance is:
(a) $2R$
(b) $4R$
(c) $R/2$
(d) $R/4$
>> b
Volume same: length 2 guna, area aadha. $R = \rho l/A$: $2\times2 = 4$ guna.

=== L1 vsa 2 | Drift velocity and relaxation time
Define drift velocity and relaxation time. Write the relation between them.
>>
- **Drift velocity:** external electric field me free electrons ki average velocity jisse woh field ke opposite khisakte hain (½).
- **Relaxation time:** do lagataar collisions ke beech ka average time (½).
- Relation: $v_d = \dfrac{eE\tau}{m}$ (electrons field ke opposite) (1).

=== L1 vsa 2 | Non-ohmic
State two conditions under which Ohm's law fails. Give one example of each.
>>
Koi do (1 + 1):
- V-I relation non-linear ho, e.g. filament bulb (garam hone pe), diode.
- Relation V ki direction (sign) pe depend kare, e.g. p-n junction diode.
- Ek hi V ke liye ek se zyada I (non-unique), e.g. GaAs.

=== L1 vsa 2 | Alloys and copper
Why are alloys like manganin used for making standard resistors, while copper is used for connecting wires?
>>
- Manganin: resistivity zyada (chhoti length me badi resistance) aur temperature coefficient bahut kam, to resistance stable rehti hai (1).
- Copper: resistivity bahut kam, to connecting wires me energy loss aur voltage drop kam (1).

=== L2 sa 3 | Derive I = neAv_d
Derive the relation between current and drift velocity of electrons in a conductor. Also obtain the expression for drift velocity in terms of relaxation time.
>>
(1) $v_d$: har electron $\vec v_i = \vec u_i - \dfrac{e\vec E}{m}t_i$; average: $\overline{u_i} = 0$, $\overline{t_i} = \tau$, to $\vec v_d = -\dfrac{e\vec E\tau}{m}$.
(1) Area $A$, number density $n$. Time $\Delta t$ me volume $Av_d\Delta t$ ke electrons cross karte hain; charge $\Delta q = neAv_d\Delta t$.
(1) $I = \dfrac{\Delta q}{\Delta t} = neAv_d$.

=== L2 sa 3 | Derive rho
Using the concept of drift velocity, derive Ohm's law and show that the resistivity of a conductor is $\rho = \dfrac{m}{ne^2\tau}$.
>>
(1) $I = neAv_d$ aur $v_d = \dfrac{eE\tau}{m}$ se $I = \dfrac{ne^2\tau A}{m}E$.
(1) $E = V/l$ rakho: $V = \left(\dfrac{m}{ne^2\tau}\right)\dfrac lA I = RI$, yaani $V\propto I$ (Ohm's law).
(1) $R = \rho\dfrac lA$ se $\rho = \dfrac{m}{ne^2\tau}$: material ($n$) aur temperature ($\tau$) pe depend.

=== L2 vsa 2 | Drift numerical
A copper wire of cross-sectional area 2 mm² carries a current of 2 A. Find the drift speed of electrons. ($n = 8.5\times10^{28}$ m⁻³)
>> $7.4\times10^{-5}$ m/s
$A = 2\times10^{-6}$ m².
$neA = 8.5\times10^{28}\times1.6\times10^{-19}\times2\times10^{-6} = 2.72\times10^{4}$
$v_d = \dfrac{I}{neA} = \dfrac{2}{2.72\times10^4} = 7.4\times10^{-5}$ m/s

=== L2 vsa 2 | Relaxation time
The resistivity of copper is $1.7\times10^{-8}\ \Omega$ m and the number density of free electrons is $8.5\times10^{28}$ m⁻³. Estimate the relaxation time. ($m = 9.1\times10^{-31}$ kg, $e = 1.6\times10^{-19}$ C)
>> $2.5\times10^{-14}$ s
$\tau = \dfrac{m}{ne^2\rho}$. Denominator: $ne^2\rho = 8.5\times10^{28}\times2.56\times10^{-38}\times1.7\times10^{-8} = 3.7\times10^{-17}$
To $\tau = \dfrac{9.1\times10^{-31}}{3.7\times10^{-17}}\approx2.5\times10^{-14}$ s.

=== L2 mcq | Mobility numerical
Electrons in a conductor acquire a drift speed of $7.5\times10^{-4}$ m/s in an electric field of 3 V/m. Their mobility is:
(a) $2.25\times10^{-3}$ m² V⁻¹ s⁻¹
(b) $4.0\times10^{3}$ m² V⁻¹ s⁻¹
(c) $2.5\times10^{-3}$ m² V⁻¹ s⁻¹
(d) $2.5\times10^{-4}$ m² V⁻¹ s⁻¹
>> d
$\mu = v_d/E = 7.5\times10^{-4}/3 = 2.5\times10^{-4}$ m² V⁻¹ s⁻¹.

=== L2 sa 3 | Heating element
A heating element using nichrome connected to a 230 V supply draws an initial current of 3.2 A, which settles after a few seconds to a steady value of 2.8 A. What is the steady temperature of the element if room temperature is 27 °C? ($\alpha = 1.70\times10^{-4}$ °C⁻¹)
>> about 867 °C
Room temperature pe $R_1 = 230/3.2 = 71.9\ \Omega$ (shuru me element thanda hai).
Steady: $R_2 = 230/2.8 = 82.1\ \Omega$.
$T - 27 = \dfrac{R_2-R_1}{R_1\alpha} = \dfrac{82.14-71.88}{71.88\times1.7\times10^{-4}} = \dfrac{10.27}{0.01222} \approx 840$ °C
$T\approx867$ °C

=== L2 vsa 2 | Temperature coefficient
A silver wire has a resistance of 2.1 Ω at 27.5 °C and 2.7 Ω at 100 °C. Determine the temperature coefficient of resistivity of silver.
>> $0.0039$ °C⁻¹
$\alpha = \dfrac{R_2-R_1}{R_1(T_2-T_1)} = \dfrac{2.7-2.1}{2.1\times72.5} = \dfrac{0.6}{152.25} = 3.9\times10^{-3}$ °C⁻¹

=== L2 vsa 2 | Bulbs in series
Two bulbs rated 100 W, 220 V and 60 W, 220 V are connected in series to a 220 V supply. Which bulb glows brighter? Give reason.
>> The 60 W bulb
$R = V^2/P$: 100 W ka $484\ \Omega$, 60 W ka $807\ \Omega$ (1).
Series me same current, $P = I^2R$, to zyada resistance wala, yaani **60 W bulb** zyada power leta hai aur zyada chamakta hai (1).

=== L2 vsa 2 | Energy bill
An electric heater of 1 kW is used for 2 hours every day. Find the electrical energy consumed in 30 days and the cost at ₹7 per kWh.
>> 60 kWh, ₹420
Energy $= P\times t = 1\text{ kW}\times(2\times30)\text{ h} = 60$ kWh.
Cost $= 60\times7 =$ ₹420.

=== L2 sa 3 | Cells in series
Two cells of emf $E_1$, $E_2$ and internal resistances $r_1$, $r_2$ are connected in series. Derive the expressions for the equivalent emf and internal resistance. What changes if one cell is reversed?
>>
(1) $V_{AC} = V_{AB} + V_{BC} = (E_1 - Ir_1) + (E_2 - Ir_2)$.
(1) $V_{AC} = (E_1 + E_2) - I(r_1 + r_2)$; single cell se compare: $E_{eq} = E_1 + E_2$, $r_{eq} = r_1 + r_2$.
(1) Ek cell ulta: $E_{eq} = E_1 - E_2$ (bade minus chhota), $r_{eq}$ phir bhi $r_1 + r_2$.

=== L2 la 5 | Cells in parallel
(a) Two cells of emf $E_1$, $E_2$ and internal resistances $r_1$, $r_2$ are connected in parallel. Derive expressions for the equivalent emf and internal resistance. (b) Cells of 2 V, 1 Ω and 4 V, 2 Ω are connected in parallel (positive to positive) across a 2 Ω resistor. Find the current through the resistor.
>> (b) 1 A
(a) (1) $I = I_1 + I_2$; dono ke across same $V$: $V = E_1 - I_1r_1 = E_2 - I_2r_2$.
(1) $I_1 = \dfrac{E_1 - V}{r_1}$, $I_2 = \dfrac{E_2 - V}{r_2}$; jodo: $I = \dfrac{E_1}{r_1}+\dfrac{E_2}{r_2} - V\left(\dfrac1{r_1}+\dfrac1{r_2}\right)$
(1) $V = \dfrac{E_1r_2 + E_2r_1}{r_1+r_2} - I\dfrac{r_1r_2}{r_1+r_2}$, to $E_{eq} = \dfrac{E_1r_2 + E_2r_1}{r_1+r_2}$, $r_{eq} = \dfrac{r_1r_2}{r_1+r_2}$.
(b) (2) $E_{eq} = \dfrac{2\times2 + 4\times1}{3} = \dfrac83$ V; $r_{eq} = \dfrac23\ \Omega$.
$I = \dfrac{E_{eq}}{R + r_{eq}} = \dfrac{8/3}{2 + 2/3} = \dfrac{8/3}{8/3} = 1$ A.

=== L2 mcq | Identical cells in parallel
Two identical cells, each of emf $E$ and internal resistance $r$, are connected in parallel. The equivalent emf and internal resistance are:
(a) $2E$, $r/2$
(b) $E$, $2r$
(c) $E$, $r/2$
(d) $E/2$, $r/2$
>> c
Parallel me emf same rehta hai; internal resistances parallel: $r/2$.

=== L2 vsa 2 | E and r from readings
The terminal voltage of a cell is 1.2 V when connected to a 4 Ω resistor and 1.35 V when connected to a 9 Ω resistor. Find its emf and internal resistance.
>> $E = 1.5$ V, $r = 1\ \Omega$
$V = \dfrac{ER}{R+r}$: $1.2(4+r) = 4E$ aur $1.35(9+r) = 9E$.
Pehli se $E = 1.2 + 0.3r$, doosri se $E = 1.35 + 0.15r$. Barabar karo: $0.15r = 0.15\Rightarrow r = 1\ \Omega$, $E = 1.5$ V.

=== L2 vsa 2 | Charging a battery
A storage battery of emf 8.0 V and internal resistance 0.5 Ω is being charged by a 120 V DC supply using a series resistor of 15.5 Ω. What is the terminal voltage of the battery during charging?
>> 11.5 V
Net emf $= 120 - 8 = 112$ V (battery supply ke against), total resistance $= 16\ \Omega$, $I = 7$ A.
Charging me $V = E + Ir = 8 + 7\times0.5 = 11.5$ V.

=== L2 mcq | Graph of cell
For a cell, a graph is plotted between terminal voltage $V$ (y-axis) and current $I$ (x-axis). The slope of the graph gives:
(a) the emf of the cell
(b) the negative of the internal resistance
(c) the short-circuit current
(d) the reciprocal of internal resistance
>> b
$V = E - Ir$: straight line, slope $-r$, intercept $E$.

=== L2 sa 3 | Kirchhoff rules
State Kirchhoff's rules. Explain the physical principle on which each is based.
>>
(1½) **Junction rule:** kisi junction pe aane wale currents ka sum = jaane wale currents ka sum ($\sum I = 0$). Basis: **charge conservation**, junction pe charge jama nahi hota.
(1½) **Loop rule:** kisi closed loop me resistors ke across potential drops aur emfs ka algebraic sum zero ($\sum\Delta V = 0$). Basis: **energy conservation** (electrostatic field conservative hai; loop ghoom ke wapas aane pe potential same).

=== L2 sa 3 | Two-loop network
In a circuit, a 12 V battery in series with 3 Ω forms one branch, a 6 V battery in series with 6 Ω forms a second branch, and a 6 Ω resistor forms the third branch, all three connected between the same two junctions. Both batteries have their positive terminals towards the same junction. Find the current in each branch (internal resistances negligible).
>> 1.5 A (12 V branch), 0.25 A into the 6 V battery, 1.25 A (6 Ω middle)
Maan lo $I_1$ (12 V branch), $I_2$ (6 V branch) dono upper junction ki taraf; middle me $I_1+I_2$ neeche.
Loop 1: $12 - 3I_1 - 6(I_1+I_2) = 0\Rightarrow 9I_1 + 6I_2 = 12\Rightarrow 3I_1 + 2I_2 = 4$
Loop 2: $6 - 6I_2 - 6(I_1+I_2) = 0\Rightarrow 6I_1 + 12I_2 = 6\Rightarrow I_1 + 2I_2 = 1$
Subtract: $2I_1 = 3\Rightarrow I_1 = 1.5$ A; $I_2 = \dfrac{1-1.5}{2} = -0.25$ A (asli direction ulti: 6 V battery charge ho rahi).
Middle: $I_1 + I_2 = 1.25$ A.

=== L2 la 5 | Wheatstone bridge
(a) What is a Wheatstone bridge? Using Kirchhoff's rules, obtain the condition for its balance. (b) In a Wheatstone bridge $P = 10\ \Omega$, $Q = 30\ \Omega$ and $R = 20\ \Omega$. Find $S$ for balance and the equivalent resistance between the battery terminals when balanced.
>> (b) $S = 60\ \Omega$, $26.7\ \Omega$
(a) (1) Chaar resistors $P$ (AB), $Q$ (BC), $R$ (AD), $S$ (DC); battery A-C ke beech, galvanometer B-D ke beech. Diagram.
(1) Balance: $I_g = 0$, to $P$, $Q$ me same $I_1$ aur $R$, $S$ me same $I_2$.
(1) Loop ABDA: $-I_1P + I_2R = 0$; loop BCDB: $-I_1Q + I_2S = 0$. Divide: $\dfrac PQ = \dfrac RS$.
(b) (2) $S = \dfrac{QR}{P} = \dfrac{30\times20}{10} = 60\ \Omega$. Balanced, to galvanometer branch hata do: $(10+30)\parallel(20+60) = \dfrac{40\times80}{120} = 26.7\ \Omega$.

=== L3 ar | Bulb glows instantly
**Assertion (A):** Although the drift speed of electrons is very small, a bulb glows almost immediately when the switch is closed.
**Reason (R):** The electric field is set up throughout the circuit almost instantly, so electrons everywhere start drifting at once.
>> a
Filament ke electrons ko switch se chal ke nahi aana padta; field turant poore circuit me ban jaata hai. R sahi explanation.

=== L3 ar | Metal resistance and n
**Assertion (A):** The resistance of a metal increases with increase in temperature.
**Reason (R):** The number density of free electrons in a metal increases with temperature.
>> c
A sahi. R galat: metal me $n$ lagbhag constant rehta hai; resistance $\tau$ ghatne se badhti hai.

=== L3 ar | Kirchhoff basis
**Assertion (A):** Kirchhoff's junction rule follows from conservation of charge.
**Reason (R):** Kirchhoff's loop rule follows from conservation of energy.
>> b
Dono statements sahi, par loop rule ki baat junction rule ko explain nahi karti.

=== L3 ar | Ohm's law universal?
**Assertion (A):** Ohm's law is applicable to all conducting materials.
**Reason (R):** The V-I graph of a p-n junction diode is non-linear.
>> d
A galat: diode, GaAs, garam filament jaise non-ohmic devices hain. R sahi (aur wahi A ko galat saabit karta hai).

=== L3 ar | Bridge interchange
**Assertion (A):** In a balanced Wheatstone bridge, interchanging the battery and the galvanometer does not affect the balance.
**Reason (R):** After interchange, the balance condition becomes $P/R = Q/S$, which is the same as $P/Q = R/S$.
>> a
$P/R = Q/S \iff PS = QR \iff P/Q = R/S$. R hi reason hai.

=== L3 mcq | Bulbs in parallel
A 100 W bulb and a 60 W bulb (both rated for 220 V) are connected in parallel across 220 V. Then:
(a) the 60 W bulb glows brighter
(b) the 100 W bulb glows brighter
(c) both glow equally
(d) neither bulb glows
>> b
Parallel me same V, $P = V^2/R$: kam resistance (100 W bulb, 484 Ω) zyada power leta hai.

=== L3 mcq | Semiconductor rho-T
Which statement correctly describes how the resistivity of a pure semiconductor changes with temperature?
(a) It increases linearly.
(b) It remains constant.
(c) It decreases, because the number of charge carriers increases.
(d) It first increases and then decreases.
>> c
Temperature badhne pe bonds toot ke carriers ($n$) bahut badhte hain; $\rho = m/ne^2\tau$ ghatta hai.

=== L3 mcq | Length doubled at fixed V
A potential difference $V$ is applied across a wire. If the length of the wire is doubled (same material and area, same $V$), the drift speed of electrons:
(a) remains unchanged
(b) doubles
(c) becomes four times
(d) becomes half
>> d
$v_d = \dfrac{eE\tau}{m}$, $E = V/l$. Length double, $E$ aadha, $v_d$ aadha.

=== L3 mcq | Terminal voltage numerical
A cell of emf 2 V and internal resistance 0.1 Ω is connected to a 3.9 Ω resistor. The potential difference across the cell's terminals is:
(a) 2.0 V
(b) 0.05 V
(c) 1.95 V
(d) 1.90 V
>> c
$I = \dfrac{2}{3.9 + 0.1} = 0.5$ A; $V = E - Ir = 2 - 0.05 = 1.95$ V.

=== L3 case 4 | Case: starting a car
A car battery has emf 12 V and internal resistance 0.05 Ω. While starting the engine, the starter motor draws 100 A for a few seconds.
(i) What is the terminal voltage of the battery while starting?
(ii) How much power is wasted inside the battery?
(iii) Why do the headlights dim momentarily when the car is started?
(iv) Later, the alternator charges the battery with a current of 10 A. What is the terminal voltage now?
>> (i) 7 V (ii) 500 W (iii) terminal voltage drops (iv) 12.5 V
(i) $V = E - Ir = 12 - 100\times0.05 = 7$ V
(ii) $P = I^2r = 100^2\times0.05 = 500$ W (battery garam hoti hai)
(iii) Bahut bade current pe $Ir$ drop bada hai, terminal voltage 12 V se 7 V aa jaata hai; headlights ko kam voltage milta hai.
(iv) Charging: $V = E + Ir = 12 + 10\times0.05 = 12.5$ V

=== L3 case 4 | Case: platinum thermometer
A platinum resistance thermometer has resistance 100 Ω at 0 °C. Platinum has temperature coefficient $\alpha = 3.9\times10^{-3}$ °C⁻¹.
(i) Find its resistance at 100 °C.
(ii) When placed in a liquid, its resistance is 119.5 Ω. Find the temperature of the liquid.
(iii) Why is a metal like platinum preferred over an alloy like manganin for a thermometer?
(iv) A thermistor made of a semiconductor shows a decrease in resistance with temperature. Why?
>> (i) 139 Ω (ii) 50 °C
(i) $R = 100(1 + 3.9\times10^{-3}\times100) = 139\ \Omega$
(ii) $119.5 = 100(1 + 3.9\times10^{-3}T)\Rightarrow T = \dfrac{0.195}{3.9\times10^{-3}} = 50$ °C
(iii) Thermometer ke liye resistance temperature ke saath **achhe se badalni** chahiye. Manganin ka $\alpha$ bahut chhota hai; platinum ka bada aur stable.
(iv) Semiconductor me temperature badhne pe charge carriers ki number density bahut badhti hai, to resistivity ghatti hai (negative $\alpha$).

=== L3 sa 3 | Explain rho-T
Using $\rho = \dfrac{m}{ne^2\tau}$, explain why the resistivity of a metal increases with temperature, while that of a semiconductor decreases. Draw the $\rho$-T graphs.
>>
(1) Metal: $n$ temperature se nahi badalta; ions ki vibrations badhne se collisions zyada, $\tau$ ghatta, $\rho$ badhta.
(1) Semiconductor: temperature badhne pe $n$ exponentially badhta hai; ye $\tau$ ke ghatne se kahin zyada asar karta hai, $\rho$ ghatta.
(1) Graphs: metal ka upar jaata curve (low T pe flat, phir lagbhag linear); semiconductor ka tezi se neeche aata curve.

=== L3 vsa 2 | Graph of V vs I
The V-I graph of a cell (V on y-axis) is a straight line that cuts the V-axis at 6 V and the I-axis at 3 A. Find the emf and internal resistance of the cell. What does the I-intercept represent?
>> $E = 6$ V, $r = 2\ \Omega$
$V = E - Ir$: $I = 0$ pe $V = E = 6$ V (1).
I-axis pe $V = 0$: $I = E/r = 3$ A, to $r = 2\ \Omega$. Ye **short circuit current** hai (1).

=== L4 num 3 | Unbalanced bridge
The four arms of a Wheatstone bridge have resistances AB = 100 Ω, BC = 10 Ω, CD = 5 Ω and DA = 60 Ω. A galvanometer of 15 Ω is connected across BD. Calculate the current through the galvanometer when a potential difference of 10 V is maintained across AC.
>> about 4.87 mA, from B to D
Bridge unbalanced: $100/10 \ne 60/5$. C ko 0 V, A ko 10 V lo; B aur D ke potentials $V_B$, $V_D$.
Junction B: $\dfrac{10 - V_B}{100} = \dfrac{V_B}{10} + \dfrac{V_B - V_D}{15}$
Junction D: $\dfrac{10 - V_D}{60} + \dfrac{V_B - V_D}{15} = \dfrac{V_D}{5}$
Solve karne pe $V_B\approx0.865$ V, $V_D\approx0.792$ V.
$I_g = \dfrac{V_B - V_D}{15} = \dfrac{0.073}{15}\approx4.87\times10^{-3}$ A, B se D ki taraf.

=== L4 sa 3 | Cube network
Twelve resistors, each of resistance $R$, form the edges of a cube. Find the equivalent resistance between two diagonally opposite corners.
>> $5R/6$
Total current $I$ corner A pe aata hai. Symmetry se A ki teeno edges me $I/3$ (1).
Agle teen corners se 6 edges nikalti hain, har ek me $I/6$; phir aakhri teen edges me $I/3$ wapas milke $I$ (1).
Kisi bhi raste A se opposite corner: $V = \dfrac I3R + \dfrac I6R + \dfrac I3R = \dfrac56IR$, to $R_{eq} = \dfrac56R$ (1).

=== L4 mcq | Maximum power
A cell of emf 6 V and internal resistance 2 Ω is connected to a variable external resistor. The maximum power that can be delivered to the external resistor is:
(a) 4.5 W
(b) 9 W
(c) 18 W
(d) 3 W
>> a
Maximum jab $R = r = 2\ \Omega$: $P_{max} = \dfrac{E^2}{4r} = \dfrac{36}{8} = 4.5$ W.

=== L4 mcq | Reversed cell
Ten identical cells, each of emf 1.5 V and internal resistance 0.5 Ω, are connected in series, but one cell is connected the wrong way round. The battery is connected to a 7 Ω resistor. The current is:
(a) 1.25 A
(b) 1 A
(c) 0.75 A
(d) 1.5 A
>> b
Ulta cell apna emf ghatata hai aur ek sahi cell ka emf cancel karta hai: $E = (10-2)\times1.5 = 12$ V.
Internal resistance sab ki add: $10\times0.5 = 5\ \Omega$. $I = \dfrac{12}{7+5} = 1$ A.

=== L4 mcq | Diameter doubled
A steady current flows through a wire. If the wire is replaced by one of the same material with double the diameter, carrying the same current, the drift speed becomes:
(a) double
(b) half
(c) one-fourth
(d) unchanged
>> c
$v_d = \dfrac{I}{neA}$, area $\propto d^2$ chaar guna, to $v_d$ one-fourth.

=== L4 num 3 | Stretched by 10%
A wire is stretched uniformly so that its length increases by 10%. Find the percentage change in its resistance.
>> 21% increase
Volume same: $A' = A/1.1$.
$R' = \rho\dfrac{1.1l}{A/1.1} = 1.21R$, yaani **21% increase**.
(Chhote change ke liye approx: $\Delta R/R\approx2\Delta l/l = 20\%$; exact 21%.)

=== L4 ar | Emf vs terminal voltage
**Assertion (A):** The emf of a cell is always greater than its terminal voltage.
**Reason (R):** When a cell is being charged, its terminal voltage is $E + Ir$.
>> d
A galat: charging me terminal voltage emf se **zyada** hota hai, aur open circuit me barabar. R sahi.
`
});
}
