{
const F = PCM.F;
const inn = (x, y) => F.c(x, y, 7, 'k bgf') + F.ln(x - 4.5, y - 4.5, x + 4.5, y + 4.5) + F.ln(x - 4.5, y + 4.5, x + 4.5, y - 4.5);
const figMag = (() => {
  let s = F.rect(40, 86, 50, 28, 'neg') + F.rect(90, 86, 50, 28, 'pos');
  s += '<text x="65" y="105" class="qs" text-anchor="middle">S</text><text x="115" y="105" class="qs" text-anchor="middle">N</text>';
  s += F.ar(70, 136, 130, 136, 'a') + F.t(100, 156, 'magnet paas aa raha', 'sm');
  for (let i = 0; i < 5; i++) s += F.e(200 + i * 14, 100, 10, 46, 'k');
  s += F.t(190, 40, 'N', 'ac') + F.t(250, 182, 'coil ka saamne wala face N ban gaya (repel)', 'sm');
  s += F.c(370, 100, 40, 'r');
  [100, 280].forEach(deg => { const a = deg * Math.PI / 180; s += F.head(370 + 40 * Math.cos(a), 100 - 40 * Math.sin(a), -(deg + 90), 'rf', 9); });
  s += F.t(370, 105, 'N', 'ac') + F.t(370, 40, 'magnet ki side se', 'sm') + F.t(370, 158, 'anticlockwise current', 'sm');
  return F.svg(440, 192, s, 'North pole approaching a coil: the near face of the coil becomes north');
})();
const figRod = (() => {
  let s = F.ln(40, 40, 400, 40, 'k thick') + F.ln(40, 170, 400, 170, 'k thick') + F.res(40, 40, 40, 170);
  [[90, 70], [150, 70], [210, 70], [320, 70], [380, 70], [90, 140], [150, 140], [210, 140], [320, 140], [380, 140]].forEach(q => { s += inn(q[0], q[1]); });
  s += F.ln(260, 30, 260, 180, 'k thick') + F.ar(268, 105, 320, 105, 'a') + F.t(330, 110, 'v', 'it', 'start');
  s += F.ar(248, 135, 248, 80, 'r') + F.t(240, 110, 'I', 'it', 'end') + F.ar(256, 158, 214, 158, 'b') + F.t(208, 162, 'F = BIl', 'sm', 'end');
  s += F.t(28, 108, 'R', 'it', 'end') + F.t(272, 26, 'l', 'it', 'start') + F.t(400, 26, 'B (andar ⊗)', 'sm', 'end');
  s += F.ar(180, 40, 128, 40, 'r') + F.t(154, 32, 'I', 'it');
  return F.svg(420, 190, s, 'Rod sliding on rails in a field into the page: induced current and opposing force');
})();
const figGen = (() => {
  let s = F.ar(40, 100, 420, 100, 'k') + F.ar(40, 180, 40, 18, 'k') + F.t(424, 104, 'ωt', 'it', 'start');
  let e = '', f = '';
  for (let x = 40; x <= 400; x += 4) { const th = (x - 40) / 360 * 2 * Math.PI; e += (e ? ' L' : 'M') + x + ',' + (100 - 70 * Math.sin(th)).toFixed(1); f += (f ? ' L' : 'M') + x + ',' + (100 - 45 * Math.cos(th)).toFixed(1); }
  s += F.p(f, 'm d') + F.p(e, 'a');
  [[130, '90°'], [220, '180°'], [310, '270°'], [400, '360°']].forEach(([x, l]) => { s += F.ln(x, 96, x, 104, 'k') + F.t(x, 120, l, 'sm'); });
  s += F.t(140, 24, 'ε = ε₀ sin ωt', 'ac', 'start') + F.t(52, 50, 'Φ (dashed)', 'sm', 'start');
  s += F.t(40, 196, 'ωt = 0: coil ⊥ B, Φ max, ε = 0', 'sm', 'start') + F.t(420, 196, 'ωt = 90°: Φ = 0, ε max', 'sm', 'end');
  return F.svg(440, 204, s, 'AC generator: flux varies as cos and emf as sin of omega t');
})();
const figPulse = (() => {
  let s = F.ar(40, 70, 400, 70, 'k') + F.ar(40, 110, 40, 10, 'k') + F.t(32, 18, 'Φ', 'it', 'end') + F.t(404, 74, 't', 'it', 'start');
  s += F.p('M40,70 L100,70 L170,30 L250,30 L320,70 L390,70', 'a');
  s += F.ar(40, 170, 400, 170, 'k') + F.ar(40, 215, 40, 125, 'k') + F.t(32, 133, 'ε', 'it', 'end') + F.t(404, 174, 't', 'it', 'start');
  s += F.p('M40,170 L100,170 L100,195 L170,195 L170,170 L250,170 L250,145 L320,145 L320,170 L390,170', 'r');
  s += F.t(128, 22, 'ghusna', 'sm') + F.t(210, 22, 'poora andar', 'sm') + F.t(292, 22, 'nikalna', 'sm');
  s += F.t(135, 214, 'ε = −dΦ/dt (negative)', 'sm') + F.t(210, 162, 'ε = 0', 'sm') + F.t(285, 138, 'positive', 'sm');
  return F.svg(430, 222, s, 'Flux and emf versus time for a loop entering and leaving a field region');
})();

PCM.add({
id: 'phy-06',
figs: { mag: figMag, rod: figRod, gen: figGen, pulse: figPulse },
intro: R`
Chapter 4 me current se magnetic field bana. Ab ulta: **badalta hua magnetic field current banata hai**. Isi se generator, transformer, induction cooktop, wireless charger sab chalte hain. Unit III + IV ke 17 marks me is chapter ka hissa aam taur pe **4-5 marks**.

## Board me kya aata hai
- **Laws:** Faraday aur Lenz (statement + Lenz ka energy conservation se relation).
- **Derivations:** motional emf $Bl v$, solenoid ka self inductance, do coaxial solenoids ka mutual inductance, inductor me energy $\frac12LI^2$, AC generator ka emf.
- **Numericals:** flux change se emf/current/charge, rod on rails, rotating rod, inductance.
- **Direction:** Lenz se induced current ki direction (bahut aata hai).

## Pehle se aana chahiye
- Chapter 4: $\vec F = q\vec v\times\vec B$, solenoid ka field $\mu_0nI$.
- Calculus: derivative (rate of change).

*> Lenz ke sawal me ek hi sawal poochho: "flux badh raha hai ya ghat raha hai?" Badh raha to induced current flux ko **kam** karne ki koshish karega, ghat raha to **banaye rakhne** ki.
`,
les: [
{ id: 'intro', lv: 0, t: 'Faraday-Henry ke experiments', md: R`
## Experiment 1: magnet aur coil
Coil se galvanometer jodo. Bar magnet ko coil ki taraf laao: needle hilti hai. Magnet ruk gaya: needle zero. Magnet door le jaao: needle **ulti** taraf.
- Magnet tez chalao: deflection **zyada**.
- Magnet ruka rahe aur coil chalao: same effect. **Relative motion** matter karta hai.

## Experiment 2: do coils
Ek coil me battery + switch, paas me doosri coil + galvanometer. Switch **on ya off** karte waqt doosri coil me current aata hai. Steady current pe kuch nahi.

## Nateeja
Coil me emf tab induce hota hai jab uske through **magnetic flux badalta** hai. Isko **electromagnetic induction** kehte hain.

> Flux "kitna hai" se emf nahi aata, flux "kitni tezi se badal raha hai" se aata hai.

?> Ek strong magnet coil ke andar rakh ke chhod diya (dono ruke hain). Galvanometer kya dikhayega? || Zero. Flux bada hai par badal nahi raha.
` },
{ id: 'flux', lv: 1, t: 'Magnetic flux', md: R`
## Definition
Area $A$ ke through magnetic flux:
$$\Phi_B = \vec B\cdot\vec A = BA\cos\theta$$
- $\theta$ = $\vec B$ aur area vector (normal) ke beech angle.
- Unit: **weber (Wb)** = T m². Scalar.
- Non-uniform field: $\Phi = \int\vec B\cdot d\vec A$.

## Special cases
| Situation | $\theta$ | Flux |
|---|---|---|
| Field loop ke plane ke perpendicular | 0° | $BA$ (max) |
| Field loop ke plane ke parallel | 90° | 0 |
| Normal field se 60° pe | 60° | $BA/2$ |

## N turns: flux linkage
$N$ turns ki coil: total **flux linkage** $= N\Phi$.

## Flux badalne ke teen tareeke
1. $B$ badlo (magnet paas/door, current badlo).
2. $A$ badlo (loop ka area, rod on rails).
3. $\theta$ badlo (coil ghumao, generator).

!> "Plane ke saath angle" aur "normal ke saath angle" alag hain. Plane ke saath 30° matlab normal ke saath 60°.

?> 0.1 m² loop, 0.5 T field, field loop ke plane se 30° pe. Flux? || Normal se angle 60°: $\Phi = 0.5\times0.1\times\cos60^\circ = 0.025$ Wb.
` },
{ id: 'faraday', lv: 1, t: 'Faraday\'s law', md: R`
## Statement
Induced emf ka magnitude, flux ke **badalne ki rate** ke barabar:
$$\varepsilon = -\frac{d\Phi_B}{dt}\qquad N\text{ turns: }\varepsilon = -N\frac{d\Phi_B}{dt}$$
Minus sign direction batata hai (Lenz's law, agla lesson).

## Induced current aur charge
- Current: $I = \dfrac{\varepsilon}{R}$.
- Kitna **charge** bahega: $Q = \int I\,dt = \dfrac{N\Delta\Phi}{R}$. Ye **time pe depend nahi** karta! Magnet tezi se ya dheere laao, charge same.

## Example 1 (NCERT)
Square loop, side 10 cm, resistance 0.5 Ω, field 0.10 T loop ke normal se 45° pe. Field 0.70 s me steadily zero.
- $\Phi = BA\cos45^\circ = 0.1\times0.01\times0.707 = 7.07\times10^{-4}$ Wb
- $\varepsilon = \dfrac{7.07\times10^{-4}}{0.7} = 1.0\times10^{-3}$ V, $I = \dfrac{10^{-3}}{0.5} = 2.0$ mA.

## Example 2 (NCERT)
Lamba solenoid, 15 turns/cm, andar chhota loop (area 2.0 cm², axis ke perpendicular). Solenoid ka current 0.1 s me 2 A se 4 A.
$$\varepsilon = \frac{d\Phi}{dt} = \mu_0nA\frac{dI}{dt}$$
$$= 4\pi\times10^{-7}\times1500\times2\times10^{-4}\times\frac{2}{0.1}$$
$$= 7.5\times10^{-6}\text{ V}$$

?> 100 turns ki coil, flux 0.1 s me $2\times10^{-3}$ Wb se zero. Average emf? || $\varepsilon = N\dfrac{\Delta\Phi}{\Delta t} = 100\times\dfrac{2\times10^{-3}}{0.1} = 2$ V.
` },
{ id: 'lenz', lv: 1, t: 'Lenz\'s law aur direction', md: R`
## Statement
Induced current ki direction aisi hoti hai ki woh **us change ka virodh kare** jisne use paida kiya.

[[fig:mag|N pole paas aa raha hai]]

## Magnet aur coil ke char cases
| Kya ho raha | Coil ka saamne wala face | Magnet ki side se current |
|---|---|---|
| N pole paas aa raha | N (repel karta hai) | Anticlockwise |
| N pole door ja raha | S (kheenchta hai) | Clockwise |
| S pole paas aa raha | S (repel) | Clockwise |
| S pole door ja raha | N (kheenchta) | Anticlockwise |

Yaad rakho: **anticlockwise = N face, clockwise = S face** (jis side se dekh rahe ho).

## Energy conservation se relation
Maan lo induced current ulti direction me hota (magnet ko kheenchta). Tab magnet ko halka sa dhakka do, woh apne aap tez hota jaata aur current badhta jaata: **bina kaam ke energy**, jo impossible hai. Isliye induced current hamesha **oppose** karta hai, aur jo **kaam** hum oppose ke against karte hain wahi electrical energy banta hai. Lenz's law = energy conservation.

## Short method (flux se)
1. Loop ke through flux kis direction me hai aur **badh raha ya ghat raha**?
2. Badh raha: induced field **ulti** direction me. Ghat raha: **usi** direction me.
3. Induced field se right-hand rule lagao: current ki direction.

?> Page ke andar (⊗) field badh raha hai, loop page me. Induced current? || Induced field page se bahar chahiye, to current **anticlockwise**.
?> Ek lambi seedhi wire me current ghat raha hai, paas me ek loop. Loop wire ki taraf khinchega ya door? || Flux ghat raha, induced current usse banaye rakhna chahega: loop me wire ke paas wali side me current **same direction** me, to **attract** (wire ki taraf).
` },
{ id: 'motional', lv: 2, t: 'Motional emf: rod on rails', md: R`
## Setup
U-shaped rails, ek taraf resistance $R$, rails pe length $l$ ki rod velocity $v$ se chal rahi hai. Field $\vec B$ plane ke perpendicular.
[[fig:rod|Rod right ki taraf, field page ke andar]]

## Derivation 1: flux se (3 marks)
Rod ki position $x$ (resistance wali side se): loop ka area $lx$, flux $\Phi = Blx$.
$$\varepsilon = -\frac{d\Phi}{dt} = -Bl\frac{dx}{dt}\ \Rightarrow\ |\varepsilon| = Blv$$

## Derivation 2: Lorentz force se
Rod ke free charges rod ke saath $v$ se chal rahe hain: force $qvB$ rod ke along. Charge ko rod ki length tak le jaane ka kaam $qvBl$, per unit charge $= Blv$ = emf.

## Energy consideration
- Current $I = \dfrac{Blv}{R}$.
- Rod pe magnetic force $F = BIl = \dfrac{B^2l^2v}{R}$, motion ke **ulta** (Lenz).
- Constant $v$ ke liye utna hi force lagana padega. Mechanical power $Fv = \dfrac{B^2l^2v^2}{R}$.
- Resistor me heat $I^2R = \dfrac{B^2l^2v^2}{R}$. **Dono barabar:** hamara kaam hi electrical energy bana.

## Example
$l = 0.5$ m, $v = 4$ m/s, $B = 0.2$ T, $R = 2\ \Omega$: $\varepsilon = 0.4$ V, $I = 0.2$ A, $F = BIl = 0.02$ N, power $= 0.08$ W.

## Rotating rod (ek end pe pivot)
Length $l$, angular speed $\omega$, field rotation ke axis ke parallel:
$$\varepsilon = \frac12B\omega l^2$$
(Rod ke har hisse ki speed alag, average speed $\omega l/2$.) Example (NCERT): $l = 1$ m, $\omega = 400$ rad/s, $B = 0.5$ T: $\varepsilon = \frac12\times0.5\times400\times1 = 100$ V.

!> Rod field ke parallel chale, ya rod ki length velocity ke parallel ho, to emf **zero**. Teeno ($l$, $v$, $B$) perpendicular hon tab $Blv$.

?> Hawai jahaz 500 m/s se horizontal ud raha, pankhon ki lambai 25 m, Earth ka vertical component $2.5\times10^{-4}$ T. Pankhon ke siron ke beech emf? || $\varepsilon = B_Vlv = 2.5\times10^{-4}\times25\times500\approx3.1$ V.
` },
{ id: 'mutual', lv: 2, t: 'Mutual inductance', md: R`
## Idea
Coil 1 ka current $I_1$ coil 2 me flux bhejta hai. $I_1$ badla to coil 2 me emf.
$$N_2\Phi_2 = MI_1,\qquad \varepsilon_2 = -M\frac{dI_1}{dt}$$
**M** = mutual inductance. Unit **henry (H)** = Wb/A = V s/A. $M_{12} = M_{21}$ (dono coils ke liye same).

## Do coaxial solenoids (derivation, 3 marks)
Inner solenoid: radius $r_1$, turns per length $n_1$. Outer: $n_2$, length $l$ (dono same length, $r_1<r_2$).
- Outer me current $I_2$: andar field $B_2 = \mu_0n_2I_2$.
- Inner ke $n_1l$ turns se flux linkage: $N_1\Phi_1 = (n_1l)(\pi r_1^2)(\mu_0n_2I_2)$.
$$M = \mu_0n_1n_2\pi r_1^2l$$
Core (permeability $\mu_r$) ho to $M = \mu_r\mu_0n_1n_2\pi r_1^2l$.

## M kis pe depend
- Turns ($n_1$, $n_2$), size/area, coils ki **doori**, **orientation** (axis ek line me ho to zyada, perpendicular ho to kam), beech ka **medium** (soft iron core se bahut badhta).

## Example (NCERT)
$M = 1.5$ H. Ek coil ka current 0.5 s me 0 se 20 A. Doosri coil me flux linkage ka change $= M\Delta I = 1.5\times20 = 30$ Wb; average emf $= 30/0.5 = 60$ V.

?> Do coils ki axis parallel se perpendicular kar di. M? || **Kam** ho jaata hai (lagbhag zero), kyunki ek ka flux doosri se kam guzarta hai.
` },
{ id: 'self', lv: 2, t: 'Self inductance aur energy', md: R`
## Idea
Coil ka apna current badle to uska apna flux badalta hai, aur **khud me hi** emf induce hota hai jo change ka virodh karta hai (**back emf**).
$$N\Phi = LI,\qquad \varepsilon = -L\frac{dI}{dt}$$
$L$ = self inductance (henry). Inductor current ke **badlaav** ka virodh karta hai, current ka nahi. Ye "electrical inertia" hai, jaise mass velocity ke badlaav ka virodh karta hai.

## Long solenoid (derivation, 2-3 marks)
Length $l$, area $A$, turns per length $n$ (total $N = nl$). Field $B = \mu_0nI$.
$$N\Phi = (nl)(\mu_0nI)A\ \Rightarrow\ L = \mu_0n^2Al = \frac{\mu_0N^2A}{l}$$
Core ke saath: $L = \mu_r\mu_0n^2Al$. **$L\propto N^2$** (turns double to L chaar guna).

## Energy stored (derivation, 2-3 marks)
Current 0 se $I$ tak badhane me source ko back emf ke against kaam karna padta hai:
$$dW = |\varepsilon|I\,dt = L\frac{dI}{dt}I\,dt = LI\,dI$$
$$W = \int_0^I LI\,dI = \frac12LI^2$$
Ye energy coil ke **magnetic field** me store hoti hai. ($\frac12mv^2$ jaisa: $L\leftrightarrow m$, $I\leftrightarrow v$.)
Energy density: $u_B = \dfrac{B^2}{2\mu_0}$.

## Examples
- 0.1 s me current 5 A se 0, average emf 200 V: $L = \dfrac{\varepsilon\Delta t}{\Delta I} = \dfrac{200\times0.1}{5} = 4$ H. Energy jo pehle store thi: $\frac12\times4\times25 = 50$ J.
- Solenoid: 500 turns, length 0.5 m, area $10^{-3}$ m²: $L = \dfrac{4\pi\times10^{-7}\times500^2\times10^{-3}}{0.5} = 6.3\times10^{-4}$ H.

!> Switch kholte waqt spark kyun aata hai? Current achanak zero hone ki koshish karta hai, $dI/dt$ bahut bada, to bahut bada back emf (L wale circuit me).

?> 2 mH inductor me 3 A. Energy? || $\frac12\times2\times10^{-3}\times9 = 9$ mJ.
` },
{ id: 'generator', lv: 2, t: 'AC generator', md: R`
## Principle
Uniform magnetic field me coil ko **ghumane** se flux lagataar badalta hai ($\theta = \omega t$), to emf induce hota hai. Mechanical energy se electrical energy.

## Parts
- **Armature:** coil jo ghoomti hai (turbine/engine se).
- **Field magnet:** strong uniform field.
- **Slip rings** aur **brushes:** ghoomti coil se bahar ke circuit tak current pahunchaate hain.

## Derivation (3 marks)
$t = 0$ pe coil ka normal field ke along. Time $t$ pe angle $\theta = \omega t$:
$$\Phi = NBA\cos\omega t\ (\text{flux linkage})$$
$$\varepsilon = -\frac{d\Phi}{dt} = NBA\omega\sin\omega t = \varepsilon_0\sin\omega t$$
**Peak emf** $\varepsilon_0 = NBA\omega$, $\omega = 2\pi\nu$.

[[fig:gen|Flux aur emf ka graph]]
- Coil ka plane field ke **perpendicular** (flux max): emf **zero**.
- Plane field ke **parallel** (flux zero): emf **maximum** (flux sabse tezi se badal raha).

## Examples
1. **NCERT (cycle generator):** 100 turns, area 0.10 m², 0.5 rev/s ($\omega = \pi$ rad/s), $B = 0.01$ T: $\varepsilon_0 = 100\times0.01\times0.1\times\pi = 0.314$ V.
2. 50 turns, 0.02 m², 3000 rpm ($\omega = 314$ rad/s), 0.1 T: $\varepsilon_0 = 50\times0.1\times0.02\times314 = 31.4$ V.

> India me ghar ki supply 50 Hz: generator ki coil (ya magnet) 50 chakkar per second.

?> Generator ki speed double kar di. Peak emf aur frequency? || Dono **double** ($\varepsilon_0 = NBA\omega$, $\nu = \omega/2\pi$).
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Loop field region me ghusta aur nikalta hai
[[fig:pulse|Flux aur emf vs time]]
- Ghuste waqt flux badhta (emf ek sign), poora andar flux constant (**emf zero**), nikalte waqt flux ghatta (emf ulta sign).
- Emf $= Blv$ jahan $l$ = woh side jo field ki boundary cut kar rahi hai.
- NCERT: 8 cm × 2 cm loop, 0.3 T, 1 cm/s. Lambi side ke normal chale to $\varepsilon = 0.3\times0.08\times0.01 = 2.4\times10^{-4}$ V, 2 s tak. Chhoti side ke normal: $6\times10^{-5}$ V, 8 s tak.

## Pattern 2: Charge time pe depend nahi
$Q = \dfrac{N\Delta\Phi}{R}$. Coil ko 180° ghumao: $\Delta\Phi = 2BA$. Example: 50 turns, $A = 2\times10^{-3}$ m², $B = 0.5$ T, $R = 5\ \Omega$: $Q = \dfrac{50\times2\times0.5\times2\times10^{-3}}{5} = 0.02$ C.

## Pattern 3: Magnet tube me girta hai
Copper/aluminium tube me magnet girao: induced currents uski motion ka virodh karte hain, acceleration $g$ se **kam**. Plastic tube me koi current nahi, normal girta hai.

## Pattern 4: Graph padhna
$\Phi$-$t$ graph ka **slope** = emf (minus sign ke saath). Straight line (constant slope) = constant emf. Peak pe (slope zero) emf zero.

## Pattern 5: Inductor + AC formula
$i = I_0\sin\omega t$ wale inductor me max emf $= L\omega I_0$. Example: $L = 5$ mH, $i = 2\sin(100\pi t)$: $\varepsilon_{max} = 5\times10^{-3}\times2\times100\pi = 3.14$ V.

## Pattern 6: Rotating rod me length
$\varepsilon = \frac12B\omega l^2$: length double to emf **chaar** guna.

!> Lakdi (insulator) ka loop bhi field badalne pe **emf** mehsoos karta hai, bas current nahi bahta (resistance infinite). Emf aur current ko mix mat karo.
` }
],
fs: R`
## Flux
- $\Phi = \vec B\cdot\vec A = BA\cos\theta$ (Wb = T m²); flux linkage $N\Phi$

## Faraday + Lenz
- $\varepsilon = -N\dfrac{d\Phi}{dt}$; $I = \varepsilon/R$; $Q = \dfrac{N\Delta\Phi}{R}$
- Lenz: induced current change ka virodh karta hai (energy conservation)

## Motional emf
- Rod: $\varepsilon = Blv$; $I = \dfrac{Blv}{R}$; $F = \dfrac{B^2l^2v}{R}$; $P = \dfrac{B^2l^2v^2}{R}$
- Rotating rod: $\varepsilon = \dfrac12B\omega l^2$

## Inductance
- Mutual: $N_2\Phi_2 = MI_1$; $\varepsilon_2 = -M\dfrac{dI_1}{dt}$
- Coaxial solenoids: $M = \mu_0n_1n_2\pi r_1^2l$
- Self: $N\Phi = LI$; $\varepsilon = -L\dfrac{dI}{dt}$
- Solenoid: $L = \mu_0n^2Al = \dfrac{\mu_0N^2A}{l}$ (core: $\times\mu_r$)
- Energy $U = \dfrac12LI^2$; density $u = \dfrac{B^2}{2\mu_0}$
- Henry = Wb/A = V s/A

## AC generator
- $\Phi = NBA\cos\omega t$; $\varepsilon = NBA\omega\sin\omega t$; $\varepsilon_0 = NBA\omega$

## Board derivations
1. Motional emf (flux se) + energy consideration
2. Solenoid ka $L$; energy $\frac12LI^2$
3. Coaxial solenoids ka $M$
4. AC generator ka emf
`,
qs: R`
=== L1 mcq | Unit of flux
The SI unit of magnetic flux is:
(a) tesla
(b) weber
(c) henry
(d) gauss
>> b
Flux = $BA$: T m² = weber. Tesla field ka unit hai, henry inductance ka.

=== L1 mcq | Lenz and conservation
Lenz's law is a consequence of the law of conservation of:
(a) charge
(b) momentum
(c) energy
(d) mass
>> c
Induced current change ka virodh na kare to bina kaam ke energy ban jaati. Isliye Lenz's law energy conservation hai.

=== L1 mcq | Emf depends on
The magnitude of the emf induced in a coil depends on:
(a) the magnitude of the magnetic flux through it
(b) the resistance of the coil
(c) the material of the coil
(d) the rate of change of magnetic flux through it
>> d
$\varepsilon = -N\,d\Phi/dt$: sirf flux ki rate of change. Resistance se current badalta hai, emf nahi.

=== L1 mcq | Henry
One henry is equivalent to:
(a) 1 V A s⁻¹
(b) 1 Wb A
(c) 1 V s A⁻¹
(d) 1 T m² A
>> c
$\varepsilon = L\,dI/dt\Rightarrow L = \dfrac{\varepsilon}{dI/dt}$: V s/A (= Wb/A).

=== L1 mcq | L and N
The self-inductance of a long solenoid of fixed length and area is proportional to (number of turns $N$):
(a) $N$
(b) $\sqrt N$
(c) $N^2$
(d) $1/N$
>> c
$L = \dfrac{\mu_0N^2A}{l}$. Turns double to L chaar guna.

=== L1 mcq | Approaching N pole
The north pole of a magnet is moved towards a coil. The face of the coil nearer to the magnet:
(a) becomes a north pole
(b) becomes a south pole
(c) does not acquire any polarity
(d) becomes north and south alternately
>> a
Lenz: approach ka virodh karne ke liye saamne wala face N ban ke repel karta hai (magnet ki side se anticlockwise current).

=== L1 mcq | Flux formula
A loop of area $A$ is placed in a uniform field $B$ whose direction makes an angle $\theta$ with the normal to the loop. The flux through it is:
(a) $BA\sin\theta$
(b) $BA/\cos\theta$
(c) $BA\tan\theta$
(d) $BA\cos\theta$
>> d
$\Phi = \vec B\cdot\vec A = BA\cos\theta$, jahan $\theta$ normal ke saath angle hai.

=== L1 mcq | Energy in inductor
The energy stored in an inductor of inductance $L$ carrying current $I$ is:
(a) $LI$
(b) $\frac12LI^2$
(c) $\frac12L^2I$
(d) $LI^2$
>> b
Back emf ke against kaam: $\int LI\,dI = \frac12LI^2$.

=== L1 vsa 2 | Faraday and Lenz
State Faraday's law of electromagnetic induction and Lenz's law.
>>
- **Faraday:** circuit me induced emf ka magnitude, us circuit se linked magnetic flux ke badalne ki rate ke barabar hota hai: $\varepsilon = -N\dfrac{d\Phi}{dt}$ (1).
- **Lenz:** induced current ki direction aisi hoti hai ki woh us change (flux ke badlaav) ka virodh kare jisne use paida kiya (1).

=== L1 vsa 2 | Lenz and energy
Show that Lenz's law is a consequence of the conservation of energy.
>>
Maan lo N pole coil ki taraf aa raha hai aur coil ka saamne wala face S ban jaata (attract). Tab magnet apne aap tez hota, flux aur tezi se badalta, current aur badhta: bina kisi kaam ke energy badhti rehti, jo energy conservation ke khilaaf hai (1).
Asal me face N banta hai aur magnet ko repel karta hai; magnet laane me humein kaam karna padta hai, aur wahi kaam electrical energy (heat) banta hai (1).

=== L1 vsa 2 | Define L and M
Define self-inductance and mutual inductance. Write their SI unit.
>>
- **Self-inductance:** coil ka flux linkage per unit current, $L = N\Phi/I$; ya current change ki unit rate pe induced emf (1).
- **Mutual inductance:** coil 1 ke unit current se coil 2 me flux linkage, $M = N_2\Phi_2/I_1$; ya coil 1 me current change ki unit rate se coil 2 me emf (½).
- Unit: henry (H) (½).

=== L2 sa 3 | Motional emf
A conducting rod of length $l$ moves with velocity $v$ on a pair of parallel rails connected by a resistance $R$, in a uniform magnetic field $B$ perpendicular to the plane. Derive the expression for the induced emf. Find the force needed to keep it moving at constant velocity and show that the power supplied equals the power dissipated.
>>
(1) Rod ki position $x$ pe flux $\Phi = Blx$; $|\varepsilon| = \dfrac{d\Phi}{dt} = Blv$.
(1) $I = \dfrac{Blv}{R}$; rod pe magnetic force $BIl = \dfrac{B^2l^2v}{R}$ motion ke ulta; constant $v$ ke liye utna hi external force.
(1) Power supplied $Fv = \dfrac{B^2l^2v^2}{R}$; dissipated $I^2R = \dfrac{B^2l^2v^2}{R}$: barabar.

=== L2 la 5 | Self inductance and energy
(a) Derive an expression for the self-inductance of a long solenoid of length $l$, area of cross-section $A$ and $N$ turns. (b) Show that the energy stored in an inductor carrying current $I$ is $\frac12LI^2$. (c) How does $L$ change if a soft iron core of relative permeability $\mu_r$ is inserted?
>>
(a) (2) $B = \mu_0nI = \dfrac{\mu_0NI}{l}$; flux linkage $N\Phi = N\cdot BA = \dfrac{\mu_0N^2AI}{l}$; $L = \dfrac{N\Phi}{I} = \dfrac{\mu_0N^2A}{l}$.
(b) (2) Back emf $L\,dI/dt$ ke against kaam: $dW = L\dfrac{dI}{dt}I\,dt = LI\,dI$; $W = \int_0^ILI\,dI = \frac12LI^2$, magnetic field me store.
(c) (1) $L$ $\mu_r$ guna badh jaata hai: $L = \dfrac{\mu_r\mu_0N^2A}{l}$.

=== L2 sa 3 | Mutual inductance of solenoids
Derive an expression for the mutual inductance of two long coaxial solenoids of the same length $l$, the inner one of radius $r_1$ with $n_1$ turns per unit length and the outer one with $n_2$ turns per unit length. State two factors on which $M$ depends.
>>
(1) Outer solenoid me $I_2$: andar field $B_2 = \mu_0n_2I_2$ (inner solenoid ke area me bhi).
(1) Inner ka flux linkage: $N_1\Phi_1 = (n_1l)(\pi r_1^2)\mu_0n_2I_2 = MI_2\Rightarrow M = \mu_0n_1n_2\pi r_1^2l$.
(1) Factors (koi do): turns per length, cross-section area, coils ki doori/orientation, beech ka medium ($\mu_r$).

=== L2 sa 3 | AC generator
State the principle of an AC generator. Derive the expression for the emf induced in its coil of $N$ turns and area $A$ rotating with angular speed $\omega$ in a uniform field $B$.
>>
(1) Principle: electromagnetic induction; uniform field me ghoomti coil ke through flux lagataar badalta hai to emf induce hota hai.
(1) Angle $\theta = \omega t$ pe flux linkage $N\Phi = NBA\cos\omega t$.
(1) $\varepsilon = -\dfrac{d(N\Phi)}{dt} = NBA\omega\sin\omega t = \varepsilon_0\sin\omega t$, $\varepsilon_0 = NBA\omega$.

=== L2 vsa 2 | Square loop, NCERT
A square loop of side 10 cm and resistance 0.5 Ω is placed vertically. A uniform field of 0.10 T makes an angle of 45° with the normal to the loop. The field is reduced to zero in 0.70 s at a steady rate. Find the induced emf and current.
>> 1.0 mV, 2.0 mA
$\Phi = BA\cos45^\circ = 0.1\times10^{-2}\times0.707 = 7.07\times10^{-4}$ Wb.
$\varepsilon = \dfrac{\Delta\Phi}{\Delta t} = \dfrac{7.07\times10^{-4}}{0.7} = 1.0\times10^{-3}$ V; $I = \dfrac{\varepsilon}{R} = 2.0\times10^{-3}$ A.

=== L2 vsa 2 | Loop inside solenoid
A long solenoid with 15 turns per cm has a small loop of area 2.0 cm² placed inside it, normal to its axis. If the current in the solenoid changes steadily from 2.0 A to 4.0 A in 0.1 s, find the emf induced in the loop.
>> $7.5\times10^{-6}$ V
$n = 1500$ m⁻¹. $\varepsilon = \mu_0nA\dfrac{\Delta I}{\Delta t} = 4\pi\times10^{-7}\times1500\times2\times10^{-4}\times\dfrac{2}{0.1}$
$= 7.5\times10^{-6}$ V

=== L2 sa 3 | Rod on rails numerical
A rod of length 0.5 m slides at 4 m/s on rails connected by a 2 Ω resistor, in a field of 0.2 T perpendicular to the plane. Find (a) the induced emf, (b) the current, (c) the force needed to keep the rod moving, (d) the power dissipated.
>> 0.4 V, 0.2 A, 0.02 N, 0.08 W
(a) $\varepsilon = Blv = 0.2\times0.5\times4 = 0.4$ V
(b) $I = 0.4/2 = 0.2$ A
(c) $F = BIl = 0.2\times0.2\times0.5 = 0.02$ N
(d) $P = I^2R = 0.04\times2 = 0.08$ W (check: $Fv = 0.02\times4 = 0.08$ W)

=== L2 vsa 2 | Rotating rod
A 1.0 m long metal rod rotates at 400 rad/s about an axis through one end, normal to the rod. A uniform field of 0.5 T is parallel to the axis. Find the emf between the centre and the ring touching the other end.
>> 100 V
$\varepsilon = \dfrac12B\omega l^2 = \dfrac12\times0.5\times400\times1^2 = 100$ V

=== L2 vsa 2 | L from back emf
An average emf of 200 V is induced in a coil when the current in it changes from 5.0 A to 0 in 0.1 s. Find its self-inductance.
>> 4 H
$|\varepsilon| = L\dfrac{\Delta I}{\Delta t}\Rightarrow L = \dfrac{200\times0.1}{5} = 4$ H

=== L2 vsa 2 | Flux linkage change
A pair of adjacent coils has a mutual inductance of 1.5 H. If the current in one coil changes from 0 to 20 A in 0.5 s, find the change of flux linkage with the other coil and the average emf induced in it.
>> 30 Wb, 60 V
$\Delta(N\Phi) = M\Delta I = 1.5\times20 = 30$ Wb
$\varepsilon = \dfrac{30}{0.5} = 60$ V

=== L2 vsa 2 | Generator peak emf
A coil of 50 turns and area 0.02 m² rotates at 3000 rpm in a uniform field of 0.1 T. Find the peak emf.
>> about 31.4 V
$\omega = \dfrac{3000\times2\pi}{60} = 314$ rad/s
$\varepsilon_0 = NBA\omega = 50\times0.1\times0.02\times314 = 31.4$ V

=== L2 mcq | Induced charge
The flux through a 100-turn coil of resistance 10 Ω changes by $10^{-3}$ Wb. The charge that flows through the coil is:
(a) 0.01 C
(b) 0.1 C
(c) $10^{-4}$ C
(d) depends on how fast the flux changes
>> a
$Q = \dfrac{N\Delta\Phi}{R} = \dfrac{100\times10^{-3}}{10} = 0.01$ C. Time pe depend nahi karta (option (d) trap).

=== L2 mcq | Doubling turns
The number of turns of a solenoid is doubled, keeping its length and area the same. Its self-inductance becomes:
(a) half
(b) double
(c) four times
(d) unchanged
>> c
$L\propto N^2$: 4 guna.

=== L2 mcq | Wing tips
An aircraft flies horizontally at 500 m/s. Its wing span is 25 m and the vertical component of the Earth's field is $2.5\times10^{-4}$ T. The emf between the wing tips is about:
(a) 0.31 V
(b) 31 V
(c) 6.2 V
(d) 3.1 V
>> d
$\varepsilon = B_Vlv = 2.5\times10^{-4}\times25\times500 = 3.125$ V.

=== L2 mcq | Rod direction
A rod slides to the right on rails in a uniform field directed into the page (rails and resistor in the plane of the page). The induced current in the circuit (as seen by you) is:
(a) clockwise
(b) anticlockwise
(c) zero
(d) alternating
>> b
Area aur andar ki taraf flux badh raha hai; induced field bahar chahiye, to current anticlockwise (rod me upar ki taraf).

=== L3 ar | Magnet in copper tube
**Assertion (A):** A magnet dropped through a long vertical copper tube falls with an acceleration less than $g$.
**Reason (R):** Currents induced in the tube oppose the motion of the magnet.
>> a
Lenz: induced currents relative motion ka virodh karte hain, retarding force. R sahi explanation.

=== L3 ar | Emf vs resistance
**Assertion (A):** The emf induced in a coil does not depend on its resistance.
**Reason (R):** The current induced in a coil depends on its resistance.
>> b
Dono sahi. Emf sirf $d\Phi/dt$ se aata hai; R current ki baat hai, A ka explanation nahi.

=== L3 ar | Inductor and DC
**Assertion (A):** An inductor offers opposition to a steady direct current.
**Reason (R):** The back emf in an inductor is proportional to the rate of change of current.
>> d
A galat: steady DC me $dI/dt = 0$, back emf zero; ideal inductor koi virodh nahi karta. R sahi.

=== L3 ar | Soft iron core
**Assertion (A):** The mutual inductance of two coils increases when they are wound on a common soft iron core.
**Reason (R):** Soft iron has a very high relative permeability.
>> a
$M\propto\mu_r$; soft iron ka $\mu_r$ bahut bada, flux linkage badhta hai.

=== L3 ar | Generator zero emf
**Assertion (A):** In an AC generator, the emf is zero at the instant the plane of the coil is perpendicular to the magnetic field.
**Reason (R):** At that instant, the magnetic flux through the coil is zero.
>> c
A sahi ($\varepsilon\propto\sin\omega t$, us waqt zero). R galat: us waqt flux **maximum** hai, bas badal nahi raha.

=== L3 mcq | Flux-time graph
The magnetic flux through a coil increases linearly with time. The induced emf:
(a) is constant
(b) increases linearly with time
(c) decreases linearly with time
(d) is zero
>> a
$\varepsilon = -d\Phi/dt$ = slope; straight line ka slope constant.

=== L3 mcq | Wooden ring
A magnet is moved towards a wooden ring and an identical copper ring in the same way. Then:
(a) emf and current are induced in both
(b) emf is induced in both, but current only in the copper ring
(c) emf and current are induced only in the copper ring
(d) no emf is induced in either ring
>> b
Flux dono me same rate se badalta hai, to emf dono me. Lakdi insulator hai, isliye usme current nahi bahta.

=== L3 mcq | Energy in inductor
An inductor of 2 mH carries a current of 3 A. The energy stored in it is:
(a) 6 mJ
(b) 3 mJ
(c) 18 mJ
(d) 9 mJ
>> d
$U = \frac12LI^2 = \frac12\times2\times10^{-3}\times9 = 9\times10^{-3}$ J.

=== L3 case 4 | Case: wireless charger
A wireless phone charger has a transmitter coil in the pad and a receiver coil in the phone. An alternating current in the pad coil produces a changing magnetic field. The mutual inductance between the coils is 2 µH when the phone is placed correctly.
(i) Name the principle on which the charger works.
(ii) If the current in the pad coil changes at a rate of $5\times10^4$ A/s, find the emf induced in the phone's coil.
(iii) Why does the charger stop working when the phone is lifted a few centimetres?
(iv) Why must the pad use AC and not steady DC?
>> (i) mutual induction (ii) 0.1 V
(i) Mutual induction (electromagnetic induction).
(ii) $\varepsilon = M\dfrac{dI}{dt} = 2\times10^{-6}\times5\times10^4 = 0.1$ V
(iii) Doori badhne pe pad ka flux phone ki coil se kam linked: $M$ bahut ghat jaata hai, emf negligible.
(iv) Steady DC se flux nahi badalta, to emf zero. Badalte current (AC) se hi lagataar emf milta hai.

=== L3 case 4 | Case: bicycle generator
A student pedals a stationary bicycle connected to a 100-turn coil of area 0.10 m². The coil rotates at half a revolution per second in a uniform field of 0.01 T perpendicular to the axis of rotation.
(i) Find the maximum emf generated.
(ii) At what orientation of the coil is the emf maximum?
(iii) If the student pedals twice as fast, what happens to the peak emf and the frequency?
(iv) Why does pedalling become harder when a bulb is connected to the coil?
>> (i) 0.314 V
(i) $\omega = 2\pi\times0.5 = \pi$ rad/s; $\varepsilon_0 = NBA\omega = 100\times0.01\times0.1\times\pi = 0.314$ V
(ii) Jab coil ka plane field ke **parallel** ho (flux zero, sabse tezi se badal raha).
(iii) Dono double.
(iv) Bulb jodne pe current bahta hai; Lenz ke hisaab se ye current coil ki rotation ka virodh karta hai (opposing torque). Bulb ki energy student ke kaam se aati hai.

=== L3 sa 3 | Magnet through a coil
A bar magnet is dropped from above through a horizontal coil connected to a galvanometer. Explain the deflections observed (i) as the magnet approaches the coil, (ii) as it leaves the coil. Why is the second deflection larger?
>>
(1) Aate waqt flux badhta hai: ek direction me deflection; coil ka upar wala face magnet ke neeche wale pole jaisa banta hai (repel).
(1) Jaate waqt flux ghatta hai: **ulti** direction me deflection; coil magnet ko upar kheenchne ki koshish karti hai.
(1) Doosri baar magnet ki speed zyada hai (gir ke tez ho gaya), to $d\Phi/dt$ zyada, deflection bada.

=== L4 num 3 | Loop leaving field, NCERT
A rectangular loop of sides 8 cm and 2 cm, with a small cut, moves out of a region of uniform field of 0.3 T normal to the loop at 1 cm/s. Find the emf across the cut if the velocity is normal to (a) the longer side, (b) the shorter side. How long does the emf last in each case?
>> (a) $2.4\times10^{-4}$ V for 2 s (b) $6\times10^{-5}$ V for 8 s
(a) Lambi side (8 cm) boundary cut karti hai: $\varepsilon = Blv = 0.3\times0.08\times0.01 = 2.4\times10^{-4}$ V; poora nikalne ke liye 2 cm chalna, time $= 2/1 = 2$ s.
(b) Chhoti side cut karti hai: $\varepsilon = 0.3\times0.02\times0.01 = 6\times10^{-5}$ V; 8 cm chalna, time 8 s.

=== L4 num 3 | Charge on flipping a coil
A coil of 50 turns and area $2\times10^{-3}$ m² lies with its plane perpendicular to a field of 0.5 T. Its resistance is 5 Ω. It is flipped through 180°. Find the charge that flows through it.
>> 0.02 C
Pehle flux $+BA$, baad me $-BA$: $\Delta\Phi = 2BA = 2\times0.5\times2\times10^{-3} = 2\times10^{-3}$ Wb.
$Q = \dfrac{N\Delta\Phi}{R} = \dfrac{50\times2\times10^{-3}}{5} = 0.02$ C (kitni tezi se palta, us pe depend nahi).

=== L4 mcq | Rotating rod length
A rod rotating about one end in a uniform field (parallel to the axis) develops an emf $\varepsilon$ between its ends. If its length is doubled at the same angular speed, the emf becomes:
(a) $\varepsilon$
(b) $2\varepsilon$
(c) $\varepsilon/2$
(d) $4\varepsilon$
>> d
$\varepsilon = \frac12B\omega l^2\propto l^2$.

=== L4 mcq | Energy density
The energy stored per unit volume in a magnetic field $B$ in vacuum is:
(a) $\dfrac{\mu_0B^2}{2}$
(b) $\dfrac{B}{2\mu_0}$
(c) $\dfrac{B^2}{2\mu_0}$
(d) $\dfrac{2B^2}{\mu_0}$
>> c
Solenoid: $U = \frac12LI^2 = \frac12\mu_0n^2AlI^2$, $B = \mu_0nI$, volume $Al$: $u = \dfrac{B^2}{2\mu_0}$.

=== L4 mcq | Max emf in inductor
The current in a 5 mH inductor varies as $i = 2\sin(100\pi t)$ A. The maximum induced emf is about:
(a) 1.57 V
(b) 3.14 V
(c) 0.01 V
(d) 6.28 V
>> b
$\varepsilon = L\dfrac{di}{dt} = L\times2\times100\pi\cos(100\pi t)$; max $= 5\times10^{-3}\times200\pi = 3.14$ V.

=== L4 ar | Max flux, zero emf
**Assertion (A):** The magnetic flux linked with a coil can be maximum at an instant when the induced emf in it is zero.
**Reason (R):** The induced emf depends on the rate of change of flux, not on the flux itself.
>> a
Generator me $\Phi\propto\cos\omega t$ max ho tab slope zero, emf zero. R exactly yahi explain karta hai.

=== L4 sa 3 | Graph from motion
A square loop moves at constant velocity through a region of uniform field (region wider than the loop), entering, staying fully inside, and leaving. Sketch the flux-time and emf-time graphs and explain their shapes.
>>
(1) Flux: entering me linearly badhta, poora andar constant, nikalte waqt linearly ghatta (trapezium).
(1) Emf $= -d\Phi/dt$: entering me constant (ek sign), andar zero, nikalte waqt constant (ulta sign): do rectangular pulses.
(1) Magnitude $Blv$ dono pulses me barabar; direction Lenz se ulti, kyunki ek me flux badh raha aur doosre me ghat raha.
`
});
}
