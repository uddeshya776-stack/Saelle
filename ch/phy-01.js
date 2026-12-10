{
const F = PCM.F;
/* ---------- figures ---------- */
const figLines = (() => {
  let s = '';
  const A = [95, 105];
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4;
    s += F.ar(A[0] + 17 * Math.cos(a), A[1] - 17 * Math.sin(a), A[0] + 78 * Math.cos(a), A[1] - 78 * Math.sin(a), 'k');
  }
  s += F.q(A[0], A[1], 1, 12) + F.t(95, 205, '(a) akela +q');
  const P = [255, 105], N = [375, 105];
  s += F.ln(P[0] + 13, 105, N[0] - 13, 105, 'k') + F.head(318, 105, 0, 'kf');
  [[35, 45], [70, 75], [110, 120]].forEach(([deg, L]) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
    for (const sg of [1, -1]) {
      const p0 = [P[0] + 12 * c, P[1] - sg * 12 * sn], p3 = [N[0] - 12 * c, N[1] - sg * 12 * sn];
      const p1 = [p0[0] + L * c, p0[1] - sg * L * sn], p2 = [p3[0] - L * c, p3[1] - sg * L * sn];
      s += F.curve(p0, p1, p2, p3, 'k', 0.5);
    }
  });
  [150, 180, 210].forEach(d => { const a = d * Math.PI / 180; s += F.ar(P[0] + 16 * Math.cos(a), P[1] - 16 * Math.sin(a), P[0] + 52 * Math.cos(a), P[1] - 52 * Math.sin(a), 'k'); });
  [30, 0, -30].forEach(d => { const a = d * Math.PI / 180; s += F.ar(N[0] + 52 * Math.cos(a), N[1] - 52 * Math.sin(a), N[0] + 16 * Math.cos(a), N[1] - 16 * Math.sin(a), 'k'); });
  s += F.q(P[0], P[1], 1, 12) + F.q(N[0], N[1], -1, 12) + F.t(315, 205, '(b) dipole');
  return F.svg(440, 212, s, 'Electric field lines of a positive charge and of a dipole');
})();
const figAxial = (() => {
  let s = F.ln(55, 160, 455, 160, 'm d');
  s += F.ln(110, 160, 150, 60, 'm d') + F.ln(190, 160, 150, 60, 'm d');
  s += F.ar(150, 60, 133.3, 18.2, 'r') + F.ar(150, 60, 133.3, 101.8, 'b') + F.ar(150, 60, 105, 60, "k thick");
  s += F.c(150, 60, 3.5, 'kf') + F.t(162, 64, 'Q', '', 'start') + F.t(126, 16, 'E₊', 'sm', 'end') + F.t(124, 116, 'E₋', 'sm', 'end') + F.t(100, 52, "E (net)", "", "end");
  s += F.ar(400, 160, 452, 160, 'r') + F.ar(400, 160, 376, 160, 'b') + F.c(400, 160, 3.5, 'kf');
  s += F.t(400, 145, 'P') + F.t(440, 148, 'E₊', 'sm') + F.t(372, 148, 'E₋', 'sm');
  s += F.ln(110, 132, 190, 132, 'm') + F.ln(110, 127, 110, 137, 'm') + F.ln(190, 127, 190, 137, 'm') + F.t(150, 126, '2a', 'it');
  s += F.ln(150, 196, 400, 196, 'm') + F.ln(150, 190, 150, 202, 'm') + F.ln(400, 190, 400, 202, 'm') + F.t(275, 212, 'r (centre O se)', 'it');
  s += F.ar(126, 182, 176, 182, 'a') + F.t(186, 186, 'p', 'ac', 'start');
  s += F.q(110, 160, -1, 11) + F.q(190, 160, 1, 11) + F.c(150, 160, 3, 'kf') + F.t(150, 152, 'O', 'sm');
  return F.svg(460, 218, s, 'Electric dipole with an axial point P and an equatorial point Q');
})();
const figTorque = (() => {
  let s = '';
  [28, 78, 128, 178].forEach(y => { s += F.ar(20, y, 400, y, 'm'); });
  s += F.t(405, 22, 'E', 'ac', 'end');
  const C = [210, 104], a = 35 * Math.PI / 180;
  const Pp = [C[0] + 60 * Math.cos(a), C[1] - 60 * Math.sin(a)], Pn = [C[0] - 60 * Math.cos(a), C[1] + 60 * Math.sin(a)];
  s += F.ln(Pn[0], Pn[1], Pp[0], Pp[1], 'k thick');
  s += F.ln(C[0], C[1], C[0] + 70, C[1], 'k d');
  s += F.p('M' + (C[0] + 32) + ',' + C[1] + ' A32,32 0 0 0 ' + (C[0] + 32 * Math.cos(a)).toFixed(1) + ',' + (C[1] - 32 * Math.sin(a)).toFixed(1), 'a') + F.t(C[0] + 46, C[1] - 7, 'θ', 'ac');
  s += F.ar(Pp[0], Pp[1], Pp[0] + 62, Pp[1], 'r') + F.t(Pp[0] + 66, Pp[1] - 8, 'F = qE', 'sm', 'start');
  s += F.ar(Pn[0], Pn[1], Pn[0] - 62, Pn[1], 'b') + F.t(Pn[0] - 66, Pn[1] + 22, 'F = qE', 'sm', 'end');
  s += F.ln(Pp[0], Pp[1], Pp[0], Pn[1], 'm d') + F.ln(Pn[0], Pn[1], Pp[0], Pn[1], 'm d') + F.t(Pp[0] + 6, Pn[1] - 18, '2a sinθ', 'sm', 'start');
  s += F.q(Pp[0], Pp[1], 1, 11) + F.q(Pn[0], Pn[1], -1, 11);
  return F.svg(420, 200, s, 'Dipole at angle theta in a uniform electric field forming a couple');
})();
const figLine = (() => {
  let s = F.e(150, 52, 72, 16, 'sh') + F.ln(78, 52, 78, 180, 'k') + F.ln(222, 52, 222, 180, 'k');
  s += F.p('M78,180 A72,16 0 0 0 222,180', 'k') + F.p('M78,180 A72,16 0 0 1 222,180', 'k d');
  s += F.ln(150, 8, 150, 222, 'a thick');
  [30, 75, 120, 165, 205].forEach(y => { s += F.t(138, y + 5, '+', 'ac'); });
  s += F.ar(222, 116, 270, 116, 'r') + F.ar(78, 116, 30, 116, 'r') + F.t(262, 108, 'E', 'it') + F.t(38, 108, 'E', 'it');
  s += F.ln(150, 180, 222, 180, 'm') + F.t(188, 174, 'r', 'it');
  s += F.ln(240, 52, 240, 180, 'm') + F.t(250, 150, 'l', 'it', 'start');
  s += F.t(164, 20, 'λ', 'ac', 'start');
  return F.svg(300, 228, s, 'Cylindrical Gaussian surface around an infinite line charge');
})();
const figSheet = (() => {
  let s = F.p('M110,65 L270,65 M110,135 L270,135', 'k');
  s += F.e(110, 100, 12, 35, 'sh') + F.e(270, 100, 12, 35, 'sh');
  s += F.ln(190, 12, 190, 190, 'a thick');
  [28, 60, 145, 178].forEach(y => { s += F.t(204, y + 5, '+', 'ac'); });
  s += F.ar(282, 100, 340, 100, 'r') + F.ar(98, 100, 40, 100, 'r') + F.t(330, 92, 'E', 'it') + F.t(50, 92, 'E', 'it');
  s += F.t(270, 56, 'A') + F.t(110, 56, 'A') + F.t(176, 12, 'σ', 'ac', 'end');
  return F.svg(380, 200, s, 'Pillbox Gaussian surface through an infinite plane sheet of charge');
})();
const figShell = (() => {
  let s = F.ar(50, 182, 365, 182, 'k') + F.ar(50, 182, 50, 12, 'k') + F.t(370, 186, 'r', 'it', 'start') + F.t(44, 16, 'E', 'it', 'end');
  s += F.ln(50, 180, 130, 180, 'a thick') + F.ln(130, 182, 130, 40, 'm d');
  let d = 'M130,40';
  for (let x = 135; x <= 355; x += 5) d += ' L' + x + ',' + (180 - 140 * Math.pow(80 / (x - 50), 2)).toFixed(1);
  s += F.p(d, 'a') + F.t(130, 200, 'R', 'it') + F.t(250, 128, 'E ∝ 1/r²', 'ac') + F.t(90, 168, 'E = 0', 'sm') + F.t(138, 34, 'kq/R²', 'sm', 'start');
  return F.svg(380, 210, s, 'Graph of E versus r for a charged thin spherical shell');
})();

PCM.add({
id: 'phy-01',
figs: { lines: figLines, 'dipole-axial': figAxial, torque: figTorque, 'gauss-line': figLine, 'gauss-sheet': figSheet, 'shell-graph': figShell },
intro: R`
Electrostatics yahin se shuru hoti hai. **Unit I + II (Electrostatics + Current Electricity) milke 16 marks** ke hain, aur is chapter se aam taur pe **5-7 marks** aate hain. Agla chapter (Potential and Capacitance) isi pe khada hai, isliye ise pakka karna zaroori hai.

## Board me is chapter se kya aata hai
- **Derivations (3 marks):** dipole ka axial aur equatorial field, dipole pe torque, Gauss's law se line charge / plane sheet / spherical shell ka field.
- **Numericals (2-3 marks):** Coulomb force, superposition (triangle, square), zero-force point, flux, Gauss's law.
- **1-markers / A-R:** field lines ki properties, conductor ke andar field, flux through cube, quantization.
- **Case-based:** shielding, Millikan oil drop type, charged particle in field.

## Pehle se kya aana chahiye
- Vectors: resultant $R=\sqrt{A^2+B^2+2AB\cos\theta}$, components, dot product $\vec A\cdot\vec B = AB\cos\theta$, cross product $|\vec A\times\vec B| = AB\sin\theta$.
- Powers of 10 ka calculation (calculator allowed nahi hai).

*> Har lesson padho, "Khud check karo" wale chhote sawal karo, last me "Ho gaya" dabao. Phir Practice tab me L1 se L4 tak jao. Chapter test me 8/10 aa gaya to chapter pakka.
`,
les: [
{ id: 'charge', lv: 0, t: 'Charge kya hai: bilkul zero se', md: R`
## Roz ki life se shuru karo
Balloon ko baalon pe ragdo, woh chhote kaagaz utha leta hai. Sweater utaarte waqt chit-chit awaaz. Ye sab **electric charge** ki wajah se hai. Charge matter ki basic property hai (mass ki tarah), jiski wajah se electric force lagta hai.

- Charge **do tarah** ka: **positive (+)** aur **negative (−)** (naam Benjamin Franklin ne diye).
- **Like charges repel, unlike charges attract.**
- SI unit: **coulomb (C)**. 1 C bahut bada hai; aam taur pe $\mu C = 10^{-6}\,C$ aur $nC = 10^{-9}\,C$ milte hain.

## Ragadne se charge kaise aata hai
Ragadne se charge **banta nahi**, sirf **electrons transfer** hote hain.
- Electron **khone** wali body **positive**, electron **lene** wali **negative**.
- Glass rod + silk: glass (+), silk (−). Plastic/ebonite rod + wool/fur: rod (−), wool (+).
- Negative body ka mass bahut thoda **badhta** hai (electron ka mass $9.1\times10^{-31}$ kg hota hai).

> Proton nucleus me kas ke bandha hota hai, rubbing se nahi hilta. Transfer hamesha electron ka hota hai.

## Conductor, insulator, earthing
- **Conductor:** free electrons hote hain, charge poori body pe phail jaata hai (metals, insaan ka body, earth).
- **Insulator:** charge jahan diya wahin ruk jaata hai (glass, plastic, rubber).
- **Earthing:** conductor ko earth se jodna. Earth bahut bada reservoir hai, extra charge usme chala jaata hai.

## Charging by induction (bina chhue)
1. Neutral metal sphere ke paas **negative rod** laao (chhuna nahi). Electrons door wali side bhaagte hain: paas wali side (+), door wali side (−).
2. Rod wahin rakho aur sphere ko **earth** karo. Door wali side ke electrons earth me chale jaate hain.
3. Pehle **earthing hatao**, phir rod hatao.
4. Sphere pe **positive** charge bacha, jo poore surface pe phail jaata hai.

=> Induction se mila charge, inducing charge ka **opposite** hota hai, aur rod ka apna charge kam nahi hota.

## Charge ki 3 properties (board favourite)
**1. Additivity:** total charge = sab charges ka algebraic sum (sign ke saath). $+2\,\mu C,\ -5\,\mu C,\ +1\,\mu C$ ka total $= -2\,\mu C$. Charge **scalar** hai.

**2. Conservation:** isolated system ka total charge constant rehta hai. Charge sirf transfer hota hai, create ya destroy nahi.

**3. Quantization:** kisi body ka charge hamesha $e$ ka integer multiple hota hai:
$$q = \pm\,ne,\qquad n = 0,1,2,\dots,\qquad e = 1.6\times10^{-19}\ \text{C}$$
Isliye $2.4\times10^{-19}$ C possible nahi (n = 1.5 aayega).

> Badi (macroscopic) bodies pe $n$ bahut bada hota hai ($1\,\mu C$ me lagbhag $6\times10^{12}$ electrons), isliye charge continuous lagta hai aur quantization ignore kar dete hain.

?> 1 C charge me kitne electrons hote hain? || $n = q/e = 1/(1.6\times10^{-19}) = 6.25\times10^{18}$ electrons.
?> Ek body se $5\times10^{13}$ electrons nikaal diye. Charge? || $q = ne = 5\times10^{13}\times1.6\times10^{-19} = 8\times10^{-6}$ C $= +8\,\mu C$ (electrons nikle to positive).
` },
{ id: 'coulomb', lv: 1, t: "Coulomb's law", md: R`
## Statement
Do **point charges** ke beech ka force unke charges ke product ke proportional aur distance ke square ke inversely proportional hota hai, aur dono ko jodne wali line ke along lagta hai.
$$F = k\,\frac{|q_1q_2|}{r^2},\qquad k = \frac{1}{4\pi\varepsilon_0} = 9\times10^{9}\ \text{N m}^2\,\text{C}^{-2}$$
- $\varepsilon_0 = 8.854\times10^{-12}\ \text{C}^2\,\text{N}^{-1}\,\text{m}^{-2}$ (permittivity of free space).
- **Point charge:** charged body jiska size, beech ki distance ke comparison me negligible ho.

## Vector form (2 marks ka sawal)
$q_2$ pe $q_1$ ka force:
$$\vec F_{21} = \frac{1}{4\pi\varepsilon_0}\,\frac{q_1q_2}{r_{21}^2}\,\hat r_{21}$$
$\hat r_{21}$ = $q_1$ se $q_2$ ki taraf unit vector. Isse $\vec F_{12} = -\vec F_{21}$, yaani Newton ka third law follow hota hai.
- $q_1q_2>0$ (like charges): force $\hat r_{21}$ ki direction me, repulsion. $q_1q_2<0$: attraction.

## 1 coulomb ki definition
Vacuum me 1 m door rakhe do equal charges agar ek dusre pe $9\times10^9$ N force lagaye, to har charge 1 C hai.

## Medium ka effect
Medium me force $K$ guna kam ho jaata hai:
$$F_{\text{medium}} = \frac{1}{4\pi\varepsilon_0K}\,\frac{q_1q_2}{r^2} = \frac{F_{\text{vacuum}}}{K},\qquad K=\varepsilon_r=\frac{\varepsilon}{\varepsilon_0}$$
- Vacuum: $K=1$ (air ≈ 1). Water: $K\approx80$, isliye water me $Na^+$ aur $Cl^-$ ka attraction 80 guna kam, aur salt ghul jaata hai. Metal: $K=\infty$.

## Gravity se comparison
Proton-electron ke beech $F_e/F_g\approx2.3\times10^{39}$. Electric force bahut zyada strong hai. Gravity sirf attract karti hai, electric force attract aur repel dono.

## Worked example
$+3\,\mu C$ aur $-2\,\mu C$, air me 30 cm door. Force?
$F = \dfrac{9\times10^9\times3\times10^{-6}\times2\times10^{-6}}{(0.3)^2} = \dfrac{0.054}{0.09} = 0.6\ \text{N}$ (attractive)

!> Magnitude nikalte waqt sign mat lagao ($|q_1q_2|$ lo). Direction diagram se socho: like = door, unlike = paas.
!> cm ko m me badalna mat bhoolna: 30 cm = 0.3 m, aur $r^2 = 0.09\ \text{m}^2$.

?> Dono charges double aur distance half kar diya. Force kitna guna? || $F\propto q_1q_2/r^2$: $(2\times2)/(1/2)^2 = 16$ guna.
?> Do charges air me F force lagate hain. Water (K = 80) me same force ke liye distance kitni rakhni hogi? || $\dfrac{1}{K r'^2} = \dfrac{1}{r^2}\Rightarrow r' = r/\sqrt{K} = r/\sqrt{80}\approx r/8.94$.
` },
{ id: 'superposition', lv: 2, t: 'Superposition: bahut saare charges ka force', md: R`
## Principle
Kisi charge pe net force = baaki har charge ke individual force ka **vector sum**. Ek pair ka force, doosre charges ki maujoodgi se nahi badalta.
$$\vec F_1 = \vec F_{12}+\vec F_{13}+\dots+\vec F_{1n}$$

## Board me solve karne ka tareeka
1. Har force ka magnitude Coulomb's law se nikalo.
2. Diagram me direction dikhao (like: door, unlike: paas).
3. Do forces ke beech angle $\theta$ ho to $F=\sqrt{F_1^2+F_2^2+2F_1F_2\cos\theta}$.
4. Zyada forces ho to x aur y components me todo, phir add karo.

## Example 1: equilateral triangle
Teen equal charges $q$, side $a$. Ek charge pe net force?
Har force $F_0 = kq^2/a^2$, dono ke beech $60^\circ$:
$$F = \sqrt{F_0^2+F_0^2+2F_0^2\cos60^\circ} = \sqrt3\,F_0 = \frac{\sqrt3\,kq^2}{a^2}$$
Direction: us corner ke angle bisector ke along, triangle se bahar ki taraf.

=> Triangle ke **centroid** pe koi charge rakho to net force zero (teen equal forces, $120^\circ$ pe). Square ke centre pe bhi chaaron equal charges ka force zero.

## Example 2: zero force wala point
**Like charges** $q_1, q_2$, distance $d$: point **beech me**, chhote charge ke paas. $q_1$ se distance $x$:
$$\frac{q_1}{x^2}=\frac{q_2}{(d-x)^2}\ \Rightarrow\ x=\frac{d\sqrt{q_1}}{\sqrt{q_1}+\sqrt{q_2}}$$
$+4\,\mu C$ aur $+1\,\mu C$, 9 cm door: $x = 9\times\frac{2}{2+1} = 6$ cm (4 µC se), yaani 1 µC se 3 cm.

**Unlike charges:** point **bahar**, chhote charge ki side. $+4\,\mu C$ aur $-1\,\mu C$, 9 cm door, $-1\,\mu C$ se $y$ door:
$\dfrac{4}{(9+y)^2}=\dfrac{1}{y^2}\Rightarrow 2y = 9+y\Rightarrow y = 9$ cm (yaani $-1\,\mu C$ ke 9 cm aage).

!> Zero-force point teesre charge ke sign ya value pe depend nahi karta. Sirf $q_1, q_2, d$ pe.

?> Square (side a) ke chaar corners pe $+q$. Centre pe rakhe $Q$ pe force? || Zero. Opposite corners ke forces cancel ho jaate hain.
` },
{ id: 'field', lv: 1, t: 'Electric field', md: R`
## Field kya hai
Charge apne aas-paas ke space me ek asar banata hai, jise **electric field** kehte hain. Us space me koi aur charge aaye to us pe force lagta hai.

**Definition:** kisi point pe rakhe chhote positive **test charge** $q_0$ pe lagne wala force per unit charge:
$$\vec E = \lim_{q_0\to0}\frac{\vec F}{q_0}$$
- Vector quantity. Direction = positive test charge pe force ki direction.
- Unit: N/C (ya V/m).
- Test charge chhota isliye ki woh source charges ko disturb na kare.

## Point charge ka field
$$\vec E = \frac{1}{4\pi\varepsilon_0}\,\frac{q}{r^2}\,\hat r$$
- $q>0$: field radially **bahar**. $q<0$: radially **andar**.
- $E\propto1/r^2$: distance double, field 1/4.
- Same distance pe har direction me magnitude same (spherical symmetry).

## Field se force
$$\vec F = q\vec E$$
Positive charge field ki direction me force, negative charge field ke opposite.
- Charge $q$, mass $m$ ka acceleration: $a = qE/m$. Electron aur proton ko same field me rakho to force same ($eE$), par electron ka acceleration lagbhag 1836 guna (mass kam hai).

## Bahut saare charges
Superposition: $\vec E = \vec E_1+\vec E_2+\dots$ (vector sum).

## Worked example
Charges $q_A = +3\,\mu C$ aur $q_B = -3\,\mu C$, 20 cm door. Midpoint O pe field?
Har ek se distance 0.1 m: $E_A = \dfrac{9\times10^9\times3\times10^{-6}}{0.01} = 2.7\times10^6$ N/C, A se door (B ki taraf).
$E_B$ bhi $2.7\times10^6$ N/C, B ki taraf (negative charge field andar kheenchta hai).
Dono same direction: $E = 5.4\times10^6$ N/C, **A se B ki taraf**.
O pe $-1.5\times10^{-9}$ C rakhein to $F = qE = 8.1\times10^{-3}$ N, field ke **opposite** (B se A ki taraf).

?> $-5$ nC charge se 20 cm door field? || $E = 9\times10^9\times5\times10^{-9}/0.04 = 1125$ N/C, charge ki **taraf** (andar).

> Field ka physical matlab: force "instantly" nahi pahunchta. Charge hilao to field ka badlaav speed of light se phailta hai. Field hi energy aur momentum carry karta hai.
` },
{ id: 'lines', lv: 1, t: 'Electric field lines', md: R`
## Field line kya hai
Ek imaginary curve jiski **tangent** kisi bhi point pe field ki direction batati hai. (Faraday ka idea.)
[[fig:lines|Field lines: (a) akela positive charge, (b) dipole]]

## Properties (2-3 marks, samajh ke yaad karo)
1. **Positive** charge se shuru, **negative** charge pe khatam (ya infinity tak).
2. Do field lines **kabhi cross nahi karti**. Cross karti to us point pe field ki do directions hoti, jo possible nahi.
3. Electrostatic field lines **closed loop nahi banati** (field conservative hai).
4. Jahan lines **ghani**, wahan field **strong**. Line density ∝ E.
5. Conductor ki surface pe lines **perpendicular** milti hain.
6. Conductor ke andar koi field line nahi (E = 0).
7. Uniform field: **parallel, barabar doori** wali lines.
8. Charge-free region me lines toot-ti nahi (continuous rehti hain).

## Common patterns
- Akela $+q$: radially bahar. Akela $-q$: radially andar.
- Dipole: $+q$ se nikal ke $-q$ me, beech me ghani.
- Do equal $+q$: lines ek dusre se door mudti hain; beech me **neutral point** (E = 0).

!> Field line charge ka rasta (path) nahi hai. Tangent sirf acceleration (force) ki direction batata hai; agar charge pehle se chal raha ho to path alag ho sakta hai.

?> Kisi region me field lines parallel par door-door hoti ja rahi hain (aage badhte hue). Kya ye electrostatic field ho sakta hai? || Lines parallel hain to field ki direction same, par spacing badalne ka matlab magnitude badal raha hai. Bina charge wale region me aisa parallel-but-spreading pattern electrostatic field ke liye possible nahi (ye circulation dega). Is level pe yaad rakho: uniform field = parallel + equally spaced.
` },
{ id: 'dipole', lv: 2, t: 'Electric dipole: field aur torque (derivations)', md: R`
## Dipole aur dipole moment
Do equal aur opposite charges $+q$ aur $-q$, chhoti distance $2a$ pe. Example: $\ce{H2O}$, $\ce{HCl}$ jaise polar molecules.
$$\vec p = q\,(2a)\,\hat p\qquad(\text{direction: } -q \text{ se } +q)$$
Unit: C m. Net charge zero, par field zero nahi (dono charges alag points pe hain).

## Axial line pe field (derivation, 3 marks)
[[fig:dipole-axial|Axial point P aur equatorial point Q]]
Point P axis pe, centre O se $r$ distance pe, $+q$ ki side. $+q$ se distance $(r-a)$, $-q$ se $(r+a)$.
$$E_{+q}=\frac{1}{4\pi\varepsilon_0}\frac{q}{(r-a)^2}\ (\text{along }\hat p),\qquad E_{-q}=\frac{1}{4\pi\varepsilon_0}\frac{q}{(r+a)^2}\ (\text{along }-\hat p)$$
$E_{+q}>E_{-q}$, to net field $\hat p$ ki direction me:
$$E = \frac{q}{4\pi\varepsilon_0}\left[\frac{1}{(r-a)^2}-\frac{1}{(r+a)^2}\right]=\frac{q}{4\pi\varepsilon_0}\cdot\frac{4ar}{(r^2-a^2)^2}$$
$$\vec E_{axial}=\frac{1}{4\pi\varepsilon_0}\,\frac{2\vec p\,r}{(r^2-a^2)^2}\ \xrightarrow{\ r\gg a\ }\ \frac{1}{4\pi\varepsilon_0}\,\frac{2\vec p}{r^3}$$

## Equatorial line pe field (derivation, 3 marks)
Point Q perpendicular bisector pe, distance $r$. Dono charges se distance $\sqrt{r^2+a^2}$, isliye dono fields ka magnitude same:
$$E_{+q}=E_{-q}=\frac{1}{4\pi\varepsilon_0}\frac{q}{r^2+a^2}$$
Perpendicular (vertical) components cancel. Axis ke parallel components add hote hain, dono $-\hat p$ ki taraf:
$$E = 2E_{+q}\cos\theta,\qquad \cos\theta=\frac{a}{\sqrt{r^2+a^2}}$$
$$\vec E_{eq}=-\frac{1}{4\pi\varepsilon_0}\,\frac{\vec p}{(r^2+a^2)^{3/2}}\ \xrightarrow{\ r\gg a\ }\ -\frac{1}{4\pi\varepsilon_0}\,\frac{\vec p}{r^3}$$
Direction: $\vec p$ ke **opposite**.

=> Short dipole ($r\gg a$): $E_{axial} = \dfrac{2kp}{r^3}$ ($\vec p$ ke along), $E_{eq} = \dfrac{kp}{r^3}$ ($\vec p$ ke opposite). Same $r$ pe $E_{axial} = 2E_{eq}$. Dipole field $1/r^3$ se girta hai, point charge ka $1/r^2$ se.

## Uniform field me dipole: torque
[[fig:torque|Uniform field me dipole par couple]]
- Forces $+q\vec E$ aur $-q\vec E$: **net force zero**.
- Par dono alag lines pe hain, isliye **couple** banta hai. Perpendicular distance $= 2a\sin\theta$:
$$\tau = qE\,(2a\sin\theta) = pE\sin\theta,\qquad \vec\tau=\vec p\times\vec E$$
- Torque dipole ko field ke along ghumane ki koshish karta hai.
- $\theta=0^\circ$: $\tau=0$, **stable** equilibrium. $\theta=180^\circ$: $\tau=0$, **unstable**. $\theta=90^\circ$: $\tau_{max}=pE$.

## Non-uniform field me dipole
Dono charges pe field alag, to **net force bhi** lagta hai. $\vec p\parallel\vec E$ ho to dipole strong field ki taraf khinchta hai. Isliye charged comb neutral kaagaz ko kheenchti hai: kaagaz me dipole induce hota hai aur comb ka field non-uniform hai.

*> Derivation me diagram zaroor banao, dono fields ki direction likho, aur last me $r\gg a$ wala step alag se dikhao. Har step ke marks hain.

?> Dipole moment $4\times10^{-9}$ C m, field $5\times10^4$ N/C, angle $30^\circ$. Torque? || $\tau = pE\sin30^\circ = 4\times10^{-9}\times5\times10^4\times0.5 = 10^{-4}$ N m.
?> Uniform field me dipole sirf ghoomega ya aage bhi badhega? || Sirf ghoomega (rotation). Net force zero, torque non-zero (jab tak θ = 0° ya 180° na ho).
` },
{ id: 'flux', lv: 1, t: 'Electric flux', md: R`
## Area vector
Chhote area $dS$ ko vector maano: magnitude = area, direction = surface ke **normal** (perpendicular). Closed surface me normal hamesha **bahar** ki taraf.

## Flux ki definition
Surface se kitna field "guzar" raha hai, uska measure:
$$\Phi = \vec E\cdot\vec S = ES\cos\theta$$
$\theta$ = $\vec E$ aur **normal** ke beech ka angle.
- Unit: N m² C⁻¹ (ya V m). Scalar.
- $\theta=0^\circ$: max $ES$. $\theta=90^\circ$ (field surface ke parallel): zero. $\theta>90^\circ$: negative.
- Curved surface / non-uniform field: $\Phi=\oint\vec E\cdot d\vec S$.
- Closed surface: **bahar jaane wala flux +ve, andar aane wala −ve**.

!> Question me "angle with the surface" diya ho to normal ke saath angle $= 90^\circ -$ woh angle. Ye trap bahut aata hai.

## Example
$\vec E = 3\times10^3\,\hat i$ N/C, 10 cm side ka square y-z plane me (normal x ke along):
$\Phi = 3\times10^3\times0.01 = 30$ N m²/C. Agar normal x-axis se $60^\circ$ pe ho: $\Phi = 30\cos60^\circ = 15$ N m²/C.

## Uniform field aur closed surface
Uniform field me kisi bhi closed surface (cube, cylinder) ka **net flux zero**: jitna andar aaya utna bahar gaya (andar charge nahi hai).

?> Cylinder ka axis uniform field E ke parallel hai (radius R). Net flux? || Ek flat face: $-E\pi R^2$, doosra: $+E\pi R^2$, curved: 0. Net = 0.
` },
{ id: 'gauss', lv: 2, t: "Gauss's law", md: R`
## Statement
Kisi bhi closed surface se net electric flux, us surface ke andar ke net charge ka $1/\varepsilon_0$ guna hota hai:
$$\oint\vec E\cdot d\vec S = \frac{q_{enc}}{\varepsilon_0}$$

## Zaroori points
- Surface ka **shape ya size matter nahi karta**, sirf andar ka charge.
- Bahar ke charges ka **net flux zero**, par surface pe **field E** me sab charges (andar + bahar) ka contribution hota hai.
- Jis closed surface pe Gauss's law lagate hain use **Gaussian surface** kehte hain. Ye kisi point charge ke upar se nahi guzarni chahiye.
- Gauss's law har situation me sahi hai, par E nikalne ke kaam tab aata hai jab **symmetry** ho (line, plane, sphere).

## Point charge se verify (2 marks)
Charge $q$ ke chaaron taraf radius $r$ ka sphere. Har jagah $\vec E$ aur $d\vec S$ dono radial ($\theta=0$), aur $E$ constant:
$$\Phi = E\oint dS = \frac{1}{4\pi\varepsilon_0}\frac{q}{r^2}\times4\pi r^2 = \frac{q}{\varepsilon_0}$$
$r$ cancel ho gaya, matlab flux radius pe depend nahi karta.

## Quick results
- Cube ke centre pe $q$: total flux $q/\varepsilon_0$, har face se $q/6\varepsilon_0$.
- Dipole ko gherne wali surface: net flux 0 (net charge 0).
- Charge surface ke bahar: net flux 0.

!> "Flux zero hai to surface pe E zero" ye **galat** hai. Uniform field me cube ka net flux zero hai, par har point pe E non-zero hai.

## Continuous charge ke symbols (next lesson me chahiye)
| Type | Symbol | Matlab | Unit |
|---|---|---|---|
| Linear | $\lambda$ | charge per length | C/m |
| Surface | $\sigma$ | charge per area | C/m² |
| Volume | $\rho$ | charge per volume | C/m³ |

?> Closed surface se net outward flux $8\times10^3$ N m²/C hai. Andar charge? || $q = \varepsilon_0\Phi = 8.854\times10^{-12}\times8\times10^3 = 7.08\times10^{-8}$ C. Surface ka radius double karo to bhi flux same.
` },
{ id: 'gauss-app', lv: 2, t: "Gauss's law ke applications (3-5 mark derivations)", md: R`
## 1. Infinitely long straight wire (λ)
[[fig:gauss-line|Line charge ke chaaron taraf cylindrical Gaussian surface]]
Gaussian surface: cylinder (radius $r$, length $l$), wire uske axis pe.
- Symmetry se $\vec E$ radial aur har curved point pe same magnitude.
- Curved surface: $\vec E\parallel d\vec S$, flux $= E\,(2\pi rl)$.
- Dono flat ends: $\vec E\perp d\vec S$, flux 0.
- Andar charge $= \lambda l$.
$$E\,(2\pi rl)=\frac{\lambda l}{\varepsilon_0}\ \Rightarrow\ E=\frac{\lambda}{2\pi\varepsilon_0 r}$$
Direction: radially bahar ($\lambda>0$). $E\propto1/r$.

## 2. Infinite plane sheet (σ)
[[fig:gauss-sheet|Plane sheet ke aar-paar pillbox (cylinder)]]
Gaussian surface: cylinder, cross-section $A$, sheet ke dono taraf barabar.
- Dono flat faces: $\vec E\parallel d\vec S$, flux $EA+EA=2EA$.
- Curved surface: $\vec E\perp d\vec S$, flux 0.
- Andar charge $= \sigma A$.
$$2EA=\frac{\sigma A}{\varepsilon_0}\ \Rightarrow\ E=\frac{\sigma}{2\varepsilon_0}$$
**Distance pe depend nahi karta** (uniform field). Direction: sheet se door ($\sigma>0$).

## 3. Thin spherical shell (charge q, radius R)
- **Bahar ($r>R$):** radius $r$ ka Gaussian sphere: $E\cdot4\pi r^2 = q/\varepsilon_0\Rightarrow E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r^2}$. Bahar se lagta hai jaise saara charge centre pe ho.
- **Surface pe ($r=R$):** $E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R^2} = \dfrac{\sigma}{\varepsilon_0}$ (kyunki $q=4\pi R^2\sigma$).
- **Andar ($r<R$):** Gaussian sphere ke andar charge 0, to **E = 0**.
[[fig:shell-graph|Spherical shell: E vs r]]

## 4. Do parallel sheets
- $+\sigma$ aur $-\sigma$: beech me $E=\dfrac{\sigma}{2\varepsilon_0}+\dfrac{\sigma}{2\varepsilon_0}=\dfrac{\sigma}{\varepsilon_0}$; bahar dono cancel, $E=0$. (Yahi parallel plate capacitor hai.)
- $+\sigma$ aur $+\sigma$: beech me 0, bahar $\sigma/\varepsilon_0$.

*> Derivation me ye 4 cheezein likho: (1) Gaussian surface ka diagram, (2) symmetry se E ki direction, (3) har hisse ka flux alag-alag, (4) $q_{enc}$. Phir Gauss's law lagao.

?> Line charge 2 cm pe $9\times10^4$ N/C field banata hai. λ? || $\lambda = 2\pi\varepsilon_0 rE = \dfrac{rE}{2\times9\times10^9} = \dfrac{0.02\times9\times10^4}{1.8\times10^{10}} = 10^{-7}$ C/m.
` },
{ id: 'conductor', lv: 3, t: 'Conductors aur shielding (competency)', md: R`
## Electrostatics me conductor (charges ruk gaye hain)
1. **Andar E = 0.** Free electrons tab tak chalte hain jab tak andar ka field khatam na ho jaaye.
2. **Surface pe E perpendicular.** Tangential component hota to surface ke charges chalne lagte.
3. **Net charge sirf outer surface pe.** Andar koi bhi Gaussian surface lo, E = 0, to $q_{enc}=0$.
4. **Surface ke just bahar** $E = \sigma/\varepsilon_0$ (pillbox ka sirf ek face bahar hai, andar wala face pe E = 0).
5. **Nukeele (sharp) hisson pe $\sigma$ zyada**, isliye field bhi zyada (lightning conductor, corona discharge).
6. **Khali cavity me E = 0** (cavity me charge na ho to): **electrostatic shielding**. Toofan me car ke andar baithna safe hai; sensitive instruments metal box me rakhte hain.

=> Conductor ke just bahar $E=\sigma/\varepsilon_0$, akeli sheet ka $\sigma/2\varepsilon_0$. Farak isliye: conductor me andar field zero hai, saara flux ek hi taraf jaata hai.

## Competency style sochna
- Neutral hollow metal sphere ke centre pe $+q$: inner surface pe $-q$, outer surface pe $+q$ induce. Bahar field $kq/r^2$, metal ke andar (wall me) 0.
- Point charge neutral conductor ke paas: paas wali side opposite charge (zyada paas), door wali side same charge. Net **attraction**.
- Graph sawal: shell ka E-r graph: andar 0, surface pe jump, phir $1/r^2$.
- Millikan type: charged drop hawa me ruka hai to $qE = mg$. Drop pe extra electrons hain to field **neeche** ki taraf hona chahiye (force upar chahiye, electron pe force field ke opposite).

?> Charged comb neutral kaagaz ke tukde kyun kheenchti hai? || Comb ka field kaagaz ke molecules ko polarise karta hai (paas opposite, door same charge). Field non-uniform hai, paas wala charge strong field me hai, to net force comb ki taraf.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Cube aur charge ki position
Socho kitne identical cubes milke charge ko poora gherenge.
| Charge kahan | Is cube se total flux |
|---|---|
| Centre pe | $q/\varepsilon_0$ (har face $q/6\varepsilon_0$) |
| Face ke centre pe | $q/2\varepsilon_0$ (2 cubes) |
| Edge ke beech me | $q/4\varepsilon_0$ (4 cubes) |
| Corner pe | $q/8\varepsilon_0$ (8 cubes) |
Corner wale case me: jo 3 faces us corner ko chhoote hain unka flux 0 (field un faces ke parallel), baaki 3 faces se $q/24\varepsilon_0$ har ek.

## Pattern 2: Hemisphere
- Uniform field $E$, hemisphere (radius $R$) ka axis field ke along: curved surface se flux $= \pi R^2E$ (closed hemisphere ka net 0, to curved = flat base wala).
- Point charge $q$ hemisphere ke flat face ke centre pe: curved surface se $q/2\varepsilon_0$.

## Pattern 3: Teen charges equilibrium me
$+q$ aur $+4q$, distance $d$. Teesra charge $Q$ kahan aur kitna ki **teeno** equilibrium me hon?
- $Q$ ka equilibrium: beech me, $q$ se $x=\dfrac{d\sqrt q}{\sqrt q+\sqrt{4q}} = d/3$.
- $q$ ka equilibrium: $4q$ ka repulsion = $Q$ ka attraction:
$\dfrac{kq\,|Q|}{(d/3)^2}=\dfrac{kq\,(4q)}{d^2}\Rightarrow |Q| = \dfrac{4q}{9}$, aur attract karna hai to **$Q=-\dfrac{4q}{9}$**.

## Pattern 4: Ek charge hatao
Square ke chaar corners pe equal $+q$: centre pe E = 0. Ek charge hata do to centre pe field = us hataye gaye charge ke field ke **barabar aur opposite** (superposition: $0 = \vec E_{\text{hataya}}+\vec E_{\text{baaki}}$). Yaani field hataye gaye corner ki **taraf**.

## Pattern 5: Non-uniform field ka flux (NCERT type)
$E_x = \alpha x^{1/2}$, $E_y=E_z=0$, $\alpha = 800$ N C⁻¹ m^(−1/2). Cube (side $a = 0.1$ m) ke faces $x=a$ aur $x=2a$ pe.
Sirf x-faces se flux: $\Phi = E(2a)\,a^2 - E(a)\,a^2 = \alpha a^2(\sqrt{2a}-\sqrt a) = \alpha a^{5/2}(\sqrt2-1)$.
$a^{5/2} = (0.1)^{2.5} = 3.16\times10^{-3}$, to $\Phi = 800\times3.16\times10^{-3}\times0.414\approx1.05$ N m²/C.
Charge: $q=\varepsilon_0\Phi = 8.854\times10^{-12}\times1.05\approx9.27\times10^{-12}$ C.

## Pattern 6: Medium + distance
Air me $r$ distance pe force $F$. Medium $K$ me same force chahiye to distance $r/\sqrt K$.

!> Gauss's law me $q_{enc}$ sirf andar ka. Par E nikalna ho to symmetry chahiye; bina symmetry ke Gauss se E mat nikalo.
` }
],
fs: R`
## Charge
- Quantization: $q = ne$, $e=1.6\times10^{-19}$ C
- 1 C = $6.25\times10^{18}$ electrons

## Coulomb's law
- $F=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r^2}$, $\dfrac{1}{4\pi\varepsilon_0}=9\times10^9$ N m² C⁻²
- Vector: $\vec F_{21}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r^2}\hat r_{21}$
- Medium: $F_m = F/K$
- Two forces: $F=\sqrt{F_1^2+F_2^2+2F_1F_2\cos\theta}$

## Electric field
- $\vec E=\vec F/q_0$, point charge $E=\dfrac{kq}{r^2}$
- $\vec F=q\vec E$, $a=qE/m$

## Dipole
- $p=q\times2a$ ($-q$ se $+q$)
- Axial: $E=\dfrac{2kpr}{(r^2-a^2)^2}\approx\dfrac{2kp}{r^3}$ (along $\vec p$)
- Equatorial: $E=\dfrac{kp}{(r^2+a^2)^{3/2}}\approx\dfrac{kp}{r^3}$ (opposite $\vec p$)
- Torque: $\vec\tau=\vec p\times\vec E$, $\tau=pE\sin\theta$, net force 0 (uniform field)

## Flux aur Gauss
- $\Phi=EA\cos\theta$ (θ normal se), $\oint\vec E\cdot d\vec S=q_{enc}/\varepsilon_0$
- Line: $E=\dfrac{\lambda}{2\pi\varepsilon_0r}$
- Sheet: $E=\dfrac{\sigma}{2\varepsilon_0}$
- Conductor ke just bahar: $E=\dfrac{\sigma}{\varepsilon_0}$
- Shell: bahar $\dfrac{kq}{r^2}$, surface $\dfrac{kq}{R^2}$, andar 0
- Do sheets $\pm\sigma$: beech me $\sigma/\varepsilon_0$, bahar 0

## Constants
- $\varepsilon_0=8.854\times10^{-12}$ C² N⁻¹ m⁻², $k=9\times10^9$ N m² C⁻²

## Units
| Quantity | Unit |
|---|---|
| E | N/C = V/m |
| Flux | N m² C⁻¹ |
| p | C m |
| λ, σ | C/m, C/m² |

## Board me aane wali derivations
1. Dipole ka axial field
2. Dipole ka equatorial field
3. Uniform field me dipole pe torque
4. Gauss's law: infinite line charge
5. Gauss's law: infinite plane sheet
6. Gauss's law: thin spherical shell (andar aur bahar) + graph
`,
qs: R`
=== L1 mcq | Quantization
Which of the following charges is NOT possible on a body? ($e = 1.6\times10^{-19}$ C)
(a) $3.2\times10^{-19}$ C
(b) $4.8\times10^{-18}$ C
(c) $2.4\times10^{-19}$ C
(d) $1.6\times10^{-17}$ C
>> c
$q=ne$ me $n$ integer hona chahiye.
(a) $n=2$, (b) $n=30$, (c) $n=1.5$ (not integer), (d) $n=100$.
Isliye **(c)** possible nahi.

=== L1 mcq | Coulomb's law
Two point charges exert a force $F$ on each other. If each charge is doubled and the distance between them is halved, the new force is:
(a) $F$
(b) $4F$
(c) $8F$
(d) $16F$
>> d
$F\propto\dfrac{q_1q_2}{r^2}$. New $=\dfrac{(2)(2)}{(1/2)^2}F = \dfrac{4}{1/4}F = 16F$.

=== L1 mcq | Medium
Two charges kept in water ($K=80$) experience a force $F_w$. The same charges at the same separation in air will experience a force:
(a) $F_w/80$
(b) $80F_w$
(c) $F_w$
(d) $F_w/\sqrt{80}$
>> b
$F_{medium}=F_{air}/K$, isliye $F_{air}=K\,F_w=80F_w$. Air me force zyada hota hai.

=== L1 mcq | Units
The SI unit of $\varepsilon_0$ is:
(a) C² N⁻¹ m⁻²
(b) N m² C⁻²
(c) N C⁻¹
(d) C N m⁻²
>> a
$F=\dfrac{q_1q_2}{4\pi\varepsilon_0r^2}\Rightarrow\varepsilon_0=\dfrac{q_1q_2}{4\pi Fr^2}$, unit $\dfrac{C^2}{N\,m^2}$ = C² N⁻¹ m⁻².
(b) $k = 1/4\pi\varepsilon_0$ ka unit hai, trap.

=== L1 mcq | Field lines
Which statement about electrostatic field lines is FALSE?
(a) They start on positive charges and end on negative charges.
(b) Two field lines can cross each other in a region of non-zero field.
(c) They do not form closed loops.
(d) They meet the surface of a conductor at right angles.
>> b
Cross karti to us point pe field ki do directions hoti, jo possible nahi. Baaki teeno properties sahi hain.

=== L1 mcq | Dipole
The direction of the electric dipole moment is:
(a) from $+q$ to $-q$
(b) perpendicular to the dipole axis
(c) along the field at an equatorial point
(d) from $-q$ to $+q$
>> d
Convention: $\vec p$ negative charge se positive charge ki taraf. Equatorial point pe field $\vec p$ ke **opposite** hota hai, isliye (c) galat.

=== L1 mcq | Gauss's law
A point charge $q$ is placed at the centre of a cube. The electric flux through any one face is:
(a) $q/6\varepsilon_0$
(b) $q/\varepsilon_0$
(c) $6q/\varepsilon_0$
(d) zero
>> a
Total flux $q/\varepsilon_0$ (Gauss). Symmetry se 6 faces me barabar: $q/6\varepsilon_0$.

=== L1 mcq | Induction
When a metal sphere is charged by induction using a negatively charged rod, the sphere acquires:
(a) negative charge, and the rod loses some charge
(b) positive charge, and the rod loses some charge
(c) positive charge, and the rod's charge remains unchanged
(d) no charge
>> c
Induction me charge inducing charge ka opposite milta hai (yahan positive), aur rod sphere ko chhooti nahi, isliye rod ka charge nahi badalta.

=== L1 mcq | Sheet field
The electric field due to an infinite plane sheet of uniform charge density at a distance $r$ from it varies as:
(a) $1/r$
(b) $1/r^2$
(c) $1/r^3$
(d) independent of $r$
>> d
$E=\sigma/2\varepsilon_0$, $r$ hai hi nahi formula me. (a) line charge ke liye, (b) point charge, (c) dipole.

=== L1 vsa 2 | Properties of charge
State any two basic properties of electric charge. Why can quantization of charge be ignored for macroscopic charges?
>>
Koi do (1 mark):
- **Additivity:** total charge = algebraic sum of all charges.
- **Conservation:** isolated system ka total charge constant rehta hai.
- **Quantization:** $q=ne$, $n$ integer.
Macroscopic charges (jaise $1\,\mu C$) me $n\approx6\times10^{12}$ hota hai. Itne bade $n$ ke saamne ek $e$ ka step negligible hai, isliye charge continuous lagta hai (1 mark).

=== L1 vsa 2 | Field lines
Why do two electric field lines never intersect? Why do electrostatic field lines not form closed loops?
>>
- Field line ki tangent us point pe $\vec E$ ki direction deti hai. Do lines cross karti to ek point pe do tangents yaani do directions hoti, jabki ek point pe $\vec E$ ki ek hi direction hoti hai (1 mark).
- Electrostatic field conservative hai. Closed loop wali field line ke along charge ghumao to force hamesha motion ki direction me hota aur net work non-zero hota, jo conservative field me possible nahi. Lines + se shuru hokar − pe khatam hoti hain (1 mark).

=== L2 mcq | Flux trap
A uniform electric field of 500 N/C passes through a flat surface of area 0.02 m². The field makes an angle of $60^\circ$ with the **surface**. The flux through the surface is about:
(a) 10 N m²/C
(b) 5 N m²/C
(c) 8.66 N m²/C
(d) zero
>> c
Surface ke saath $60^\circ$ ka matlab normal ke saath $30^\circ$.
$\Phi = EA\cos30^\circ = 500\times0.02\times0.866 = 8.66$ N m²/C.

=== L2 sa 3 | Superposition
Three point charges, each $+2\,\mu C$, are placed at the vertices of an equilateral triangle of side 10 cm. Find the magnitude of the net force on any one charge.
>> $\approx 6.2$ N, along the angle bisector, away from the triangle
Ek pair ka force:
$F_0=\dfrac{9\times10^9\times(2\times10^{-6})^2}{(0.1)^2}=\dfrac{9\times10^9\times4\times10^{-12}}{0.01}=3.6$ N
Dono forces repulsive, beech ka angle $60^\circ$:
$F=\sqrt{F_0^2+F_0^2+2F_0^2\cos60^\circ}=\sqrt3\,F_0=1.732\times3.6\approx6.2$ N
Direction: us corner ke angle bisector ke along, triangle se bahar.

=== L2 sa 3 | Zero-force point
Two point charges $+4\,\mu C$ and $+1\,\mu C$ are 9 cm apart. Where should a third charge be placed so that the net force on it is zero?
>> On the line joining them, 6 cm from the $4\,\mu C$ charge (3 cm from $1\,\mu C$)
Like charges: point beech me hoga, chhote charge ke paas. $4\,\mu C$ se distance $x$:
$\dfrac{k(4)Q}{x^2}=\dfrac{k(1)Q}{(9-x)^2}\Rightarrow\dfrac{2}{x}=\dfrac{1}{9-x}$ (square root lekar)
$18-2x=x\Rightarrow x=6$ cm.
Answer teesre charge ($Q$) ke sign/value pe depend nahi karta.

=== L2 vsa 2 | Field of point charge
Find the electric field at a point 20 cm from a point charge of $-5$ nC in air. State its direction.
>> 1125 N/C, towards the charge
$E=\dfrac{9\times10^9\times5\times10^{-9}}{(0.2)^2}=\dfrac{45}{0.04}=1125$ N/C
Charge negative hai, isliye field radially **andar**, charge ki taraf.

=== L2 sa 3 | Field at midpoint
Two point charges $q_A=+3\,\mu C$ and $q_B=-3\,\mu C$ are 20 cm apart in vacuum. (a) Find the electric field at the midpoint O. (b) A charge $-1.5\times10^{-9}$ C is placed at O. Find the force on it.
>> (a) $5.4\times10^6$ N/C from A towards B; (b) $8.1\times10^{-3}$ N from B towards A
(a) Har charge se O ki doori 0.1 m.
$E_A=\dfrac{9\times10^9\times3\times10^{-6}}{(0.1)^2}=2.7\times10^6$ N/C, A se door (B ki taraf).
$E_B=2.7\times10^6$ N/C, B ki taraf (negative charge).
Dono ek hi direction me: $E=5.4\times10^6$ N/C, **A se B ki taraf**.
(b) $F=qE=1.5\times10^{-9}\times5.4\times10^6=8.1\times10^{-3}$ N. Charge negative hai, to force field ke opposite: **B se A ki taraf**.

=== L2 sa 3 | Dipole axial field (derivation)
Derive an expression for the electric field at a point on the axial line of an electric dipole. Show that for a short dipole it varies as $1/r^3$.
>>
(½) Diagram: $-q$ aur $+q$, separation $2a$, centre O, point P axis pe $r$ door ($+q$ ki side).
(1) $E_{+q}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{(r-a)^2}$ along $\hat p$; $E_{-q}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{(r+a)^2}$ along $-\hat p$.
(1) Net: $E=\dfrac{q}{4\pi\varepsilon_0}\left[\dfrac{1}{(r-a)^2}-\dfrac{1}{(r+a)^2}\right]=\dfrac{1}{4\pi\varepsilon_0}\dfrac{2pr}{(r^2-a^2)^2}$, using $p=2qa$.
(½) Short dipole $r\gg a$: $a^2$ neglect, $E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{2p}{r^3}$, direction $\vec p$ ke along. Isliye $E\propto1/r^3$.

=== L2 sa 3 | Dipole equatorial field (derivation)
Derive an expression for the electric field at a point on the equatorial line of an electric dipole. What is its direction?
>>
(½) Diagram: point Q perpendicular bisector pe, centre se $r$ door. Har charge se distance $\sqrt{r^2+a^2}$.
(1) $|E_{+q}|=|E_{-q}|=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r^2+a^2}$.
(1) Perpendicular components cancel; parallel components add: $E=2E_{+q}\cos\theta$, $\cos\theta=\dfrac{a}{\sqrt{r^2+a^2}}$
$E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{2qa}{(r^2+a^2)^{3/2}}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{p}{(r^2+a^2)^{3/2}}$
(½) Direction $\vec p$ ke opposite: $\vec E=-\dfrac{1}{4\pi\varepsilon_0}\dfrac{\vec p}{(r^2+a^2)^{3/2}}$; $r\gg a$ pe $E=\dfrac{kp}{r^3}$.

=== L2 vsa 2 | Torque on dipole
An electric dipole of dipole moment $4\times10^{-9}$ C m is aligned at $30^\circ$ with a uniform electric field of $5\times10^4$ N/C. Calculate the magnitude of the torque on it.
>> $10^{-4}$ N m
$\tau=pE\sin\theta=4\times10^{-9}\times5\times10^4\times\sin30^\circ$
$=2\times10^{-4}\times0.5=10^{-4}$ N m

=== L2 vsa 2 | Dipole field numerical
A dipole consists of charges $\pm2\,\mu C$ separated by 2 mm. Find the electric field at a point 10 cm from its centre on (a) the axial line, (b) the equatorial line.
>> (a) $7.2\times10^4$ N/C along $\vec p$; (b) $3.6\times10^4$ N/C opposite to $\vec p$
$p=q(2a)=2\times10^{-6}\times2\times10^{-3}=4\times10^{-9}$ C m. $r=0.1$ m $\gg a$, short dipole formula:
(a) $E_{ax}=\dfrac{2kp}{r^3}=\dfrac{2\times9\times10^9\times4\times10^{-9}}{10^{-3}}=7.2\times10^4$ N/C
(b) $E_{eq}=\dfrac{kp}{r^3}=3.6\times10^4$ N/C (half of axial)

=== L2 la 5 | Gauss's law: line charge
(a) State Gauss's law in electrostatics. (b) Using it, derive an expression for the electric field due to an infinitely long, straight, uniformly charged wire of linear charge density $\lambda$. (c) Sketch the graph of $E$ versus distance $r$.
>>
(a) (1) Closed surface se net flux $=q_{enc}/\varepsilon_0$: $\oint\vec E\cdot d\vec S=q_{enc}/\varepsilon_0$.
(b) (3) Gaussian surface: radius $r$, length $l$ ka cylinder, wire axis pe (diagram).
Symmetry: $\vec E$ radial, curved surface pe har jagah same.
Curved: flux $E(2\pi rl)$. Flat ends: $\vec E\perp d\vec S$, flux 0.
$q_{enc}=\lambda l$. Gauss: $E(2\pi rl)=\dfrac{\lambda l}{\varepsilon_0}\Rightarrow E=\dfrac{\lambda}{2\pi\varepsilon_0r}$, radially outward for $\lambda>0$.
(c) (1) Graph: rectangular hyperbola, $E\propto1/r$ (r badhne pe E girta hai, kabhi zero nahi touch karta).

=== L2 sa 3 | Gauss's law: plane sheet
Using Gauss's law, derive the electric field due to an infinite plane sheet of uniform surface charge density $\sigma$. How does it depend on distance?
>>
Gaussian surface: cylinder of cross-section $A$, sheet ke aar-paar symmetric (diagram) (1).
Flat faces: $\vec E\parallel d\vec S$, flux $EA$ each, total $2EA$. Curved: flux 0 (1).
$q_{enc}=\sigma A$. Gauss: $2EA=\sigma A/\varepsilon_0\Rightarrow E=\dfrac{\sigma}{2\varepsilon_0}$ (½).
Distance se independent, field uniform hai; direction sheet ke normal, door ki taraf ($\sigma>0$) (½).

=== L2 sa 3 | Gauss's law: shell
Using Gauss's law, obtain the electric field (a) outside and (b) inside a uniformly charged thin spherical shell of radius $R$ and charge $q$. Draw $E$ versus $r$.
>>
(a) $r>R$: concentric Gaussian sphere radius $r$; symmetry se $E$ radial aur constant. $E\cdot4\pi r^2=q/\varepsilon_0\Rightarrow E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{r^2}$ (1½).
(b) $r<R$: Gaussian sphere ke andar charge 0, to $E\cdot4\pi r^2=0\Rightarrow E=0$ (1).
Graph: $r<R$ pe zero, $r=R$ pe max $kq/R^2$, phir $1/r^2$ se girta hua (½).

=== L2 vsa 2 | Flux through cube
A point charge of $2.0\,\mu C$ is at the centre of a cubic Gaussian surface 9.0 cm on edge. What is the net electric flux through the surface?
>> $2.26\times10^5$ N m²/C
Gauss: $\Phi=\dfrac{q}{\varepsilon_0}=\dfrac{2\times10^{-6}}{8.854\times10^{-12}}=2.26\times10^5$ N m²/C.
Cube ka size (9 cm) matter nahi karta. Trap data.

=== L2 sa 3 | Charged sphere
A uniformly charged conducting sphere of diameter 2.4 m has a surface charge density of $80.0\,\mu C/m^2$. (a) Find the charge on the sphere. (b) What is the total electric flux leaving its surface?
>> (a) $1.45\times10^{-3}$ C; (b) $1.6\times10^8$ N m²/C
$R=1.2$ m.
(a) $q=\sigma\cdot4\pi R^2=80\times10^{-6}\times4\times3.14\times1.44\approx1.45\times10^{-3}$ C
(b) $\Phi=\dfrac{q}{\varepsilon_0}=\dfrac{1.45\times10^{-3}}{8.854\times10^{-12}}\approx1.6\times10^8$ N m²/C

=== L2 vsa 2 | Line charge numerical
An infinite line charge produces a field of $9\times10^4$ N/C at a distance of 2 cm. Calculate the linear charge density.
>> $10^{-7}$ C/m
$E=\dfrac{\lambda}{2\pi\varepsilon_0r}\Rightarrow\lambda=2\pi\varepsilon_0rE=\dfrac{rE}{2k}$
$\lambda=\dfrac{0.02\times9\times10^4}{2\times9\times10^9}=\dfrac{1800}{1.8\times10^{10}}=10^{-7}$ C/m

=== L2 vsa 2 | Flux and radius
The net outward flux through a closed spherical surface is $8.0\times10^3$ N m²/C. (a) What is the net charge inside? (b) If the radius of the surface is doubled, what will the flux be?
>> (a) $7.08\times10^{-8}$ C; (b) unchanged
(a) $q=\varepsilon_0\Phi=8.854\times10^{-12}\times8\times10^3=7.08\times10^{-8}$ C
(b) Flux sirf enclosed charge pe depend karta hai, radius pe nahi: $8.0\times10^3$ N m²/C hi rahega.

=== L3 ar | Conductor
**Assertion (A):** In electrostatics, the electric field inside a conductor is zero.
**Reason (R):** The net charge given to a conductor resides only on its outer surface.
>> b
Dono statements sahi hain. Par R, A ka reason nahi hai, balki A ka **result** hai: andar E = 0 hai, isliye Gauss's law se andar koi net charge nahi reh sakta. A ka asli reason: free electrons tab tak chalte hain jab tak andar ka field zero na ho jaaye.

=== L3 ar | Dipole in uniform field
**Assertion (A):** A dipole placed in a uniform electric field experiences no net force but may experience a torque.
**Reason (R):** The forces on the two charges of the dipole are equal and opposite but act along different lines.
>> a
Equal-opposite forces: net force zero. Alag lines pe hain to couple banta hai: $\tau=pE\sin\theta$. R hi A ko explain karta hai.

=== L3 ar | Flux and dipole
**Assertion (A):** The net electric flux through a closed surface enclosing an electric dipole is zero.
**Reason (R):** The electric field at every point on such a surface is zero.
>> c
A sahi: net enclosed charge $+q-q=0$, to Gauss se flux 0.
R galat: surface pe field zero nahi hota; bas jitna flux bahar jaata hai utna andar aata hai.

=== L3 ar | Sheet
**Assertion (A):** The electric field due to an infinite plane sheet of charge does not decrease with distance from the sheet.
**Reason (R):** For an infinite sheet, the field lines are parallel to each other and do not spread out with distance.
>> a
Field lines phailti nahi, to unki density (field strength) har distance pe same: $E=\sigma/2\varepsilon_0$. R, A ko explain karta hai.

=== L3 ar | Salt in water
**Assertion (A):** Common salt dissolves easily in water.
**Reason (R):** Water has a high dielectric constant (about 80), which greatly reduces the electrostatic attraction between $Na^+$ and $Cl^-$ ions.
>> a
Medium me force $K$ guna kam: $F/80$. Ions ka attraction kamzor, crystal toot jaata hai. R sahi explanation hai.

=== L3 mcq | E vs r graph
For a uniformly charged thin spherical shell of radius $R$, which describes the variation of $E$ with distance $r$ from the centre?
(a) $E$ increases linearly from 0 to $R$, then falls as $1/r^2$
(b) $E=0$ for $r<R$, maximum at $r=R$, then falls as $1/r^2$
(c) $E$ is constant (non-zero) for $r<R$, then falls as $1/r^2$
(d) $E$ falls as $1/r^2$ everywhere
>> b
Andar charge enclosed zero, to $E=0$. Surface pe $kq/R^2$, bahar $kq/r^2$.
(a) solid charged (non-conducting) sphere ka graph hai, trap.

=== L3 mcq | Axial vs equatorial
At the same large distance $r$ from a short dipole, the ratio of the field magnitude at an axial point to that at an equatorial point is:
(a) 1 : 1
(b) 1 : 2
(c) 2 : 1
(d) 4 : 1
>> c
$E_{ax}=2kp/r^3$, $E_{eq}=kp/r^3$, ratio 2 : 1.

=== L3 mcq | Electron vs proton
An electron and a proton are placed in the same uniform electric field. The ratio of the magnitudes of their accelerations, $a_e/a_p$, is about:
(a) 1
(b) 1/1836
(c) zero
(d) 1836
>> d
Force dono pe same: $eE$. $a=F/m$, aur $m_p/m_e\approx1836$, isliye $a_e/a_p=m_p/m_e\approx1836$.

=== L3 vsa 2 | Comb and paper
A comb run through dry hair attracts small bits of paper. Explain why, even though the paper is neutral.
>>
Comb rubbing se charged ho jaati hai (1/2). Uska field kaagaz ke molecules ko polarise karta hai: paas wali side opposite charge, door wali side same charge (induced dipoles) (1/2).
Comb ka field non-uniform hai: paas wale opposite charge pe zyada attraction, door wale same charge pe kam repulsion, to net force comb ki taraf (1).

=== L3 sa 3 | Two charged plates
Two large, thin, parallel metal plates are close to each other. On their inner faces they have surface charge densities $+\sigma$ and $-\sigma$, with $\sigma=17.0\times10^{-22}$ C/m². Find $E$ (a) in the region outside the plates, (b) between the plates.
>> (a) zero; (b) $1.92\times10^{-10}$ N/C
Har plate (sheet) ka field $\sigma/2\varepsilon_0$.
(a) Bahar: dono fields opposite, cancel: $E=0$.
(b) Beech me: dono same direction: $E=\dfrac{\sigma}{\varepsilon_0}=\dfrac{17\times10^{-22}}{8.854\times10^{-12}}=1.92\times10^{-10}$ N/C, $+\sigma$ se $-\sigma$ plate ki taraf.

=== L3 case 4 | Case: Millikan oil drop
In Millikan's experiment, a tiny oil drop carrying excess electrons is held **stationary** between two horizontal metal plates by a uniform vertical electric field. One such drop has 12 excess electrons and stays at rest in a field of $2.55\times10^4$ N/C. (Take $e=1.6\times10^{-19}$ C, $g=9.81$ m/s², density of oil $=1.26\times10^3$ kg/m³.)
(i) Which two forces balance each other?
(ii) What is the charge on the drop?
(iii) Should the field point upward or downward? Why?
(iv) Estimate the radius of the drop.
>> (ii) $-1.92\times10^{-18}$ C; (iv) $\approx9.8\times10^{-7}$ m
(i) Electric force $qE$ (upar) aur weight $mg$ (neeche): $qE=mg$.
(ii) $q=12\times1.6\times10^{-19}=1.92\times10^{-18}$ C (negative).
(iii) Electric force upar chahiye. Drop negative hai, to force field ke opposite: field **neeche** ki taraf.
(iv) $m=\dfrac{qE}{g}=\dfrac{1.92\times10^{-18}\times2.55\times10^4}{9.81}=4.99\times10^{-15}$ kg
$V=m/\rho=3.96\times10^{-18}$ m³, $r=\left(\dfrac{3V}{4\pi}\right)^{1/3}\approx9.8\times10^{-7}$ m (about $10^{-3}$ mm).

=== L3 case 4 | Case: shielding in a storm
During a thunderstorm, Riya's father tells her to stay inside their car rather than stand under a tree. He explains that the car's metal body behaves like a closed conductor. Lightning conductors on tall buildings have sharp pointed tips.
(i) What is the electric field inside the closed metal body (no charge inside)?
(ii) Where does any charge given to the metal body reside?
(iii) Why do lightning conductors have sharp points?
(iv) What is the field just outside a conductor's surface where the surface charge density is $\sigma$?
(a) $\sigma/2\varepsilon_0$ (b) $\sigma/\varepsilon_0$ (c) $2\sigma/\varepsilon_0$ (d) zero — choose one.
>> (i) zero (ii) outer surface (iii) high σ at points (iv) $\sigma/\varepsilon_0$
(i) Zero: closed conductor ke cavity me field nahi hota, ise electrostatic shielding kehte hain.
(ii) Sirf **outer surface** pe.
(iii) Nukeele hisson pe surface charge density zyada hoti hai, field bahut strong hota hai, to charge aasani se hawa me leak/discharge ho jaata hai (corona discharge) aur building safe rehti hai.
(iv) **(b)** $\sigma/\varepsilon_0$, normal to surface.

=== L4 mcq | Charge at corner
A charge $q$ is placed at one corner of a cube. The total electric flux through the cube is:
(a) $q/\varepsilon_0$
(b) $q/6\varepsilon_0$
(c) $q/8\varepsilon_0$
(d) $q/24\varepsilon_0$
>> c
Corner pe charge ko poora gherne ke liye 8 identical cubes chahiye. Ek cube ke hisse me $\dfrac18\cdot\dfrac{q}{\varepsilon_0}$.

=== L4 mcq | Corner charge, one face
A charge $q$ sits at a corner of a cube. The flux through each of the three faces that do **not** touch that corner is:
(a) $q/8\varepsilon_0$
(b) $q/24\varepsilon_0$
(c) $q/6\varepsilon_0$
(d) zero
>> b
Cube ka total $q/8\varepsilon_0$. Corner ko chhoone wale 3 faces me field face ke parallel, flux 0. Baaki 3 faces me barabar: $\dfrac{q}{8\varepsilon_0}\div3=\dfrac{q}{24\varepsilon_0}$.

=== L4 mcq | Hemisphere in uniform field
A hemispherical surface of radius $R$ is placed in a uniform field $E$ parallel to its axis. The flux through its curved surface is:
(a) $\pi R^2E$
(b) $2\pi R^2E$
(c) $4\pi R^2E$
(d) zero
>> a
Closed hemisphere (curved + flat base) ke andar charge nahi, net flux 0. Flat base se $-\pi R^2E$ (andar), to curved surface se $+\pi R^2E$.

=== L4 mcq | Hollow conductor
A neutral hollow metal sphere has a point charge $+q$ at its centre. The charges on its inner and outer surfaces are:
(a) 0 and 0
(b) $+q$ and $-q$
(c) $-q$ and 0
(d) $-q$ and $+q$
>> d
Metal ke andar E = 0 hona chahiye, to inner surface pe $-q$ induce (Gauss). Sphere neutral hai, to outer surface pe $+q$.

=== L4 sa 3 | Three charges in equilibrium
Two charges $+q$ and $+4q$ are separated by a distance $d$. Find the magnitude, sign and position of a third charge $Q$ such that the whole system is in equilibrium.
>> $Q=-\dfrac{4q}{9}$, placed between them at $d/3$ from $+q$
(1) $Q$ ka equilibrium: beech me, $q$ se $x$: $\dfrac{q}{x^2}=\dfrac{4q}{(d-x)^2}\Rightarrow d-x=2x\Rightarrow x=\dfrac d3$.
(1) $+q$ ka equilibrium: $4q$ ka repulsion = $Q$ ka attraction:
$\dfrac{kq|Q|}{(d/3)^2}=\dfrac{kq(4q)}{d^2}\Rightarrow|Q|=\dfrac{4q}{9}$.
(1) Attraction chahiye, to $Q$ negative: $Q=-\dfrac{4q}{9}$.
Check $4q$ pe: $q$ ka repulsion $\dfrac{4kq^2}{d^2}$, $Q$ ka attraction $\dfrac{k(4q)(4q/9)}{(2d/3)^2}=\dfrac{4kq^2}{d^2}$. Balanced.

=== L4 sa 3 | One charge removed
Four equal charges $+2\,\mu C$ are placed at the corners of a square whose diagonal is 4 cm. (a) What is the electric field at the centre? (b) If one charge is removed, find the field at the centre.
>> (a) zero; (b) $4.5\times10^7$ N/C, pointing towards the empty corner
(a) Centre har corner se $2$ cm. Opposite corners ke fields barabar aur opposite: $E=0$.
(b) Superposition: $\vec E_{\text{baaki}}=-\vec E_{\text{hataya}}$.
$E=\dfrac{9\times10^9\times2\times10^{-6}}{(0.02)^2}=\dfrac{1.8\times10^4}{4\times10^{-4}}=4.5\times10^7$ N/C
Hataye gaye $+q$ ka field centre pe us corner se **door** tha, isliye ab field us khaali corner ki **taraf**.

=== L4 num 3 | Non-uniform field through a cube
The electric field in a region is $E_x=\alpha x^{1/2}$, $E_y=E_z=0$, with $\alpha=800$ N C⁻¹ m^(−1/2). A cube of side $a=0.1$ m has its faces perpendicular to the x-axis at $x=a$ and $x=2a$. Find (a) the net flux through the cube, (b) the charge inside it.
>> (a) $\approx1.05$ N m²/C; (b) $\approx9.27\times10^{-12}$ C
Sirf do faces (x ke perpendicular) pe flux, baaki 4 faces field ke parallel.
$x=a$ face (normal $-\hat i$): $-\alpha\sqrt a\,a^2$. $x=2a$ face (normal $+\hat i$): $+\alpha\sqrt{2a}\,a^2$.
$\Phi=\alpha a^{5/2}(\sqrt2-1)=800\times(0.1)^{2.5}\times0.414$
$(0.1)^{2.5}=3.16\times10^{-3}$, to $\Phi\approx800\times3.16\times10^{-3}\times0.414\approx1.05$ N m²/C
(b) $q=\varepsilon_0\Phi=8.854\times10^{-12}\times1.05\approx9.27\times10^{-12}$ C

=== L4 ar | Induced attraction
**Assertion (A):** A positively charged rod attracts a neutral metal sphere placed near it.
**Reason (R):** The induced negative charge on the sphere is nearer to the rod than the induced positive charge.
>> a
Induction se paas wali side negative, door wali positive. Force $1/r^2$ pe depend karta hai: paas wale charge pe attraction zyada, door wale pe repulsion kam. Net attraction. R sahi explanation hai.

=== L4 mcq | Equilibrium in medium
Two point charges in air at separation $r$ exert force $F$. They are put in oil of dielectric constant 4. To keep the force equal to $F$, the separation must be:
(a) $4r$
(b) $2r$
(c) $r/2$
(d) $r/4$
>> c
Oil me $F'=\dfrac{kq_1q_2}{Kr'^2}$. $F'=F$ ke liye $Kr'^2=r^2\Rightarrow r'=r/\sqrt K=r/2$.
`
});
}
