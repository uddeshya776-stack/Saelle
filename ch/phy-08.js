{
const F = PCM.F;
const figWave = (() => {
  let s = F.ar(30, 110, 430, 110, 'k') + F.t(434, 114, 'x (direction of travel)', 'sm', 'start');
  let e = '', b = '';
  for (let x = 40; x <= 400; x += 3) {
    const ph = (x - 40) / 180 * Math.PI, v = Math.sin(ph);
    e += (e ? ' L' : 'M') + x + ',' + (110 - 70 * v).toFixed(1);
    b += (b ? ' L' : 'M') + (x - 34 * v).toFixed(1) + ',' + (110 + 26 * v).toFixed(1);
  }
  s += F.p(e, 'a') + F.p(b, 'r');
  [85, 130, 175, 265, 310, 355].forEach(x => {
    const v = Math.sin((x - 40) / 180 * Math.PI);
    s += F.ln(x, 110, x, 110 - 70 * v, 'a') + F.ln(x, 110, x - 34 * v, 110 + 26 * v, 'r');
  });
  s += F.t(130, 28, 'E (y-direction)', 'ac') + F.t(60, 168, 'B (z-direction)', 'sm', 'start');
  s += F.t(230, 196, 'E ⊥ B ⊥ direction; E₀ = cB₀; dono same phase', 'sm');
  return F.svg(560, 204, s, 'Electromagnetic wave: E and B oscillate perpendicular to each other and to the direction of travel');
})();
const figSpec = (() => {
  const bands = [['Radio', '#7c8cf8'], ['Micro', '#5aa9e6'], ['IR', '#d9534f'], ['Vis', '#f0ad4e'], ['UV', '#8e44ad'], ['X-ray', '#5d6d7e'], ['γ', '#2c3e50']];
  let s = '', x = 20;
  const w = [90, 70, 70, 34, 62, 62, 52];
  bands.forEach(([n, c], i) => {
    s += '<rect x="' + x + '" y="40" width="' + w[i] + '" height="44" fill="' + c + '" opacity="0.85"/>';
    s += '<text x="' + (x + w[i] / 2) + '" y="67" class="qs" text-anchor="middle">' + n + '</text>';
    x += w[i];
  });
  s += F.ar(30, 110, 460, 110, 'k') + F.t(245, 128, 'frequency aur energy badhti hai →', 'sm');
  s += F.ar(460, 22, 30, 22, 'm') + F.t(245, 16, '← wavelength badhti hai', 'sm');
  s += F.t(20, 150, '> 0.1 m', 'sm', 'start') + F.t(175, 150, '1 mm', 'sm') + F.t(245, 150, '700 nm', 'sm') + F.t(279, 168, '400 nm', 'sm') + F.t(341, 150, '1 nm', 'sm') + F.t(410, 168, '10⁻³ nm', 'sm');
  return F.svg(480, 176, s, 'Electromagnetic spectrum from radio waves to gamma rays');
})();

PCM.add({
id: 'phy-08',
figs: { wave: figWave, spec: figSpec },
intro: R`
Light, radio, X-ray, microwave: sab ek hi cheez ke roop hain, **electromagnetic waves**. Ye chhota chapter hai (Unit V + VI ke 18 marks me se aam taur pe **2-3 marks**), aur zyada sawal 1-mark ke hote hain: displacement current, EM waves ke properties, aur spectrum ke uses.

## Board me kya aata hai
- Displacement current kya hai aur kyun chahiye.
- EM waves ke properties: transverse, $E_0 = cB_0$, $c = 1/\sqrt{\mu_0\varepsilon_0}$.
- Spectrum: order (wavelength/frequency), har wave kaise banti hai aur uske **uses**.

## Pehle se aana chahiye
- Chapter 4: Ampere's law $\oint\vec B\cdot d\vec l = \mu_0I$.
- Chapter 2: capacitor ke plates ke beech field $E = Q/\varepsilon_0A$.
- Waves: $c = \nu\lambda$.

*> Spectrum ka order aur uses rat lo: ye 1-mark ke pakke sawal hain. Lesson 4 ki table sabse important hai.
`,
les: [
{ id: 'intro', lv: 0, t: 'EM wave kya hai', md: R`
## Idea
- Chapter 6: **badalta magnetic field** electric field banata hai (Faraday).
- Maxwell ne bataya: **badalta electric field** bhi magnetic field banata hai.
- Dono ek doosre ko banate hue aage badhte hain: ye hai **electromagnetic wave**.

## Kaun banata hai
**Accelerated (oscillating) charge.** Ruka hua charge sirf electric field, constant velocity wala charge steady fields; par oscillate karta charge EM wave bhejta hai. Wave ki frequency = charge ke oscillation ki frequency.

## Khaas baat
- **Medium nahi chahiye**: vacuum me bhi chalti hain (Sun ki light space se aati hai).
- Vacuum me sab EM waves ki speed same: $c = 3\times10^8$ m/s.

?> Kya ek steady (constant) current wali wire EM waves bhejti hai? || Nahi. Charges constant velocity se chal rahe hain, accelerate nahi kar rahe. EM waves ke liye accelerated charges chahiye.
` },
{ id: 'displacement', lv: 1, t: 'Displacement current', md: R`
## Problem: Ampere's law me gadbad
Charging capacitor lo. Wire ke charon taraf ek chhota loop: Ampere's law se $\oint\vec B\cdot d\vec l = \mu_0I$.
Ab isi loop pe ek "pot" jaisi surface lo jo capacitor ki plates ke **beech** se guzarti hai: wahan koi current nahi bahta, to $\oint\vec B\cdot d\vec l = 0$. Same loop, do alag answers: **contradiction**.

## Maxwell ka hal
Plates ke beech **electric field badal raha** hai ($E = Q/\varepsilon_0A$, Q badh raha). Is badalte field ko bhi ek current maano:
$$I_d = \varepsilon_0\frac{d\Phi_E}{dt}$$
Ye **displacement current** hai. Isse:
$$\oint\vec B\cdot d\vec l = \mu_0\left(I_c + \varepsilon_0\frac{d\Phi_E}{dt}\right)$$
(**Ampere-Maxwell law**)

## Plates ke beech $I_d = I_c$ (proof, 2 marks)
$\Phi_E = EA = \dfrac{Q}{\varepsilon_0A}\cdot A = \dfrac{Q}{\varepsilon_0}$, to $I_d = \varepsilon_0\dfrac{d\Phi_E}{dt} = \dfrac{dQ}{dt} = I_c$.
Current wire me conduction current hai, gap me displacement current; dono barabar, to current "continuous" hai.

## Yaad rakho
- Displacement current **sirf tab** hota hai jab electric field (flux) **badal raha** ho. Steady DC me capacitor ke beech $I_d = 0$.
- Ye charges ka flow nahi hai, par magnetic field bilkul conduction current jaisa banata hai.

## Example (NCERT)
Circular plates, radius 12 cm, gap 5 cm, charging current 0.15 A constant.
- $C = \dfrac{\varepsilon_0\pi r^2}{d} = \dfrac{8.85\times10^{-12}\times\pi\times0.0144}{0.05} = 8.0\times10^{-12}$ F
- $\dfrac{dV}{dt} = \dfrac IC = \dfrac{0.15}{8\times10^{-12}} = 1.87\times10^{10}$ V/s
- Displacement current $= 0.15$ A (conduction current ke barabar). Kirchhoff ka junction rule plates pe bhi sahi rehta hai agar displacement current gine.

?> Plates ka area 0.01 m², field $10^{12}$ V m⁻¹ s⁻¹ ki rate se badh raha. $I_d$? || $I_d = \varepsilon_0A\dfrac{dE}{dt} = 8.85\times10^{-12}\times0.01\times10^{12} = 0.089$ A.
` },
{ id: 'properties', lv: 1, t: 'EM waves ke properties', md: R`
[[fig:wave|E aur B ek doosre ke perpendicular]]
## Properties (board ke liye list)
1. **Transverse:** $\vec E$, $\vec B$ aur direction of propagation teeno ek doosre ke **perpendicular**. Direction $= \vec E\times\vec B$ ki direction.
2. $\vec E$ aur $\vec B$ **same phase** me (saath max, saath zero).
3. $\dfrac{E_0}{B_0} = c$.
4. Vacuum me speed $c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}} = 3\times10^8$ m/s; medium me $v = \dfrac{1}{\sqrt{\mu\varepsilon}}$ (kam).
5. **Medium ki zaroorat nahi.**
6. **Energy aur momentum** le jaati hain: surface pe girne pe pressure (radiation pressure) dalti hain.
7. Electric aur magnetic energy density barabar: $\frac12\varepsilon_0E^2 = \dfrac{B^2}{2\mu_0}$ (average).
8. Medium badalne pe **frequency same**, speed aur wavelength badalte hain.

## Wave equation
z-direction me chalti wave, $\vec E$ x-direction me:
$$E_x = E_0\sin(kz - \omega t),\qquad B_y = B_0\sin(kz - \omega t)$$
$k = \dfrac{2\pi}{\lambda}$, $\omega = 2\pi\nu$, $c = \dfrac\omega k = \nu\lambda$.

## Examples (NCERT)
1. 25 MHz wave x-direction me, kisi point pe $\vec E = 6.3\,\hat j$ V/m. $B = E/c = 2.1\times10^{-8}$ T. Direction: $\vec E\times\vec B$ along $\hat i$, to $\vec B$ along $\hat k$ ($\hat j\times\hat k = \hat i$).
2. $B_0 = 510$ nT: $E_0 = cB_0 = 3\times10^8\times510\times10^{-9} = 153$ N/C.
3. $E_0 = 120$ N/C, $\nu = 50$ MHz: $B_0 = 4\times10^{-7}$ T, $\omega = 3.14\times10^8$ rad/s, $k = 1.05$ rad/m, $\lambda = 6$ m.

!> $E_0 = cB_0$ ka matlab ye nahi ki electric part "zyada strong" hai. Energy dono me barabar hoti hai; sirf units alag hain.

?> Wave $+z$ me chal rahi, $\vec E$ $+x$ me. $\vec B$ kis direction me? || $\hat i\times\vec B$ ko $\hat k$ dena chahiye: $\hat i\times\hat j = \hat k$, to $\vec B$ **$+y$**.
` },
{ id: 'spectrum', lv: 1, t: 'Electromagnetic spectrum aur uses', md: R`
[[fig:spec|Spectrum: radio se gamma tak]]
## Order yaad karne ka tareeka
Wavelength **badhte** order me: **G**amma, **X**-ray, **U**V, **V**isible, **I**R, **M**icro, **R**adio. ("**G**ood e**X**am **U**ltimately **V**ery **I**mportant **M**arks **R**ahenge.") Frequency aur energy iske ulte order me.

## Main table
| Wave | Wavelength | Kaise banti | Uses |
|---|---|---|---|
| Radio | > 0.1 m | Aerials me electrons ka accelerate hona | Radio (AM 530-1710 kHz, FM 88-108 MHz), TV, mobile |
| Microwave | 0.1 m - 1 mm | Klystron, magnetron | **Radar**, **microwave oven** (2.45 GHz), satellite communication |
| Infrared | 1 mm - 700 nm | Atoms/molecules ki vibration (garam cheezein) | **Remote control**, physiotherapy (heat), night vision, greenhouse effect (Earth ko garam rakhta) |
| Visible | 700 - 400 nm | Atoms me electrons ka energy level girna | Dekhna, photosynthesis |
| Ultraviolet | 400 nm - 1 nm | Atoms ke inner electrons, Sun, special lamps | **Sterilisation** (water purifier), **LASIK** eye surgery; **ozone layer** isko absorb karti hai |
| X-rays | 1 nm - $10^{-3}$ nm | Metal target pe tez electrons (X-ray tube) | **Haddi ki photo**, crystal structure, cancer treatment |
| Gamma | < $10^{-3}$ nm | Nuclear reactions, nucleus | **Cancer treatment** (radiotherapy), sterilising medical tools |

## Yaad rakhne layak facts
- Microwave oven: frequency paani ke molecules ki natural frequency se match karti hai, paani energy absorb karke garam hota hai. Isliye **porcelain/glass** bartan, metal nahi.
- UV zyada ho to skin cancer; welders goggles pehente hain.
- Ozone layer kam hui to UV zameen tak zyada aayega.
- Infrared "heat waves" bhi kehlate hain.

?> Wavelength 1 nm se kam aur $10^{-3}$ nm se zyada: kaunsi wave? || **X-rays**.
?> 3 GHz wave ki wavelength? Kaunsi? || $\lambda = c/\nu = 0.1$ m = 10 cm: **microwave**.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## Pattern 1: Equation se sab nikaalna (NCERT)
$\vec E = 3.1\cos\left[(1.8\text{ rad/m})y + (5.4\times10^8\text{ rad/s})t\right]\hat i$ N/C.
- Direction: $(ky + \omega t)$ me **plus** sign, to wave **$-y$** direction me.
- $\lambda = \dfrac{2\pi}{k} = \dfrac{2\pi}{1.8} = 3.49$ m; $\nu = \dfrac{\omega}{2\pi} = 86$ MHz (check: $\omega/k = 3\times10^8$ ✓).
- $B_0 = E_0/c = 1.03\times10^{-8}$ T. $\vec B$ direction: $\hat i\times\vec B$ ko $-\hat j$ dena chahiye, to $\vec B$ $\pm\hat k$ me (phase ke hisaab se).

## Pattern 2: Medium me
Frequency same, speed $v = c/n$, wavelength $\lambda/n$. Glass ($n = 1.5$) me 600 nm light ki wavelength 400 nm ho jaati hai, par **rang (frequency) wahi**.

## Pattern 3: Displacement current se B
Charging capacitor ke plates ke beech, axis se $r$ door (plate radius $R$ ke andar): $I_d$ ka sirf $\dfrac{r^2}{R^2}$ hissa loop ke andar. $B\cdot2\pi r = \mu_0I_d\dfrac{r^2}{R^2}$.

## Pattern 4: Pehchaan
| Clue | Wave |
|---|---|
| Haddi tooti hai, photo | X-ray |
| Radar, airport | Microwave |
| Ozone absorb karti, sunburn | UV |
| TV remote, night vision camera | IR |
| Nucleus se, sabse zyada penetrating | Gamma |
| FM radio 100 MHz | Radio |

!> "X-rays radio waves se tez chalti hain": galat. Vacuum me sab EM waves ki speed same ($c$). Farak sirf frequency/wavelength ka.
` }
],
fs: R`
## Displacement current
- $I_d = \varepsilon_0\dfrac{d\Phi_E}{dt}$; plates ke beech $I_d = I_c$
- Ampere-Maxwell: $\oint\vec B\cdot d\vec l = \mu_0(I_c + I_d)$

## EM wave
- $c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}} = 3\times10^8$ m/s; medium $v = \dfrac1{\sqrt{\mu\varepsilon}} = \dfrac cn$
- $E_0 = cB_0$; $\vec E\perp\vec B\perp$ direction; direction $= \vec E\times\vec B$
- $E = E_0\sin(kz - \omega t)$; $k = 2\pi/\lambda$, $\omega = 2\pi\nu$, $c = \nu\lambda = \omega/k$
- Energy density: $u_E = u_B$

## Spectrum (wavelength badhte order me)
- Gamma < $10^{-3}$ nm
- X-ray $10^{-3}$ - 1 nm
- UV 1 - 400 nm
- Visible 400 - 700 nm
- IR 700 nm - 1 mm
- Microwave 1 mm - 0.1 m
- Radio > 0.1 m

## Uses (ek line)
- Radio: communication; Microwave: radar, oven; IR: remote, heat therapy, greenhouse
- UV: sterilisation, LASIK; X-ray: medical imaging; Gamma: cancer treatment
`,
qs: R`
=== L1 mcq | Displacement current
The displacement current is given by:
(a) $\varepsilon_0\dfrac{d\Phi_E}{dt}$
(b) $\mu_0\dfrac{d\Phi_E}{dt}$
(c) $\varepsilon_0\dfrac{d\Phi_B}{dt}$
(d) $\dfrac{1}{\varepsilon_0}\dfrac{dQ}{dt}$
>> a
$I_d = \varepsilon_0\,d\Phi_E/dt$: electric flux ke badalne se.

=== L1 mcq | Nature of EM waves
Electromagnetic waves are:
(a) longitudinal
(b) transverse
(c) partly longitudinal and partly transverse
(d) stationary
>> b
$\vec E$ aur $\vec B$ dono direction of propagation ke perpendicular.

=== L1 mcq | Speed in vacuum
The speed of electromagnetic waves in vacuum is:
(a) $\sqrt{\mu_0\varepsilon_0}$
(b) $\mu_0\varepsilon_0$
(c) $\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}$
(d) $\sqrt{\mu_0/\varepsilon_0}$
>> c
$c = 1/\sqrt{\mu_0\varepsilon_0} = 3\times10^8$ m/s.

=== L1 mcq | Shortest wavelength
Which of the following has the shortest wavelength?
(a) X-rays
(b) ultraviolet rays
(c) microwaves
(d) gamma rays
>> d
Gamma rays: wavelength sabse kam, frequency sabse zyada.

=== L1 mcq | Radar
Radar systems used in aircraft navigation use:
(a) microwaves
(b) infrared
(c) ultraviolet
(d) X-rays
>> a
Radar ke liye microwaves (short wavelength, seedhi chalti, reflect hoti).

=== L1 mcq | Ozone absorbs
The ozone layer in the atmosphere absorbs most of the Sun's:
(a) infrared rays
(b) radio waves
(c) ultraviolet rays
(d) visible light
>> c
Ozone UV ko absorb karke humein bachati hai.

=== L1 mcq | Remote control
A TV remote control uses:
(a) infrared waves
(b) microwaves
(c) X-rays
(d) gamma rays
>> a
Remote IR LED se signal bhejta hai.

=== L1 mcq | Bone imaging
Which waves are used to take photographs of broken bones?
(a) gamma rays
(b) infrared
(c) ultraviolet
(d) X-rays
>> d
X-rays soft tissue se guzar jaati hain, haddi absorb karti hai.

=== L1 mcq | E0 by B0
For an electromagnetic wave in vacuum, the ratio $E_0/B_0$ equals:
(a) $c$
(b) $1/c$
(c) $c^2$
(d) 1
>> a
$E_0 = cB_0$.

=== L1 vsa 2 | Name the radiation
Name the electromagnetic radiation which (a) is used in LASIK eye surgery, (b) is produced when fast-moving electrons strike a metal target, (c) is used to keep plants warm in greenhouses, (d) is used in radar.
>> (a) UV (b) X-rays (c) infrared (d) microwaves
(a) Ultraviolet (½) (b) X-rays (½) (c) Infrared (½) (d) Microwaves (½)

=== L1 vsa 2 | Why displacement current
Why did Maxwell introduce the concept of displacement current?
>>
Charging capacitor ke liye Ampere's law do alag surfaces pe alag answer deta tha: wire se guzarne wali surface pe $\mu_0I$, aur plates ke beech wali surface pe zero (wahan conduction current nahi) (1).
Maxwell ne badalte electric flux ko current $I_d = \varepsilon_0\,d\Phi_E/dt$ maana, jisse Ampere's law har surface ke liye consistent ho gaya (1).

=== L1 vsa 2 | Order of frequency
Arrange the following in increasing order of frequency: microwaves, gamma rays, ultraviolet, radio waves, infrared. Which of them has the highest penetrating power?
>> radio < microwaves < infrared < ultraviolet < gamma; gamma rays
Radio waves < microwaves < infrared < ultraviolet < gamma rays (1½).
Sabse zyada penetrating: gamma rays (½).

=== L2 sa 3 | NCERT capacitor
A capacitor is made of two circular plates of radius 12 cm separated by 5.0 cm. It is being charged by a constant current of 0.15 A. (a) Find the capacitance and the rate of change of potential difference between the plates. (b) Find the displacement current across the plates. (c) Is Kirchhoff's junction rule valid at each plate?
>> (a) 8.0 pF, $1.87\times10^{10}$ V/s (b) 0.15 A (c) yes, if displacement current is included
(a) $C = \dfrac{\varepsilon_0\pi r^2}{d} = \dfrac{8.85\times10^{-12}\times\pi\times0.0144}{0.05} = 8.0\times10^{-12}$ F; $\dfrac{dV}{dt} = \dfrac IC = 1.87\times10^{10}$ V/s (1½).
(b) $I_d = \varepsilon_0\dfrac{d\Phi_E}{dt} = \dfrac{dQ}{dt} = 0.15$ A (1).
(c) Haan, agar plates ke beech displacement current ko current maana jaaye: jitna conduction current aata hai, utna displacement current aage jaata hai (½).

=== L2 vsa 2 | B from E
A plane EM wave of frequency 25 MHz travels in free space along the $x$-direction. At a point, $\vec E = 6.3\,\hat j$ V/m. Find $\vec B$ at that point.
>> $2.1\times10^{-8}$ T along $+z$
$B = \dfrac Ec = \dfrac{6.3}{3\times10^8} = 2.1\times10^{-8}$ T (1).
$\vec E\times\vec B$ propagation ($\hat i$) ki taraf hona chahiye: $\hat j\times\hat k = \hat i$, to $\vec B$ $+z$ direction me (1).

=== L2 vsa 2 | E0 from B0
The amplitude of the magnetic field of an EM wave in vacuum is 510 nT. Find the amplitude of its electric field.
>> 153 N/C
$E_0 = cB_0 = 3\times10^8\times510\times10^{-9} = 153$ N/C

=== L2 sa 3 | B0, omega, k, lambda
The electric field amplitude of an EM wave is 120 N/C and its frequency is 50 MHz. Find $B_0$, $\omega$, $k$ and $\lambda$.
>> $4\times10^{-7}$ T, $3.14\times10^8$ rad/s, 1.05 rad/m, 6 m
$B_0 = E_0/c = 120/(3\times10^8) = 4\times10^{-7}$ T = 400 nT
$\omega = 2\pi\nu = 2\pi\times5\times10^7 = 3.14\times10^8$ rad/s
$k = \omega/c = 1.05$ rad/m
$\lambda = c/\nu = 6$ m

=== L2 mcq | 3 GHz
An electromagnetic wave has a frequency of 3 GHz. Its wavelength and type are:
(a) 1 m, radio wave
(b) 10 cm, microwave
(c) 1 mm, infrared
(d) 100 nm, ultraviolet
>> b
$\lambda = \dfrac{3\times10^8}{3\times10^9} = 0.1$ m: microwave range (1 mm se 0.1 m).

=== L2 mcq | 1 nm wave
Radiation of wavelength 0.5 nm belongs to the:
(a) ultraviolet region
(b) visible region
(c) X-ray region
(d) microwave region
>> c
X-rays: $10^{-3}$ nm se 1 nm.

=== L2 vsa 2 | Properties
Write any four characteristics of electromagnetic waves.
>>
Koi chaar (½ each):
- Transverse: $\vec E$, $\vec B$ aur direction aapas me perpendicular.
- Vacuum me speed $c = 1/\sqrt{\mu_0\varepsilon_0}$; medium ki zaroorat nahi.
- $E_0/B_0 = c$; $\vec E$ aur $\vec B$ same phase me.
- Energy aur momentum le jaati hain (radiation pressure).
- Accelerated charges se banti hain.

=== L2 vsa 2 | Wave equation
Write the equations for the electric and magnetic fields of a plane EM wave travelling along the $+z$ direction with its electric field along the $x$-axis.
>>
$E_x = E_0\sin(kz - \omega t)$ (1)
$B_y = B_0\sin(kz - \omega t)$, jahan $B_0 = E_0/c$; $\vec B$ y-axis ke along taaki $\vec E\times\vec B$ $+z$ me ho (1).

=== L2 mcq | Displacement current numerical
The electric field between the plates of a capacitor (plate area 0.01 m²) changes at a rate of $10^{12}$ V m⁻¹ s⁻¹. The displacement current is about:
(a) 8.85 A
(b) 0.0885 A
(c) $8.85\times10^{-12}$ A
(d) zero
>> b
$I_d = \varepsilon_0A\dfrac{dE}{dt} = 8.85\times10^{-12}\times0.01\times10^{12} = 0.0885$ A.

=== L2 mcq | Entering glass
When light passes from air into glass, which of these remains unchanged?
(a) speed
(b) wavelength
(c) direction (for oblique incidence)
(d) frequency
>> d
Frequency source se tay hoti hai; speed aur wavelength dono $n$ guna kam hote hain.

=== L3 ar | No medium
**Assertion (A):** Electromagnetic waves can travel through vacuum.
**Reason (R):** They consist of changing electric and magnetic fields that sustain each other and do not need a material medium.
>> a
Badalta E, B banata hai aur badalta B, E: koi particle hilna zaroori nahi. R explanation.

=== L3 ar | Microwave oven
**Assertion (A):** Microwaves are used in microwave ovens to heat food.
**Reason (R):** Microwaves have the highest frequency in the electromagnetic spectrum.
>> c
A sahi. R galat: microwaves ki frequency UV, X-ray, gamma se kam hai. Heating isliye kyunki frequency paani ke molecules ki natural frequency se match karti hai.

=== L3 ar | X-ray speed
**Assertion (A):** In vacuum, X-rays travel faster than radio waves.
**Reason (R):** X-rays have a smaller wavelength than radio waves.
>> d
A galat: vacuum me sab EM waves ki speed $c$. R sahi.

=== L3 ar | Infrared roles
**Assertion (A):** Infrared radiation helps keep the Earth warm through the greenhouse effect.
**Reason (R):** Infrared radiation is used in the remote controls of TVs.
>> b
Dono sahi, par remote me use hona greenhouse effect ko explain nahi karta.

=== L3 mcq | Direction of travel
In an EM wave, at a point, $\vec E$ is along $+\hat j$ and $\vec B$ is along $+\hat k$. The wave travels along:
(a) $+\hat i$
(b) $-\hat i$
(c) $+\hat j$
(d) $-\hat k$
>> a
Direction $= \vec E\times\vec B = \hat j\times\hat k = \hat i$.

=== L3 mcq | Energy share
In a plane electromagnetic wave, the average energy density associated with the electric field is:
(a) twice that of the magnetic field
(b) half that of the magnetic field
(c) equal to that of the magnetic field
(d) zero
>> c
$\frac12\varepsilon_0E^2 = \dfrac{B^2}{2\mu_0}$ (kyunki $E = cB$, $c^2 = 1/\mu_0\varepsilon_0$).

=== L3 case 4 | Case: microwave oven
A microwave oven produces radiation of frequency 2.45 GHz. Food containing water gets heated quickly, but the porcelain plate stays relatively cool.
(i) Find the wavelength of this radiation.
(ii) Why does water absorb this radiation strongly?
(iii) Why are porcelain or glass dishes used instead of metal ones?
(iv) Is microwave radiation more or less energetic (per photon) than visible light?
>> (i) 12.2 cm (iv) less
(i) $\lambda = \dfrac{3\times10^8}{2.45\times10^9} = 0.122$ m = 12.2 cm
(ii) Frequency paani ke molecules ki rotation ki natural frequency ke paas hai; molecules energy absorb karke tez ghoomte aur garam hote hain.
(iii) Porcelain/glass ke molecules is frequency pe energy absorb nahi karte; metal microwaves ko reflect karta hai aur sparking ho sakti hai.
(iv) Kam: microwaves ki frequency visible se bahut kam, to energy per photon ($h\nu$) kam.

=== L3 case 4 | Case: ultraviolet
Ultraviolet radiation from the Sun has wavelengths from about 400 nm down to 1 nm. Most of it is absorbed high in the atmosphere. UV lamps are also used in water purifiers.
(i) Which layer of the atmosphere absorbs most of the Sun's UV?
(ii) Why is excessive UV exposure harmful?
(iii) Why is UV used in water purifiers?
(iv) Name one medical use of UV.
>>
(i) Ozone layer.
(ii) UV ki energy zyada hai: skin cancer, sunburn, aankhon ko nuksaan.
(iii) UV bacteria aur viruses ko maar deti hai (sterilisation).
(iv) LASIK eye surgery (ya medical tools ko sterilise karna).

=== L4 sa 3 | Wave from its equation
The electric field of an EM wave in vacuum is $\vec E = 3.1\cos\left[(1.8\text{ rad/m})y + (5.4\times10^8\text{ rad/s})t\right]\hat i$ N/C. Find (a) the direction of propagation, (b) the wavelength, (c) the frequency, (d) the amplitude of the magnetic field.
>> (a) $-y$ (b) 3.49 m (c) 86 MHz (d) $1.03\times10^{-8}$ T
(a) $(ky + \omega t)$: wave $-y$ direction me (½).
(b) $\lambda = 2\pi/k = 2\pi/1.8 = 3.49$ m (1).
(c) $\nu = \omega/2\pi = 5.4\times10^8/2\pi = 8.6\times10^7$ Hz (½).
(d) $B_0 = E_0/c = 3.1/(3\times10^8) = 1.03\times10^{-8}$ T (1).

=== L4 num 3 | Displacement current from dV/dt
A 2 µF capacitor is being charged so that the potential difference across it increases at $10^5$ V/s. Find (a) the conduction current in the leads, (b) the displacement current between the plates.
>> 0.2 A each
(a) $I_c = \dfrac{dQ}{dt} = C\dfrac{dV}{dt} = 2\times10^{-6}\times10^5 = 0.2$ A (1½).
(b) Plates ke beech $I_d = I_c = 0.2$ A (current continuous rehta hai) (1½).

=== L4 ar | I_d equals I_c
**Assertion (A):** Between the plates of a charging capacitor, the displacement current equals the conduction current in the connecting wires.
**Reason (R):** The flux of the field between the plates is $\Phi_E = Q/\varepsilon_0$, so $\varepsilon_0\,d\Phi_E/dt = dQ/dt$.
>> a
R exactly woh proof hai jo dikhata hai ki $I_d = dQ/dt = I_c$.

=== L4 mcq | Wavelength in glass
Light of wavelength 600 nm in air enters glass of refractive index 1.5. Its wavelength and frequency in glass are:
(a) 900 nm, same frequency
(b) 400 nm, frequency 1.5 times
(c) 600 nm, frequency 1/1.5 times
(d) 400 nm, same frequency
>> d
Frequency same; $\lambda' = \lambda/n = 400$ nm.
`
});
}
