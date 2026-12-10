{
const F = PCM.F;
const figEqui = (() => {
  let s = '';
  [30, 52, 74].forEach(r => { s += F.c(100, 100, r, 'm d'); });
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; s += F.ar(100 + 14 * Math.cos(a), 100 - 14 * Math.sin(a), 100 + 84 * Math.cos(a), 100 - 84 * Math.sin(a), 'k'); }
  s += F.q(100, 100, 1, 11) + F.t(100, 205, '(a) point charge');
  [40, 80, 120, 160].forEach(y => { s += F.ar(250, y, 425, y, 'k'); });
  [[285, 'V₁'], [337, 'V₂'], [389, 'V₃']].forEach(([x, l]) => { s += F.ln(x, 26, x, 174, 'a d') + F.t(x, 18, l, 'ac'); });
  s += F.t(337, 205, '(b) uniform E: V₁ > V₂ > V₃');
  return F.svg(440, 212, s, 'Equipotential surfaces of a point charge and of a uniform field');
})();
const figPP = (() => {
  let s = F.ln(120, 30, 120, 170, 'k thick') + F.ln(260, 30, 260, 170, 'k thick');
  [45, 75, 105, 135, 162].forEach(y => { s += F.t(132, y + 5, '+', 'ac') + F.t(248, y + 5, '−', 'ac'); });
  [58, 88, 118, 148].forEach(y => { s += F.ar(143, y, 237, y, 'r'); });
  s += F.ln(120, 190, 260, 190, 'm') + F.ln(120, 184, 120, 196, 'm') + F.ln(260, 184, 260, 196, 'm') + F.t(190, 206, 'd', 'it');
  s += F.t(120, 22, '+Q (+σ)') + F.t(260, 22, '−Q (−σ)') + F.t(190, 108, 'E = σ/ε₀', 'sm');
  return F.svg(380, 212, s, 'Parallel plate capacitor with uniform field between plates');
})();
const figSlab = (() => {
  let s = F.rect(165, 30, 50, 140, 'sh') + F.ln(100, 30, 100, 170, 'k thick') + F.ln(280, 30, 280, 170, 'k thick');
  [60, 100, 140].forEach(y => { s += F.ar(106, y, 160, y, 'r') + F.ar(222, y, 275, y, 'r') + F.ar(176, y, 204, y, 'r'); });
  s += F.t(133, 50, 'E₀', 'sm') + F.t(248, 50, 'E₀', 'sm') + F.t(190, 22, 'K (slab)', 'ac');
  s += F.ln(165, 186, 215, 186, 'm') + F.t(190, 200, 't', 'it');
  s += F.ln(100, 206, 280, 206, 'm') + F.ln(100, 200, 100, 212, 'm') + F.ln(280, 200, 280, 212, 'm') + F.t(300, 210, 'd', 'it', 'start');
  s += F.t(190, 120, 'E₀/K', 'sm');
  return F.svg(380, 218, s, 'Dielectric slab of thickness t inside a parallel plate capacitor');
})();
const figCombo = (() => {
  let s = F.cap(20, 55, 85, 55) + F.cap(85, 55, 140, 55) + F.cap(140, 55, 200, 55) + F.dot(20, 55) + F.dot(200, 55);
  [[52.5, 'C₁'], [112.5, 'C₂'], [170, 'C₃']].forEach(([x, l]) => { s += F.t(x, 32, l, 'sm'); });
  s += F.t(110, 108, '(a) series: sab pe same Q');
  s += F.ln(260, 35, 260, 125, 'k') + F.ln(410, 35, 410, 125, 'k');
  [[35, 'C₁'], [80, 'C₂'], [125, 'C₃']].forEach(([y, l]) => { s += F.cap(260, y, 410, y) + F.t(352, y - 6, l, 'sm', 'start'); });
  s += F.ln(230, 80, 260, 80, 'k') + F.ln(410, 80, 440, 80, 'k') + F.dot(230, 80) + F.dot(440, 80) + F.dot(260, 80) + F.dot(410, 80) + F.t(335, 158, '(b) parallel: sab pe same V');
  return F.svg(450, 166, s, 'Capacitors in series and in parallel');
})();
const figVgraph = (() => {
  let s = F.ar(40, 182, 370, 182, 'k') + F.ar(40, 182, 40, 12, 'k') + F.t(375, 186, 'r', 'it', 'start');
  s += F.ln(110, 182, 110, 30, 'm d') + F.t(110, 200, 'R', 'it');
  let v = 'M40,70 L110,70', e = 'M110,30';
  for (let x = 115; x <= 360; x += 5) { v += ' L' + x + ',' + (182 - 112 * 70 / (x - 40)).toFixed(1); e += ' L' + x + ',' + (182 - 152 * Math.pow(70 / (x - 40), 2)).toFixed(1); }
  s += F.p(v, 'a') + F.ln(40, 181, 110, 181, 'r thick') + F.p(e, 'r');
  s += F.t(44, 58, 'V = kQ/R', 'ac', 'start') + F.t(250, 112, 'V ∝ 1/r', 'ac') + F.t(170, 150, 'E ∝ 1/r²', 'sm') + F.t(75, 174, 'E = 0', 'sm');
  return F.svg(390, 210, s, 'V and E versus r for a charged conducting sphere');
})();

PCM.add({
id: 'phy-02',
figs: { equi: figEqui, pp: figPP, slab: figSlab, combo: figCombo, vgraph: figVgraph },
intro: R`
Pichhle chapter me **force aur field** (vectors) the. Is chapter me **potential aur energy** (scalars) hain, jo calculation ko aasaan bana dete hain. Phir **capacitor** aata hai, jo charge aur energy store karta hai. Unit I + II = 16 marks; is chapter se aam taur pe **5-6 marks**.

## Board me kya aata hai
- **Derivations:** point charge ka potential, dipole ka potential, $E = -dV/dr$, do charges ki potential energy, dipole ki PE, parallel plate capacitor ka C (with/without dielectric, slab), series/parallel formula.
- **Numericals:** zero potential point, system ka potential/PE, capacitor network, energy stored, charge sharing, dielectric daalne ka effect.
- **1-markers / A-R:** equipotential surfaces, conductor ka potential, dielectric (battery connected vs disconnected).

## Pehle se aana chahiye
- Chapter 1: Coulomb's law, field of point charge, dipole, Gauss's law results.
- Work = force × displacement, $W=\int F\,dx$ (simple integration $\int x^{-2}dx = -x^{-1}$).

*> Is chapter ki sabse important table: dielectric daalne pe battery **connected** vs **disconnected** me C, Q, V, E, U kaise badalte hain. Lesson 10 me hai, pakka yaad karo.
`,
les: [
{ id: 'pot-intro', lv: 0, t: 'Potential kya hai: height wala idea', md: R`
## Gravity se samjho
Ek ball ko zameen se upar le jaane me tum kaam (work) karte ho, aur woh **potential energy** ban ke store ho jaata hai. Ball chhodo, woh neeche girti hai aur PE kinetic energy ban jaati hai.

Electric me bhi same: positive charge ko doosre positive charge ke paas laane me repulsion ke against kaam karna padta hai. Woh kaam **electric potential energy** ban ke store hota hai.

## Potential = "per unit charge" wali height
- Potential energy charge pe depend karti hai (2 C laao to double kaam).
- Isliye ek aisi quantity banao jo sirf **jagah** pe depend kare: **potential** $V = U/q$ = per unit charge potential energy.
- Jaise "height" sirf jagah batati hai, mass nahi. Charge high potential se low potential ki taraf (positive charge) apne aap jaata hai, jaise paani upar se neeche.

> Electrostatic force **conservative** hai: kaam sirf shuru aur end point pe depend karta hai, raste pe nahi. Isiliye potential energy define ho paati hai.

## Ek line me farak
| Field $E$ | Potential $V$ |
|---|---|
| Vector | Scalar |
| Force per unit charge | Energy per unit charge |
| N/C | J/C = volt |
| Superposition: vector sum | Superposition: simple algebraic sum |

?> Positive charge apne aap kis taraf chalega: high V ya low V? || High potential se low potential ki taraf (field ki direction me). Negative charge (electron) ulta: low se high V ki taraf.
` },
{ id: 'potential', lv: 1, t: 'Potential aur point charge ka potential', md: R`
## Definition
Kisi point ka **electrostatic potential** = unit positive test charge ko **infinity se us point tak** (bina acceleration ke) laane me external agent dwara kiya gaya kaam.
$$V = \frac{W_{\infty\to P}}{q_0}$$
- Unit: **volt** (1 V = 1 J/C). Scalar.
- **Potential difference:** $V_A - V_B = \dfrac{W_{B\to A}}{q_0}$ (unit positive charge ko B se A laane ka kaam).
- 1 volt: 1 C charge ko ek point se doosre tak laane me 1 J kaam lage to potential difference 1 V.

## Point charge ka potential (derivation, 3 marks)
Charge $q$ origin pe. Unit positive charge ko infinity se distance $r$ tak laao. Kisi beech ke point $r'$ pe external force = field force ke barabar aur opposite: $F_{ext} = -\dfrac{kq}{r'^2}$ (radially). Choti displacement $dr'$ (andar ki taraf, $dr'$ negative):
$$V = -\int_\infty^r \vec E\cdot d\vec r' = -\int_\infty^r \frac{kq}{r'^2}\,dr'$$
$$= -kq\left[-\frac{1}{r'}\right]_\infty^r$$
$$V = \frac{1}{4\pi\varepsilon_0}\,\frac{q}{r}$$
- $q>0$: V positive, $q<0$: V negative. $V\propto1/r$ (field $\propto1/r^2$).
- Infinity pe $V=0$ (reference).

## System of charges
Potential scalar hai, to simple **algebraic sum** (sign ke saath):
$$V = k\left(\frac{q_1}{r_1}+\frac{q_2}{r_2}+\dots\right)$$
Example: regular hexagon (side 10 cm) ke 6 corners pe $5\,\mu C$ each. Centre se har corner ki doori = side = 0.1 m:
$V = 6\times\dfrac{9\times10^9\times5\times10^{-6}}{0.1} = 6\times4.5\times10^5 = 2.7\times10^6$ V. (Field yahan zero hai, par potential nahi!)

## Zero potential wala point
$5\times10^{-8}$ C aur $-3\times10^{-8}$ C, 16 cm door. $V=0$ kahan?
- Beech me, positive se $x$: $\dfrac{5}{x}=\dfrac{3}{16-x}\Rightarrow 80-5x=3x\Rightarrow x=10$ cm.
- Bahar (negative ki side), positive se $x$: $\dfrac5x=\dfrac{3}{x-16}\Rightarrow x=40$ cm.

!> Zero field aur zero potential alag cheezein hain. Hexagon centre: $E=0$ par $V\ne0$. Dipole ke equatorial line pe: $V=0$ par $E\ne0$.

## Shell / conducting sphere ka potential
[[fig:vgraph|Charged conducting sphere: V aur E vs r]]
- Bahar ($r\ge R$): $V = kQ/r$.
- Andar ($r<R$): $E=0$, isliye potential **constant** $= kQ/R$ (surface wala). Zero nahi!

?> 4 × 10⁻⁷ C charge se 9 cm pe potential? Wahan $2\times10^{-9}$ C laane ka kaam? || $V = 9\times10^9\times4\times10^{-7}/0.09 = 4\times10^4$ V. $W = qV = 2\times10^{-9}\times4\times10^4 = 8\times10^{-5}$ J. Raste pe depend nahi karta.
` },
{ id: 'dipole-pot', lv: 2, t: 'Dipole ka potential (derivation)', md: R`
## Derivation (3 marks)
Dipole: $-q$ aur $+q$, separation $2a$, centre O. Point P, O se $r$ door, axis se angle $\theta$. $+q$ se distance $r_1$, $-q$ se $r_2$.
$$V = \frac{1}{4\pi\varepsilon_0}\left(\frac{q}{r_1}-\frac{q}{r_2}\right)$$
Geometry se ($r\gg a$): $r_1\approx r-a\cos\theta$, $r_2\approx r+a\cos\theta$.
$$\frac1{r_1}-\frac1{r_2} = \frac{r_2-r_1}{r_1r_2}\approx\frac{2a\cos\theta}{r^2}$$
$$V = \frac{1}{4\pi\varepsilon_0}\,\frac{p\cos\theta}{r^2} = \frac{1}{4\pi\varepsilon_0}\,\frac{\vec p\cdot\hat r}{r^2}$$

## Special cases
- **Axial line** ($\theta=0^\circ$): $V = \dfrac{kp}{r^2}$ (aur $\theta=180^\circ$ pe $-\dfrac{kp}{r^2}$).
- **Equatorial line** ($\theta=90^\circ$): $V = 0$, par field $E = kp/r^3$ non-zero.

=> Dipole ka potential $1/r^2$ se girta hai, point charge ka $1/r$ se. Dipole ka field $1/r^3$, point charge ka $1/r^2$.

!> Equatorial plane pe $V=0$ hai, isliye kisi charge ko infinity se equatorial point tak laane me **net kaam zero**. Par wahan force (field) zero nahi.

?> Dipole $p$ ke axis pe $r$ door $V_1$ aur equatorial pe $V_2$. $V_1:V_2$? || $V_2=0$, to ratio infinite (equatorial pe potential zero hai).
` },
{ id: 'relation', lv: 2, t: 'Field aur potential ka relation', md: R`
## E = −dV/dl (derivation, 2-3 marks)
Do paas-paas ke equipotential surfaces lo: A (potential $V$) aur B (potential $V+\delta V$). B, A se $\vec E$ ki direction me perpendicular doori $\delta l$ pe hai. Field ki direction me potential **ghatta** hai, isliye $\delta V$ negative hai.
Unit positive charge ko B se A tak field ke **against** perpendicular le jaao. Kaam $= |E|\,\delta l$.
Ye kaam $= V_A - V_B = V-(V+\delta V) = -\delta V$.
$$|E|\,\delta l = -\delta V\ \Rightarrow\ E = -\frac{dV}{dl}$$
- Minus sign: field **ghatte potential** ki direction me hota hai.
- $E$ ka magnitude = potential ka rate of change, equipotential ke **normal** direction me.
- Jahan equipotentials paas-paas, wahan field strong.

## Uniform field
Plates ke beech uniform field: $E = \dfrac{V}{d}$ (magnitude). Unit V/m = N/C.
Example: do plates 2 cm door, 120 V: $E = 120/0.02 = 6000$ V/m. Electron pe force $= eE = 1.6\times10^{-19}\times6000 = 9.6\times10^{-16}$ N (positive plate ki taraf).

## V(x) diya ho to
$E_x = -\dfrac{dV}{dx}$. Example: $V = 4x^2$ volt. $x = 1$ m pe $E_x = -8x = -8$ V/m, yaani 8 V/m $-x$ direction me.

## Potential se kaam
Charge $q$ ko A se B le jaane me **field** ka kaam $= q(V_A - V_B)$; external agent ka kaam $= q(V_B - V_A)$.

?> Kisi region me V har jagah same (constant) hai. Wahan E? || $E = -dV/dl = 0$. Constant potential = zero field (jaise conductor ke andar).
?> E zero hai to V bhi zero? || Nahi. E = 0 ka matlab V **constant** hai, zero nahi (conductor ke andar V = surface ka V).
` },
{ id: 'equipotential', lv: 1, t: 'Equipotential surfaces', md: R`
## Definition
Aisi surface jis pe har point ka **potential same** ho.
[[fig:equi|Equipotentials (dashed) aur field lines]]

## Properties (2 marks, bahut aata hai)
1. Equipotential surface pe charge ko ek jagah se doosri jagah le jaane me **kaam zero** ($W = q\Delta V = 0$).
2. Field hamesha equipotential ke **perpendicular** hota hai. (Parallel component hota to surface pe chalane me kaam lagta.)
3. Do equipotential surfaces **kabhi intersect nahi karti** (us point pe do potential ho jaate).
4. Jahan field strong, wahan surfaces **paas-paas** ($E = -dV/dl$).
5. Field high se low potential ki taraf jaata hai.

## Shapes yaad karo
| Source | Equipotential surfaces |
|---|---|
| Point charge | Concentric spheres (centre pe charge) |
| Uniform field | Field ke perpendicular parallel planes |
| Infinite line charge | Coaxial cylinders |
| Dipole | Curved surfaces; equatorial plane pe $V=0$ |
| Conductor | Poori surface aur poora volume ek equipotential |

!> Point charge ke equipotential spheres barabar $\Delta V$ ke liye barabar doori pe **nahi** hote; door jaate-jaate gap badhta hai kyunki field kamzor ho raha hai.

?> 3 µC charge ko 10 V ke equipotential surface pe 5 cm le gaye. Kaam? || Zero. Potential difference hi zero hai.
` },
{ id: 'pe', lv: 2, t: 'Potential energy: charges aur dipole', md: R`
## Do charges ki potential energy (derivation)
$q_1$ ko pehle laao (koi field nahi, kaam 0). Phir $q_2$ ko infinity se $r_{12}$ door laao: kaam $= q_2\times V_1 = q_2\cdot\dfrac{kq_1}{r_{12}}$.
$$U = \frac{1}{4\pi\varepsilon_0}\,\frac{q_1q_2}{r_{12}}$$
- Like charges: $U>0$ (inhe paas laane me kaam karna pada). Unlike: $U<0$ (system bound hai).
- System ko todne (charges ko infinity tak alag karne) me kaam $= -U$.

## Teen ya zyada charges
Har **pair** ka sum:
$$U = k\left(\frac{q_1q_2}{r_{12}}+\frac{q_1q_3}{r_{13}}+\frac{q_2q_3}{r_{23}}\right)$$
Example: teen $1\,\mu C$ charges, 10 cm side ke equilateral triangle pe:
$U = 3\times\dfrac{9\times10^9\times10^{-12}}{0.1} = 0.27$ J.

## External field me charge
Charge $q$ jahan external potential $V$ hai: $U = qV$.
Do charges external field me: $U = q_1V(\vec r_1)+q_2V(\vec r_2)+\dfrac{kq_1q_2}{r_{12}}$.

## Dipole ki PE uniform field me (derivation, 3 marks)
Torque $\tau = pE\sin\theta$. Dipole ko $\theta_0$ se $\theta_1$ tak ghumane me (torque ke against) kaam:
$$W = \int_{\theta_0}^{\theta_1}pE\sin\theta\,d\theta = pE(\cos\theta_0-\cos\theta_1)$$
Reference: $\theta_0 = 90^\circ$ pe $U=0$. To
$$U(\theta) = -pE\cos\theta = -\vec p\cdot\vec E$$
- $\theta=0^\circ$: $U=-pE$ (minimum, **stable**). $\theta=180^\circ$: $U=+pE$ (maximum, **unstable**). $\theta=90^\circ$: $U=0$.
- $0^\circ$ se $180^\circ$ ghumane ka kaam $= 2pE$.

!> Dipole ki PE ka formula me minus sign: $U=-pE\cos\theta$. Torque wale formula me sin hai, PE me cos. Dono mix mat karo.

?> $p = 2\times10^{-8}$ C m, $E = 10^4$ N/C. Field ke along se ulta ghumane ka kaam? || $W = 2pE = 2\times2\times10^{-8}\times10^4 = 4\times10^{-4}$ J.
` },
{ id: 'dielectric', lv: 1, t: 'Conductors, dielectrics aur polarisation', md: R`
## Conductor ka potential
- Andar $E=0$, to poore conductor (andar + surface) ka **potential same** (equipotential volume).
- Surface ke just bahar field **normal** hota hai.
- **Free charges:** conductor ke electrons, poore material me ghoom sakte hain.
- **Bound charges:** dielectric (insulator) me charges atoms/molecules se bandhe hain, sirf thoda khisak sakte hain.

## Dielectric me kya hota hai
**Non-polar molecules** ($\ce{O2}$, $\ce{N2}$, $\ce{H2}$): positive aur negative charge ka centre same jagah, dipole moment zero. Field lagao to centres thoda alag ho jaate hain: **induced dipole**.

**Polar molecules** ($\ce{H2O}$, $\ce{HCl}$, $\ce{NH3}$): permanent dipole moment, par randomly oriented, net zero. Field lagao to dipoles field ke along **align** hote hain.

Dono case me dielectric **polarise** ho jaata hai: **Polarisation P** = dipole moment per unit volume.

## Field kyun kam hota hai
Polarised dielectric ki surfaces pe **bound (induced) charges** aate hain jo apna field bahar ke field ke **opposite** banate hain. Isliye andar net field kam:
$$E = \frac{E_0}{K}$$
**Dielectric constant** $K$ ($=\varepsilon_r$): medium ki permittivity / vacuum ki permittivity. Isko capacitance se bhi define karte hain: $K = C/C_0$.

> Dielectric strength: woh maximum field jo dielectric bina breakdown ke seh sakta hai. Air ka lagbhag $3\times10^6$ V/m.

?> Metal ka dielectric constant kitna maana jaata hai? || Infinite. Metal ke andar field poora zero ho jaata hai ($E = E_0/K$, $K\to\infty$).
` },
{ id: 'capacitor', lv: 1, t: 'Capacitor aur parallel plate capacitor', md: R`
## Capacitor kya hai
Do conductors, beech me insulator, jo **charge aur energy store** karta hai. Ek pe $+Q$, doosre pe $-Q$, beech potential difference $V$.
$$C = \frac{Q}{V}$$
- Unit: **farad (F)** = C/V. 1 F bahut bada; µF, nF, pF ($10^{-12}$ F) use hote hain.
- C sirf **geometry** (size, shape, doori) aur **medium** pe depend karta hai, Q ya V pe nahi.

## Parallel plate capacitor (derivation, 3 marks)
[[fig:pp|Parallel plate capacitor]]
Plate area $A$, doori $d$ (d chhota), charge $\pm Q$, $\sigma = Q/A$.
- Beech me field (do sheets): $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{A\varepsilon_0}$, bahar zero.
- Potential difference: $V = Ed = \dfrac{Qd}{A\varepsilon_0}$.
$$C = \frac QV = \frac{\varepsilon_0A}{d}$$

## Dielectric ke saath
Poora space dielectric $K$ se bhara: field $E_0/K$, $V$ bhi $K$ guna kam:
$$C = \frac{K\varepsilon_0A}{d} = KC_0$$

## Slab of thickness t (d se kam)
[[fig:slab|Plates ke beech dielectric slab]]
Air me field $E_0$ (doori $d-t$), slab me $E_0/K$ (doori $t$):
$$V = E_0(d-t)+\frac{E_0}{K}t\ \Rightarrow\ C = \frac{\varepsilon_0A}{d-t+\dfrac tK}$$
**Metal slab** ($K\to\infty$): $C = \dfrac{\varepsilon_0A}{d-t}$.

## Isolated sphere
Radius $R$ ka akela conducting sphere: $V = kQ/R$, to $C = 4\pi\varepsilon_0R$. Earth ($R = 6.4\times10^6$ m) ka bhi sirf $\approx 711\,\mu F$!

?> 8 pF air capacitor. Doori aadhi aur K = 6 dielectric bhar diya. Naya C? || $C\propto K/d$: $8\times6\times2 = 96$ pF.
?> $A = 6\times10^{-3}$ m², $d = 3$ mm, air. C? || $C = \dfrac{8.854\times10^{-12}\times6\times10^{-3}}{3\times10^{-3}} = 1.77\times10^{-11}$ F $= 17.7$ pF.
` },
{ id: 'combination', lv: 2, t: 'Series aur parallel combination', md: R`
[[fig:combo|Series aur parallel]]
## Series (derivation)
Ek ke baad ek. Har capacitor pe **same charge Q**, voltage bant jaata hai:
$V = V_1+V_2+V_3 = \dfrac{Q}{C_1}+\dfrac{Q}{C_2}+\dfrac{Q}{C_3}$, aur $V = Q/C$, to
$$\frac1C = \frac1{C_1}+\frac1{C_2}+\frac1{C_3}$$
- Total C, sabse chhote C se bhi **kam**.
- Do capacitors: $C = \dfrac{C_1C_2}{C_1+C_2}$. Chhote C pe zyada voltage ($V\propto1/C$).

## Parallel (derivation)
Sab pe **same V**, charge bant jaata hai: $Q = Q_1+Q_2+Q_3 = (C_1+C_2+C_3)V$
$$C = C_1+C_2+C_3$$
- Bade C pe zyada charge ($Q\propto C$).

## Examples
- Teen 9 pF series me: $1/C = 3/9\Rightarrow C = 3$ pF. 120 V supply: har ek pe 40 V.
- 2, 3, 4 pF parallel: $C = 9$ pF. 100 V pe charges: 200 pC, 300 pC, 400 pC; total 900 pC.

## Network solve karne ka tareeka
1. Sabse andar se shuru karo: jo pure series ya pure parallel hain unhe ek bana do.
2. Har step ka chhota diagram dobara banao.
3. Last me total C se total Q, phir peeche jaate hue har capacitor ka Q aur V.

!> Capacitor ka series/parallel formula resistor ka **ulta** hai. Series me capacitor ke liye 1/C add hote hain.

?> 2 µF aur 2 µF series me, phir is combination ke parallel me 1 µF. Total? || Series: 1 µF. Parallel me 1 µF: total **2 µF**.
` },
{ id: 'energy', lv: 2, t: 'Energy stored aur dielectric ka effect', md: R`
## Energy stored (formula yaad karo)
Charge karte waqt battery jo kaam karti hai, woh capacitor ke electric field me energy ban ke store hoti hai:
$$U = \frac{Q^2}{2C} = \frac12CV^2 = \frac12QV$$
> Syllabus me iski derivation nahi maangi jaati, sirf formula. (Idea: $dW = V\,dq = \dfrac{q}{C}dq$, integrate 0 se Q: $Q^2/2C$.)

**Energy density** (per unit volume, field me): $u = \dfrac12\varepsilon_0E^2$ (medium me $\dfrac12K\varepsilon_0E^2$).

Example: 12 pF, 50 V: $U = \frac12\times12\times10^{-12}\times2500 = 1.5\times10^{-8}$ J.

## Dielectric daalne ka effect (sabse important table)
| Quantity | Battery **connected** (V fixed) | Battery **hataya** (Q fixed) |
|---|---|---|
| C | $KC_0$ | $KC_0$ |
| Q | $KQ_0$ (badhta) | $Q_0$ (same) |
| V | $V_0$ (same) | $V_0/K$ (ghatta) |
| E beech me | $E_0$ (same, $E=V/d$) | $E_0/K$ |
| U | $KU_0$ (badhta) | $U_0/K$ (ghatta) |

Yaad rakhne ka tareeka: jo cheez **fixed** hai (V ya Q) usse shuru karo, C hamesha K guna, baaki formula se.

## Charge sharing (do capacitors jodna)
$C_1$ (voltage $V_1$) aur $C_2$ ($V_2$) ko jodo (positive se positive): charge conserve, common potential
$$V = \frac{C_1V_1+C_2V_2}{C_1+C_2}$$
Energy hamesha **kam** hoti hai (heat/radiation me loss):
$$\Delta U = \frac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}$$
Example: 600 pF ko 200 V pe charge karke, uncharged 600 pF se joda. $V = 100$ V. Pehle $U = \frac12(600\times10^{-12})(200)^2 = 1.2\times10^{-5}$ J, baad me $\frac12(1200\times10^{-12})(100)^2 = 6\times10^{-6}$ J. Loss $6\times10^{-6}$ J.

!> Battery connected case me dielectric daalne pe energy **badhti** hai, disconnected me **ghatti** hai. Ulta mat likhna.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Plates kheenchna (isolated capacitor)
Q fixed, doori $d\to2d$: $C\to C/2$, $V\to2V$, $E$ same ($\sigma/\varepsilon_0$), $U = Q^2/2C\to2U$. Extra energy kahan se? Plates attract karti hain, unhe kheenchne me jo kaam kiya woh store hua.

## Pattern 2: Partially filled capacitor
$d = 6$ mm, beech me 3 mm ka slab $K=3$: $C = \dfrac{\varepsilon_0A}{6-3+1}$ (mm me) $= \dfrac{\varepsilon_0A}{4\text{ mm}}$, yaani $C/C_0 = 6/4 = 1.5$.
Do dielectrics **side by side** (area half-half): parallel: $C = \dfrac{\varepsilon_0(A/2)}{d}(K_1+K_2)$. **Upar-neeche** (thickness half-half): series.

## Pattern 3: External field me system ki energy (NCERT level)
$7\,\mu C$ at $(-9,0,0)$ cm aur $-2\,\mu C$ at $(9,0,0)$ cm.
- Apni energy: $U = \dfrac{9\times10^9\times7\times10^{-6}\times(-2\times10^{-6})}{0.18} = -0.7$ J. Alag karne ka kaam 0.7 J.
- Agar external potential $V = A/r$ ho ($A = 9\times10^5$ SI): $U = q_1\dfrac{A}{r_1}+q_2\dfrac{A}{r_2}-0.7 = 70-20-0.7 = 49.3$ J.

## Pattern 4: Equipotential + kaam
Equipotentials 30 V, 20 V, 10 V, har ek 5 cm door: $E = 10/0.05 = 200$ V/m, 30 V se 10 V ki taraf. $2\,\mu C$ ko 30 V se 10 V le jaane me field ka kaam $= q(V_A-V_B) = 2\times10^{-6}\times20 = 4\times10^{-5}$ J.

## Pattern 5: Graphs
- Conducting sphere: V andar flat ($kQ/R$), bahar $1/r$; E andar 0, bahar $1/r^2$.
- Q vs V graph capacitor ka: straight line through origin, slope = C, area = energy.

!> "Potential zero to field zero" ya "field zero to potential zero", dono galat. Hamesha example yaad rakho: dipole ka equatorial point ($V=0$, $E\neq0$) aur hexagon centre ($E=0$, $V\neq0$).
` }
],
fs: R`
## Potential
- $V = W/q_0$, unit volt = J/C
- Point charge: $V = \dfrac{kq}{r}$; system: $V = k\sum\dfrac{q_i}{r_i}$
- Dipole: $V = \dfrac{kp\cos\theta}{r^2}$; axial $\dfrac{kp}{r^2}$, equatorial 0
- Conducting sphere/shell: bahar $\dfrac{kQ}{r}$, andar $\dfrac{kQ}{R}$ (constant)

## Field aur potential
- $E = -\dfrac{dV}{dl}$; uniform field $E = V/d$
- Field ka kaam A se B: $q(V_A-V_B)$

## Potential energy
- Do charges: $U = \dfrac{kq_1q_2}{r}$; teen: har pair ka sum
- External field me: $U = qV$
- Dipole: $U = -pE\cos\theta = -\vec p\cdot\vec E$; rotate kaam $pE(\cos\theta_1-\cos\theta_2)$

## Capacitor
- $C = Q/V$
- Parallel plate: $C = \dfrac{\varepsilon_0A}{d}$, dielectric: $\dfrac{K\varepsilon_0A}{d}$
- Slab: $C = \dfrac{\varepsilon_0A}{d-t+t/K}$; metal slab $\dfrac{\varepsilon_0A}{d-t}$
- Sphere: $C = 4\pi\varepsilon_0R$
- Series: $\dfrac1C = \sum\dfrac1{C_i}$; parallel: $C = \sum C_i$
- Dielectric: $E = E_0/K$, $K = C/C_0$

## Energy
- $U = \dfrac{Q^2}{2C} = \dfrac12CV^2 = \dfrac12QV$
- Energy density $u = \dfrac12\varepsilon_0E^2$
- Common potential $V = \dfrac{C_1V_1+C_2V_2}{C_1+C_2}$
- Loss $\Delta U = \dfrac{C_1C_2(V_1-V_2)^2}{2(C_1+C_2)}$

## Dielectric table
| | V fixed (battery on) | Q fixed (battery off) |
|---|---|---|
| C | ×K | ×K |
| Q | ×K | same |
| V | same | ÷K |
| E | same | ÷K |
| U | ×K | ÷K |

## Board derivations
1. Point charge ka potential
2. Dipole ka potential
3. $E = -dV/dl$
4. Do charges ki PE; dipole ki PE
5. Parallel plate C (air, dielectric, slab)
6. Series aur parallel formula
`,
qs: R`
=== L1 mcq | Units
The SI unit of electric potential is:
(a) J C
(b) J/C
(c) N/C
(d) C/J
>> b
$V = W/q$, to unit J/C = volt. N/C field ka unit hai.

=== L1 mcq | Point charge
The electric potential due to a point charge at distance $r$ varies as:
(a) $1/r^2$
(b) $r$
(c) $1/r$
(d) $1/r^3$
>> c
$V = kq/r$. $1/r^2$ field ka, $1/r^3$ dipole field ka.

=== L1 mcq | Equipotential
A charge of $3\,\mu C$ is moved through 5 cm on an equipotential surface of 10 V. The work done is:
(a) 30 µJ
(b) 10 µJ
(c) 3 µJ
(d) zero
>> d
$W = q\Delta V$, aur equipotential surface pe $\Delta V = 0$. Kaam zero.

=== L1 mcq | Shapes
The equipotential surfaces of an isolated point charge are:
(a) concentric spheres centred at the charge
(b) planes parallel to the field lines
(c) planes perpendicular to a fixed direction
(d) coaxial cylinders
>> a
$V = kq/r$: same $r$ = same $V$, to spheres. Planes (perpendicular) uniform field ke liye, cylinders line charge ke liye.

=== L1 mcq | Capacitance depends on
The capacitance of a parallel plate capacitor depends on:
(a) the charge on its plates
(b) the potential difference across it
(c) the plate area, separation and the medium between plates
(d) the metal of the plates
>> c
$C = K\varepsilon_0A/d$. Q badhao to V bhi badhta hai, ratio C same rehta hai.

=== L1 mcq | Farad
One farad is equal to:
(a) 1 V/C
(b) 1 C/V
(c) 1 C V
(d) 1 J/V
>> b
$C = Q/V$, to F = C/V.

=== L1 mcq | Dielectric, battery off
A charged capacitor is disconnected from the battery and a dielectric slab is inserted to fill the gap. The potential difference across it:
(a) increases
(b) remains the same
(c) becomes zero
(d) decreases
>> d
Q fixed, C $K$ guna, to $V = Q/C$, $K$ guna **kam**.

=== L1 mcq | Series
Two capacitors of $4\,\mu F$ each are connected in series. The equivalent capacitance is:
(a) $8\,\mu F$
(b) $4\,\mu F$
(c) $2\,\mu F$
(d) $1\,\mu F$
>> c
$C = \dfrac{C_1C_2}{C_1+C_2} = \dfrac{16}{8} = 2\,\mu F$.

=== L1 mcq | Inside conductor
A conducting sphere of radius $R$ carries charge $Q$. The potential at a point inside it:
(a) is zero
(b) decreases towards the centre
(c) increases towards the centre
(d) is constant and equal to $kQ/R$
>> d
Andar $E = 0$, to V constant aur surface ke barabar: $kQ/R$. Zero nahi.

=== L1 vsa 2 | Equipotential and field
Why is the electric field always perpendicular to an equipotential surface? Why can two equipotential surfaces not intersect?
>>
- Equipotential pe kisi bhi direction me charge chalao, kaam $q\Delta V = 0$. Agar E ka surface ke along component hota to kaam non-zero hota. Isliye E surface ke perpendicular (1).
- Intersect karti to intersection point pe do alag potentials hote, jo possible nahi (ek point ka ek hi potential) (1).

=== L1 vsa 2 | Polar and non-polar
Distinguish between polar and non-polar molecules with one example each. What happens to each in an external electric field?
>>
- **Non-polar:** +ve aur −ve charge ke centres same jagah, permanent dipole moment zero (e.g. $\ce{O2}$, $\ce{N2}$, $\ce{H2}$). Field me centres alag hote hain: induced dipole bante hain (1).
- **Polar:** centres alag, permanent dipole moment (e.g. $\ce{H2O}$, $\ce{HCl}$). Bina field random orientation, net zero; field me dipoles field ke along align hote hain (1).

=== L2 sa 3 | Zero potential points
Two charges $5\times10^{-8}$ C and $-3\times10^{-8}$ C are 16 cm apart. At what points on the line joining them is the electric potential zero? (Take potential at infinity zero.)
>> 10 cm and 40 cm from the positive charge (on the negative charge's side)
Positive charge se $x$ cm:
**Beech me:** $\dfrac{k(5\times10^{-8})}{x}=\dfrac{k(3\times10^{-8})}{16-x}\Rightarrow80-5x=3x\Rightarrow x=10$ cm.
**Bahar** (negative ke paar): $\dfrac{5}{x}=\dfrac{3}{x-16}\Rightarrow5x-80=3x\Rightarrow x=40$ cm.
Positive ke baayein side koi point nahi (wahan positive charge zyada paas aur bada, V kabhi zero nahi).

=== L2 vsa 2 | Hexagon
A regular hexagon of side 10 cm has a charge of $5\,\mu C$ at each vertex. Find the potential at its centre.
>> $2.7\times10^6$ V
Regular hexagon me centre se vertex ki doori = side = 0.1 m.
$V = 6\times\dfrac{9\times10^9\times5\times10^{-6}}{0.1} = 6\times4.5\times10^5 = 2.7\times10^6$ V
(Field centre pe zero hai symmetry se, par potential nahi.)

=== L2 sa 3 | Derivation: point charge
Derive an expression for the electric potential at a distance $r$ from a point charge $q$.
>>
(1) Definition: unit positive charge ko infinity se $r$ tak laane ka kaam; $V = -\int_\infty^r\vec E\cdot d\vec r$.
(1) $E = \dfrac{q}{4\pi\varepsilon_0r'^2}$ radial: $V = -\int_\infty^r\dfrac{q}{4\pi\varepsilon_0r'^2}dr' = \dfrac{q}{4\pi\varepsilon_0}\left[\dfrac1{r'}\right]_\infty^r$
(1) $V = \dfrac{1}{4\pi\varepsilon_0}\dfrac qr$. Positive $q$ ke liye positive, $r$ badhne pe ghatta hai, infinity pe zero.

=== L2 sa 3 | Derivation: dipole potential
Derive an expression for the potential due to an electric dipole at a point at distance $r$ making angle $\theta$ with the dipole axis. Hence write the potential on (i) axial line, (ii) equatorial line.
>>
(½) Diagram; $r_1$ ($+q$ se), $r_2$ ($-q$ se).
(1) $V = \dfrac{q}{4\pi\varepsilon_0}\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$, $r\gg a$: $r_1\approx r-a\cos\theta$, $r_2\approx r+a\cos\theta$.
(1) $\dfrac1{r_1}-\dfrac1{r_2}\approx\dfrac{2a\cos\theta}{r^2}$, to $V = \dfrac{1}{4\pi\varepsilon_0}\dfrac{p\cos\theta}{r^2}$.
(½) (i) $\theta=0$: $V = \dfrac{kp}{r^2}$; (ii) $\theta=90^\circ$: $V = 0$.

=== L2 vsa 2 | Potential and work
(a) Calculate the potential at a point P due to a charge of $4\times10^{-7}$ C located 9 cm away. (b) Find the work done in bringing a charge of $2\times10^{-9}$ C from infinity to P. Does it depend on the path?
>> (a) $4\times10^4$ V; (b) $8\times10^{-5}$ J, no
(a) $V = \dfrac{9\times10^9\times4\times10^{-7}}{0.09} = \dfrac{3600}{0.09} = 4\times10^4$ V
(b) $W = qV = 2\times10^{-9}\times4\times10^4 = 8\times10^{-5}$ J. Electrostatic force conservative hai, raste pe depend nahi karta.

=== L2 sa 3 | E = −dV/dl
Show that the electric field at a point is equal to the negative of the potential gradient there. The potential in a region is $V = 4x^2$ volt. Find the field at $x = 1$ m.
>> $E = -dV/dl$; at $x=1$ m, 8 V/m along $-x$
(2) Do paas ke equipotentials, potential $V$ aur $V+\delta V$, doori $\delta l$. Unit positive charge ko $V+\delta V$ wali surface se $V$ wali surface tak field ke against le jaane ka kaam $|E|\delta l = V-(V+\delta V) = -\delta V$, to $E = -\dfrac{dV}{dl}$.
(1) $E_x = -\dfrac{dV}{dx} = -8x$. $x=1$: $E_x = -8$ V/m, yaani 8 V/m, $-x$ direction me.

=== L2 vsa 2 | Uniform field
Two parallel plates 2 cm apart are kept at a potential difference of 120 V. Find the field between them and the force on an electron placed there.
>> 6000 V/m; $9.6\times10^{-16}$ N towards the positive plate
$E = V/d = 120/0.02 = 6000$ V/m
$F = eE = 1.6\times10^{-19}\times6000 = 9.6\times10^{-16}$ N, positive plate ki taraf (electron field ke opposite).

=== L2 sa 3 | PE of two charges
Derive an expression for the potential energy of a system of two point charges. Find the potential energy of charges $7\,\mu C$ and $-2\,\mu C$ placed 18 cm apart. How much work is needed to separate them to infinity?
>> $U = kq_1q_2/r$; $-0.7$ J; 0.7 J
(1) $q_1$ laane me kaam 0. $q_2$ ko infinity se $r$ tak laane me kaam $= q_2V_1 = q_2\dfrac{kq_1}{r}$. To $U = \dfrac{1}{4\pi\varepsilon_0}\dfrac{q_1q_2}{r}$.
(1) $U = \dfrac{9\times10^9\times7\times10^{-6}\times(-2\times10^{-6})}{0.18} = \dfrac{-0.126}{0.18} = -0.7$ J.
(1) Alag karne ka kaam $= 0-U = +0.7$ J.

=== L2 sa 3 | PE of dipole
Derive an expression for the potential energy of an electric dipole in a uniform electric field. When is the dipole in stable equilibrium?
>>
(1) Torque $\tau = pE\sin\theta$. $\theta_0$ se $\theta_1$ ghumane ka kaam $W = \int_{\theta_0}^{\theta_1}pE\sin\theta\,d\theta = pE(\cos\theta_0-\cos\theta_1)$.
(1) $\theta_0 = 90^\circ$ (U = 0 reference) lekar: $U(\theta) = -pE\cos\theta = -\vec p\cdot\vec E$.
(1) Stable: $\theta = 0^\circ$ ($U = -pE$, minimum). Unstable: $\theta = 180^\circ$ ($U=+pE$).

=== L2 la 5 | Parallel plate capacitor
(a) Derive an expression for the capacitance of a parallel plate capacitor with air between the plates. (b) How does it change when a dielectric of constant $K$ fills the gap? (c) Derive the capacitance when a dielectric slab of thickness $t$ ($t<d$) is placed between the plates.
>>
(a) (2) Field between plates $E = \sigma/\varepsilon_0 = Q/A\varepsilon_0$; $V = Ed = \dfrac{Qd}{A\varepsilon_0}$; $C = Q/V = \dfrac{\varepsilon_0A}{d}$.
(b) (1) Field $K$ guna kam, $V$ bhi; $C = \dfrac{K\varepsilon_0A}{d} = KC_0$.
(c) (2) Air gap $(d-t)$ me $E_0$, slab me $E_0/K$: $V = E_0(d-t)+\dfrac{E_0t}{K} = \dfrac{Q}{A\varepsilon_0}\left(d-t+\dfrac tK\right)$
$C = \dfrac{\varepsilon_0A}{d-t+t/K}$.

=== L2 sa 3 | Series and parallel
Derive the expressions for the equivalent capacitance of three capacitors connected (a) in series, (b) in parallel.
>>
(a) (1½) Series: har ek pe same Q. $V = V_1+V_2+V_3 = Q\left(\dfrac1{C_1}+\dfrac1{C_2}+\dfrac1{C_3}\right)$. $V = Q/C$ se $\dfrac1C = \dfrac1{C_1}+\dfrac1{C_2}+\dfrac1{C_3}$.
(b) (1½) Parallel: har ek pe same V. $Q = Q_1+Q_2+Q_3 = (C_1+C_2+C_3)V$. $Q = CV$ se $C = C_1+C_2+C_3$.

=== L2 vsa 2 | Series voltage
Three capacitors of 9 pF each are connected in series to a 120 V supply. Find (a) the total capacitance, (b) the potential difference across each.
>> (a) 3 pF; (b) 40 V each
(a) $\dfrac1C = \dfrac19+\dfrac19+\dfrac19 = \dfrac13\Rightarrow C = 3$ pF
(b) Same Q, same C, to voltage barabar bata: $120/3 = 40$ V each.

=== L2 vsa 2 | Parallel charges
Capacitors of 2 pF, 3 pF and 4 pF are connected in parallel to a 100 V supply. Find the total capacitance and the charge on each.
>> 9 pF; 200 pC, 300 pC, 400 pC
$C = 2+3+4 = 9$ pF. Sab pe 100 V:
$Q_1 = 2\times10^{-12}\times100 = 2\times10^{-10}$ C, $Q_2 = 3\times10^{-10}$ C, $Q_3 = 4\times10^{-10}$ C.

=== L2 vsa 2 | Energy stored
A 12 pF capacitor is connected to a 50 V battery. How much electrostatic energy is stored in it?
>> $1.5\times10^{-8}$ J
$U = \dfrac12CV^2 = \dfrac12\times12\times10^{-12}\times(50)^2 = 6\times10^{-12}\times2500 = 1.5\times10^{-8}$ J

=== L2 sa 3 | Charge sharing
A 600 pF capacitor is charged by a 200 V supply. It is then disconnected and connected to another uncharged 600 pF capacitor. How much electrostatic energy is lost?
>> $6\times10^{-6}$ J
Pehle: $U_1 = \dfrac12(600\times10^{-12})(200)^2 = 1.2\times10^{-5}$ J.
Charge $Q = 600\times10^{-12}\times200 = 1.2\times10^{-7}$ C, total C = 1200 pF, common $V = Q/C = 100$ V.
Baad me: $U_2 = \dfrac12(1200\times10^{-12})(100)^2 = 6\times10^{-6}$ J.
Loss $= 1.2\times10^{-5}-6\times10^{-6} = 6\times10^{-6}$ J (heat/radiation me jaata hai).

=== L2 mcq | Dielectric + distance
A parallel plate air capacitor has capacitance 8 pF. If the plate separation is halved and the gap is filled with a dielectric of constant 6, the new capacitance is:
(a) 24 pF
(b) 48 pF
(c) 96 pF
(d) 192 pF
>> c
$C\propto K/d$: $8\times6\times2 = 96$ pF.

=== L3 ar | Field and equipotential
**Assertion (A):** The electric field is always normal to an equipotential surface.
**Reason (R):** No work is done in moving a charge along an equipotential surface.
>> a
Kaam zero tabhi hoga jab force (field) displacement ke perpendicular ho. R hi A ka reason hai.

=== L3 ar | Inside hollow sphere
**Assertion (A):** The potential at any point inside a charged hollow conducting sphere is zero.
**Reason (R):** The electric field inside a charged hollow conducting sphere is zero.
>> d
R sahi: andar E = 0. A galat: E = 0 ka matlab V **constant** ($kQ/R$), zero nahi.

=== L3 ar | Energy and dielectric
**Assertion (A):** When a dielectric slab is inserted between the plates of an isolated charged capacitor, the energy stored in it decreases.
**Reason (R):** The capacitance increases while the charge remains constant.
>> a
$U = Q^2/2C$; Q fixed, C badha, to U ghata. R sahi explanation hai.

=== L3 ar | Capacitor blocks DC
**Assertion (A):** In steady state, a capacitor does not allow direct current to flow through it.
**Reason (R):** The energy stored in a capacitor is $\frac12CV^2$.
>> b
Dono sahi, par R explanation nahi. Asli reason: plates ke beech insulator hai; charge hone ke baad current band.

=== L3 ar | Uniform field equipotentials
**Assertion (A):** The equipotential surfaces of a uniform electric field are planes perpendicular to the field.
**Reason (R):** Equipotential surfaces are always parallel to electric field lines.
>> c
A sahi. R galat: equipotentials field ke **perpendicular** hote hain, parallel nahi.

=== L3 mcq | Graph
For a charged conducting sphere of radius $R$, which correctly describes the potential $V$ versus distance $r$ from the centre?
(a) Constant for $r\le R$, then decreasing as $1/r$
(b) Zero for $r<R$, then decreasing as $1/r$
(c) Increasing linearly up to $R$, then decreasing as $1/r^2$
(d) Decreasing as $1/r$ everywhere
>> a
Andar E = 0, to V constant ($kQ/R$). Bahar $kQ/r$. Option (b) field ka graph se confuse karta hai.

=== L3 mcq | Dielectric, battery on
A capacitor remains connected to a battery while a dielectric slab of constant $K$ is inserted to fill the gap. The charge on the capacitor:
(a) increases $K$ times
(b) decreases $K$ times
(c) remains the same
(d) becomes zero
>> a
V fixed (battery), C $K$ guna, to $Q = CV$ bhi $K$ guna.

=== L3 mcq | Equipotential properties
Which statement about equipotential surfaces is NOT true?
(a) They are closer together where the field is stronger.
(b) Two of them can intersect at a point.
(c) The field is perpendicular to them.
(d) No work is done in moving a charge along one.
>> b
Intersect karti to us point ke do potentials hote. Baaki sab sahi properties hain.

=== L3 case 4 | Case: defibrillator
A defibrillator stores energy in a capacitor and delivers it to a patient's heart in a few milliseconds. In one model, a $100\,\mu F$ capacitor is charged to 2000 V.
(i) How much energy is stored?
(ii) What charge is stored on the plates?
(iii) If a dielectric of $K = 2$ filled the gap (same plates, charging to the same voltage), what would happen to the stored energy?
(iv) Why is a capacitor used instead of drawing energy directly from the battery?
>> (i) 200 J (ii) 0.2 C (iii) doubles (iv) fast release
(i) $U = \dfrac12CV^2 = \dfrac12\times100\times10^{-6}\times(2000)^2 = 200$ J
(ii) $Q = CV = 100\times10^{-6}\times2000 = 0.2$ C
(iii) Same V pe C double, to $U = \frac12CV^2$ bhi **double** (400 J).
(iv) Battery energy dheere deti hai (internal resistance, chemical reaction). Capacitor jama ki hui energy bahut kam time me (milliseconds) ek saath de sakta hai, jo heart ko shock dene ke liye chahiye.

=== L3 case 4 | Case: equipotential map
A student plots equipotential surfaces in a region and finds parallel planes at 30 V, 20 V and 10 V, each 5 cm from the next.
(i) What is the magnitude of the electric field?
(ii) In which direction does it point?
(iii) How much work does the field do on a $2\,\mu C$ charge moved from the 30 V surface to the 10 V surface?
(iv) How much work is needed to move the charge along the 20 V surface by 10 cm?
>> (i) 200 V/m (ii) from 30 V towards 10 V (iii) $4\times10^{-5}$ J (iv) zero
(i) $E = \Delta V/\Delta l = 10/0.05 = 200$ V/m (uniform).
(ii) Ghatte potential ki direction: 30 V se 10 V ki taraf, surfaces ke perpendicular.
(iii) $W_{field} = q(V_A-V_B) = 2\times10^{-6}\times(30-10) = 4\times10^{-5}$ J.
(iv) Equipotential ke along: zero.

=== L3 sa 3 | Polarisation
What is meant by polarisation of a dielectric? Explain, with reason, why the electric field inside a dielectric placed in an external field is less than the external field.
>>
(1) Polarisation: external field me dielectric ke molecules me dipoles induce/align hona; dipole moment per unit volume ko polarisation $P$ kehte hain.
(1) Polarised dielectric ki dono surfaces pe bound (induced) charges aate hain: field ki taraf wali surface pe negative, doosri pe positive.
(1) Ye bound charges apna field external field ke **opposite** banate hain, to net field $E = E_0/K$ kam ho jaata hai.

=== L3 vsa 2 | Earthed conductor nearby
Why does the capacitance of an isolated charged conductor increase when an earthed conductor is brought near it?
>>
Earthed conductor pe opposite charge induce hota hai (1/2). Ye induced charge pehle conductor ka potential **ghata** deta hai (negative contribution) (1/2). Same Q pe V kam, to $C = Q/V$ badh jaata hai. Yahi capacitor ka basic idea hai (1).

=== L4 sa 3 | Assembly energy
Three charges of $1\,\mu C$ each are placed at the corners of an equilateral triangle of side 10 cm. How much work is required to assemble this configuration from infinity?
>> 0.27 J
Teen pairs, har ek ka $U = \dfrac{kq^2}{a} = \dfrac{9\times10^9\times10^{-12}}{0.1} = 0.09$ J.
Total $U = 3\times0.09 = 0.27$ J. Yahi assemble karne ka kaam hai.

=== L4 num 5 | System in external field
Two charges $7\,\mu C$ and $-2\,\mu C$ are placed at $(-9\text{ cm},0,0)$ and $(9\text{ cm},0,0)$. (a) Find the electrostatic potential energy of the system (no external field). (b) Now the system is placed in an external field whose potential is $V = A/r$ with $A = 9\times10^5$ V m, $r$ measured from the origin. Find the total potential energy.
>> (a) $-0.7$ J; (b) 49.3 J
(a) $U_{12} = \dfrac{9\times10^9\times7\times10^{-6}\times(-2)\times10^{-6}}{0.18} = -0.7$ J
(b) Dono charges origin se 0.09 m. External potential $V = \dfrac{9\times10^5}{0.09} = 10^7$ V.
$q_1V = 7\times10^{-6}\times10^7 = 70$ J, $q_2V = -2\times10^{-6}\times10^7 = -20$ J.
Total $U = 70-20-0.7 = 49.3$ J.

=== L4 mcq | Partial slab
A parallel plate capacitor has plate separation 6 mm. A dielectric slab of thickness 3 mm and $K = 3$ is placed between the plates. The ratio of new to old capacitance is:
(a) 3
(b) 1.5
(c) 2
(d) 0.75
>> b
$C = \dfrac{\varepsilon_0A}{d-t+t/K} = \dfrac{\varepsilon_0A}{6-3+1} = \dfrac{\varepsilon_0A}{4}$ (mm me). $C_0 = \dfrac{\varepsilon_0A}{6}$. Ratio $= 6/4 = 1.5$.

=== L4 mcq | Network
Two $2\,\mu F$ capacitors are connected in series, and this combination is connected in parallel with a $1\,\mu F$ capacitor. The equivalent capacitance is:
(a) $5\,\mu F$
(b) $1\,\mu F$
(c) $2\,\mu F$
(d) $0.5\,\mu F$
>> c
Series: $\dfrac{2\times2}{4} = 1\,\mu F$. Parallel with $1\,\mu F$: $2\,\mu F$.

=== L4 mcq | Energy density
The energy stored per unit volume in an electric field $E$ in vacuum is:
(a) $\varepsilon_0E^2$
(b) $\varepsilon_0E/2$
(c) $E^2/2\varepsilon_0$
(d) $\varepsilon_0E^2/2$
>> d
$u = \dfrac{U}{Ad} = \dfrac{\frac12CV^2}{Ad} = \dfrac12\dfrac{\varepsilon_0A}{d}\dfrac{E^2d^2}{Ad} = \dfrac12\varepsilon_0E^2$.

=== L4 vsa 2 | Rotating a dipole
A dipole of moment $2\times10^{-8}$ C m is aligned along a uniform field of $10^4$ N/C. Find the work done in rotating it to the antiparallel position.
>> $4\times10^{-4}$ J
$W = pE(\cos0^\circ-\cos180^\circ) = 2pE = 2\times2\times10^{-8}\times10^4 = 4\times10^{-4}$ J

=== L4 mcq | Earth as a capacitor
Treating the Earth as an isolated conducting sphere of radius $6.4\times10^6$ m, its capacitance is about:
(a) $711\,\mu F$
(b) $711$ F
(c) $7.1$ pF
(d) $0.71$ F
>> a
$C = 4\pi\varepsilon_0R = \dfrac{R}{9\times10^9} = \dfrac{6.4\times10^6}{9\times10^9} = 7.1\times10^{-4}$ F $\approx711\,\mu F$.

=== L4 ar | Pulling plates apart
**Assertion (A):** If the plate separation of an isolated charged parallel plate capacitor is doubled, the energy stored in it doubles.
**Reason (R):** Work has to be done against the attraction between the plates to pull them apart.
>> a
Q fixed, $C\to C/2$, $U = Q^2/2C$ double. Ye extra energy usi kaam se aati hai jo plates ko attraction ke against kheenchne me kiya. R sahi explanation.
`
});
}
