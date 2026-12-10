{
const F = PCM.F;
const out = (x, y) => F.c(x, y, 7, 'k bgf') + F.c(x, y, 2.2, 'kf');
const inn = (x, y) => F.c(x, y, 7, 'k bgf') + F.ln(x - 4.5, y - 4.5, x + 4.5, y + 4.5) + F.ln(x - 4.5, y + 4.5, x + 4.5, y - 4.5);
const ring = (cx, cy, r, ccw) => {
  let s = F.c(cx, cy, r, 'a');
  [45, 225].forEach(deg => {
    const a = deg * Math.PI / 180, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
    const tang = ccw ? deg + 90 : deg - 90;
    s += F.head(x, y, -tang, 'af', 8);
  });
  return s;
};
const figWire = (() => {
  let s = '';
  [22, 44, 66].forEach(r => { s += ring(100, 95, r, true); });
  s += out(100, 95) + F.t(100, 190, '(a) current bahar (⊙): anticlockwise', 'sm');
  [22, 44, 66].forEach(r => { s += ring(330, 95, r, false); });
  s += inn(330, 95) + F.t(330, 190, '(b) current andar (⊗): clockwise', 'sm');
  return F.svg(440, 198, s, 'Magnetic field lines around a straight current: concentric circles');
})();
const figLoop = (() => {
  let s = F.e(110, 110, 26, 80, 'k') + F.ln(40, 110, 420, 110, 'm d') + F.ln(110, 110, 110, 30, 'm d');
  s += out(110, 30) + inn(110, 190) + F.t(92, 26, 'Idl', 'sm', 'end') + F.t(118, 76, 'R', 'it', 'start');
  s += F.ln(110, 30, 330, 110, 'k') + F.t(214, 58, 'r', 'it') + F.dot(330, 110) + F.t(330, 132, 'P');
  s += F.t(220, 126, 'x', 'it');
  const ux = 0.342, uy = -0.94;
  s += F.ar(330, 110, 330 + ux * 70, 110 + uy * 70, 'r') + F.t(358, 40, 'dB', 'sm', 'start');
  s += F.ar(330, 110, 330, 110 + uy * 70, 'b') + F.t(322, 52, 'dB⊥', 'sm', 'end');
  s += F.ar(330, 110, 354, 110, 'b') + F.t(360, 100, 'dB cosθ', 'sm', 'start');
  s += F.t(110, 214, 'loop (side view)', 'sm');
  return F.svg(440, 222, s, 'Field on the axis of a circular loop: perpendicular parts cancel, axial parts add');
})();
const figPar = (() => {
  let s = F.ar(110, 190, 110, 20, 'k thick') + F.ar(270, 190, 270, 20, 'k thick');
  s += F.t(96, 30, 'I₁', 'it', 'end') + F.t(284, 30, 'I₂', 'it', 'start');
  [70, 105, 140].forEach(y => { s += inn(300, y); });
  s += F.t(316, 109, 'B₁', 'sm', 'start');
  s += F.ar(270, 160, 220, 160, 'r') + F.ar(110, 160, 160, 160, 'r') + F.t(232, 152, 'F', 'it') + F.t(148, 152, 'F', 'it');
  s += F.ln(110, 205, 270, 205, 'm') + F.t(190, 220, 'd', 'it');
  s += F.t(190, 128, 'attract', 'ac');
  return F.svg(380, 226, s, 'Two parallel wires with currents in the same direction attract');
})();
const figTorque = (() => {
  let s = F.ar(30, 200, 130, 200, 'b') + F.t(136, 204, 'B (uniform)', 'sm', 'start');
  const c = [200, 110], p1 = [154, 71], p2 = [246, 149];
  s += F.ln(p1[0], p1[1], p2[0], p2[1], 'k thick');
  s += F.ar(p1[0], p1[1], p1[0], 22, 'r') + F.ar(p2[0], p2[1], p2[0], 198, 'r') + F.t(162, 30, 'F', 'it', 'start') + F.t(254, 192, 'F', 'it', 'start');
  s += out(p1[0], p1[1]) + inn(p2[0], p2[1]);
  s += F.ar(c[0], c[1], c[0] + 0.643 * 80, c[1] - 0.766 * 80, 'a') + F.t(256, 44, 'm (normal)', 'ac', 'start');
  s += F.ln(c[0], c[1], 300, 110, 'm d') + F.p('M232,110 A32,32 0 0 0 220.6,85.5', 'm') + F.t(246, 100, 'θ', 'it', 'start');
  s += F.t(c[0] - 14, c[1] + 22, 'loop (top view)', 'sm', 'end');
  return F.svg(380, 214, s, 'Torque on a current loop: forces on two sides form a couple');
})();
const figGalv = (() => {
  let s = F.p('M40,56 L155,56 A70,70 0 0 0 155,164 L40,164 Z', 'sh') + F.p('M360,56 L245,56 A70,70 0 0 1 245,164 L360,164 Z', 'sh');
  s += F.c(200, 110, 38, 'k bgf');
  [150, 165, 195, 210].forEach(d => {
    const a = d * Math.PI / 180;
    s += F.ar(200 + 69 * Math.cos(a), 110 - 69 * Math.sin(a), 200 + 41 * Math.cos(a), 110 - 41 * Math.sin(a), 'r');
  });
  [-30, -15, 15, 30].forEach(d => {
    const a = d * Math.PI / 180;
    s += F.ar(200 + 41 * Math.cos(a), 110 - 41 * Math.sin(a), 200 + 69 * Math.cos(a), 110 - 69 * Math.sin(a), 'r');
  });
  s += out(146, 110) + inn(254, 110);
  s += F.t(82, 115, 'N', 'ac') + F.t(318, 115, 'S', 'ac') + F.t(200, 108, 'soft iron', 'sm') + F.t(200, 122, 'core', 'sm');
  s += F.t(200, 196, 'radial field: coil ka plane hamesha B ke along', 'sm');
  return F.svg(400, 204, s, 'Moving coil galvanometer: concave pole pieces and soft iron core give a radial field');
})();
const figConv = (() => {
  let s = F.wire([[20, 50], [75, 50]]) + F.meter(110, 50, 'G') + F.wire([[123, 50], [190, 50]]) + F.wire([[45, 50], [45, 100], [65, 100]]) + F.res(65, 100, 155, 100) + F.wire([[155, 100], [165, 100], [165, 50]]);
  s += F.wire([[75, 50], [97, 50]]) + F.dot(45, 50) + F.dot(165, 50) + F.ar(20, 50, 38, 50, 'r') + F.t(26, 40, 'I', 'it');
  s += F.t(110, 28, 'Ig', 'sm') + F.t(110, 124, 'S (chhota shunt)', 'sm') + F.t(110, 150, '(a) ammeter', '');
  s += F.wire([[240, 75], [277, 75]]) + F.meter(290, 75, 'G') + F.res(303, 75, 410, 75) + F.t(356, 54, 'R (bada)', 'sm') + F.t(325, 150, '(b) voltmeter', '');
  return F.svg(430, 160, s, 'Galvanometer converted to ammeter with a shunt and to voltmeter with a series resistance');
})();

PCM.add({
id: 'phy-04',
figs: { wire: figWire, loop: figLoop, par: figPar, torque: figTorque, galv: figGalv, conv: figConv },
intro: R`
Ab tak charges ka electric field tha. Jab charge **chalta** hai to woh **magnetic field** bhi banata hai, aur magnetic field chalte charges pe force lagata hai. Ye chapter motors, galvanometer, ammeter-voltmeter sab ki base hai. Unit III + IV ke 17 marks me se is chapter se aam taur pe **5-6 marks**.

## Board me kya aata hai
- **Derivations:** circular loop ke axis pe field (Biot-Savart), straight wire ka field (Ampere's law), do parallel wires ka force, current loop pe torque, galvanometer ko ammeter/voltmeter banana.
- **Numericals:** charge ka circular path (radius, frequency), wire/coil ka field, parallel wires ka force, galvanometer conversion.
- **Concepts / A-R:** magnetic force kaam nahi karta, radial field kyun, ammeter/voltmeter ka resistance.

## Pehle se aana chahiye
- Vector cross product: $|\vec A\times\vec B| = AB\sin\theta$, direction right-hand rule se.
- Circular motion: $F = mv^2/r$.

*> Direction wale sawal (force kis taraf, field kis taraf) me sabse zyada galti hoti hai. Har baar $\vec F = q\vec v\times\vec B$ ya right-hand rule se check karo, andaaze se nahi.
`,
les: [
{ id: 'intro', lv: 0, t: 'Magnetic field kahan se aata hai', md: R`
## Oersted ka experiment (1820)
Compass needle ke paas wire me current chalaya to needle ghoom gayi. Current band, needle wapas. Matlab **chalta hua charge (current) magnetic field banata hai**.

## Magnetic field $\vec B$
- Source: **moving charges** (current). Ruka hua charge sirf electric field banata hai.
- Unit: **tesla (T)**. Chhota unit gauss: 1 G $= 10^{-4}$ T. Earth ka field lagbhag $10^{-5}$ T (0.3 se 0.6 G).
- Vector field, field lines se dikhaate hain. Magnetic field lines **closed loops** hoti hain (shuru ya khatam nahi).

## Straight wire ke charon taraf
[[fig:wire|Field lines concentric circles hain]]
**Right-hand thumb rule:** wire ko right hand se pakdo, angootha current ki direction me. Ungliyan jis taraf mudti hain, wahi field ki direction.

## Symbols
- ⊙ = page se **bahar** (aapki taraf) aata hua (teer ki nok dikh rahi).
- ⊗ = page ke **andar** jaata hua (teer ke pankh dikh rahe).

| | Electric field | Magnetic field |
|---|---|---|
| Source | Charge (ruka ya chalta) | Sirf moving charge / current |
| Force kis pe | Har charge pe | Sirf **moving** charge pe |
| Field lines | Open (+ se − tak) | Closed loops |

?> Ek electron rest pe hai, uske paas magnet rakha. Electron pe magnetic force? || Zero. Magnetic force sirf moving charge pe lagta hai ($F = qvB\sin\theta$, $v = 0$).
` },
{ id: 'lorentz', lv: 1, t: 'Moving charge pe force (Lorentz force)', md: R`
## Magnetic force
$$\vec F = q(\vec v\times\vec B),\qquad F = qvB\sin\theta$$
- $\theta$ = $\vec v$ aur $\vec B$ ke beech angle.
- $\theta = 0^\circ$ ya $180^\circ$ (field ke parallel chal raha): **F = 0**.
- $\theta = 90^\circ$: maximum, $F = qvB$.
- Direction: $\vec v$ aur $\vec B$ dono ke **perpendicular** (right-hand rule). Negative charge (electron) pe **ulti** direction.

## Tesla ki definition
$B = \dfrac{F}{qv}$: 1 T woh field hai jo 1 C charge ko 1 m/s se perpendicular chalne par 1 N force de. 1 T = 1 N s C⁻¹ m⁻¹ = 1 N A⁻¹ m⁻¹.

## Magnetic force kaam nahi karta
$\vec F\perp\vec v$ hamesha, to $P = \vec F\cdot\vec v = 0$. Isliye:
- **Speed aur kinetic energy constant** rehte hain, sirf direction badalti hai.
- Magnetic field charge ko tez ya dheema nahi kar sakta.

## Lorentz force (E aur B dono)
$$\vec F = q\left[\vec E + \vec v\times\vec B\right]$$

## Direction nikalna (example)
Electron $+x$ direction me, $\vec B$ $+y$ me. $\vec F = (-e)(\hat i\times\hat j)v B = -evB\,\hat k$, yaani **$-z$** direction.

!> Cross product me order matter karta hai: $\hat i\times\hat j = \hat k$, par $\hat j\times\hat i = -\hat k$. Aur electron ke liye sign ulta karna mat bhoolna.

?> Proton east ki taraf, field upar (vertical) ki taraf. Force kis taraf? || $\hat x\times\hat z = -\hat y$: east $\times$ up = **south**. Proton pe force south ki taraf.
` },
{ id: 'motion', lv: 2, t: 'Magnetic field me charge ki motion', md: R`
## Case 1: $\vec v\perp\vec B$, circle
Magnetic force centripetal force ka kaam karta hai:
$$qvB = \frac{mv^2}{r}\ \Rightarrow\ r = \frac{mv}{qB} = \frac{p}{qB} = \frac{\sqrt{2mK}}{qB}$$
Time period aur frequency:
$$T = \frac{2\pi r}{v} = \frac{2\pi m}{qB},\qquad \nu = \frac{qB}{2\pi m},\qquad \omega = \frac{qB}{m}$$
**T aur $\nu$ speed pe depend nahi karte!** Tez charge bada circle banata hai, par time utna hi lagta hai.

## Case 2: $\vec v$ angle $\theta$ pe, helix
- $v_\parallel = v\cos\theta$ (B ke along): koi force nahi, seedha chalta rahta hai.
- $v_\perp = v\sin\theta$: circle, radius $r = \dfrac{mv\sin\theta}{qB}$.
- Dono milke **helix**. **Pitch** (ek chakkar me aage badhne ki doori):
$$p = v_\parallel T = \frac{2\pi mv\cos\theta}{qB}$$

## Case 3: Velocity selector (crossed E aur B)
$\vec E$, $\vec B$ aur $\vec v$ teeno ek-doosre ke perpendicular. Electric force $qE$ aur magnetic force $qvB$ ulti direction me. Jab barabar:
$$qE = qvB\ \Rightarrow\ v = \frac EB$$
Sirf isi speed wale charges **bina mude** nikalte hain, chahe charge ya mass kuch bhi ho.

## Example (NCERT)
Electron, $v = 3\times10^7$ m/s, $B = 6\times10^{-4}$ T (perpendicular):
- $r = \dfrac{mv}{eB} = \dfrac{9\times10^{-31}\times3\times10^7}{1.6\times10^{-19}\times6\times10^{-4}} = 0.28$ m = 28 cm
- $\nu = \dfrac{eB}{2\pi m} \approx 1.7\times10^7$ Hz = 17 MHz
- $K = \frac12mv^2 = 4.05\times10^{-16}$ J $\approx2.5$ keV

!> Same speed: $r\propto m/q$. Same momentum: $r\propto1/q$. Same kinetic energy: $r\propto\sqrt m/q$. Sawal me kya "same" hai, pehle wo dekho.

?> Proton aur alpha particle same velocity se same B me perpendicular aaye. $r_p : r_\alpha$? || $r = mv/qB$: $\dfrac{m}{q}$ proton ka $\dfrac{1}{1}$, alpha ka $\dfrac42 = 2$. Ratio **1 : 2**.
` },
{ id: 'biot', lv: 1, t: 'Biot-Savart law', md: R`
## Statement
Current element $I\,d\vec l$ ki wajah se, usse $\vec r$ door ek point pe magnetic field:
$$d\vec B = \frac{\mu_0}{4\pi}\,\frac{I\,d\vec l\times\vec r}{r^3},\qquad dB = \frac{\mu_0}{4\pi}\,\frac{I\,dl\sin\theta}{r^2}$$
- $\mu_0 = 4\pi\times10^{-7}$ T m A⁻¹ (permeability of free space). $\dfrac{\mu_0}{4\pi} = 10^{-7}$.
- $\theta$ = $d\vec l$ aur $\vec r$ ke beech angle.
- Direction: $d\vec l\times\vec r$, dono ke perpendicular.
- Wire ki **seedh me** (axis pe, $\theta = 0$) koi point ho to $dB = 0$.

## Coulomb's law se comparison
| Similar | Different |
|---|---|
| Dono inverse square ($1/r^2$) | Electric field ka source scalar charge; magnetic ka **vector** current element |
| Dono long range | Electric field $\vec r$ ke **along**; magnetic $\vec r$ aur $d\vec l$ ke **perpendicular** |
| Superposition dono me | Magnetic field angle $\theta$ pe depend ($\sin\theta$) |

?> Current element $\Delta l = 1$ cm, current 10 A, $\hat i$ direction me. Point $y = 0.5$ m pe field? || $dB = 10^{-7}\times\dfrac{10\times10^{-2}\times\sin90^\circ}{0.25} = 4\times10^{-8}$ T, direction $\hat i\times\hat j = +\hat k$ (z-direction).
` },
{ id: 'loop', lv: 2, t: 'Circular loop ke axis pe field', md: R`
## Derivation (5 marks, sabse important)
Radius $R$ ka loop, current $I$. Axis pe point P, centre se $x$ door. Loop ka element $d\vec l$, P se doori $r = \sqrt{x^2+R^2}$.
[[fig:loop|Har element ka dB; perpendicular parts cancel]]
- $d\vec l\perp\vec r$ (hamesha), to $dB = \dfrac{\mu_0}{4\pi}\,\dfrac{I\,dl}{x^2+R^2}$.
- $d\vec B$ ke do components: axis ke **perpendicular** ($dB_\perp$) aur axis ke **along** ($dB\cos\theta$).
- Diametrically opposite elements ke perpendicular components **cancel** ho jaate hain. Sirf axial components jud-te hain.
- $\cos\theta = \dfrac{R}{\sqrt{x^2+R^2}}$:
$$B = \oint dB\cos\theta = \frac{\mu_0 I}{4\pi}\,\frac{R}{(x^2+R^2)^{3/2}}\oint dl$$
$$= \frac{\mu_0 I}{4\pi}\,\frac{R\cdot2\pi R}{(x^2+R^2)^{3/2}}$$
$$B = \frac{\mu_0 IR^2}{2(x^2+R^2)^{3/2}}$$
- $N$ turns: $N$ se multiply.
- Direction: axis ke along. **Right-hand rule:** ungliyan current ki direction me modo, angootha field batata hai.

## Special cases
- **Centre** ($x = 0$): $B = \dfrac{\mu_0 NI}{2R}$
- **Door** ($x\gg R$): $B\approx\dfrac{\mu_0 NIR^2}{2x^3}$. Ye bar magnet / magnetic dipole jaisa ($1/x^3$), chapter 5 me kaam aayega.
- Arc (angle $\phi$ radian) ka centre pe field: $B = \dfrac{\mu_0I\phi}{4\pi R}$. Semicircle: $\dfrac{\mu_0I}{4R}$.

## Example
100 turns, radius 8 cm, 0.4 A: $B = \dfrac{4\pi\times10^{-7}\times100\times0.4}{2\times0.08} = 3.1\times10^{-4}$ T.

!> Loop ko clockwise dekh rahe ho to field aapse **door** (page ke andar); anticlockwise to aapki **taraf** (bahar).

?> Wire ka ek turn ka circle banaya: centre pe B. Usi wire se 2 turns ka coil banaya. Naya field? || Radius aadha, $N = 2$: $B\propto N/R$ = $2\times2 = 4$ guna. **4B**.
` },
{ id: 'ampere', lv: 2, t: 'Ampere\'s circuital law + solenoid', md: R`
## Statement
Kisi bhi closed loop (Amperian loop) ke along $\vec B\cdot d\vec l$ ka line integral = $\mu_0$ × loop ke andar se guzarne wala net current:
$$\oint\vec B\cdot d\vec l = \mu_0 I_{enc}$$
Current ki sign: right-hand rule (ungliyan loop ki direction me, angoothe ki taraf wala current positive).

> Ye law Gauss's law jaisa hai: symmetry ho to field nikalna bahut aasaan.

## Infinite straight wire (derivation, 3 marks)
Wire ke charon taraf radius $r$ ka circle (Amperian loop) lo. Symmetry se:
- $\vec B$ har point pe circle ke **tangent** (to $\vec B\parallel d\vec l$).
- Magnitude har point pe same.
$$\oint B\,dl = B(2\pi r) = \mu_0I\ \Rightarrow\ B = \frac{\mu_0I}{2\pi r}$$
Example: 35 A, 20 cm door: $B = \dfrac{2\times10^{-7}\times35}{0.2} = 3.5\times10^{-5}$ T.

## Thick wire (radius $a$) ke andar (max level)
Current uniformly bata hua: $r<a$ pe $I_{enc} = I\dfrac{r^2}{a^2}$, to $B = \dfrac{\mu_0Ir}{2\pi a^2}$ (centre pe zero, surface pe maximum, bahar $1/r$).

## Solenoid (sirf qualitative)
Lambi coil, bahut paas-paas turns.
- Andar field **uniform**, strong, axis ke along. Bahar lagbhag **zero**.
- $$B = \mu_0nI$$ ($n$ = turns per unit length $= N/L$)
- Ek end se dekho: current anticlockwise to woh end **North** pole jaisa.
Example: 0.5 m, 500 turns, 5 A: $n = 1000$ m⁻¹, $B = 4\pi\times10^{-7}\times1000\times5 = 6.28\times10^{-3}$ T.

> Syllabus: solenoid "only qualitative treatment". Formula yaad rakho, Ampere's law se derivation board me nahi poochha jaata. **Toroid syllabus se bahar hai.**

?> Amperian loop ke andar 5 A upar aur 2 A neeche ja raha hai. $\oint\vec B\cdot d\vec l$? || $\mu_0(5-2) = 3\mu_0$ (net enclosed current).
` },
{ id: 'force-wire', lv: 1, t: 'Current wale conductor pe force', md: R`
## Formula
Wire me har moving electron pe $q\vec v_d\times\vec B$ force. Sab jodo (length $l$, area $A$, $n$ electrons per volume): $(nAl)(e v_d B) = (neAv_d)lB = IlB$.
$$\vec F = I(\vec l\times\vec B),\qquad F = BIl\sin\theta$$
- $\vec l$ current ki direction me. Wire field ke parallel ho to force zero.

## Fleming's left-hand rule
Left hand ki pehli ungli (**F**orefinger) = **F**ield, beech wali (**C**entre finger) = **C**urrent, angootha (thu**M**b) = **M**otion/force. Teeno ek doosre ke perpendicular.

## Example (NCERT)
200 g ki wire, length 1.5 m, current 2 A, horizontal field me hawa me latki hai. B?
Magnetic force = weight: $BIl = mg\Rightarrow B = \dfrac{mg}{Il} = \dfrac{0.2\times9.8}{2\times1.5} = 0.65$ T.

## Useful facts
- **Closed loop** uniform field me: net force **zero** (par torque ho sakta hai).
- Kisi bhi shape ki wire (ends A, B) uniform field me: force = seedhi line AB wali wire jitna.

?> 0.5 m wire, 4 A, field 0.2 T, wire field se 30° pe. Force? || $F = 0.2\times4\times0.5\times\sin30^\circ = 0.2$ N.
` },
{ id: 'parallel', lv: 2, t: 'Do parallel wires ka force, ampere ki definition', md: R`
## Derivation (3 marks)
[[fig:par|Same direction me currents]]
Wire 1 (current $I_1$) wire 2 ki jagah field banati hai: $B_1 = \dfrac{\mu_0I_1}{2\pi d}$ (wire 2 ke perpendicular).
Wire 2 ki length $L$ pe force: $F_{21} = I_2LB_1 = \dfrac{\mu_0I_1I_2L}{2\pi d}$.
Per unit length:
$$f = \frac{F}{L} = \frac{\mu_0I_1I_2}{2\pi d}$$
Newton's third law: wire 1 pe bhi utna hi, ulta.

## Direction
- **Same direction** currents: **attract** karte hain.
- **Opposite** currents: **repel**.

!> Charges me "like repel" hota hai, currents me "like **attract**". Ulta yaad rakho.

## Ampere ki definition
1 ampere woh steady current hai jo, do bahut lambe, seedhe, parallel conductors (negligible cross-section) me, vacuum me 1 m door rakhne par, har conductor pe **$2\times10^{-7}$ N per metre** length ka force paida kare.
($\mu_0I^2/2\pi d$ me $I = 1$, $d = 1$: $2\times10^{-7}$.)

## Example
Do parallel wires 4 cm door, 8 A aur 5 A same direction. Wire A ke 10 cm hisse pe force:
$F = \dfrac{\mu_0I_1I_2L}{2\pi d} = \dfrac{2\times10^{-7}\times8\times5\times0.1}{0.04} = 2\times10^{-5}$ N, **attractive**.

?> Do wires me currents double kar diye, doori bhi double. Force per length? || $f\propto I_1I_2/d$: $\dfrac{2\times2}{2} = 2$ guna.
` },
{ id: 'torque', lv: 2, t: 'Current loop pe torque, magnetic dipole', md: R`
## Derivation (5 marks)
Rectangular loop, sides $a$ aur $b$, current $I$, uniform field $\vec B$. Loop ka normal (area vector) $\vec B$ se angle $\theta$ pe.
[[fig:torque|Do sides pe forces couple banate hain]]
- Jo do sides rotation axis ke perpendicular plane me hain (length $b$), un pe forces barabar, ulte aur **ek line me**: cancel, koi torque nahi.
- Baaki do sides (length $a$, $\vec B$ ke perpendicular): har ek pe $F = IaB$, ulti directions, par **alag lines** me: **couple**.
- Couple ka perpendicular distance $= b\sin\theta$:
$$\tau = IaB\cdot b\sin\theta = IAB\sin\theta$$
$N$ turns: $\tau = NIAB\sin\theta$.

## Magnetic dipole moment
$$\vec m = NI\vec A,\qquad \vec\tau = \vec m\times\vec B$$
- Unit A m². Direction: right-hand rule (ungliyan current ki direction me, angootha $\vec m$).
- Current loop ek **magnetic dipole** hai (electric dipole $\vec\tau = \vec p\times\vec E$ jaisa).
- $\theta = 90^\circ$ (loop ka plane field ke parallel): **maximum** torque $NIAB$.
- $\theta = 0^\circ$ (plane field ke perpendicular): torque zero, **stable** equilibrium. $\theta = 180^\circ$: zero, unstable.
- Potential energy $U = -\vec m\cdot\vec B$; $\theta = 90^\circ$ se $0^\circ$ tak ghoomne me torque ka kaam $= mB$.

## Example
100 turns, radius 10 cm, 3.2 A: centre pe $B = \dfrac{\mu_0NI}{2R} = 2.0\times10^{-3}$ T. $m = NI\pi R^2 = 100\times3.2\times\pi\times0.01 = 10$ A m². Field 2 T, plane field ke parallel: $\tau_{max} = mB = 20$ N m.

?> Loop ka plane field ke perpendicular hai. Torque? || Zero. Normal $\vec m$ field ke parallel, $\sin0^\circ = 0$.
` },
{ id: 'galvanometer', lv: 1, t: 'Moving coil galvanometer', md: R`
## Banawat
- Bahut turns wali rectangular **coil**, ek axis pe ghoom sakti hai.
- Permanent magnet ke **concave (curved) pole pieces** aur beech me **soft iron core**: field **radial** ban jaata hai.
- **Spring** (ya suspension) restoring torque deti hai; pointer scale pe deflection dikhata hai.
[[fig:galv|Radial field]]

## Kaam kaise karta hai
Radial field me coil ka plane har position pe field ke along rehta hai, to $\sin\theta = 1$ hamesha:
$$\tau = NIAB$$
Spring ka restoring torque $k\phi$ ($k$ = torsional constant). Equilibrium:
$$k\phi = NIAB\ \Rightarrow\ \phi = \left(\frac{NAB}{k}\right)I$$
Deflection current ke **proportional**, to scale **linear** (barabar divisions).

## Sensitivity
- **Current sensitivity:** per unit current deflection, $\dfrac\phi I = \dfrac{NAB}{k}$
- **Voltage sensitivity:** per unit voltage deflection, $\dfrac\phi V = \dfrac{NAB}{kR_G}$ ($R_G$ = coil ki resistance)
- $N$ double karo: current sensitivity double, par coil ki length double hone se $R_G$ bhi double, to **voltage sensitivity same** rehti hai.

## Soft iron core kyun
Field ko **radial** aur **strong** banata hai, jisse torque zyada aur sensitivity badhti hai.

?> Galvanometer ko seedha circuit me current naapne ke liye kyun nahi lagate? || (1) Bahut chhote current (µA) pe hi full deflection, bada current coil jala dega. (2) Iski resistance circuit ka current badal degi. Isliye shunt laga ke ammeter banate hain.
` },
{ id: 'conversion', lv: 2, t: 'Galvanometer se ammeter aur voltmeter', md: R`
[[fig:conv|Shunt parallel me, bada resistance series me]]
## Ammeter (derivation)
Galvanometer (resistance $G$, full scale current $I_g$) ke **parallel** me chhota resistance (**shunt**) $S$. Range $I$ ke liye, baaki current $I - I_g$ shunt se:
$$I_gG = (I - I_g)S\ \Rightarrow\ S = \frac{I_gG}{I - I_g}$$
- Ammeter ki resistance $\dfrac{GS}{G+S}\approx S$ (bahut kam). Circuit me **series** me lagta hai.
- **Ideal ammeter:** resistance **zero**.

## Voltmeter (derivation)
Galvanometer ke **series** me bada resistance $R$. Range $V$ pe full scale current $I_g$:
$$V = I_g(G + R)\ \Rightarrow\ R = \frac{V}{I_g} - G$$
- Voltmeter ki resistance bahut zyada; jis element ka voltage naapna hai uske **parallel** me lagta hai.
- **Ideal voltmeter:** resistance **infinite** (koi current nahi leta).

## Examples (NCERT)
1. $G = 12\ \Omega$, $I_g = 3$ mA, voltmeter 0 se 18 V: $R = \dfrac{18}{3\times10^{-3}} - 12 = 6000 - 12 = 5988\ \Omega$ (series me).
2. $G = 15\ \Omega$, $I_g = 4$ mA, ammeter 0 se 6 A: $S = \dfrac{4\times10^{-3}\times15}{6 - 0.004}\approx0.01\ \Omega$ = 10 mΩ (parallel me).

!> Ammeter ko galti se parallel me lagaya to bahut bada current lega (kam resistance) aur jal sakta hai. Voltmeter ko series me lagaya to circuit me current lagbhag zero ho jaayega.

?> Ammeter ki range badhane ke liye shunt badhana hai ya ghatana? || **Ghatana**. $S = I_gG/(I - I_g)$: bada $I$ chahiye to chhota $S$.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Arc + straight wires
Seedhi wire jiski **line centre se guzarti hai**, centre pe zero field deti hai ($d\vec l\parallel\vec r$). Arc ka field: $\dfrac{\mu_0I\phi}{4\pi R}$. Semicircle $\dfrac{\mu_0I}{4R}$, quarter circle $\dfrac{\mu_0I}{8R}$.

## Pattern 2: Do wires ka net field
Parallel wires, opposite currents $I$, doori $d$: midpoint pe dono fields **same direction**: $B = 2\times\dfrac{\mu_0I}{2\pi(d/2)} = \dfrac{2\mu_0I}{\pi d}$. Same direction currents: midpoint pe **zero**.
Unequal currents same direction (5 A, 10 A, 10 cm door): zero field beech me, 5 A wali se $x$: $\dfrac5x = \dfrac{10}{0.1-x}\Rightarrow x = 3.3$ cm.

## Pattern 3: Same KE ya same momentum
Proton aur electron same KE se: $r = \dfrac{\sqrt{2mK}}{qB}$, proton ka radius $\sqrt{1836}\approx43$ guna. Par $T = 2\pi m/qB$, to electron **jaldi** chakkar lagata hai.

## Pattern 4: Helix
$v = 2\times10^6$ m/s, $B$ se 60°, $B = 0.1$ T, proton: pitch $= \dfrac{2\pi m v\cos60^\circ}{qB}\approx0.66$ m, radius $= \dfrac{mv\sin60^\circ}{qB}\approx0.18$ m.

## Pattern 5: Energy se angular speed
Coil (moment $m$) ko $\theta = 90^\circ$ se chhoda, field me align hone tak torque ka kaam $= mB$. Ye rotational KE banta hai: $\frac12I\omega^2 = mB$.

## Pattern 6: Loop ko bend karna
Same wire, same current: 1 turn ($B_1$) se $n$ turns: $B_n = n^2B_1$. Magnetic moment: $m\propto NR^2$ aur $R\propto1/N$, to $m_n = m_1/n$.

!> "Magnetic force ne particle ki speed badhai": hamesha galat. Speed sirf electric field badal sakta hai.
` }
],
fs: R`
## Force
- $\vec F = q(\vec v\times\vec B)$; $F = qvB\sin\theta$; kaam = 0
- Lorentz: $\vec F = q(\vec E + \vec v\times\vec B)$
- Wire: $\vec F = I(\vec l\times\vec B)$; $F = BIl\sin\theta$

## Motion in B
- $r = \dfrac{mv}{qB} = \dfrac{\sqrt{2mK}}{qB}$; $T = \dfrac{2\pi m}{qB}$; $\nu = \dfrac{qB}{2\pi m}$
- Helix pitch $= \dfrac{2\pi mv\cos\theta}{qB}$
- Velocity selector: $v = E/B$

## Fields
- Biot-Savart: $dB = \dfrac{\mu_0}{4\pi}\dfrac{I\,dl\sin\theta}{r^2}$; $\mu_0 = 4\pi\times10^{-7}$ T m/A
- Loop axis: $B = \dfrac{\mu_0NIR^2}{2(x^2+R^2)^{3/2}}$; centre $\dfrac{\mu_0NI}{2R}$
- Arc (angle $\phi$): $\dfrac{\mu_0I\phi}{4\pi R}$
- Ampere: $\oint\vec B\cdot d\vec l = \mu_0I_{enc}$
- Straight wire: $B = \dfrac{\mu_0I}{2\pi r}$
- Solenoid: $B = \mu_0nI$

## Parallel wires
- $\dfrac FL = \dfrac{\mu_0I_1I_2}{2\pi d}$; same direction attract

## Loop / dipole
- $\vec m = NI\vec A$; $\vec\tau = \vec m\times\vec B$; $\tau = NIAB\sin\theta$
- $U = -\vec m\cdot\vec B$

## Galvanometer
- $\phi = \dfrac{NAB}{k}I$
- Current sensitivity $\dfrac{NAB}{k}$; voltage sensitivity $\dfrac{NAB}{kR_G}$
- Ammeter: $S = \dfrac{I_gG}{I-I_g}$ (parallel)
- Voltmeter: $R = \dfrac{V}{I_g} - G$ (series)

## Board derivations
1. Loop ke axis pe field (Biot-Savart)
2. Straight wire ka field (Ampere's law)
3. Parallel wires ka force + ampere ki definition
4. Loop pe torque, $\vec\tau = \vec m\times\vec B$
5. Galvanometer: $\phi\propto I$; ammeter aur voltmeter conversion
`,
qs: R`
=== L1 mcq | Unit of B
The SI unit of magnetic field is:
(a) weber
(b) tesla
(c) henry
(d) farad
>> b
Tesla (T) = N A⁻¹ m⁻¹. Weber flux ka unit hai, henry inductance ka.

=== L1 mcq | Work by magnetic force
The work done by a magnetic field on a moving charged particle is:
(a) $qvB$
(b) $qvBr$
(c) positive or negative depending on the angle
(d) zero
>> d
$\vec F\perp\vec v$ hamesha, to $\vec F\cdot\vec v = 0$. Kaam zero, speed constant.

=== L1 mcq | Path in uniform B
A charged particle enters a uniform magnetic field perpendicular to the field. Its path is a:
(a) straight line
(b) parabola
(c) circle
(d) helix
>> c
Force hamesha velocity ke perpendicular aur constant magnitude: uniform circular motion. Helix tab jab angle 90° na ho.

=== L1 mcq | Parallel currents
Two long parallel wires carry currents in the same direction. They:
(a) attract each other
(b) repel each other
(c) exert no force on each other
(d) experience only a torque
>> a
Same direction currents attract, opposite repel.

=== L1 mcq | Centre of coil
The magnetic field at the centre of a circular coil of $N$ turns and radius $R$ carrying current $I$ is:
(a) $\dfrac{\mu_0NI}{2\pi R}$
(b) $\dfrac{\mu_0NI}{R}$
(c) $\dfrac{\mu_0NI}{2R}$
(d) $\dfrac{\mu_0NIR}{2}$
>> c
Axis formula me $x = 0$: $B = \dfrac{\mu_0NI}{2R}$. (a) straight wire jaisa dikhta hai, trap.

=== L1 mcq | Ammeter conversion
A galvanometer can be converted into an ammeter by connecting:
(a) a high resistance in series
(b) a high resistance in parallel
(c) a low resistance in series
(d) a low resistance in parallel
>> d
Chhota shunt parallel me, taaki zyada current shunt se jaaye. Voltmeter ke liye high resistance series me.

=== L1 mcq | Radial field
In a moving coil galvanometer, a radial magnetic field is used so that:
(a) the deflection is proportional to the current (linear scale)
(b) the coil does not rotate
(c) the resistance of the coil decreases
(d) the magnetic field becomes zero
>> a
Radial field me coil ka plane hamesha field ke along: $\tau = NIAB$, to $\phi\propto I$.

=== L1 mcq | Straight wire field
The magnetic field due to a long straight current-carrying wire at a distance $r$ varies as:
(a) $1/r^2$
(b) $1/r$
(c) $r$
(d) $1/r^3$
>> b
$B = \dfrac{\mu_0I}{2\pi r}$.

=== L1 vsa 2 | Biot-Savart vs Coulomb
State the Biot-Savart law in vector form. Write two differences between it and Coulomb's law.
>>
$d\vec B = \dfrac{\mu_0}{4\pi}\dfrac{I\,d\vec l\times\vec r}{r^3}$ (1)
Koi do (½ + ½):
- Electric field ka source scalar (charge), magnetic ka vector (current element).
- Electric field $\vec r$ ke along, magnetic field $\vec r$ aur $d\vec l$ dono ke perpendicular.
- Magnetic field angle pe depend karta hai ($\sin\theta$); $d\vec l$ ki seedh me zero.

=== L1 vsa 2 | Sensitivity
Define current sensitivity and voltage sensitivity of a galvanometer. Why does increasing the number of turns not increase the voltage sensitivity?
>>
Current sensitivity $\dfrac\phi I = \dfrac{NAB}{k}$; voltage sensitivity $\dfrac\phi V = \dfrac{NAB}{kR_G}$ (1).
$N$ double karne se current sensitivity double hoti hai, par coil ki length double hone se resistance $R_G$ bhi double, to voltage sensitivity same rehti hai (1).

=== L1 vsa 2 | Define ampere
Define one ampere in terms of the force between two parallel current-carrying conductors.
>>
1 ampere woh steady current hai jo, vacuum me 1 m door rakhe do bahut lambe, seedhe, parallel conductors (negligible cross-section) me bahne par, har conductor ki har metre length pe $2\times10^{-7}$ N ka force paida kare (2).

=== L2 la 5 | Field on axis of loop
Using the Biot-Savart law, derive an expression for the magnetic field at a point on the axis of a circular current-carrying loop. Hence write the field at its centre. Draw the field lines of the loop.
>>
(1) Diagram: loop radius $R$, point P at distance $x$ on axis; element $d\vec l$, $r = \sqrt{x^2+R^2}$, $d\vec l\perp\vec r$.
(1) $dB = \dfrac{\mu_0}{4\pi}\dfrac{I\,dl}{x^2+R^2}$.
(1) Perpendicular components diametrically opposite elements se cancel; axial components add: $dB_x = dB\cos\theta$, $\cos\theta = \dfrac{R}{\sqrt{x^2+R^2}}$.
(1) $B = \dfrac{\mu_0IR}{4\pi(x^2+R^2)^{3/2}}\oint dl = \dfrac{\mu_0IR^2}{2(x^2+R^2)^{3/2}}$, axis ke along.
(1) Centre ($x = 0$): $B = \dfrac{\mu_0I}{2R}$. Field lines: loop ke through bar magnet jaisi, centre pe lagbhag straight.

=== L2 sa 3 | Ampere's law, straight wire
State Ampere's circuital law. Use it to derive the magnetic field due to an infinitely long straight wire carrying current $I$.
>>
(1) $\oint\vec B\cdot d\vec l = \mu_0I_{enc}$: kisi closed loop pe $\vec B$ ka line integral = $\mu_0$ × enclosed net current.
(1) Wire ke charon taraf radius $r$ ka circular Amperian loop; symmetry se $\vec B$ tangent aur magnitude constant.
(1) $B\cdot2\pi r = \mu_0I\Rightarrow B = \dfrac{\mu_0I}{2\pi r}$; direction right-hand thumb rule se.

=== L2 sa 3 | Parallel wires
Derive an expression for the force per unit length between two long parallel conductors carrying currents $I_1$ and $I_2$ separated by $d$. When is it attractive? Hence define one ampere.
>>
(1) Wire 1 ka field wire 2 pe: $B_1 = \dfrac{\mu_0I_1}{2\pi d}$, wire 2 ke perpendicular.
(1) Force on length $L$: $F = I_2LB_1$, to $\dfrac FL = \dfrac{\mu_0I_1I_2}{2\pi d}$. Same direction currents me attractive, opposite me repulsive.
(1) $I_1 = I_2 = 1$ A, $d = 1$ m: $f = 2\times10^{-7}$ N/m. Is basis pe ampere ki definition.

=== L2 la 5 | Torque on a loop
Derive an expression for the torque on a rectangular current loop placed in a uniform magnetic field. Express it in vector form. In which orientation is the torque (i) maximum, (ii) zero?
>>
(1) Loop sides $a$, $b$; normal $\vec B$ se angle $\theta$ pe. Diagram.
(1) Sides $b$ pe forces equal, opposite, collinear: cancel.
(1) Sides $a$ pe $F = IaB$ each, opposite, alag lines: couple.
(1) Arm $= b\sin\theta$: $\tau = IaBb\sin\theta = IAB\sin\theta$; $N$ turns: $\tau = NIAB\sin\theta$; $\vec\tau = \vec m\times\vec B$, $\vec m = NI\vec A$.
(1) (i) Maximum $NIAB$ jab $\theta = 90^\circ$ (loop ka plane field ke parallel). (ii) Zero jab $\theta = 0^\circ$ ya $180^\circ$ (plane field ke perpendicular).

=== L2 sa 3 | Conversion
Explain, with the necessary derivations, how a galvanometer of resistance $G$ and full-scale current $I_g$ can be converted into (a) an ammeter of range $I$, (b) a voltmeter of range $V$.
>>
(1½) (a) Parallel me shunt $S$: $I_gG = (I-I_g)S\Rightarrow S = \dfrac{I_gG}{I-I_g}$. Ammeter ki total resistance bahut kam.
(1½) (b) Series me bada resistance $R$: $V = I_g(G+R)\Rightarrow R = \dfrac{V}{I_g} - G$. Voltmeter ki resistance bahut zyada.

=== L2 sa 3 | Electron in B
An electron (mass $9\times10^{-31}$ kg, charge $1.6\times10^{-19}$ C) moves with speed $3\times10^7$ m/s perpendicular to a magnetic field of $6\times10^{-4}$ T. Find (a) the radius of its path, (b) its frequency of revolution, (c) its energy in keV.
>> (a) 28 cm (b) 17 MHz (c) 2.5 keV
(a) $r = \dfrac{mv}{eB} = \dfrac{9\times10^{-31}\times3\times10^7}{1.6\times10^{-19}\times6\times10^{-4}} = \dfrac{2.7\times10^{-23}}{9.6\times10^{-23}} = 0.28$ m
(b) $\nu = \dfrac{eB}{2\pi m} = \dfrac{9.6\times10^{-23}}{2\pi\times9\times10^{-31}}\approx1.7\times10^7$ Hz
(c) $K = \frac12mv^2 = \frac12\times9\times10^{-31}\times9\times10^{14} = 4.05\times10^{-16}$ J $= \dfrac{4.05\times10^{-16}}{1.6\times10^{-16}}$ keV $\approx2.5$ keV

=== L2 vsa 2 | Field of straight wire
A long straight wire carries a current of 35 A. What is the magnitude of the field at a point 20 cm from the wire?
>> $3.5\times10^{-5}$ T
$B = \dfrac{\mu_0I}{2\pi r} = \dfrac{2\times10^{-7}\times35}{0.2} = 3.5\times10^{-5}$ T

=== L2 vsa 2 | Field of coil
A circular coil of 100 turns and radius 8.0 cm carries a current of 0.40 A. Find the magnetic field at its centre.
>> $3.1\times10^{-4}$ T
$B = \dfrac{\mu_0NI}{2R} = \dfrac{4\pi\times10^{-7}\times100\times0.4}{2\times0.08} = \dfrac{5.03\times10^{-5}}{0.16} = 3.1\times10^{-4}$ T

=== L2 vsa 2 | Wire in mid-air
A straight wire of mass 200 g and length 1.5 m carries a current of 2 A. It is suspended in mid-air by a uniform horizontal magnetic field. Find the magnitude of the field. ($g = 9.8$ m/s²)
>> 0.65 T
Magnetic force upar, weight ke barabar: $BIl = mg$.
$B = \dfrac{mg}{Il} = \dfrac{0.2\times9.8}{2\times1.5} = 0.65$ T

=== L2 vsa 2 | Force on 10 cm section
Two long parallel wires A and B carrying currents of 8.0 A and 5.0 A in the same direction are 4.0 cm apart. Estimate the force on a 10 cm section of wire A.
>> $2\times10^{-5}$ N, attractive
$F = \dfrac{\mu_0I_AI_BL}{2\pi d} = \dfrac{2\times10^{-7}\times8\times5\times0.1}{0.04} = 2\times10^{-5}$ N, attractive (same direction), B ki taraf.

=== L2 vsa 2 | Voltmeter
A galvanometer coil has a resistance of 12 Ω and shows full-scale deflection for a current of 3 mA. How will you convert it into a voltmeter of range 0 to 18 V?
>> 5988 Ω in series
$R = \dfrac{V}{I_g} - G = \dfrac{18}{3\times10^{-3}} - 12 = 6000 - 12 = 5988\ \Omega$, galvanometer ke **series** me.

=== L2 vsa 2 | Ammeter
A galvanometer of resistance 15 Ω gives full-scale deflection for 4 mA. How will you convert it into an ammeter of range 0 to 6 A?
>> about 0.01 Ω shunt in parallel
$S = \dfrac{I_gG}{I - I_g} = \dfrac{4\times10^{-3}\times15}{6 - 0.004} = \dfrac{0.06}{5.996}\approx0.01\ \Omega$ (10 mΩ), **parallel** me.

=== L2 mcq | Velocity selector
In a region, an electric field of $10^4$ V/m and a magnetic field of 0.02 T are perpendicular to each other and to the velocity of a charged particle. For the particle to pass undeflected, its speed must be:
(a) $5\times10^5$ m/s
(b) $2\times10^2$ m/s
(c) $2\times10^{-6}$ m/s
(d) $5\times10^3$ m/s
>> a
$qE = qvB\Rightarrow v = E/B = 10^4/0.02 = 5\times10^5$ m/s.

=== L2 mcq | Solenoid
A solenoid of length 0.5 m has 500 turns and carries a current of 5 A. The magnetic field inside it is about:
(a) $3.14\times10^{-3}$ T
(b) $1.26\times10^{-2}$ T
(c) $6.28\times10^{-3}$ T
(d) $6.28\times10^{-4}$ T
>> c
$n = 500/0.5 = 1000$ m⁻¹; $B = \mu_0nI = 4\pi\times10^{-7}\times1000\times5 = 6.28\times10^{-3}$ T.

=== L2 mcq | Direction of force
An electron moves along the $+x$ direction in a magnetic field along the $+y$ direction. The magnetic force on it is along:
(a) $+z$
(b) $-z$
(c) $+y$
(d) $-x$
>> b
$\vec F = q\vec v\times\vec B = (-e)vB(\hat i\times\hat j) = -evB\,\hat k$: $-z$ direction.

=== L2 mcq | Wire field direction
A long straight wire along the $z$-axis carries current in the $+z$ direction. The magnetic field at the point $(0, a, 0)$ points along:
(a) $+x$
(b) $+y$
(c) $+z$
(d) $-x$
>> d
$d\vec l\times\vec r$: $\hat k\times\hat j = -\hat i$. (Right-hand thumb rule: upar se dekho to field anticlockwise; $+y$ pe anticlockwise ka matlab $-x$.)

=== L3 ar | No work
**Assertion (A):** The kinetic energy of a charged particle moving in a uniform magnetic field remains constant.
**Reason (R):** The magnetic force on the particle is always perpendicular to its velocity.
>> a
Force velocity ke perpendicular, to kaam zero, KE constant. R hi reason hai.

=== L3 ar | Parallel currents
**Assertion (A):** Two parallel wires carrying currents in the same direction attract each other.
**Reason (R):** Parallel wires carrying currents in opposite directions also attract each other.
>> c
A sahi. R galat: opposite currents **repel** karte hain.

=== L3 ar | Net force on loop
**Assertion (A):** A current-carrying closed loop placed in a uniform magnetic field experiences a net force.
**Reason (R):** A current-carrying loop in a uniform magnetic field may experience a torque.
>> d
A galat: uniform field me closed loop pe net force zero (opposite sides ke forces cancel). R sahi: torque ho sakta hai.

=== L3 ar | Meters
**Assertion (A):** An ammeter is always connected in series in a circuit.
**Reason (R):** An ideal voltmeter has infinite resistance.
>> b
Dono sahi. Par ammeter series me isliye lagta hai kyunki usse wahi current naapna hai jo element se guzar raha hai; R voltmeter ki baat hai, A ka explanation nahi.

=== L3 ar | Linear scale
**Assertion (A):** The scale of a moving coil galvanometer is linear.
**Reason (R):** The field is radial, so the plane of the coil always remains parallel to the field and the deflecting torque is $NIAB$ at every position.
>> a
Radial field se $\tau = NIAB$ har angle pe, to $\phi = (NAB/k)I\propto I$: linear scale. R sahi explanation.

=== L3 mcq | Proton vs alpha
A proton and an alpha particle enter a uniform magnetic field perpendicular to it with the same velocity. The ratio of the radii of their paths $r_p : r_\alpha$ is:
(a) 2 : 1
(b) 1 : 1
(c) 1 : 2
(d) 4 : 1
>> c
$r = \dfrac{mv}{qB}\propto\dfrac mq$. Proton: $\dfrac m e$; alpha: $\dfrac{4m}{2e} = \dfrac{2m}{e}$. Ratio 1 : 2.

=== L3 mcq | Coil of two turns
A wire of fixed length is bent into a circular loop of one turn and carries current $I$; the field at its centre is $B$. The same wire is bent into a coil of two turns and carries the same current. The field at the centre is:
(a) $2B$
(b) $4B$
(c) $B/2$
(d) $B/4$
>> b
2 turns me radius aadha: $B\propto\dfrac NR = \dfrac{2}{R/2} = \dfrac4R$. Field 4 guna.

=== L3 mcq | Semicircle
A long wire carrying current $I$ is bent so that it has a semicircular part of radius $R$, with the straight parts lying along the line through the centre. The magnetic field at the centre is:
(a) $\dfrac{\mu_0I}{2R}$
(b) $\dfrac{\mu_0I}{2\pi R}$
(c) $\dfrac{\mu_0I}{8R}$
(d) $\dfrac{\mu_0I}{4R}$
>> d
Straight parts ki line centre se guzarti hai: unka field zero. Semicircle aadhe loop jitna: $\dfrac12\cdot\dfrac{\mu_0I}{2R} = \dfrac{\mu_0I}{4R}$.

=== L3 case 4 | Case: mass spectrometer
Ions are first passed through a velocity selector with $E = 2\times10^4$ V/m and $B = 0.1$ T, and then enter a region of uniform field $B' = 0.1$ T where they move in semicircles and hit a detector. Take 1 u $= 1.66\times10^{-27}$ kg and charge $1.6\times10^{-19}$ C (singly charged ions).
(i) What is the speed of ions coming out of the selector?
(ii) Find the radius of the path of an ion of mass 20 u.
(iii) How far apart on the detector do ions of 20 u and 22 u land?
(iv) Why do the ions pass through the selector undeflected?
>> (i) $2\times10^5$ m/s (ii) 0.415 m (iii) 8.3 cm
(i) $v = E/B = 2\times10^4/0.1 = 2\times10^5$ m/s
(ii) $r = \dfrac{mv}{qB'} = \dfrac{20\times1.66\times10^{-27}\times2\times10^5}{1.6\times10^{-19}\times0.1} = 0.415$ m
(iii) 22 u ka $r = 0.4565$ m. Semicircle ke baad detector pe doori = diameter ka farak $= 2(0.4565 - 0.415) = 0.083$ m = 8.3 cm.
(iv) Selector me electric force $qE$ aur magnetic force $qvB$ barabar aur ulte hain jab $v = E/B$; net force zero.

=== L3 case 4 | Case: lab galvanometer
A galvanometer coil has 100 turns, area $2.0\times10^{-4}$ m², and is in a radial field of 0.1 T. The torsional constant of the spring is $2\times10^{-6}$ N m/rad and the coil resistance is 50 Ω.
(i) Find its current sensitivity.
(ii) What deflection is produced by a current of 0.5 mA?
(iii) Find its voltage sensitivity.
(iv) If the number of turns is doubled (with the coil resistance doubling too), what happens to the two sensitivities?
>> (i) 1000 rad/A (ii) 0.5 rad (iii) 20 rad/V (iv) current sensitivity doubles, voltage sensitivity unchanged
(i) $\dfrac\phi I = \dfrac{NAB}{k} = \dfrac{100\times2\times10^{-4}\times0.1}{2\times10^{-6}} = 1000$ rad/A
(ii) $\phi = 1000\times0.5\times10^{-3} = 0.5$ rad $\approx28.6^\circ$
(iii) $\dfrac\phi V = \dfrac{1000}{50} = 20$ rad/V
(iv) Current sensitivity double (2000 rad/A); voltage sensitivity $\dfrac{2000}{100} = 20$ rad/V, same.

=== L3 sa 3 | Proton vs electron, same KE
A proton and an electron with the same kinetic energy enter a uniform magnetic field perpendicular to it. (a) Which one moves in a larger circle? Find the ratio of radii. (b) Which one completes a revolution in less time?
>> (a) proton, about 43 times (b) electron
(a) $r = \dfrac{mv}{qB} = \dfrac{\sqrt{2mK}}{qB}$; same $q$, same $K$: $r\propto\sqrt m$. Proton ka radius bada (1). $\dfrac{r_p}{r_e} = \sqrt{\dfrac{m_p}{m_e}} = \sqrt{1836}\approx43$ (1).
(b) $T = \dfrac{2\pi m}{qB}\propto m$: electron ka $T$ chhota, woh jaldi chakkar lagata hai (1).

=== L4 num 3 | Coil released in a field
A 100-turn circular coil of radius 10 cm carries a current of 3.2 A and can rotate freely about a diameter. It is placed in a uniform field of 2 T with its plane parallel to the field and released. Find (a) its magnetic moment, (b) the torque at the instant of release, (c) its angular speed when its plane becomes perpendicular to the field. Moment of inertia of the coil is 0.1 kg m².
>> (a) 10 A m² (b) 20 N m (c) 20 rad/s
(a) $m = NI\pi R^2 = 100\times3.2\times\pi\times0.01\approx10$ A m²
(b) Plane field ke parallel: $\theta = 90^\circ$, $\tau = mB\sin90^\circ = 10\times2 = 20$ N m
(c) $\theta = 90^\circ$ se $0^\circ$ tak torque ka kaam $= mB(\cos0^\circ - \cos90^\circ) = mB = 20$ J.
$\frac12I\omega^2 = 20\Rightarrow\omega = \sqrt{\dfrac{40}{0.1}} = 20$ rad/s

=== L4 mcq | Helix pitch
A proton moving at $2\times10^6$ m/s enters a uniform magnetic field of 0.1 T at 60° to the field. The pitch of its helical path is about: ($m_p = 1.67\times10^{-27}$ kg)
(a) 0.66 m
(b) 1.31 m
(c) 0.18 m
(d) 0.33 m
>> a
$p = \dfrac{2\pi mv\cos60^\circ}{qB} = \dfrac{2\pi\times1.67\times10^{-27}\times10^6}{1.6\times10^{-19}\times0.1}\approx0.66$ m. (0.18 m radius hai, trap.)

=== L4 mcq | Midpoint of two wires
Two long parallel wires separated by distance $d$ carry equal currents $I$ in opposite directions. The magnetic field at the point midway between them is:
(a) zero
(b) $\dfrac{\mu_0I}{\pi d}$
(c) $\dfrac{\mu_0I}{2\pi d}$
(d) $\dfrac{2\mu_0I}{\pi d}$
>> d
Opposite currents: midpoint pe dono fields same direction. Har ek $\dfrac{\mu_0I}{2\pi(d/2)} = \dfrac{\mu_0I}{\pi d}$; total $\dfrac{2\mu_0I}{\pi d}$.

=== L4 num 3 | Zero field point
Two long parallel wires 10 cm apart carry currents of 5 A and 10 A in the same direction. Locate the point where the net magnetic field is zero.
>> 3.33 cm from the 5 A wire, between the wires
Same direction currents: beech me fields ulte. 5 A wire se $x$:
$\dfrac{\mu_0(5)}{2\pi x} = \dfrac{\mu_0(10)}{2\pi(0.1-x)}\Rightarrow5(0.1-x) = 10x\Rightarrow x = \dfrac{0.5}{15} = 0.033$ m
Yaani 5 A wali wire se 3.33 cm (chhote current ke paas).

=== L4 mcq | Shunt for 10 A
A galvanometer of resistance 100 Ω gives full-scale deflection for 10 mA. The shunt required to convert it into an ammeter of range 10 A is about:
(a) 0.01 Ω
(b) 0.1 Ω
(c) 1 Ω
(d) 10 Ω
>> b
$S = \dfrac{I_gG}{I - I_g} = \dfrac{0.01\times100}{9.99}\approx0.1\ \Omega$.

=== L4 sa 3 | Loop as dipole
Show that a current loop behaves like a magnetic dipole by comparing the field on its axis at a large distance with the field of an electric dipole on its axis.
>>
(1) Loop ke axis pe $B = \dfrac{\mu_0IR^2}{2(x^2+R^2)^{3/2}}$; $x\gg R$: $B\approx\dfrac{\mu_0IR^2}{2x^3}$.
(1) $m = I\pi R^2$ likho: $B = \dfrac{\mu_0}{4\pi}\dfrac{2m}{x^3}$.
(1) Electric dipole ke axis pe $E = \dfrac{1}{4\pi\varepsilon_0}\dfrac{2p}{x^3}$. Same form ($p\to m$, $\dfrac1{\varepsilon_0}\to\mu_0$), to loop ek magnetic dipole hai jiska moment $m = IA$.

=== L4 ar | Arbitrary shaped wire
**Assertion (A):** A wire bent into any shape between points A and B, carrying current $I$ in a uniform magnetic field, experiences the same force as a straight wire from A to B carrying the same current.
**Reason (R):** In a uniform field, $\vec F = I\left(\sum d\vec l\right)\times\vec B$, and $\sum d\vec l$ equals the vector from A to B.
>> a
Uniform field me $\vec B$ bahar nikal aata hai; saare $d\vec l$ ka sum seedha vector AB hai. R sahi explanation.
`
});
}
