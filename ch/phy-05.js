{
const F = PCM.F;
const figBar = (() => {
  let s = '';
  [[60, 10], [36, 52]].forEach(([h, k]) => {
    s += F.curve([270, 104], [330 + k, h], [110 - k, h], [170, 104], 'a', 0.5);
    s += F.curve([270, 116], [330 + k, 220 - h], [110 - k, 220 - h], [170, 116], 'a', 0.5);
  });
  s += F.ar(272, 110, 345, 110, 'a') + F.ar(95, 110, 166, 110, 'a');
  s += F.rect(170, 96, 50, 28, 'neg') + F.rect(220, 96, 50, 28, 'pos');
  s += '<text x="195" y="115" class="qs" text-anchor="middle">S</text><text x="245" y="115" class="qs" text-anchor="middle">N</text>';
  s += F.t(220, 214, 'bahar N se S, andar S se N: closed loops', 'sm');
  return F.svg(440, 222, s, 'Field lines of a bar magnet form closed loops');
})();
const figDip = (() => {
  let s = F.rect(150, 92, 60, 18, 'sh', 3) + F.ar(158, 101, 202, 101, 'a') + F.t(180, 128, 'm', 'ac');
  s += F.ln(210, 101, 330, 101, 'm d') + F.ln(180, 92, 180, 22, 'm d');
  s += F.dot(330, 101) + F.ar(330, 101, 390, 101, 'r') + F.t(330, 124, 'axial point') + F.t(362, 90, '2 units', 'sm');
  s += F.dot(180, 30) + F.ar(180, 30, 150, 30, 'r') + F.t(196, 34, 'equatorial point: 1 unit, m ke ulta', 'sm', 'start');
  s += F.t(270, 96, 'r', 'it') + F.t(170, 66, 'r', 'it', 'end');
  return F.svg(420, 140, s, 'Field of a short bar magnet: axial field twice the equatorial field at the same distance');
})();
const figMat = (() => {
  const bump = (cx, y0, dev) => {
    let d = '';
    for (let x = cx - 66; x <= cx + 60; x += 3) { const y = y0 + dev * Math.exp(-Math.pow((x - cx) / 24, 2)); d += (d ? ' L' : 'M') + x + ',' + y.toFixed(1); }
    return F.p(d, 'a') + F.head(cx + 66, y0, 0, 'af', 8);
  };
  let s = '';
  const panel = (cx, devs, label, cls) => {
    let o = F.c(cx, 85, 24, cls);
    [45, 65, 85, 105, 125].forEach((y, i) => { o += bump(cx, y, devs[i]); });
    const [l1, l2] = label.split(': ');
    return o + F.t(cx, 160, l1, 'sm') + F.t(cx, 176, l2, 'sm');
  };
  s += panel(75, [-8, -18, 0, 18, 8], '(a) diamagnetic: lines bahar', 'm');
  s += panel(225, [4, 5, 0, -5, -4], '(b) paramagnetic: thodi andar', 'sh');
  s += panel(375, [26, 14, 0, -14, -26], '(c) ferromagnetic: bahut andar', 'sh');
  return F.svg(450, 184, s, 'Field lines near diamagnetic, paramagnetic and ferromagnetic samples');
})();
const figChi = (() => {
  let s = F.ar(50, 110, 400, 110, 'k') + F.ar(50, 175, 50, 12, 'k') + F.t(404, 114, 'T', 'it', 'start') + F.t(42, 18, 'χ', 'it', 'end');
  let d = '';
  for (let x = 72; x <= 390; x += 4) { const y = 110 - 1700 / (x - 50); d += (d ? ' L' : 'M') + x + ',' + y.toFixed(1); }
  s += F.p(d, 'a') + F.t(150, 50, 'paramagnetic: χ ∝ 1/T (Curie law)', 'sm', 'start');
  s += F.ln(56, 140, 390, 140, 'b') + F.t(220, 160, 'diamagnetic: χ negative, T se lagbhag independent', 'sm');
  return F.svg(430, 182, s, 'Susceptibility versus temperature for paramagnetic and diamagnetic materials');
})();

PCM.add({
id: 'phy-05',
figs: { bar: figBar, dip: figDip, mat: figMat, chi: figChi },
intro: R`
Pichhle chapter me current ka magnetic field tha. Yahan **bar magnet** aur **materials** ki magnetic properties hain: koi material magnet ki taraf kyun kheenchta hai (iron), koi halka sa (aluminium), aur koi door bhaagta hai (bismuth, paani). Ye chhota chapter hai, aam taur pe **2-4 marks** (1-markers, A-R, ek 2-3 marker).

## Board me kya aata hai
- **Theory:** dia, para, ferro ka comparison (properties + examples), Curie's law, Curie temperature.
- **Concepts:** bar magnet equivalent solenoid jaisa, field lines closed loops, torque aur potential energy (qualitative).
- **Numericals (chhote):** magnetic moment, torque, axial/equatorial field, $H$, $M$, $\chi$, $\mu_r$.

## Pehle se aana chahiye
- Chapter 1: electric dipole ka field aur torque (yahan sab kuch uska "magnetic version" hai).
- Chapter 4: current loop = magnetic dipole, $\vec\tau = \vec m\times\vec B$, solenoid.

> Syllabus 2026-27: bar magnet wale results **qualitative** hain. Earth ka magnetism aur hysteresis syllabus me **nahi** hain.
`,
les: [
{ id: 'bar', lv: 0, t: 'Bar magnet aur field lines', md: R`
## Bar magnet
- Do poles: **North (N)** aur **South (S)**. Freely latkao to N pole geographic north ki taraf.
- Like poles repel, unlike attract.
- Magnet ko beech se todo: dono tukde **poore magnet** (N + S) ban jaate hain. **Akela N ya S pole (monopole) nahi milta.**

## Magnetic field lines
[[fig:bar|Bar magnet ke field lines]]
1. **Closed loops:** magnet ke bahar N se S, andar S se N.
2. Kisi point pe tangent = us point pe $\vec B$ ki direction.
3. Lines jitni ghani, field utna strong.
4. Do lines kabhi **cross nahi** karti (ek point pe do directions nahi ho sakti).

## Electric vs magnetic field lines
| Electric | Magnetic |
|---|---|
| + charge se shuru, − pe khatam | Closed loops, shuru-khatam nahi |
| Conductor ki surface ke perpendicular | Aisi koi shart nahi |
| Isolated charges hote hain | Monopoles nahi hote |

## Gauss's law for magnetism
Kisi bhi closed surface se **net magnetic flux zero**: $\oint\vec B\cdot d\vec A = 0$. Jitni lines andar, utni bahar. Reason: monopoles nahi hain.

?> Magnet ke andar field lines kis direction me? || S se N ki taraf (bahar N se S, taaki loop band ho).
` },
{ id: 'solenoid-eq', lv: 1, t: 'Bar magnet = solenoid (qualitative)', md: R`
## Idea
Solenoid ka har turn ek chhota current loop hai, yaani ek chhota **magnetic dipole** ($m = IA$). Saare turns ke dipoles ek hi direction me jud jaate hain.
- Solenoid ke field lines bilkul bar magnet jaise: ek end N, doosra S.
- Bar magnet ke andar bhi atoms ke electrons chhote current loops ki tarah hain; jab ye ek direction me align hon to material magnet ban jaata hai.

## Magnetic moment
- Solenoid: $m = NIA$, axis ke along (right-hand rule).
- Bar magnet: $\vec m$ magnet ke andar **S se N** ki taraf.
- Unit: A m² (ya J/T, kyunki $U = -mB$).

## Kaun sa end N hai?
Solenoid ke end ko saamne se dekho: current **anticlockwise** to woh end **N**, clockwise to **S**.

## Example (NCERT)
800 turns, area $2.5\times10^{-4}$ m², current 3 A: $m = NIA = 800\times3\times2.5\times10^{-4} = 0.6$ J/T, axis ke along.

!> Bar magnet ka "magnetic moment" vector S se N hai, par bahar field lines N se S. Dono baatein sahi hain; mix mat karna.

?> Solenoid me current double aur turns aadhe. Magnetic moment? || $m = NIA$: $\frac12\times2 = 1$, same rehta hai.
` },
{ id: 'dipole-field', lv: 1, t: 'Magnetic dipole ka field (results)', md: R`
## Electric dipole se analogy
Bahut door ke points pe chhote bar magnet ka field bilkul electric dipole jaisa formula deta hai, bas ye badlo:
| Electric | Magnetic |
|---|---|
| $\vec p$ | $\vec m$ |
| $\dfrac{1}{4\pi\varepsilon_0}$ | $\dfrac{\mu_0}{4\pi}$ |
| $\vec E$ | $\vec B$ |

## Results (qualitative, formula yaad rakho)
[[fig:dip|Axial aur equatorial points]]
- **Axial line** (magnet ki seedh me), distance $r$:
$$B_{axial} = \frac{\mu_0}{4\pi}\,\frac{2m}{r^3}\quad(\vec m\text{ ke along})$$
- **Equatorial line** (perpendicular bisector):
$$B_{eq} = \frac{\mu_0}{4\pi}\,\frac{m}{r^3}\quad(\vec m\text{ ke ulta})$$
- Same distance pe $B_{axial} = 2B_{eq}$. Dono $1/r^3$ se girte hain.

## Example (NCERT)
$m = 0.48$ J/T, $r = 10$ cm:
- Axial: $10^{-7}\times\dfrac{2\times0.48}{10^{-3}} = 9.6\times10^{-5}$ T (0.96 G), S se N direction me.
- Equatorial: $4.8\times10^{-5}$ T (0.48 G), N se S direction me.

?> Axial point pe 10 cm aur equatorial pe 20 cm. $B_{ax} : B_{eq}$? || $\dfrac{2/10^3}{1/20^3} = \dfrac{2\times8000}{1000} = 16$. Ratio **16 : 1**.
` },
{ id: 'torque', lv: 1, t: 'Uniform field me bar magnet: torque aur energy', md: R`
## Torque (qualitative)
Uniform field $\vec B$ me magnet pe **net force zero** (N aur S pe barabar, ulte force), par **torque** hota hai jo use field ke along ghumaata hai:
$$\vec\tau = \vec m\times\vec B,\qquad \tau = mB\sin\theta$$
Compass needle isi wajah se field ki direction me aa jaati hai.

## Potential energy
$$U = -\vec m\cdot\vec B = -mB\cos\theta$$
| $\theta$ | Torque | U | Equilibrium |
|---|---|---|---|
| $0^\circ$ | 0 | $-mB$ (minimum) | **Stable** |
| $90^\circ$ | $mB$ (max) | 0 | Nahi |
| $180^\circ$ | 0 | $+mB$ (maximum) | **Unstable** |

## Kaam
$\theta_1$ se $\theta_2$ tak ghumaane me external kaam: $W = mB(\cos\theta_1 - \cos\theta_2)$.

## Example (NCERT)
$m = 1.5$ J/T, $B = 0.22$ T, magnet field ke along hai.
- Normal (90°) tak ghumana: $W = mB(1 - 0) = 0.33$ J; wahan torque $= mB = 0.33$ N m.
- Ulta (180°): $W = mB(1-(-1)) = 0.66$ J; wahan torque $= 0$.

?> 30° pe 0.25 T field me torque $4.5\times10^{-2}$ N m. Magnetic moment? || $m = \dfrac{\tau}{B\sin30^\circ} = \dfrac{0.045}{0.125} = 0.36$ J/T.
` },
{ id: 'quantities', lv: 1, t: 'Magnetisation, H, susceptibility', md: R`
## Magnetisation $\vec M$
Material ke **per unit volume net magnetic moment**: $M = \dfrac{m_{net}}{V}$. Unit A/m.

## Magnetic intensity $\vec H$
Solenoid (n turns/m, current I) ke andar material rakho. Bahar ke current ka diya hua field $B_0 = \mu_0nI$. Isko $\mu_0$ se divide karo:
$$H = \frac{B_0}{\mu_0} = nI\quad(\text{A/m})$$
$H$ sirf **bahar ke current** pe depend karta hai, material pe nahi.

## Total field
$$\vec B = \mu_0(\vec H + \vec M)$$

## Susceptibility aur permeability
- Magnetic **susceptibility**: $\chi = \dfrac MH$ (dimensionless). Batata hai material kitna magnetise hota hai.
- $B = \mu_0(1+\chi)H = \mu_0\mu_rH = \mu H$
$$\mu_r = 1+\chi,\qquad \mu = \mu_0\mu_r$$

## Example (NCERT style)
Solenoid, $n = 1000$ m⁻¹, $I = 2$ A, core $\mu_r = 400$:
- $H = nI = 2000$ A/m
- $B = \mu_r\mu_0H = 400\times4\pi\times10^{-7}\times2000\approx1.0$ T
- $M = (\mu_r - 1)H = 399\times2000\approx8\times10^5$ A/m
- Magnetising current $I_m = (\mu_r - 1)I = 798$ A (itna current bina core ke chahiye hota extra field ke liye). NCERT $B$ ko 1.0 T round karke $\approx794$ A likhta hai.

?> $\chi = 599$. $\mu_r$ aur $\mu$? || $\mu_r = 600$, $\mu = 600\times4\pi\times10^{-7} = 7.5\times10^{-4}$ T m/A.
` },
{ id: 'classes', lv: 2, t: 'Dia, para aur ferro magnetic materials', md: R`
## Comparison table (board ka favourite)
| Property | Diamagnetic | Paramagnetic | Ferromagnetic |
|---|---|---|---|
| $\chi$ | Chhota **negative** ($-1\le\chi<0$) | Chhota **positive** ($0<\chi<\epsilon$) | Bahut bada positive ($\chi\gg1$) |
| $\mu_r$ | Thoda **kam** 1 se | Thoda **zyada** 1 se | Bahut zyada (hazaaron) |
| Non-uniform field me | Strong se **weak** field ki taraf (repel) | Weak se strong ki taraf (halka attract) | Strong attraction |
| Field lines | Andar kam (bahar dhakelta hai) | Andar thodi zyada | Andar bahut ghani |
| Rod uniform field me | Field ke **perpendicular** | Field ke **along** | Field ke along |
| Temperature | Lagbhag independent | $\chi\propto1/T$ | $T_c$ ke upar paramagnetic |
| Examples | Bi, Cu, Pb, Si, paani, NaCl, $\ce{N2}$ (STP) | Al, Na, Ca, $\ce{O2}$ (STP), $\ce{CuCl2}$ | Fe, Co, Ni, Gd |

[[fig:mat|Teeno ke paas field lines]]

## Atomic level pe kyun
- **Diamagnetic:** atoms ka net magnetic moment **zero** (electrons ke moments cancel). Field lagane pe electrons ki motion thodi badalti hai (Lenz jaisa) aur ek chhota moment **field ke ulta** induce hota hai. Isliye repel. Ye har material me hota hai, par jahan dusre effect hain wahan dab jaata hai.
- **Superconductors:** perfect diamagnet, $\chi = -1$, andar field **zero** (**Meissner effect**).
- **Paramagnetic:** har atom ka **permanent** magnetic moment, par thermal motion se random. Field lagao to thoda align hote hain, chhota $M$ field ke along.
- **Ferromagnetic:** atoms ke moments aapas me strongly interact karke chhote regions (**domains**, ~1 mm) me ek direction me align hote hain. Bina field domains random, net zero. Field lagao to favourable domains badhte aur ghoomte hain: **strong magnetisation**.

!> Paani diamagnetic hai, oxygen gas paramagnetic. Aluminium paramagnetic hai, copper diamagnetic. Examples mix mat karna.

?> Ek liquid U-tube me hai, ek limb strong magnet ke poles ke beech. Liquid us limb me upar chadha. Liquid kaisa hai? || **Paramagnetic** (strong field region ki taraf kheencha gaya). Diamagnetic hota to neeche jaata.
` },
{ id: 'temperature', lv: 2, t: 'Temperature ka asar: Curie law', md: R`
## Paramagnetic: Curie's law
Temperature badhao to thermal agitation dipoles ka alignment bigaadta hai:
$$M = C\,\frac{B_0}{T}\qquad\text{ya}\qquad \chi = C\,\frac{\mu_0}{T}$$
($C$ = Curie constant, $T$ kelvin me.) Seedhi baat: **$\chi\propto1/T$**.
[[fig:chi|Susceptibility vs temperature]]
- Bahut kam temperature aur bahut strong field pe saare dipoles align: **saturation**.

## Ferromagnetic: Curie temperature
Ek khaas temperature **$T_c$** (Curie temperature) ke upar ferromagnetic material **paramagnetic** ban jaata hai (domains toot jaate hain). $T_c$ ke upar:
$$\chi = \frac{C}{T - T_c}$$
| Material | $T_c$ (K) |
|---|---|
| Cobalt | 1394 |
| Iron | 1043 |
| Nickel | 631 |
| Gadolinium | 317 |

## Diamagnetic
Temperature ka lagbhag **koi asar nahi** (induced effect hai, alignment ka sawal nahi).

## Example
Paramagnetic salt ka $\chi$ 300 K pe $1.2\times10^{-5}$ hai. 200 K pe?
$\chi\propto\dfrac1T$: $\chi_2 = 1.2\times10^{-5}\times\dfrac{300}{200} = 1.8\times10^{-5}$.

?> 700 K pe iron aur nickel me se kaun ferromagnetic hai? || Iron ($T_c = 1043$ K, abhi neeche hai). Nickel ($T_c = 631$ K) 700 K pe paramagnetic ho chuka hai.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Curie law ratio (NCERT)
Paramagnetic sample: $2\times10^{24}$ dipoles, har ek $1.5\times10^{-23}$ J/T. 0.64 T aur 4.2 K pe 15% saturation. 0.98 T aur 2.8 K pe total moment?
- Full saturation moment $= 2\times10^{24}\times1.5\times10^{-23} = 30$ J/T; 15% $= 4.5$ J/T.
- Curie law: $M\propto B/T$. Naya $= 4.5\times\dfrac{0.98}{0.64}\times\dfrac{4.2}{2.8} = 10.3$ J/T.

## Pattern 2: Rod ka alignment
Uniform field me freely latki rod: **para/ferro field ke along**, **dia perpendicular** (dia apni lambai ko weak field me rakhna chahta hai).

## Pattern 3: Non-uniform field
Dia: strong se weak ki taraf. Para: weak se strong ki taraf. Magnet ke paas rakha dia sample door khiskega.

## Pattern 4: Kaam aur energy
$m = 2$ A m², $B = 0.5$ T: 60° se 90° tak ghumane ka kaam $= mB(\cos60^\circ - \cos90^\circ) = 1\times0.5 = 0.5$ J.

## Pattern 5: Soft vs hard ferromagnets (extra)
- **Soft** (soft iron): field hatao to magnetism chala jaata hai. Electromagnets, transformer cores me.
- **Hard** (alnico): magnetism rehta hai. Permanent magnets me.

!> "Ferromagnet hamesha ferromagnet rehta hai": galat. $T_c$ ke upar paramagnetic. "Diamagnetism sirf kuch materials me": galat. Har material me hota hai.
` }
],
fs: R`
## Bar magnet / dipole
- $\vec m$: magnet ke andar S se N; solenoid $m = NIA$; unit A m² = J/T
- Axial: $B = \dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3}$; equatorial: $\dfrac{\mu_0}{4\pi}\dfrac{m}{r^3}$ (ulta)
- Torque: $\vec\tau = \vec m\times\vec B$, $\tau = mB\sin\theta$
- $U = -mB\cos\theta$; kaam $W = mB(\cos\theta_1 - \cos\theta_2)$
- $\oint\vec B\cdot d\vec A = 0$ (no monopoles)

## Material quantities
- $M = m_{net}/V$ (A/m)
- $H = B_0/\mu_0 = nI$ (A/m)
- $B = \mu_0(H + M)$
- $\chi = M/H$; $\mu_r = 1 + \chi$; $\mu = \mu_0\mu_r$
- Magnetising current $I_m = (\mu_r - 1)I$

## Classes
- Dia: $\chi$ small negative, $\mu_r<1$, repel, T independent
- Para: $\chi$ small positive, $\mu_r>1$, weak attract, $\chi\propto1/T$
- Ferro: $\chi\gg1$, strong attract, domains, $T>T_c$ pe para
- Superconductor: $\chi = -1$ (Meissner)

## Temperature
- Curie law: $\chi = \dfrac{C\mu_0}{T}$, $M = \dfrac{CB_0}{T}$
- Curie-Weiss ($T>T_c$): $\chi = \dfrac{C}{T - T_c}$
`,
qs: R`
=== L1 mcq | Field lines
Magnetic field lines of a bar magnet:
(a) start at the north pole and end at the south pole
(b) form closed loops
(c) intersect each other at the neutral points
(d) are parallel everywhere
>> b
Bahar N se S, andar S se N: closed loops. Monopoles nahi hote, to lines kahin shuru/khatam nahi hoti.

=== L1 mcq | Diamagnetic example
Which of the following is diamagnetic?
(a) aluminium
(b) oxygen
(c) nickel
(d) bismuth
>> d
Bismuth diamagnetic hai. Aluminium aur oxygen paramagnetic, nickel ferromagnetic.

=== L1 mcq | Unit of magnetic moment
The SI unit of magnetic dipole moment is:
(a) A m²
(b) A/m
(c) T m
(d) Wb/m²
>> a
$m = IA$: A m² (J/T bhi). A/m magnetisation ka unit hai, Wb/m² field ka.

=== L1 mcq | mu_r of diamagnetic
The relative permeability of a diamagnetic substance is:
(a) slightly greater than 1
(b) slightly less than 1
(c) much greater than 1
(d) exactly zero
>> b
$\mu_r = 1 + \chi$ aur $\chi$ chhota negative, to $\mu_r$ 1 se thoda kam.

=== L1 mcq | chi of paramagnetic
The magnetic susceptibility of a paramagnetic substance is:
(a) large and positive
(b) small and negative
(c) small and positive
(d) zero
>> c
Paramagnetic: chhota positive $\chi$ (jaise $10^{-5}$). Bada positive ferro ka, negative dia ka.

=== L1 mcq | Above Curie temperature
Above its Curie temperature, a ferromagnetic material becomes:
(a) diamagnetic
(b) more strongly ferromagnetic
(c) superconducting
(d) paramagnetic
>> d
$T_c$ ke upar domains toot jaate hain, material paramagnetic ho jaata hai: $\chi = C/(T - T_c)$.

=== L1 mcq | Direction of m
The magnetic dipole moment of a bar magnet is directed:
(a) from its south pole to its north pole (inside the magnet)
(b) from its north pole to its south pole
(c) perpendicular to its length
(d) along any direction, depending on the field
>> a
$\vec m$ magnet ke andar S se N, jaise solenoid me right-hand rule se.

=== L1 vsa 2 | Electric vs magnetic lines
Give two differences between electric field lines and magnetic field lines.
>>
Koi do (1 + 1):
- Electric lines positive charge se shuru aur negative pe khatam; magnetic lines closed loops.
- Electric lines conductor ki surface ke normal; magnetic lines pe aisi shart nahi.
- Electric lines ke liye isolated charges hain; magnetic ke liye monopoles nahi.

=== L1 vsa 2 | Curie's law
State Curie's law for paramagnetic materials. Draw the graph of susceptibility versus temperature.
>>
Paramagnetic material ki susceptibility absolute temperature ke **inversely proportional** hai: $\chi = \dfrac{C\mu_0}{T}$ (ya $M = C\dfrac{B_0}{T}$) (1).
Graph: $\chi$ vs $T$ ek hyperbola jaisa ghatta curve (1).

=== L1 vsa 2 | M, H, chi
Define magnetisation and magnetic intensity. Show that $\mu_r = 1 + \chi$.
>>
Magnetisation $M$: per unit volume net magnetic moment. Magnetic intensity $H = B_0/\mu_0$ (bahar ke current se) (1).
$B = \mu_0(H + M) = \mu_0(1 + \chi)H$ (kyunki $M = \chi H$). $B = \mu_0\mu_rH$ se $\mu_r = 1 + \chi$ (1).

=== L2 sa 3 | Dia, para, ferro
Distinguish between diamagnetic, paramagnetic and ferromagnetic substances on the basis of (a) susceptibility, (b) behaviour in a non-uniform magnetic field, (c) effect of temperature. Give one example of each.
>>
(1) $\chi$: dia chhota negative; para chhota positive; ferro bahut bada positive.
(1) Non-uniform field: dia strong se weak region ki taraf (repel); para weak se strong ki taraf (weak attraction); ferro strongly attracted.
(½) Temperature: dia lagbhag independent; para $\chi\propto1/T$; ferro $T_c$ ke upar paramagnetic.
(½) Examples: Bi (dia), Al (para), Fe (ferro).

=== L2 vsa 2 | Work to rotate magnet
A bar magnet of magnetic moment 1.5 J/T lies aligned with a uniform field of 0.22 T. How much work is needed to turn it so that its moment is (i) normal to the field, (ii) opposite to the field? What is the torque in each final position?
>> (i) 0.33 J, 0.33 N m (ii) 0.66 J, zero
$W = mB(\cos\theta_1 - \cos\theta_2)$.
(i) $W = 1.5\times0.22\times(1 - 0) = 0.33$ J; torque $= mB\sin90^\circ = 0.33$ N m (1).
(ii) $W = 1.5\times0.22\times(1 + 1) = 0.66$ J; torque $= mB\sin180^\circ = 0$ (1).

=== L2 vsa 2 | Moment from torque
A short bar magnet placed with its axis at 30° to a uniform field of 0.25 T experiences a torque of $4.5\times10^{-2}$ N m. Find its magnetic moment.
>> 0.36 J/T
$\tau = mB\sin\theta\Rightarrow m = \dfrac{0.045}{0.25\times0.5} = 0.36$ J/T

=== L2 vsa 2 | Axial and equatorial field
A short bar magnet has magnetic moment 0.48 J/T. Find the magnitude and direction of the field at a distance of 10 cm from its centre (i) on its axis, (ii) on its equatorial line.
>> (i) $9.6\times10^{-5}$ T along S to N (ii) $4.8\times10^{-5}$ T along N to S
(i) $B = \dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3} = 10^{-7}\times\dfrac{0.96}{10^{-3}} = 9.6\times10^{-5}$ T, $\vec m$ ke along (S se N) (1).
(ii) $B = 10^{-7}\times\dfrac{0.48}{10^{-3}} = 4.8\times10^{-5}$ T, $\vec m$ ke ulta (N se S) (1).

=== L2 sa 3 | Solenoid as magnet
A closely wound solenoid of 800 turns and area of cross-section $2.5\times10^{-4}$ m² carries a current of 3.0 A. (a) In what sense does it act like a bar magnet? (b) Find its magnetic moment. (c) If it is free to turn and a uniform field of 0.25 T is applied, find the torque when its axis makes 30° with the field.
>> (b) 0.6 J/T (c) 0.075 N m
(a) Har turn ek chhota magnetic dipole; sab ek direction me add hote hain. Field lines bar magnet jaise, ek end N doosra S (1).
(b) $m = NIA = 800\times3\times2.5\times10^{-4} = 0.6$ J/T, axis ke along (1).
(c) $\tau = mB\sin\theta = 0.6\times0.25\times0.5 = 0.075$ N m (1).

=== L2 sa 3 | H, M, B
A solenoid with 1000 turns per metre carries a current of 2 A and has a core of relative permeability 400. Find (a) $H$, (b) $B$, (c) $M$, (d) the magnetising current $I_m$.
>> (a) 2000 A/m (b) about 1.0 T (c) about $8\times10^5$ A/m (d) about 798 A
(a) $H = nI = 1000\times2 = 2000$ A/m
(b) $B = \mu_r\mu_0H = 400\times4\pi\times10^{-7}\times2000\approx1.0$ T
(c) $M = (\mu_r - 1)H = 399\times2000\approx8.0\times10^5$ A/m
(d) $I_m = (\mu_r - 1)I = 399\times2 = 798$ A (NCERT $B = 1.0$ T round karke 794 A likhta hai; dono accept).

=== L2 mcq | PE antiparallel
The potential energy of a magnetic dipole $\vec m$ in a uniform field $\vec B$ when $\vec m$ is antiparallel to $\vec B$ is:
(a) $-mB$
(b) zero
(c) $+mB$
(d) $+2mB$
>> c
$U = -mB\cos180^\circ = +mB$: maximum, unstable equilibrium.

=== L2 mcq | Axial to equatorial
For a short bar magnet, the ratio of the magnetic field on its axis to that on its equatorial line at the same distance is:
(a) 1 : 2
(b) 2 : 1
(c) 1 : 1
(d) 4 : 1
>> b
$B_{ax} = \dfrac{\mu_0}{4\pi}\dfrac{2m}{r^3}$, $B_{eq} = \dfrac{\mu_0}{4\pi}\dfrac{m}{r^3}$: 2 : 1.

=== L2 mcq | Negative chi
A material has magnetic susceptibility $-2.6\times10^{-5}$. The material is:
(a) paramagnetic
(b) ferromagnetic
(c) diamagnetic
(d) non-magnetic ($\chi$ exactly zero)
>> c
Chhota negative $\chi$ diamagnetic ki pehchaan hai.

=== L2 mcq | Highest mu_r
Which of the following has the highest relative permeability?
(a) iron
(b) copper
(c) aluminium
(d) water
>> a
Iron ferromagnetic ($\mu_r$ hazaaron me). Copper aur paani dia ($\mu_r<1$), aluminium para ($\mu_r$ thoda $>1$).

=== L2 vsa 2 | Why dia is repelled
Explain why a diamagnetic substance moves from the stronger to the weaker part of a non-uniform magnetic field.
>>
Diamagnetic atoms ka net moment zero hota hai. Field lagane pe electrons ki orbital motion badalti hai aur ek chhota magnetic moment **field ke opposite** induce hota hai (1).
Opposite moment ki energy strong field me zyada hoti hai, isliye sample kam energy wale, yaani **weaker** field region ki taraf dhakela jaata hai (1).

=== L2 vsa 2 | Equivalent solenoid
Explain, qualitatively, why a bar magnet can be thought of as equivalent to a solenoid.
>>
Solenoid ka har turn ek current loop = chhota magnetic dipole; sab turns ke moments ek direction me jud ke ek bada moment $NIA$ dete hain (1).
Solenoid ke field lines bar magnet jaise: bahar ek end (N) se doosre (S) tak, andar S se N; dono ka door ka field $1/r^3$ wala dipole field (1).

=== L3 ar | Diamagnetic repulsion
**Assertion (A):** Diamagnetic materials are repelled by a strong magnet.
**Reason (R):** The magnetic moment induced in a diamagnetic material is opposite to the applied field.
>> a
Induced moment field ke ulta, to strong field region se dhakelte hain. R sahi explanation.

=== L3 ar | Ferromagnet at all temperatures
**Assertion (A):** A ferromagnetic material remains ferromagnetic at all temperatures.
**Reason (R):** Ferromagnetic materials contain magnetic domains.
>> d
A galat: Curie temperature ke upar paramagnetic ho jaata hai. R sahi.

=== L3 ar | Diamagnetism everywhere
**Assertion (A):** Diamagnetism is present in all materials.
**Reason (R):** Diamagnetism depends strongly on temperature.
>> c
A sahi (induced effect har material me hota hai, kabhi-kabhi para/ferro ke neeche dab jaata hai). R galat: diamagnetism lagbhag temperature independent hai.

=== L3 ar | Soft iron core
**Assertion (A):** Soft iron is used for the cores of electromagnets.
**Reason (R):** The Curie temperature of iron is about 1043 K.
>> b
Dono sahi. Par soft iron isliye use hota hai kyunki uska permeability bahut zyada hai aur current band karne pe magnetism turant chala jaata hai; Curie temperature iska reason nahi.

=== L3 ar | U-tube
**Assertion (A):** A paramagnetic liquid in a U-tube rises in the limb placed between the poles of a strong magnet.
**Reason (R):** Paramagnetic substances are attracted towards regions of stronger magnetic field.
>> a
Liquid strong field ki taraf kheencha jaata hai, isliye us limb me level badhta hai. R explanation hai.

=== L3 mcq | Bismuth rod
A small rod of bismuth is suspended freely between the poles of a strong electromagnet. It aligns itself:
(a) along the field
(b) perpendicular to the field
(c) at 45° to the field
(d) randomly
>> b
Bismuth diamagnetic: rod apne siron ko strong field se door rakhti hai, field ke **perpendicular** ruk jaati hai. Para/ferro rod field ke along hoti.

=== L3 mcq | Curie law numerical
The susceptibility of a paramagnetic salt is $1.2\times10^{-5}$ at 300 K. Its susceptibility at 200 K is:
(a) $0.8\times10^{-5}$
(b) $1.2\times10^{-5}$
(c) $1.8\times10^{-5}$
(d) $2.4\times10^{-5}$
>> c
$\chi\propto1/T$: $1.2\times10^{-5}\times\dfrac{300}{200} = 1.8\times10^{-5}$.

=== L3 case 4 | Case: levitating frog
In a famous experiment, a live frog was made to float in the air inside a very strong (about 16 T) non-uniform magnetic field. A frog is mostly water, and water has a susceptibility of about $-9\times10^{-6}$.
(i) Is water paramagnetic or diamagnetic? How do you know?
(ii) Explain why the frog is pushed upwards.
(iii) If the frog were replaced by a lump of aluminium of the same size, what would happen?
(iv) Would warming the frog slightly change this effect much? Why?
>> (i) diamagnetic (ii) repelled from strong field (iii) pulled towards stronger field (iv) no
(i) $\chi$ negative, to **diamagnetic**.
(ii) Diamagnetic material strong field region se weak ki taraf dhakela jaata hai. Field ka arrangement aisa ki ye force upar ki taraf, weight ko balance karta hai.
(iii) Aluminium paramagnetic: strong field region ki taraf kheencha jaata, float nahi karta.
(iv) Nahi. Diamagnetism lagbhag temperature independent hai.

=== L3 case 4 | Case: Curie point switch
Some rice cookers use a magnet attached to a special ferromagnetic material whose Curie temperature is just above 100 °C. While water is present, the temperature stays near 100 °C and the magnet holds the switch on. When the water is used up, the temperature rises and the switch turns off.
(i) What is the Curie temperature?
(ii) What happens to the material above this temperature?
(iii) Why does the temperature cross 100 °C only after the water is used up?
(iv) Iron has $T_c = 1043$ K and nickel 631 K. At 700 K, which of them is ferromagnetic?
>> (iv) iron
(i) Woh temperature jiske upar ferromagnetic material paramagnetic ban jaata hai.
(ii) Domains ka alignment toot jaata hai, material paramagnetic, magnet ki pakad chhoot jaati hai aur switch khul jaata hai.
(iii) Jab tak paani hai, extra heat paani ko ubaalne me jaati hai; temperature 100 °C pe ruka rehta hai.
(iv) Iron (700 K < 1043 K). Nickel 700 K pe paramagnetic ho chuka hai (> 631 K).

=== L3 sa 3 | Atomic explanation
Explain, on the basis of atomic magnetic moments, the behaviour of diamagnetic, paramagnetic and ferromagnetic materials in an external magnetic field.
>>
(1) Dia: atoms ka net moment zero; field se electron orbits badalti hain aur field ke **ulta** chhota moment induce hota hai: weak repulsion.
(1) Para: har atom ka permanent moment, thermal motion se random; field unhe thoda align karta hai: chhota $M$ field ke along, weak attraction; temperature badhne pe alignment kam.
(1) Ferro: atoms ke moments aapas me interact karke domains me align; field lagane pe favourable domains badhte/ghoomte hain: bahut strong magnetisation.

=== L4 num 3 | Curie law, NCERT
A paramagnetic sample has $2.0\times10^{24}$ atomic dipoles, each of moment $1.5\times10^{-23}$ J/T. In a field of 0.64 T at 4.2 K, the degree of saturation is 15%. Find the total dipole moment of the sample in a field of 0.98 T at 2.8 K. (Assume Curie's law.)
>> about 10.3 J/T
Saturation moment $= 2\times10^{24}\times1.5\times10^{-23} = 30$ J/T; 15% $= 4.5$ J/T (1).
Curie law: $M\propto\dfrac BT$ (1).
$M_2 = 4.5\times\dfrac{0.98}{0.64}\times\dfrac{4.2}{2.8} = 4.5\times1.53\times1.5\approx10.3$ J/T (1).

=== L4 mcq | Permeability from chi
A ferromagnetic material has susceptibility 599. Its permeability is about:
(a) $7.5\times10^{-7}$ T m/A
(b) 600 T m/A
(c) $4.8\times10^{-3}$ T m/A
(d) $7.5\times10^{-4}$ T m/A
>> d
$\mu_r = 1 + 599 = 600$; $\mu = 600\times4\pi\times10^{-7} = 7.5\times10^{-4}$ T m/A. (600 to $\mu_r$ hai, unitless; trap.)

=== L4 mcq | Work 60 to 90
A magnet of moment 2 A m² is rotated in a uniform field of 0.5 T from 60° to 90° with the field. The work done is:
(a) 1 J
(b) 0.5 J
(c) 0.87 J
(d) zero
>> b
$W = mB(\cos60^\circ - \cos90^\circ) = 2\times0.5\times0.5 = 0.5$ J.

=== L4 ar | Breaking a magnet
**Assertion (A):** When a bar magnet is cut into two pieces perpendicular to its length, each piece is a complete magnet with a north and a south pole.
**Reason (R):** Isolated magnetic monopoles do not exist.
>> a
Har tukda N + S wala magnet banta hai kyunki akela pole exist nahi karta. R explanation hai.

=== L4 vsa 2 | Different distances
For a short bar magnet, find the ratio of the field at a point 10 cm away on its axis to that at a point 20 cm away on its equatorial line.
>> 16 : 1
$\dfrac{B_{ax}}{B_{eq}} = \dfrac{2m/(0.1)^3}{m/(0.2)^3} = 2\times\dfrac{0.008}{0.001} = 16$ (2).
`
});
}
