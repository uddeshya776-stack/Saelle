{
const F = PCM.F;
const figWave = (() => {
  let s = F.ar(40, 100, 420, 100, 'k') + F.ar(40, 180, 40, 16, 'k') + F.t(424, 104, 't', 'it', 'start') + F.t(32, 22, 'i', 'it', 'end');
  let d = '';
  for (let x = 40; x <= 400; x += 3) { d += (d ? ' L' : 'M') + x + ',' + (100 - 70 * Math.sin((x - 40) / 180 * Math.PI)).toFixed(1); }
  s += F.p(d, 'a') + F.ln(40, 30, 400, 30, 'm d') + F.ln(40, 50.5, 400, 50.5, 'r d');
  s += F.t(404, 34, 'I₀ (peak)', 'sm', 'start') + F.t(404, 56, 'Irms = 0.707 I₀', 'sm', 'start');
  s += F.t(130, 196, 'ek cycle ka average = 0', 'sm');
  return F.svg(500, 204, s, 'Sinusoidal current with peak and rms levels');
})();
const figPhasor = (() => {
  let s = '';
  const panel = (cx, vAng, title, note) => {
    let o = F.ar(cx, 100, cx + 70, 100, 'r') + F.t(cx + 76, 104, 'I', 'it', 'start');
    const a = vAng * Math.PI / 180, x2 = cx + 70 * Math.cos(a), y2 = 100 - 70 * Math.sin(a);
    if (vAng === 0) o += F.ar(cx, 92, cx + 58, 92, 'a') + F.t(cx + 40, 84, 'V', 'it');
    else o += F.ar(cx, 100, x2, y2, 'a') + F.t(x2 + 10, y2 + (vAng > 0 ? 6 : 6), 'V', 'it', 'start');
    return o + F.dot(cx, 100) + F.t(cx + 35, 190, title, '') + F.t(cx + 35, 206, note, 'sm');
  };
  s += panel(30, 0, 'Resistor', 'V, I same phase');
  s += panel(180, 90, 'Inductor', 'V aage 90° (I peeche)');
  s += panel(330, -90, 'Capacitor', 'I aage 90°');
  return F.svg(450, 214, s, 'Phasors for resistor, inductor and capacitor');
})();
const figLCR = (() => {
  let s = F.ar(60, 150, 200, 150, 'r') + F.t(206, 154, 'I, VR', 'sm', 'start');
  s += F.ar(60, 150, 60, 30, 'k') + F.t(52, 36, 'VL', 'sm', 'end');
  s += F.ar(60, 150, 60, 190, 'b') + F.t(52, 196, 'VC', 'sm', 'end');
  s += F.ln(60, 150, 60, 70, 'k thick') + F.t(70, 80, 'VL − VC', 'sm', 'start');
  s += F.ar(60, 150, 200, 70, 'a') + F.ln(200, 150, 200, 70, 'm d') + F.ln(60, 70, 200, 70, 'm d');
  s += F.t(140, 98, 'V', 'ac') + F.p('M95,150 A35,35 0 0 0 90.4,132.6', 'm') + F.t(104, 142, 'φ', 'it', 'start');
  s += F.ln(270, 150, 420, 150, 'k') + F.ln(420, 150, 420, 70, 'k') + F.ln(270, 150, 420, 70, 'a');
  s += F.t(345, 168, 'R', 'it') + F.t(428, 114, 'XL − XC', 'sm', 'start') + F.t(332, 100, 'Z', 'ac', 'end');
  s += F.t(345, 200, 'impedance triangle', 'sm') + F.t(130, 214, 'phasor diagram (XL > XC)', 'sm');
  return F.svg(500, 222, s, 'Series LCR phasor diagram and impedance triangle');
})();
const figRes = (() => {
  let s = F.ar(40, 170, 420, 170, 'k') + F.ar(40, 170, 40, 14, 'k') + F.t(424, 174, 'ω', 'it', 'start') + F.t(32, 20, 'I₀', 'it', 'end');
  const curve = (h, w, cls) => { let d = ''; for (let x = 50; x <= 410; x += 3) { const u = (x - 220) / w; d += (d ? ' L' : 'M') + x + ',' + (170 - h / (1 + u * u)).toFixed(1); } return F.p(d, cls); };
  s += curve(140, 22, 'a') + curve(75, 70, 'r');
  s += F.ln(220, 170, 220, 26, 'm d') + F.t(220, 188, 'ω₀ = 1/√(LC)', 'sm');
  s += F.t(252, 48, 'R kam: sharp', 'sm', 'start') + F.t(318, 128, 'R zyada: broad', 'sm', 'start');
  return F.svg(440, 196, s, 'Resonance curves: current peaks at omega naught, sharper for smaller R');
})();
const figTrans = (() => {
  let s = F.rect(130, 30, 180, 140, 'k', 4) + F.rect(160, 60, 120, 80, 'k', 2);
  s += F.t(220, 22, 'laminated soft iron core', 'sm');
  for (let i = 0; i < 5; i++) s += F.e(145, 62 + i * 18, 26, 6, 'r');
  for (let i = 0; i < 8; i++) s += F.e(295, 50 + i * 14, 26, 5, 'b');
  s += F.ln(90, 62, 120, 62, 'r') + F.ln(90, 134, 120, 134, 'r') + F.t(84, 102, 'Vp', 'it', 'end') + F.t(145, 192, 'primary Np', 'sm');
  s += F.ln(320, 50, 350, 50, 'b') + F.ln(320, 148, 350, 148, 'b') + F.t(356, 102, 'Vs', 'it', 'start') + F.t(295, 192, 'secondary Ns', 'sm');
  return F.svg(440, 200, s, 'Transformer: primary and secondary coils on a laminated soft iron core');
})();

PCM.add({
id: 'phy-07',
figs: { wave: figWave, phasor: figPhasor, lcr: figLCR, res: figRes, trans: figTrans },
intro: R`
Ghar ki bijli **AC** hai: voltage har second 50 baar aage-peeche hota hai. Is chapter me AC ke saath R, L, C kaise behave karte hain, resonance, power factor aur transformer. Unit III + IV ke 17 marks me ye chapter aam taur pe **5-6 marks** ka hota hai, aur numericals bahut aate hain.

## Board me kya aata hai
- **Derivations:** rms value, inductor aur capacitor ki reactance + phase, LCR ka impedance (phasor se), resonance, average power $VI\cos\phi$, transformer ka ratio.
- **Numericals:** reactance, current, LCR circuit (Z, phase, power), resonance frequency, transformer.
- **Concepts:** wattless current, power factor, capacitor DC block karta hai, choke coil.

## Pehle se aana chahiye
- Chapter 6: inductor ka back emf $L\,dI/dt$; AC generator $\varepsilon = \varepsilon_0\sin\omega t$.
- Chapter 2: capacitor $q = CV$.
- Trigonometry: $\sin(\omega t+\pi/2) = \cos\omega t$; $\langle\sin^2\rangle = \frac12$.

> Syllabus 2026-27: LCR sirf **phasor method** se; **LC oscillations nahi**. AC generator ka derivation chapter 6 me kar chuke hain.
`,
les: [
{ id: 'basics', lv: 0, t: 'AC kya hai aur kyun', md: R`
## AC vs DC
- **DC:** current ek hi direction me, value lagbhag constant (battery).
- **AC:** direction aur value time ke saath sine wave ki tarah badalte hain:
$$v = v_m\sin\omega t,\qquad i = i_m\sin(\omega t+\phi)$$
- $v_m$ = peak (maximum) value, $\omega = 2\pi\nu$, India me $\nu = 50$ Hz.

## AC kyun use hoti hai
- **Transformer** se voltage aasaani se badha-ghata sakte hain (DC ke saath nahi hota).
- High voltage pe transmission se line ka loss kam.
- Generator seedha AC banata hai.

## Ek cycle me
50 Hz pe ek cycle 0.02 s. Har cycle me current do baar direction badalta hai, to **1 second me 100 baar**.

?> AC ka ek cycle ka average current kitna? || **Zero**. Positive aadha aur negative aadha barabar.
` },
{ id: 'rms', lv: 1, t: 'RMS value aur average power', md: R`
## Average zero, phir bhi bulb jalta hai
Average current zero hai, par heating $i^2R$ hamesha positive hai. Isliye AC ki "effective" value chahiye: **rms** (root mean square).

[[fig:wave|Peak aur rms]]

## Derivation (2-3 marks)
Resistor me $i = i_m\sin\omega t$. Power $p = i^2R = i_m^2R\sin^2\omega t$.
Ek cycle ka average: $\langle\sin^2\omega t\rangle = \frac12$ (kyunki $\sin^2 = \frac{1-\cos2\omega t}{2}$ aur $\cos$ ka average zero):
$$\bar P = \frac12i_m^2R = I^2R$$
$$\Rightarrow\quad I = I_{rms} = \frac{i_m}{\sqrt2} = 0.707\,i_m$$
Same tareeke se $V_{rms} = \dfrac{v_m}{\sqrt2}$.

**Definition:** AC ki rms value woh DC value hai jo same resistor me same time me **utni hi heat** paida kare.

## Yaad rakho
- Meters (ammeter, voltmeter) **rms** padhte hain. "220 V supply" = rms. Peak $= 220\sqrt2\approx311$ V.
- Resistor me average power: $P = V_{rms}I_{rms} = I_{rms}^2R$.

## Example (NCERT style)
100 W, 220 V bulb: $R = \dfrac{V^2}{P} = 484\ \Omega$. $I_{rms} = \dfrac{P}{V} = 0.454$ A, peak $i_m = \sqrt2\times0.454 = 0.64$ A.

?> AC ka peak 10 A hai. Ek DC current jo same heat de? || $I_{rms} = 10/\sqrt2 = 7.07$ A.
` },
{ id: 'rlc-single', lv: 2, t: 'R, L aur C alag-alag AC pe', md: R`
[[fig:phasor|Phasors: V aur I ka angle]]
## Sirf resistor
$v = v_m\sin\omega t$, $i = \dfrac{v_m}{R}\sin\omega t$. **Same phase.** Power poori consume hoti hai.

## Sirf inductor (derivation, 3 marks)
Loop rule: $v - L\dfrac{di}{dt} = 0\Rightarrow\dfrac{di}{dt} = \dfrac{v_m}{L}\sin\omega t$
Integrate: $i = -\dfrac{v_m}{\omega L}\cos\omega t = i_m\sin\left(\omega t - \dfrac\pi2\right)$
- $i_m = \dfrac{v_m}{X_L}$, **inductive reactance** $X_L = \omega L = 2\pi\nu L$ (ohm).
- Current voltage se **$\pi/2$ peeche** (lag).
- $X_L\propto\nu$: high frequency pe zyada virodh; DC ($\nu = 0$) pe $X_L = 0$.
- **Average power zero** ($\cos90^\circ = 0$).

## Sirf capacitor (derivation, 3 marks)
$q = Cv = Cv_m\sin\omega t$, $i = \dfrac{dq}{dt} = \omega Cv_m\cos\omega t = i_m\sin\left(\omega t + \dfrac\pi2\right)$
- $i_m = \dfrac{v_m}{X_C}$, **capacitive reactance** $X_C = \dfrac{1}{\omega C} = \dfrac{1}{2\pi\nu C}$.
- Current voltage se **$\pi/2$ aage** (lead).
- $X_C\propto1/\nu$: DC pe infinite (**capacitor DC block karta hai**), high frequency aasaani se pass.
- **Average power zero.**

> Yaad: **"ELI the ICE man"**: L me E (voltage) pehle, I baad me; C me I pehle, E baad me.

## Examples (NCERT)
1. 44 mH inductor, 220 V, 50 Hz: $X_L = 2\pi\times50\times0.044 = 13.8\ \Omega$, $I_{rms} = 220/13.8 = 15.9$ A.
2. 60 µF capacitor, 110 V, 60 Hz: $X_C = \dfrac{1}{2\pi\times60\times60\times10^{-6}} = 44.2\ \Omega$, $I_{rms} = 2.49$ A.

?> Frequency double karo. $X_L$ aur $X_C$? || $X_L$ double, $X_C$ aadha.
` },
{ id: 'lcr', lv: 2, t: 'Series LCR: phasor method', md: R`
## Phasor diagram (derivation, 5 marks)
Series me **current sab me same**, use reference (x-axis) lo.
- $V_R = IR$: current ke **along**.
- $V_L = IX_L$: current se **90° aage** (upar).
- $V_C = IX_C$: current se **90° peeche** (neeche).
[[fig:lcr|LCR phasor aur impedance triangle]]
$V_L$ aur $V_C$ ulte hain, to net $(V_L - V_C)$. Pythagoras:
$$V^2 = V_R^2 + (V_L - V_C)^2$$
$$= I^2\left[R^2 + (X_L - X_C)^2\right]$$
$$Z = \sqrt{R^2 + (X_L - X_C)^2},\qquad I = \frac VZ$$
**Phase angle** (voltage current se kitna aage):
$$\tan\phi = \frac{X_L - X_C}{R}$$
- $X_L > X_C$: $\phi$ positive, circuit **inductive** (current peeche).
- $X_L < X_C$: **capacitive** (current aage).
- $X_L = X_C$: $\phi = 0$, **resonance**.

## Example (NCERT): R + C series
$R = 200\ \Omega$, $C = 15\ \mu F$, 220 V, 50 Hz.
- $X_C = \dfrac{1}{2\pi\times50\times15\times10^{-6}} = 212.2\ \Omega$; $Z = \sqrt{200^2 + 212.2^2} = 291.6\ \Omega$.
- $I = 220/291.6 = 0.755$ A; $V_R = 151$ V, $V_C = 160$ V.
- $151 + 160 = 311 > 220$?! Koi paradox nahi: dono 90° pe hain, **phasor sum** $\sqrt{151^2 + 160^2} = 220$ V.

!> AC me voltages ko seedha add mat karo. $V\neq V_R + V_L + V_C$; hamesha $V = \sqrt{V_R^2 + (V_L - V_C)^2}$.

?> $V_R = 40$ V, $V_L = 90$ V, $V_C = 60$ V. Source voltage? || $\sqrt{40^2 + 30^2} = 50$ V.
` },
{ id: 'resonance', lv: 2, t: 'Resonance', md: R`
## Condition
$X_L = X_C\Rightarrow\omega_0L = \dfrac{1}{\omega_0C}$:
$$\omega_0 = \frac{1}{\sqrt{LC}},\qquad \nu_0 = \frac{1}{2\pi\sqrt{LC}}$$
- $Z = R$ (minimum), current **maximum** $= V/R$.
- $\phi = 0$: current aur voltage same phase, power factor 1.
- $V_L$ aur $V_C$ barabar aur ulte, cancel; par alag-alag woh source voltage se **bade** ho sakte hain.

[[fig:res|Resonance curve]]

## Sharpness (Q-factor)
$$Q = \frac{\omega_0L}{R} = \frac{1}{\omega_0CR}$$
- $R$ kam: peak **sharp** (Q zyada), circuit **selective**. Bandwidth $2\Delta\omega = R/L$.
- Use: **radio/TV tuning**: C badal ke $\omega_0$ ko station ki frequency pe laate hain; sirf wahi station ka current bada.

## Example (NCERT)
$L = 0.12$ H, $C = 480$ nF, $R = 23\ \Omega$, 230 V variable frequency:
- $\omega_0 = \dfrac{1}{\sqrt{0.12\times480\times10^{-9}}} = 4167$ rad/s, $\nu_0 = 663$ Hz.
- Max current amplitude $= \dfrac{\sqrt2\times230}{23} = 14.1$ A. $Q = \dfrac{4167\times0.12}{23} = 21.7$.

!> Resonance sirf **L aur C dono** ho tab. RL ya RC circuit me resonance nahi hoti.

?> Resonance se upar frequency le gaye. Circuit kaisa? || **Inductive** ($X_L$ badha, $X_C$ ghata, $X_L > X_C$).
` },
{ id: 'power', lv: 2, t: 'Power, power factor, wattless current', md: R`
## Average power (derivation, 3 marks)
$v = v_m\sin\omega t$, $i = i_m\sin(\omega t - \phi)$.
$p = vi = v_mi_m\sin\omega t\sin(\omega t - \phi) = \dfrac{v_mi_m}{2}\left[\cos\phi - \cos(2\omega t - \phi)\right]$
Ek cycle me $\cos(2\omega t - \phi)$ ka average zero:
$$\bar P = \frac{v_mi_m}{2}\cos\phi = V_{rms}I_{rms}\cos\phi$$
**Power factor** $= \cos\phi = \dfrac RZ$.

## Cases
| Circuit | $\phi$ | Power factor | Power |
|---|---|---|---|
| Sirf R | 0 | 1 | $VI$ (max) |
| Sirf L ya sirf C | 90° | 0 | **Zero** |
| LCR | $\tan\phi = \frac{X_L - X_C}{R}$ | $R/Z$ | $I^2R$ |
| LCR at resonance | 0 | 1 | $V^2/R$ |

## Wattless current
Current ko do parts me todo: $I\cos\phi$ (voltage ke phase me, power deta hai) aur $I\sin\phi$ (90° pe, **power nahi deta**). $I\sin\phi$ = **wattless current**. Pure L ya C me poora current wattless.
Example: $I = 5$ A, $\phi = 60^\circ$: wattless $= 5\sin60^\circ = 4.33$ A.

## Power factor kyun important
Same power ke liye power factor kam to current zyada chahiye, to transmission line me $I^2R$ loss zyada. Factories me **capacitor** laga ke power factor 1 ke paas laate hain.

## Example
Upar wala RC circuit: $\cos\phi = 200/291.6 = 0.686$; $P = 220\times0.755\times0.686\approx114$ W (check: $I^2R = 0.755^2\times200 = 114$ W).

!> Choke coil (inductor) se current kam karna resistor se behtar hai: inductor (lagbhag) koi power waste nahi karta, resistor heat bana deta hai.

?> Pure capacitor me 2 A rms current. Power? || Zero (wattless current).
` },
{ id: 'transformer', lv: 1, t: 'Transformer', md: R`
## Principle
**Mutual induction.** Primary coil ka AC core me badalta flux banata hai, wahi flux secondary coil se guzar ke usme emf induce karta hai.
[[fig:trans|Transformer]]

## Banawat
- **Laminated soft iron core** (patli insulated sheets).
- Primary ($N_p$ turns) aur secondary ($N_s$ turns) coils.

## Formula (ideal transformer, derivation 2-3 marks)
Har turn me same flux $\Phi$:
$$\varepsilon_s = -N_s\frac{d\Phi}{dt},\quad \varepsilon_p = -N_p\frac{d\Phi}{dt}\ \Rightarrow\ \frac{V_s}{V_p} = \frac{N_s}{N_p}$$
Ideal (100% efficient): $V_pI_p = V_sI_s$, to
$$\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}$$
- **Step-up** ($N_s > N_p$): voltage badhta, current ghatta.
- **Step-down** ($N_s < N_p$): voltage ghatta, current badhta.
- Power same rehti hai (ideal). Transformer **DC pe kaam nahi karta** (flux badalta hi nahi).

## Energy losses aur upay
| Loss | Upay |
|---|---|
| Flux leakage (poora flux secondary tak nahi) | Coils ek ke upar ek lapetna |
| Copper loss ($I^2R$ windings me) | Moti wires |
| Core me induced currents (eddy currents) | **Laminated** core |
| Core ka baar-baar magnetise hona | **Soft iron** core |

## Example (NCERT)
2300 V se 230 V, primary 4000 turns: $N_s = 4000\times\dfrac{230}{2300} = 400$ turns.

?> Step-up transformer energy ka niyam todta hai kya, voltage badha deta hai? || Nahi. Voltage badhta hai par current utna hi ghatta hai; power $VI$ same (asal me thodi kam, losses ki wajah se).
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Poora LCR numerical
$R = 30\ \Omega$, $X_L = 80\ \Omega$, $X_C = 40\ \Omega$, 200 V rms:
- $Z = \sqrt{30^2 + 40^2} = 50\ \Omega$, $I = 4$ A, $\cos\phi = 0.6$, $\tan\phi = 4/3$ (inductive).
- $P = 200\times4\times0.6 = 480$ W ($= I^2R$ ✓).
- $V_R = 120$ V, $V_L = 320$ V, $V_C = 160$ V. $V_L$ source se bhi zyada!

## Pattern 2: Bulb + capacitor/inductor
| Change | Capacitor ke saath bulb | Inductor ke saath bulb |
|---|---|---|
| Frequency badhao | Zyada chamke ($X_C$ ghata) | Kam chamke ($X_L$ badha) |
| C badhao / dielectric daalo | Zyada chamke | — |
| Soft iron rod L me daalo | — | Kam chamke ($L$ badha) |
| DC lagao | Bujh jaaye | Poora chamke ($X_L = 0$) |

## Pattern 3: Transmission line (NCERT)
Town ko 800 kW chahiye, 4000-220 V step-down se. Line resistance (do wires, 15 km, 0.5 Ω/km) = 15 Ω.
- Line current $= 800\text{ kW}/4000\text{ V} = 200$ A; loss $= 200^2\times15 = 600$ kW!
- Plant ko dena padega 1400 kW. Step-up: 440 V se $4000 + 200\times15 = 7000$ V.
- 40,000 V pe bhejte to current 20 A, loss sirf $400\times15 = 6$ kW. Isliye high voltage.

## Pattern 4: Efficiency
$\eta = \dfrac{P_{out}}{P_{in}}$. 90% efficient transformer, 2200 V se 220 V, output 50 A: $P_{out} = 11$ kW, $P_{in} = 12.2$ kW, $I_p = 12222/2200 = 5.56$ A.

## Pattern 5: Graph se pehchaano
$Z$ vs $\nu$: LCR me U-shape (minimum $R$ at $\nu_0$). $X_L$ vs $\nu$: straight line through origin. $X_C$ vs $\nu$: hyperbola.

!> "Average power" aur "apparent power ($V_{rms}I_{rms}$)" alag hain. Real (average) power me $\cos\phi$ hamesha lagao.
` }
],
fs: R`
## RMS
- $I_{rms} = \dfrac{i_m}{\sqrt2}$, $V_{rms} = \dfrac{v_m}{\sqrt2}$; 220 V rms = 311 V peak

## Reactance
- $X_L = \omega L = 2\pi\nu L$; current $\pi/2$ peeche
- $X_C = \dfrac1{\omega C} = \dfrac1{2\pi\nu C}$; current $\pi/2$ aage
- R: same phase

## Series LCR
- $Z = \sqrt{R^2 + (X_L - X_C)^2}$; $I = V/Z$
- $\tan\phi = \dfrac{X_L - X_C}{R}$
- $V = \sqrt{V_R^2 + (V_L - V_C)^2}$

## Resonance
- $\omega_0 = \dfrac1{\sqrt{LC}}$, $\nu_0 = \dfrac{1}{2\pi\sqrt{LC}}$; $Z = R$, $I_{max} = V/R$
- $Q = \dfrac{\omega_0L}{R} = \dfrac{1}{\omega_0CR}$

## Power
- $P = V_{rms}I_{rms}\cos\phi$; $\cos\phi = R/Z$
- Wattless current $= I_{rms}\sin\phi$
- Pure L ya C: $P = 0$

## Transformer
- $\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p} = \dfrac{I_p}{I_s}$ (ideal)
- $\eta = P_{out}/P_{in}$

## Board derivations
1. $I_{rms} = i_m/\sqrt2$
2. Inductor: $X_L$, phase; capacitor: $X_C$, phase
3. LCR impedance + phase (phasor); resonance
4. $P = VI\cos\phi$
5. Transformer ratio
`,
qs: R`
=== L1 mcq | RMS value
The rms value of an alternating current of peak value $I_0$ is:
(a) $I_0$
(b) $I_0/2$
(c) $I_0/\sqrt2$
(d) $\sqrt2I_0$
>> c
$I_{rms} = I_0/\sqrt2 = 0.707I_0$.

=== L1 mcq | Average over a cycle
The average value of a sinusoidal alternating current over one complete cycle is:
(a) $I_0/\sqrt2$
(b) zero
(c) $2I_0/\pi$
(d) $I_0$
>> b
Positive aur negative half barabar, average zero. ($2I_0/\pi$ sirf half cycle ka average hai.)

=== L1 mcq | Inductor phase
In a purely inductive AC circuit, the current:
(a) lags the voltage by $\pi/2$
(b) leads the voltage by $\pi/2$
(c) is in phase with the voltage
(d) lags the voltage by $\pi$
>> a
Inductor me current voltage se 90° peeche ("ELI").

=== L1 mcq | Capacitive reactance
The capacitive reactance of a capacitor $C$ at angular frequency $\omega$ is:
(a) $\omega C$
(b) $\omega/C$
(c) $C/\omega$
(d) $1/(\omega C)$
>> d
$X_C = \dfrac{1}{\omega C}$: frequency badhe to ghate.

=== L1 mcq | Power factor of R
The power factor of a purely resistive AC circuit is:
(a) 0
(b) 1
(c) 0.5
(d) $1/\sqrt2$
>> b
$\phi = 0$, $\cos\phi = 1$.

=== L1 mcq | Transformer principle
A transformer works on the principle of:
(a) self induction
(b) electrostatic induction
(c) mutual induction
(d) magnetic effect of a steady current
>> c
Primary ka badalta flux secondary me emf induce karta hai: mutual induction.

=== L1 mcq | Step-up transformer
A step-up transformer:
(a) increases voltage and decreases current
(b) increases both voltage and current
(c) increases power
(d) works on DC
>> a
$V_sI_s = V_pI_p$ (ideal): voltage badha to current ghata. Power nahi badhti; DC pe kaam nahi karta.

=== L1 mcq | Peak of mains
The household supply is 220 V (rms). Its peak value is about:
(a) 156 V
(b) 220 V
(c) 440 V
(d) 311 V
>> d
$v_m = \sqrt2\times220\approx311$ V.

=== L1 vsa 2 | RMS derivation
Define the rms value of an alternating current and show that $I_{rms} = I_0/\sqrt2$.
>>
rms value: woh steady (DC) current jo kisi resistor me utne hi time me utni hi heat paida kare jitna AC (½).
$P = I_0^2R\sin^2\omega t$; ek cycle me $\langle\sin^2\omega t\rangle = \frac12$, to $\bar P = \frac12I_0^2R$ (1).
Isko $I_{rms}^2R$ ke barabar rakho: $I_{rms} = I_0/\sqrt2$ (½).

=== L1 vsa 2 | Wattless current
What is wattless current? In which circuit is the whole current wattless?
>>
Current ka woh component ($I\sin\phi$) jo voltage se 90° phase difference pe hai aur jo koi average power consume nahi karta (1).
Pure inductor ya pure capacitor wale circuit me ($\phi = 90^\circ$) poora current wattless hota hai (1).

=== L1 vsa 2 | Transformer losses
Name two causes of energy loss in a transformer and state how each is reduced.
>>
Koi do (1 + 1):
- Flux leakage: primary aur secondary ko ek ke upar ek lapetna.
- Copper ($I^2R$) loss: moti wires.
- Core me induced (eddy) currents: laminated core.
- Core ke baar-baar magnetisation ka loss: soft iron core.

=== L2 sa 3 | Inductor in AC
An AC voltage $v = v_m\sin\omega t$ is applied to a pure inductor $L$. Derive the expression for the current. Show that the current lags the voltage by $\pi/2$ and that the average power is zero.
>>
(1) $v = L\dfrac{di}{dt}$, to $\dfrac{di}{dt} = \dfrac{v_m}{L}\sin\omega t$; integrate: $i = -\dfrac{v_m}{\omega L}\cos\omega t$.
(1) $i = i_m\sin(\omega t - \pi/2)$, $i_m = \dfrac{v_m}{\omega L}$, $X_L = \omega L$: current $\pi/2$ peeche.
(1) $p = vi = -v_mi_m\sin\omega t\cos\omega t = -\frac12v_mi_m\sin2\omega t$; ek cycle me average zero.

=== L2 sa 3 | Capacitor in AC
An AC voltage $v = v_m\sin\omega t$ is applied to a capacitor $C$. Derive the expression for the current and show that it leads the voltage by $\pi/2$. Why does a capacitor block DC?
>>
(1) $q = Cv_m\sin\omega t$; $i = \dfrac{dq}{dt} = \omega Cv_m\cos\omega t$.
(1) $i = i_m\sin(\omega t + \pi/2)$, $i_m = \dfrac{v_m}{X_C}$, $X_C = \dfrac{1}{\omega C}$: current $\pi/2$ aage.
(1) DC me $\omega = 0$, $X_C\to\infty$: steady state me current zero.

=== L2 la 5 | Series LCR
A series LCR circuit is connected to $v = v_m\sin\omega t$. (a) Draw the phasor diagram and derive the expression for the impedance and the phase angle. (b) Obtain the condition for resonance and the resonant frequency. (c) Draw the graph of current amplitude versus $\omega$ for two values of $R$.
>>
(a) (2) Current reference; $V_R$ current ke along, $V_L$ 90° aage, $V_C$ 90° peeche. $V^2 = V_R^2 + (V_L - V_C)^2\Rightarrow Z = \sqrt{R^2 + (X_L - X_C)^2}$; $\tan\phi = \dfrac{X_L - X_C}{R}$.
(b) (2) Resonance: $X_L = X_C$, $Z = R$ minimum, current max. $\omega_0L = \dfrac1{\omega_0C}\Rightarrow\omega_0 = \dfrac1{\sqrt{LC}}$, $\nu_0 = \dfrac{1}{2\pi\sqrt{LC}}$.
(c) (1) Dono curves ka peak $\omega_0$ pe; chhote $R$ wala peak uncha aur sharp, bade $R$ wala neecha aur broad.

=== L2 sa 3 | Average power
Derive the expression for the average power in an AC circuit in which the current lags the voltage by $\phi$. Define power factor and give its value for (i) pure resistor, (ii) pure inductor.
>>
(1) $p = v_mi_m\sin\omega t\sin(\omega t - \phi) = \dfrac{v_mi_m}{2}[\cos\phi - \cos(2\omega t - \phi)]$.
(1) Doosre term ka average zero: $\bar P = \dfrac{v_mi_m}{2}\cos\phi = V_{rms}I_{rms}\cos\phi$.
(1) Power factor $= \cos\phi$. (i) Resistor: 1. (ii) Pure inductor: 0.

=== L2 sa 3 | Transformer
State the principle of a transformer. Derive the relation between the voltages and turns of its primary and secondary. Why can't a transformer step up DC voltage?
>>
(1) Principle: mutual induction.
(1) Har turn me same flux: $\varepsilon_p = -N_p\dfrac{d\Phi}{dt}$, $\varepsilon_s = -N_s\dfrac{d\Phi}{dt}$; $\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}$ (ideal, $V_pI_p = V_sI_s$ se $= I_p/I_s$).
(1) DC me flux constant, $d\Phi/dt = 0$, secondary me koi emf nahi.

=== L2 vsa 2 | Inductor current
A 44 mH inductor is connected to a 220 V, 50 Hz AC supply. Find the rms current in it.
>> 15.9 A
$X_L = 2\pi\nu L = 2\pi\times50\times0.044 = 13.8\ \Omega$
$I_{rms} = \dfrac{220}{13.8} = 15.9$ A

=== L2 vsa 2 | Capacitor current
A 60 µF capacitor is connected to a 110 V, 60 Hz AC supply. Find the rms current.
>> 2.49 A
$X_C = \dfrac{1}{2\pi\times60\times60\times10^{-6}} = 44.2\ \Omega$
$I_{rms} = \dfrac{110}{44.2} = 2.49$ A

=== L2 sa 3 | RC series, NCERT
A 200 Ω resistor and a 15.0 µF capacitor are connected in series to a 220 V, 50 Hz source. (a) Find the current. (b) Find the rms voltages across the resistor and the capacitor. Is their algebraic sum more than the source voltage? Explain.
>> (a) 0.755 A (b) 151 V, 160 V; sum exceeds 220 V but phasor sum equals 220 V
(a) $X_C = 212.2\ \Omega$, $Z = \sqrt{200^2 + 212.2^2} = 291.6\ \Omega$, $I = 220/291.6 = 0.755$ A (1).
(b) $V_R = 0.755\times200 = 151$ V; $V_C = 0.755\times212.2 = 160$ V (1).
Sum 311 V > 220 V, par dono 90° phase pe hain; sahi addition phasor se: $\sqrt{151^2 + 160^2} = 220$ V (1).

=== L2 vsa 2 | Resonance, NCERT
A series LCR circuit with $L = 0.12$ H, $C = 480$ nF and $R = 23\ \Omega$ is connected to a 230 V variable-frequency supply. Find the frequency at which the current amplitude is maximum, and the maximum current amplitude.
>> 663 Hz (4167 rad/s); 14.1 A
$\omega_0 = \dfrac{1}{\sqrt{0.12\times4.8\times10^{-7}}} = \dfrac{1}{2.4\times10^{-4}} = 4167$ rad/s; $\nu_0 = 663$ Hz (1).
$I_0 = \dfrac{\sqrt2\times230}{23} = 14.1$ A (1).

=== L2 vsa 2 | Turns of secondary
A transmission line feeds 2300 V to a step-down transformer whose primary has 4000 turns. How many turns should the secondary have to give 230 V?
>> 400 turns
$N_s = N_p\dfrac{V_s}{V_p} = 4000\times\dfrac{230}{2300} = 400$

=== L2 vsa 2 | Bulb currents
A 100 W, 220 V bulb is connected to a 220 V AC supply. Find its resistance, the rms current and the peak current.
>> 484 Ω, 0.45 A, 0.64 A
$R = V^2/P = 484\ \Omega$; $I_{rms} = P/V = 0.455$ A; $I_0 = \sqrt2\times0.455 = 0.64$ A.

=== L2 mcq | Resonant frequency
The resonant frequency of a series LCR circuit is:
(a) $2\pi\sqrt{LC}$
(b) $\dfrac{1}{2\pi\sqrt{LC}}$
(c) $\dfrac{1}{\sqrt{LC}}$ hertz
(d) $\dfrac{\sqrt{LC}}{2\pi}$
>> b
$\nu_0 = \dfrac{1}{2\pi\sqrt{LC}}$. $\dfrac1{\sqrt{LC}}$ angular frequency hai (rad/s), hertz nahi: trap.

=== L2 mcq | Impedance at resonance
At resonance, the impedance of a series LCR circuit is:
(a) maximum and equal to $R$
(b) zero
(c) minimum and equal to $R$
(d) equal to $X_L + X_C$
>> c
$X_L = X_C$, to $Z = \sqrt{R^2 + 0} = R$, sabse kam.

=== L2 mcq | Power factor numerical
In a series LCR circuit, $R = 30\ \Omega$, $X_L = 60\ \Omega$ and $X_C = 20\ \Omega$. The power factor is:
(a) 0.8
(b) 0.5
(c) 0.75
(d) 0.6
>> d
$Z = \sqrt{30^2 + 40^2} = 50\ \Omega$; $\cos\phi = R/Z = 0.6$.

=== L2 mcq | X_L with frequency
The reactance of an inductor is 10 Ω at 50 Hz. At 100 Hz it will be:
(a) 20 Ω
(b) 5 Ω
(c) 10 Ω
(d) 40 Ω
>> a
$X_L\propto\nu$: double.

=== L3 ar | Capacitor blocks DC
**Assertion (A):** A capacitor blocks direct current but allows alternating current.
**Reason (R):** The capacitive reactance $1/(\omega C)$ is infinite for $\omega = 0$ and finite for AC.
>> a
DC ka $\omega = 0$: reactance infinite. R sahi explanation.

=== L3 ar | Resonance in RL
**Assertion (A):** Resonance can occur in a series RL circuit.
**Reason (R):** Resonance requires the inductive and capacitive reactances to be equal.
>> d
A galat: RL me $X_C$ hai hi nahi, cancel kaise ho. R sahi.

=== L3 ar | High-voltage transmission
**Assertion (A):** Electric power is transmitted over long distances at very high voltages.
**Reason (R):** For the same power, a higher voltage means a smaller current and hence a smaller $I^2R$ loss in the lines.
>> a
$I = P/V$ ghata to loss $I^2R$ bahut ghata. R explanation.

=== L3 ar | Step-down currents
**Assertion (A):** In an ideal step-down transformer, the secondary current is larger than the primary current.
**Reason (R):** A step-down transformer reduces the power supplied.
>> c
A sahi ($I_s/I_p = N_p/N_s > 1$). R galat: ideal transformer power same rakhta hai.

=== L3 ar | RMS for household supply
**Assertion (A):** Household AC voltages are quoted as rms values.
**Reason (R):** A 50 Hz supply reverses its direction 100 times every second.
>> b
Dono sahi. Par rms isliye quote karte hain kyunki heating/power rms se judi hai; direction badalna iska reason nahi.

=== L3 mcq | Bulb with capacitor
A bulb is connected in series with a capacitor to an AC source. If the frequency of the source is increased, the bulb:
(a) becomes dimmer
(b) is unaffected
(c) becomes brighter
(d) goes off
>> c
$X_C = 1/(2\pi\nu C)$ ghata, current badha, bulb zyada chamka.

=== L3 mcq | Choke coil
A choke coil is preferred over a resistor for reducing current in an AC circuit because:
(a) it is cheaper
(b) it wastes almost no power
(c) it works on DC also
(d) it increases the power factor to 1
>> b
Ideal inductor me $\cos\phi = 0$, average power zero; resistor heat bana ke energy waste karta hai.

=== L3 mcq | Phasor sum
In a series LCR circuit, the rms voltages across R, L and C are 40 V, 90 V and 60 V respectively. The rms voltage of the source is:
(a) 190 V
(b) 70 V
(c) 110 V
(d) 50 V
>> d
$V = \sqrt{40^2 + (90 - 60)^2} = \sqrt{1600 + 900} = 50$ V.

=== L3 case 4 | Case: radio tuning
A radio's tuning circuit is a series LCR circuit with $L = 25\ \mu H$ and a variable capacitor. When you turn the knob, $C$ changes.
(i) On which phenomenon does tuning depend?
(ii) Find the capacitance needed to tune to a station broadcasting at 1 MHz.
(iii) To tune to a station of higher frequency, should $C$ be increased or decreased?
(iv) Why is a small resistance desirable in the tuning circuit?
>> (i) resonance (ii) about 1 nF (iii) decreased
(i) Resonance: jis station ki frequency $\nu_0$ ke barabar, uska current maximum.
(ii) $C = \dfrac{1}{(2\pi\nu)^2L} = \dfrac{1}{(2\pi\times10^6)^2\times25\times10^{-6}}\approx1.0\times10^{-9}$ F = 1 nF
(iii) $\nu_0\propto1/\sqrt C$: frequency badhani hai to $C$ **ghatao**.
(iv) Kam $R$ se resonance sharp (Q zyada), circuit sirf ek station chunta hai, paas wali frequencies mix nahi hoti.

=== L3 case 4 | Case: power to a town
A town needs 800 kW at 220 V. Power reaches it through a 4000-220 V step-down transformer, over a two-wire line of total resistance 15 Ω from a plant generating at 440 V.
(i) Find the current in the line.
(ii) Find the power lost in the line.
(iii) How much power must the plant supply?
(iv) If the line voltage were 40,000 V instead of 4000 V, what would the line loss be?
>> (i) 200 A (ii) 600 kW (iii) 1400 kW (iv) 6 kW
(i) $I = \dfrac{800\times10^3}{4000} = 200$ A
(ii) $P_{loss} = I^2R = 200^2\times15 = 6\times10^5$ W = 600 kW
(iii) $800 + 600 = 1400$ kW
(iv) $I = 20$ A, loss $= 20^2\times15 = 6000$ W = 6 kW. High voltage se loss 100 guna kam.

=== L3 sa 3 | Bulb and capacitor changes
A bulb and a capacitor are connected in series to an AC source. What happens to the brightness of the bulb when (a) the frequency is decreased, (b) a dielectric slab is inserted between the capacitor plates, (c) the capacitor is short-circuited? Give reasons.
>>
(a) $X_C = 1/(\omega C)$ badhega, current ghatega: bulb **dheema** (1).
(b) $C$ badhega, $X_C$ ghatega, current badhega: **zyada chamkega** (1).
(c) Reactance zero, sirf bulb ki resistance: current maximum, **sabse zyada chamkega** (1).

=== L4 num 5 | Full LCR problem
A series LCR circuit has $R = 30\ \Omega$, $X_L = 80\ \Omega$ and $X_C = 40\ \Omega$, connected to a 200 V (rms) supply. Find (a) the impedance, (b) the rms current, (c) the power factor and the nature of the circuit, (d) the average power, (e) the voltages across L and C.
>> (a) 50 Ω (b) 4 A (c) 0.6, inductive (d) 480 W (e) 320 V, 160 V
(a) $Z = \sqrt{30^2 + (80-40)^2} = 50\ \Omega$
(b) $I = 200/50 = 4$ A
(c) $\cos\phi = 30/50 = 0.6$; $X_L > X_C$, inductive (current voltage se peeche)
(d) $P = VI\cos\phi = 200\times4\times0.6 = 480$ W ($= I^2R = 16\times30$ ✓)
(e) $V_L = 4\times80 = 320$ V, $V_C = 4\times40 = 160$ V (dono source se zyada ho sakte hain)

=== L4 mcq | Q factor
For a series LCR circuit with $L = 0.12$ H, $R = 23\ \Omega$ and resonant angular frequency 4167 rad/s, the Q-factor is about:
(a) 21.7
(b) 2.2
(c) 217
(d) 0.046
>> a
$Q = \dfrac{\omega_0L}{R} = \dfrac{4167\times0.12}{23} = 21.7$.

=== L4 mcq | Wattless component
The rms current in a circuit is 5 A and it lags the voltage by 60°. The wattless component of the current is about:
(a) 2.5 A
(b) 5 A
(c) 4.33 A
(d) zero
>> c
Wattless $= I\sin\phi = 5\times0.866 = 4.33$ A. (2.5 A power wala component $I\cos\phi$ hai.)

=== L4 mcq | Above resonance
In a series LCR circuit, the source frequency is increased above the resonant frequency. The circuit becomes:
(a) capacitive
(b) inductive
(c) purely resistive
(d) of zero impedance
>> b
$\nu > \nu_0$: $X_L$ badha, $X_C$ ghata, $X_L > X_C$: inductive.

=== L4 ar | In phase at resonance
**Assertion (A):** At resonance, the current in a series LCR circuit is in phase with the applied voltage.
**Reason (R):** At resonance $X_L = X_C$, so the net reactance is zero and $\tan\phi = 0$.
>> a
Net reactance zero: circuit sirf resistive, $\phi = 0$. R exactly yahi kehta hai.

=== L4 num 3 | Transformer efficiency
A transformer of efficiency 90% steps down 2200 V to 220 V. If the secondary supplies 50 A, find the input power and the primary current.
>> 12.2 kW, 5.56 A
$P_{out} = 220\times50 = 11000$ W (1).
$P_{in} = \dfrac{11000}{0.9} = 12222$ W $\approx12.2$ kW (1).
$I_p = \dfrac{12222}{2200} = 5.56$ A (1).

=== L4 vsa 2 | Bulb with inductor and iron rod
A bulb is connected in series with an inductor to an AC source. What happens to the bulb's brightness when a soft iron rod is inserted into the inductor? What if the AC source is replaced by a DC source of the same rms voltage?
>>
Soft iron se $L$ (aur $X_L = \omega L$) bahut badhta hai, current ghatta hai: bulb **dheema** (1).
DC pe $X_L = 0$ (steady state), sirf bulb ki resistance: bulb **zyada chamkega** (1).
`
});
}
