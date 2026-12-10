{
const F = PCM.F;
/* ---------- local helpers ---------- */
const lensV = (x, y, h, w) => F.p('M' + x + ',' + (y - h) + ' Q' + (x + w) + ',' + y + ' ' + x + ',' + (y + h) + ' Q' + (x - w) + ',' + y + ' ' + x + ',' + (y - h) + ' Z', 'sh');
const ap = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)];
const arc = (cx, cy, r, a1, a2, cls) => { const p = ap(cx, cy, r, a1), q = ap(cx, cy, r, a2); return F.p('M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' A' + r + ',' + r + ' 0 ' + (Math.abs(a2 - a1) > 180 ? 1 : 0) + ',' + (a2 > a1 ? 1 : 0) + ' ' + q[0].toFixed(1) + ',' + q[1].toFixed(1), cls); };
const dim = (x1, x2, y, label, ly) => F.ln(x1, y, x2, y, 'm') + F.ln(x1, y - 6, x1, y + 6, 'm') + F.ln(x2, y - 6, x2, y + 6, 'm') + F.t((x1 + x2) / 2, ly || y + 16, label, 'sm');
/* ---------- figures ---------- */
const figFronts = (() => {
  const S = [60, 100];
  let s = '';
  [-40, -20, 0, 20, 40].forEach(a => { const e = ap(S[0], S[1], 100, a); s += F.ar(S[0], S[1], e[0], e[1], 'm'); });
  [30, 55, 80].forEach(r => { s += arc(S[0], S[1], r, -55, 55, 'a'); });
  s += F.c(S[0], S[1], 4.5, 'kf') + F.t(S[0] - 8, S[1] + 5, 'S', '', 'end');
  s += F.t(100, 194, '(a) point source: spherical', 'sm');
  [250, 290, 330, 370].forEach(x => { s += F.ln(x, 32, x, 168, 'a'); });
  [50, 100, 150].forEach(y => { s += F.ar(222, y, 420, y, 'm'); });
  s += F.t(310, 22, 'wavefronts', 'sm') + F.t(424, 104, 'ray', 'sm', 'start');
  s += F.t(320, 194, '(b) door ka source: plane', 'sm');
  return F.svg(450, 202, s, 'Wavefronts: spherical wavefronts around a point source with rays going outward, and plane wavefronts with parallel rays perpendicular to them');
})();
const figHuygens = (() => {
  let s = F.ln(80, 80, 80, 200, 'a') + F.ln(125, 80, 125, 200, 'a thick');
  [80, 110, 140, 170, 200].forEach(y => { s += arc(80, y, 45, -90, 90, 'm') + F.dot(80, y, 'af'); });
  s += F.t(80, 24, 't = 0', 'sm') + F.t(128, 24, 't = τ', 'sm', 'start');
  s += dim(80, 125, 262, 'vτ', 280) + F.t(102, 300, '(a) plane wavefront', 'sm');
  const S = [290, 160];
  s += arc(S[0], S[1], 40, -60, 60, 'a') + arc(S[0], S[1], 75, -60, 60, 'a thick');
  [-45, -15, 15, 45].forEach(a => { const p = ap(S[0], S[1], 40, a); s += arc(p[0], p[1], 35, a - 90, a + 90, 'm') + F.dot(p[0], p[1], 'af'); });
  s += F.c(S[0], S[1], 4.5, 'kf') + F.t(S[0] - 8, S[1] + 5, 'S', '', 'end');
  s += F.t(320, 300, '(b) spherical wavefront', 'sm');
  return F.svg(420, 308, s, 'Huygens construction: secondary wavelets from points on a wavefront, and the new wavefront as their forward envelope, for plane and spherical waves');
})();
const figRefl = (() => {
  let s = F.ln(20, 170, 400, 170, 'k thick');
  for (let x = 30; x <= 392; x += 16) s += F.ln(x, 172, x - 8, 182, 'm');
  s += F.ln(110, 120, 110, 170, 'm d') + F.ln(290, 120, 290, 170, 'm d');
  s += arc(110, 170, 147.4, -60, -10, 'm d') + F.ln(110, 170, 230.8, 85.5, 'm d');
  s += F.ln(36.3, 118.4, 110, 170, 'k') + F.head(73.2, 144.2, 35, 'kf');
  s += F.ln(128.2, 56.8, 290, 170, 'k') + F.head(229.6, 127.8, 35, 'kf');
  s += F.ar(290, 170, 355.5, 124.1, 'k');
  s += F.ln(110, 170, 169.2, 85.5, 'a') + F.ln(290, 170, 230.8, 85.5, 'a');
  s += F.t(110, 198, 'A') + F.t(290, 198, 'C') + F.t(172, 104, 'B') + F.t(238, 78, 'E', '', 'start');
  s += F.t(142, 160, 'i', 'it') + F.t(258, 160, 'r', 'it');
  s += F.t(126, 112, 'incident wavefront', 'sm', 'end') + F.t(262, 112, 'reflected wavefront', 'sm', 'start');
  return F.svg(420, 206, s, 'Reflection of a plane wavefront at a mirror using Huygens construction: AB incident wavefront, wavelet of radius AE from A, CE reflected wavefront');
})();
const figRefr = (() => {
  let s = F.ln(20, 150, 410, 150, 'k thick');
  s += F.ln(120, 110, 120, 185, 'm d') + F.ln(300, 110, 300, 200, 'm d');
  s += arc(120, 150, 91.9, 0, 180, 'm d') + F.ln(120, 150, 166.9, 229, 'm d');
  s += F.ln(43.4, 85.7, 120, 150, 'k') + F.head(81.7, 117.8, 40, 'kf');
  s += F.ln(148.4, 22.8, 300, 150, 'k') + F.head(247.2, 105.7, 40, 'kf');
  s += F.ar(300, 150, 335.7, 210.2, 'k');
  s += F.ln(120, 150, 194.4, 61.4, 'a') + F.ln(300, 150, 166.9, 229, 'a');
  s += F.t(112, 166, 'A', '', 'end') + F.t(306, 142, 'C', '', 'start') + F.t(200, 58, 'B', '', 'start') + F.t(176, 246, 'E', '', 'start');
  s += F.t(152, 140, 'i', 'it') + F.t(262, 166, 'r', 'it');
  s += F.t(256, 100, 'BC = v₁τ', 'sm', 'start') + F.t(136, 200, 'AE = v₂τ', 'sm', 'end');
  s += F.t(410, 40, 'medium 1 (speed v₁)', 'sm', 'end') + F.t(410, 232, 'medium 2 (v₂ < v₁)', 'sm', 'end');
  return F.svg(420, 252, s, 'Refraction of a plane wavefront using Huygens construction: in the time light goes from B to C, the wavelet from A grows to radius AE in the slower medium, and CE is the refracted wavefront');
})();
const figShapes = (() => {
  let s = F.p('M70,30 L103,130 L37,130 Z', 'sh');
  s += F.ln(10, 50, 10, 120, 'a') + F.ln(22, 50, 22, 120, 'a');
  s += F.ln(112, 120, 130, 62, 'a') + F.ln(123.4, 123.8, 141.4, 65.8, 'a') + F.ar(137, 100, 157, 106.2, 'm');
  s += F.t(72, 158, '(a) prism', 'sm');
  s += lensV(225, 85, 55, 12) + F.ln(180, 40, 180, 130, 'a') + F.ln(193, 40, 193, 130, 'a');
  s += arc(280, 85, 38, 220, 140, 'a') + arc(280, 85, 24, 220, 140, 'a') + F.dot(280, 85) + F.t(286, 78, 'F', 'sm', 'start');
  s += F.t(235, 158, '(b) convex lens', 'sm');
  s += arc(360, 85, 80, -35, 35, 'k thick') + F.ln(325, 45, 325, 125, 'a') + F.ln(338, 45, 338, 125, 'a');
  s += arc(400, 85, 26, -45, 45, 'a') + arc(400, 85, 13, -45, 45, 'a') + F.dot(400, 85) + F.t(396, 104, 'F', 'sm', 'end');
  s += F.ar(312, 142, 342, 142, 'm') + F.ar(422, 142, 392, 142, 'm');
  s += F.t(382, 160, '(c) concave mirror', 'sm');
  return F.svg(450, 168, s, 'Shapes of wavefronts: a plane wavefront becomes tilted after a thin prism, and converging spherical after a convex lens or a concave mirror');
})();
const figYDSE = (() => {
  let s = F.ln(110, 20, 110, 90, 'k thick') + F.ln(110, 100, 110, 140, 'k thick') + F.ln(110, 150, 110, 220, 'k thick');
  s += F.ln(370, 20, 370, 220, 'k thick') + F.t(370, 14, 'screen', 'sm');
  for (let k = -4; k <= 4; k++) s += F.rect(376, 115 + 25 * k, 12, 10, 'af', 2);
  s += F.ln(30, 120, 110, 95, 'm') + F.ln(30, 120, 110, 145, 'm') + F.c(30, 120, 4.5, 'kf') + F.t(30, 108, 'S');
  s += F.ln(110, 120, 370, 120, 'm d') + arc(110, 120, 80, -10.9, 0, 'k') + F.t(194, 116, 'θ', 'it', 'start');
  s += F.ln(110, 95, 370, 70, 'a') + F.ln(110, 145, 370, 70, 'a') + F.ln(110, 95, 122.9, 141.4, 'm d');
  s += F.t(128, 166, 'S₂N = d sin θ', 'sm', 'start');
  s += F.dot(370, 70) + F.dot(370, 120) + F.t(362, 64, 'P', '', 'end') + F.t(362, 138, 'O', '', 'end');
  s += F.t(104, 88, 'S₁', 'sm', 'end') + F.t(104, 160, 'S₂', 'sm', 'end');
  s += F.ln(92, 95, 92, 145, 'm') + F.ln(87, 95, 97, 95, 'm') + F.ln(87, 145, 97, 145, 'm') + F.t(84, 125, 'd', 'it', 'end');
  s += F.ln(404, 70, 404, 120, 'm') + F.ln(399, 70, 409, 70, 'm') + F.ln(399, 120, 409, 120, 'm') + F.t(412, 99, 'y', 'it', 'start');
  s += dim(110, 370, 238, 'D', 256);
  return F.svg(430, 262, s, 'Young double slit experiment: source S, slits S1 and S2 a distance d apart, screen at distance D with bright fringes, and point P at height y where the path difference is d sin theta');
})();
const figYInt = (() => {
  const X = x => 225 + x * 70, cos2 = x => Math.cos(Math.PI * x) ** 2;
  let s = F.ln(40, 50, 420, 50, 'm d') + F.t(36, 54, '4I₀', 'sm', 'end');
  let d = '';
  for (let x = -2.75; x <= 2.751; x += 0.025) d += (d ? ' L' : 'M') + X(x).toFixed(1) + ',' + (160 - 110 * cos2(x)).toFixed(1);
  s += F.p(d, 'a') + F.ar(30, 160, 430, 160, 'k');
  [[-2, '−2β'], [-1, '−β'], [0, '0'], [1, 'β'], [2, '2β']].forEach(([x, l]) => { s += F.ln(X(x), 156, X(x), 164, 'k') + F.t(X(x), 176, l, 'sm'); });
  for (let x = -2.75; x < 2.75; x += 0.05) s += '<rect x="' + X(x).toFixed(1) + '" y="184" width="3.8" height="18" class="af" fill-opacity="' + cos2(x + 0.025).toFixed(2) + '"/>';
  s += dim(225, 295, 30, 'β', 24);
  return F.svg(450, 208, s, 'Interference intensity in Young experiment: equal cos squared peaks of height 4 I0 separated by the fringe width beta, with the fringe pattern shown below');
})();
const figSingle = (() => {
  const X = u => 225 + u * 55, I = u => { if (Math.abs(u) < 1e-6) return 1; const v = Math.PI * u; return (Math.sin(v) / v) ** 2; };
  let d = '';
  for (let u = -3.5; u <= 3.501; u += 0.02) d += (d ? ' L' : 'M') + X(u).toFixed(1) + ',' + (170 - 140 * Math.pow(I(u), 0.6)).toFixed(1);
  let s = F.p(d, 'a') + F.ar(20, 170, 432, 170, 'k') + F.t(436, 174, 'sin θ', 'sm', 'start');
  [[-3, '−3λ/a'], [-2, '−2λ/a'], [-1, '−λ/a'], [1, 'λ/a'], [2, '2λ/a'], [3, '3λ/a']].forEach(([u, l]) => { s += F.ln(X(u), 166, X(u), 174, 'k') + F.t(X(u), 188, l, 'sm'); });
  s += F.t(X(0), 188, '0', 'sm');
  s += dim(X(-1), X(1), 202, 'central maximum: 2λ/a', 220);
  s += F.ln(318, 126, 306, 144, 'm') + F.t(320, 120, 'secondary maxima (kam tez)', 'sm', 'start');
  return F.svg(470, 226, s, 'Single slit diffraction intensity: a broad central maximum between minus and plus lambda over a, and much weaker secondary maxima');
})();

PCM.add({
id: 'phy-10',
figs: { fronts: figFronts, huygens: figHuygens, refl: figRefl, refr: figRefr, shapes: figShapes, ydse: figYDSE, yint: figYInt, single: figSingle },
intro: R`
Wave Optics chhota par **scoring** chapter hai. Unit V + VI (EM waves + Optics) ke 18 marks me se aam taur pe **5-7 marks** isse aate hain. Derivation sirf do hain (Huygens se reflection aur refraction), baaki formula aur concept.

## Board me kya aata hai
- **Huygens principle + Snell's law ka proof (3 marks):** lagbhag har saal.
- **YDSE:** fringe width $\beta = \lambda D/d$, fringes kaise badalte hain (D, d, λ, paani, white light), numericals.
- **Coherent sources, sustained interference ki conditions (2 marks).**
- **Intensity:** $I = 4I_0\cos^2(\phi/2)$, $I_{max}/I_{min}$ ratio.
- **Single slit diffraction (qualitative):** central maximum ki width $2\lambda D/a$, interference vs diffraction.
- **Wavefront ke shapes:** prism, lens, mirror se nikalne ke baad.

## Is saal syllabus me nahi
Polarisation (Malus, Brewster), resolving power, aur YDSE fringe width ka derivation (sirf final formula chahiye). NCERT me Doppler effect ka chhota hissa hai, par syllabus ki list me nahi.

## Pehle se aana chahiye
- Ray optics: Snell's law, $n = c/v$.
- Wave basics: $v = \nu\lambda$, phase.
- Trigonometry: $\cos A + \cos B = 2\cos\frac{A+B}2\cos\frac{A-B}2$.

*> Is chapter ke numericals me units sabse bada jaal hain: nm ko $\times10^{-9}$, mm ko $\times10^{-3}$ karke hi formula me daalo.
`,
les: [
{ id: 'basics', lv: 0, t: 'Light ek wave hai: bilkul zero se', md: R`
## Particle ya wave?
Newton ne socha light chhote kanon (corpuscles) ki bani hai. Huygens (1678) ne kaha light ek **wave** hai. 1801 me Thomas Young ne do slits se **interference** dikha ke wave nature saabit kiya. (Dual Nature chapter me dekhoge ki light kabhi photon ki tarah bhi behave karti hai.)

## Wave ke basic shabd
- **Wavelength** $\lambda$, **frequency** $\nu$, speed $v = \nu\lambda$. Vacuum me $c = 3\times10^8$ m/s.
- Visible light: $\lambda\approx400$ nm (violet) se 700 nm (red). 1 nm $= 10^{-9}$ m.
- **Phase:** wave apne cycle me kahan hai. Ek $\lambda$ aage badhna $= 2\pi$ phase.
- **Intensity $\propto$ amplitude²:** amplitude double to intensity 4 guna.

## Wavefront
Source se nikli wave me **same phase wale saare points** ko jodne wali surface ko **wavefront** kehte hain.
- **Point source:** spherical wavefront (gubbaare ki tarah phailta).
- **Line source** (patla lamba slit): cylindrical wavefront.
- **Bahut door ka source** (Sun, star): uske bade sphere ka chhota hissa lagbhag **plane** wavefront.

[[fig:fronts|Spherical aur plane wavefronts]]
=> Ray hamesha wavefront ke **perpendicular** hoti hai. Ray batati hai energy kis taraf ja rahi hai.

> Wavefront ek second me $v$ doori aage badhta hai. Do lagatar wavefronts (jaise do crests) ke beech ki doori $\lambda$.

?> Point source ko convex lens ke focus pe rakho. Lens se nikla wavefront kaisa hoga? || Plane wavefront: nikalti rays parallel hoti hain, aur parallel rays ke perpendicular surface plane hoti hai.
` },
{ id: 'huygens', lv: 1, t: 'Huygens principle aur reflection ka proof', md: R`
## Huygens principle
1. Wavefront ka **har point** ek naya source ban jaata hai jo **secondary wavelets** bhejta hai, wave ki hi speed se.
2. Time $\tau$ ke baad **naya wavefront** = in sab wavelets ko aage se chhoone wali surface (**forward envelope**).

[[fig:huygens|Huygens construction: wavelets ka envelope hi naya wavefront]]
> Peeche ki taraf jaane wali wave (backwave) nahi banti. Huygens ne maana ki wavelets ka amplitude peeche ki taraf zero hota hai; baad me poori wave theory ne ise sahi saabit kiya.

## Reflection ke laws ka proof (3 marks)
[[fig:refl|Plane wavefront ka plane mirror se reflection]]
Plane wavefront AB mirror pe angle $i$ se aata hai. (Wavefront aur surface ke beech ka angle = ray aur normal ke beech ka angle, kyunki dono lines 90° ghumi hui hain.)
- Jitne time $\tau$ me B se nikli light C tak pahunchti hai ($BC = v\tau$), utne time me A se nikla wavelet radius $AE = v\tau$ ka ho jaata hai.
- C se is wavelet pe tangent CE kheencho: yahi **reflected wavefront** hai. $\angle ECA = r$.
- Triangles ABC aur CEA me: AC common, $BC = AE = v\tau$, aur $\angle ABC = \angle CEA = 90^\circ$. To dono **congruent** (RHS).
- Isliye $\angle BAC = \angle ECA$, yaani $\boxed{i = r}$.

Incident ray, reflected ray aur normal ek hi plane me hain kyunki poora construction ek plane me hai.

=> Reflection me medium nahi badalta: speed, wavelength aur frequency teeno same rehte hain.

?> Concave mirror pe plane wavefront padta hai. Reflected wavefront kaisa hoga? || Converging spherical wavefront, jo focus pe simat ke ek point banata hai.
` },
{ id: 'refraction', lv: 1, t: "Refraction ka proof (Snell's law) aur uske natije", md: R`
[[fig:refr|Refraction: medium 2 me wavelet chhota (light slow)]]
## Snell's law ka proof (3 marks, sabse important)
Medium 1 me speed $v_1$, medium 2 me $v_2$ (maan lo $v_2 < v_1$). Plane wavefront AB surface pe angle $i$ se.
1. B se C tak light ko time $\tau$ lagta hai: $BC = v_1\tau$.
2. Isi time me A se medium 2 me gaya wavelet radius $AE = v_2\tau$ ka hota hai.
3. C se is wavelet pe tangent CE = **refracted wavefront**; $\angle ECA = r$.
4. $\triangle ABC$ me $\sin i = \dfrac{BC}{AC} = \dfrac{v_1\tau}{AC}$, aur $\triangle AEC$ me $\sin r = \dfrac{AE}{AC} = \dfrac{v_2\tau}{AC}$.
$$\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$$
5. $n_1 = \dfrac c{v_1}$, $n_2 = \dfrac c{v_2}$, to $\dfrac{v_1}{v_2} = \dfrac{n_2}{n_1}$:
$$\boxed{n_1\sin i = n_2\sin r}\qquad\text{(Snell's law)}$$

=> Wave theory ke hisaab se denser medium me light **dheemi** hoti hai. Newton ki particle theory ulta kehti thi; baad me experiment (Foucault, 1850) ne wave theory ko sahi saabit kiya.

## Frequency same, wavelength badalta hai
Jitni crests B se C tak jaati hain, utni hi A se E tak: **frequency nahi badalti**. $v = \nu\lambda$ se
$$\frac{\lambda_2}{\lambda_1} = \frac{v_2}{v_1},\qquad\lambda_{medium} = \frac{\lambda_{vacuum}}{n}$$
**Example (NCERT):** 589 nm light hawa se paani ($n = 1.33$) me. Reflected light: 589 nm, $\nu = \dfrac{3\times10^8}{589\times10^{-9}} = 5.09\times10^{14}$ Hz, speed $3\times10^8$ m/s. Refracted: $\nu$ same, speed $= 3\times10^8/1.33 = 2.26\times10^8$ m/s, $\lambda = 589/1.33 = 443$ nm.

## Denser se rarer
$v_2 > v_1$ ho to wavelet bada aur $r > i$. Jis $i$ pe $r = 90^\circ$ ho jaaye wahi **critical angle**: $\sin i_c = n_2/n_1$. Usse aage TIR.

## Wavefront kaise mudta hai (sketch wale sawal)
[[fig:shapes|Prism, lens aur mirror ke baad wavefront]]
- **Thin prism:** base wala hissa mota, wahan wavefront zyada der glass me rehta hai aur peeche reh jaata hai. Nikla wavefront **plane par tilted**, base ki taraf mudta.
- **Convex lens:** beech me mota, to beech ka hissa peeche reh jaata hai. Nikla wavefront **converging spherical**, focus pe milta hai.
- **Concave mirror:** reflected wavefront converging spherical, focus ki taraf.
- Concave lens ya convex mirror: **diverging** spherical.

!> Sketch me wavefront aur ray ko hamesha **perpendicular** banao, aur arrow se direction dikhao. Bina arrow ka sketch adhoora maana jaata hai.

?> Glass ($n = 1.5$) me light ki speed? Kya ye rang pe depend karti hai? || $v = c/n = 2\times10^8$ m/s. Haan: glass me violet ke liye $n$ zyada, to violet red se dheema chalta hai. Vacuum me sab rang same speed.
` },
{ id: 'coherent', lv: 1, t: 'Superposition, coherent sources aur interference ki conditions', md: R`
## Superposition principle
Do waves ek jagah milen to wahan ka displacement dono ke displacements ka **jod**: $y = y_1 + y_2$. Isi se **interference** hota hai: kahin waves milke badi (bright), kahin cancel (dark).

## Path difference se phase difference
$$\phi = \frac{2\pi}{\lambda}\,\Delta x$$
| | Path difference $\Delta x$ | Phase difference $\phi$ | Result |
|---|---|---|---|
| Constructive | $n\lambda$ | $2n\pi$ | bright |
| Destructive | $\left(n + \tfrac12\right)\lambda$ | $(2n + 1)\pi$ | dark |

($n = 0, 1, 2, \ldots$)

## Coherent sources
Do sources **coherent** tab hain jab unki frequency same ho aur unke beech ka phase difference **time ke saath constant** rahe.
- Do alag bulb ya do sodium lamps coherent **nahi** hote. Har atom random time pe, random phase me light deta hai; dono lamps ka phase difference lagbhag har $10^{-10}$ s me badal jaata hai. Bright aur dark jagahen itni tezi se badalti hain ki aankh sirf average dekhti hai.
- Isliye ek hi source se do sources **banate** hain. YDSE me ek slit S ki light do slits $S_1$, $S_2$ se nikalti hai: S me jo bhi phase badle, dono me saath badalta hai.

## Sustained interference ki conditions (board, 2 marks)
1. Dono sources **coherent** hon.
2. Dono ke amplitudes **barabar ya lagbhag barabar** hon, taaki dark fringes poori dark hon (achha contrast).
3. Sources **patle** (narrow) hon aur **paas-paas** hon ($d$ chhota), screen door ho: fringes chaudi aur saaf.
4. Light **monochromatic** ho to saaf fringes zyada sankhya me dikhti hain.

=> Interference me energy **nasht nahi** hoti: dark jagah ki energy bright jagah chali jaati hai (**redistribution**). Poori screen pe average intensity utni hi rehti hai.

?> Do alag torch ki light ek diwaar pe daalo to fringes kyun nahi dikhte? || Dono incoherent hain: phase difference bahut tezi se random badalta hai, to har jagah bas average intensity $I_1 + I_2$ dikhti hai.
` },
{ id: 'intensity', lv: 2, t: 'Interference me intensity: I = 4I₀cos²(φ/2)', md: R`
## Derivation (NCERT)
Do coherent waves, same amplitude $a$, phase difference $\phi$:
$$y_1 = a\cos\omega t,\qquad y_2 = a\cos(\omega t + \phi)$$
$\cos A + \cos B$ formula se:
$$y = 2a\cos\frac\phi2\,\cos\left(\omega t + \frac\phi2\right)$$
Resultant amplitude $A = 2a\cos(\phi/2)$, aur intensity $\propto A^2$:
$$\boxed{I = 4I_0\cos^2\frac\phi2}\qquad(I_0\propto a^2)$$
- $\phi = 0, \pm2\pi, \pm4\pi, \ldots$: $I = 4I_0$ (bright).
- $\phi = \pm\pi, \pm3\pi, \ldots$: $I = 0$ (dark).
- $\cos^2$ ka average $\tfrac12$, to average $I = 2I_0 = I_0 + I_0$: energy conserve.

## Alag intensities wali waves
$$I = I_1 + I_2 + 2\sqrt{I_1I_2}\,\cos\phi$$
$$I_{max} = \left(\sqrt{I_1} + \sqrt{I_2}\right)^2$$
$$I_{min} = \left(\sqrt{I_1} - \sqrt{I_2}\right)^2$$
$$\frac{I_{max}}{I_{min}} = \left(\frac{a_1 + a_2}{a_1 - a_2}\right)^2$$
**Incoherent** sources: $\cos\phi$ ka average zero, to $I = I_1 + I_2$ (koi fringe nahi).

## Examples
1. Intensities 9 : 1, to amplitudes 3 : 1. $\dfrac{I_{max}}{I_{min}} = \left(\dfrac{3 + 1}{3 - 1}\right)^2 = 4$.
2. Slit widths 4 : 1 (intensity $\propto$ width), to amplitudes 2 : 1, aur $\dfrac{I_{max}}{I_{min}} = 9$.
3. **NCERT:** path difference $\lambda$ pe intensity $K$ (yaani $K = 4I_0$). Path difference $\lambda/3$ pe $\phi = 2\pi/3$:
$$I = K\cos^2 60^\circ = \frac K4$$

*> $I_{max}/I_{min}$ wale sawal me pehle intensity ratio ka **square root** lo (amplitude ratio), phir formula lagao. Seedhe intensities jodna sabse common galti hai.

?> $I_{max}/I_{min} = 25$ ho to dono waves ki intensities ka ratio? || $\dfrac{a_1 + a_2}{a_1 - a_2} = 5$, to $a_1/a_2 = 3/2$ aur $I_1/I_2 = 9/4$.
` },
{ id: 'ydse', lv: 2, t: "Young's double slit experiment (YDSE)", md: R`
[[fig:ydse|YDSE ka setup (d bahut bada karke dikhaya hai)]]
## Setup
- Monochromatic source, phir patla slit S, phir do patle slits $S_1$, $S_2$ (beech ki doori $d$), jo S se barabar door hain: do **coherent** sources.
- Screen doori $D$ pe ($D\gg d$). Screen pe baari-baari bright aur dark seedhi pattiyan: **fringes**.

## Path difference
Screen pe point P, centre O se $y$ upar. Doori bahut zyada hone se:
$$\Delta x = S_2P - S_1P\approx d\sin\theta\approx\frac{yd}{D}$$
(Samajhne ke liye: $S_2P^2 - S_1P^2 = 2yd$, aur $S_2P + S_1P\approx2D$. Board me fringe width ka derivation nahi poochte, sirf final formula.)

## Fringes kahan banti hain
- **Bright:** $\dfrac{yd}{D} = n\lambda$, to $y_n = \dfrac{n\lambda D}{d}$ ($n = 0, \pm1, \pm2, \ldots$). $n = 0$: **central bright fringe** O pe (path difference zero).
- **Dark:** $\dfrac{yd}{D} = \left(n - \tfrac12\right)\lambda$, to $y_n = \dfrac{(2n - 1)\lambda D}{2d}$ ($n = 1, 2, \ldots$ = pehli, doosri dark).

## Fringe width
Do lagatar bright (ya do lagatar dark) fringes ke beech ki doori:
$$\boxed{\beta = \frac{\lambda D}{d}}\qquad\text{angular width: }\theta = \frac\lambda d$$
=> $\beta$ me $n$ nahi hai: saari fringes **barabar chaudi** aur barabar doori pe. Ek bright ya dark patti ki apni chaudai $\beta/2$.

[[fig:yint|Intensity ka graph: barabar unchai ki peaks, har β pe]]
## Examples
1. **NCERT:** $d = 1$ mm, $D = 1$ m, $\lambda = 500$ nm: $\beta = \dfrac{5\times10^{-7}\times1}{10^{-3}} = 0.5$ mm.
2. **NCERT:** $d = 0.28$ mm, $D = 1.4$ m, central se 4th bright fringe 1.2 cm. $y_4 = 4\lambda D/d$, aur $y_4d = 1.2\times10^{-2}\times0.28\times10^{-3} = 3.36\times10^{-6}$:
$$\lambda = \frac{y_4d}{4D} = \frac{3.36\times10^{-6}}{5.6} = 6\times10^{-7}\text{ m}$$
Yaani $\lambda = 600$ nm.
3. $\lambda = 600$ nm, $d = 0.5$ mm, $D = 1$ m: $\beta = 1.2$ mm. Same side pe 3rd bright $= 3\beta = 3.6$ mm, 5th dark $= 4.5\beta = 5.4$ mm, beech ki doori 1.8 mm.

!> $n$-th dark fringe $\left(n - \tfrac12\right)\beta$ pe hai, $n\beta$ pe nahi. Pehli dark fringe centre se sirf $\beta/2$ door hai.

?> $d = 2$ mm, $D = 1.2$ m, $\lambda = 650$ nm. 3rd bright fringe centre se kitni door? || $y_3 = \dfrac{3\lambda D}{d} = \dfrac{3\times650\times10^{-9}\times1.2}{2\times10^{-3}} = 1.17$ mm.
` },
{ id: 'ydse-change', lv: 2, t: 'YDSE me kya badlo to kya hoga', md: R`
1-2 marks ke bahut saare sawal isi table se aate hain. Har line ka reason $\beta = \lambda D/d$ se nikalta hai.

| Change | Pattern pe asar |
|---|---|
| Screen door ki ($D$ badha) | $\beta$ badhta ($\beta\propto D$) |
| Slits paas kiye ($d$ ghata) | $\beta$ badhta ($\beta\propto1/d$) |
| Red ki jagah blue light | $\beta$ ghatta ($\beta\propto\lambda$) |
| Poora setup paani me ($n$) | $\lambda\to\lambda/n$, to $\beta\to\beta/n$ |
| Source slit S ko slits ke paas laaye | fringes kam saaf, bahut paas pe gayab |
| Source slit S chauda kiya | fringes dhundhli, zyada chauda karne pe gayab |
| Ek slit band (cover) kiya | interference khatam, sirf ek slit ka diffraction pattern |
| Ek slit se light kam | $\beta$ same, par dark fringes poori dark nahi (contrast kam) |
| Ek slit ke aage patli transparent sheet | $\beta$ same, poora pattern us slit ki taraf khisakta |

## White light se YDSE
- **Central fringe safed:** wahan har rang ka path difference zero, to har rang bright.
- NCERT ke hisaab se: centre ke dono taraf sabse paas wali fringe **laal** dikhti hai (kyunki sabse pehle blue ka dark aata hai, $\Delta x = \lambda_{blue}/2$ pe), thoda aage wali **neeli**.
- Kuch fringes ke baad saare rang mil jaate hain: saaf pattern nahi, lagbhag safed ujala.

## Angular width pe medium ka asar (NCERT)
Angular width 0.2° (hawa me). Setup paani ($n = 4/3$) me: $\theta = \lambda/d$ aur $\lambda\to\lambda/n$:
$$\theta' = 0.2^\circ\times\frac34 = 0.15^\circ$$

## Fixed hisse me fringes ki ginti
Screen ke kisi hisse me $N$ fringes, to $N\beta$ = us hisse ki lambai = constant. $\lambda$ badla to $N\propto1/\lambda$.
Example: 600 nm se 12 fringes, to 400 nm se $12\times\dfrac{600}{400} = 18$ fringes.

*> "Kya hoga agar" wale sawal me jawab ke saath formula ka hissa bhi likho, jaise "$\beta\propto D$, isliye badhega". Sirf "badhega" likhne pe aadhe marks katte hain.

?> $D$ double aur $d$ aadha kar diya. Fringe width? || $\beta = \lambda D/d$: $2\times2 = 4$ guna.
` },
{ id: 'diffraction', lv: 2, t: 'Single slit diffraction', md: R`
## Diffraction kya hai
Light ka kisi rukaawat ya patle chhed ke **kinaaron se mudna** aur geometrical shadow me thoda ghus jaana. Ye tab saaf dikhta hai jab chhed ka size $\lambda$ ke **aas-paas** ho. Light ka $\lambda$ bahut chhota ($\sim5\times10^{-7}$ m), isliye roz ki zindagi me kam dikhta hai. Sound ka $\lambda$ ($\sim1$ m) bada hai, isliye awaaz darwaze ke kone se mud ke aa jaati hai.

## Single slit (chaudai $a$)
Plane wavefront slit pe padta hai. Huygens ke hisaab se slit ka har point wavelets bhejta hai; screen pe ye sab milte hain.
- **$\theta = 0$ pe:** saare wavelets ek phase me: **central maximum** (sabse tez).
- **Minima:** $a\sin\theta = n\lambda$ ($n = \pm1, \pm2, \ldots$), chhote angle pe $\theta = n\lambda/a$.
  Reason ($n = 1$): slit ko do aadhe hisson me baanto. Upar wale aadhe ka har point neeche wale aadhe ke ek point ke saath $\lambda/2$ path difference rakhta hai: saari jodiyan cancel.
- **Secondary maxima:** lagbhag $\theta = \left(n + \tfrac12\right)\dfrac\lambda a$. Inki intensity tezi se ghatti hai (slit ka sirf chhota hissa bina cancel hue bachta hai).

[[fig:single|Single slit ka intensity graph (side peaks samajhne ke liye bade dikhaye)]]
## Central maximum ki chaudai
- Angular width: $2\theta_1 = \dfrac{2\lambda}a$
- Screen pe (doori $D$): $\boxed{w = \dfrac{2\lambda D}a}$ (lens ke focal plane pe $2\lambda f/a$)
- Baaki maxima ki chaudai $\lambda/a$: central maximum **double** chauda.

=> Slit **patli** karo to central maximum **chauda** hota hai. $\lambda$ bada (red) to bhi chauda.

**Example:** $\lambda = 600$ nm, $a = 0.1$ mm, $D = 1$ m: $w = \dfrac{2\times6\times10^{-7}\times1}{10^{-4}} = 1.2\times10^{-2}$ m = 1.2 cm.

## Interference aur diffraction me farq
| | Interference (YDSE) | Diffraction (single slit) |
|---|---|---|
| Kisse banta | do coherent sources ki waves | ek hi wavefront ke alag hisson ke wavelets |
| Fringes ki chaudai | saari barabar | central double, baaki $\lambda/a$ |
| Bright fringes ki intensity | saari barabar | central sabse tez, aage tezi se kam |
| Kitni fringes | bahut saari | kuch hi saaf dikhti |

## Ray optics kab tak sahi (Fresnel distance)
Aperture $a$ se nikli beam diffraction se lagbhag $\lambda/a$ angle pe phailti hai. Doori $z$ pe phailaav $z\lambda/a$; ye $a$ ke barabar ho jaata hai jab
$$z_F = \frac{a^2}\lambda$$
$z\ll z_F$ tak ray optics (seedhi rays) theek kaam karti hai. Example: $a = 4$ mm, $\lambda = 400$ nm: $z_F = 40$ m.

> Ghar pe try karo: do blade ke beech bahut patla gap rakh ke door ke bulb ko dekho. Rangeen pattiyan dikhengi: yahi diffraction hai.

?> Slit ki chaudai double kar di. Central maximum ki chaudai? || Aadhi ho jaayegi ($w\propto1/a$). Saath me zyada light aati hai aur kam jagah me simat-ti hai, to central maximum zyada tez hota hai.
` },
{ id: 'competency', lv: 3, t: 'Competency: graphs, roz ki zindagi aur reasoning', md: R`
## Graphs jo board me aate hain
- **YDSE intensity vs position:** barabar unchai ($4I_0$) ki $\cos^2$ peaks, har $\beta$ pe.
- **Single slit:** ek chaudi central peak ($2\lambda/a$), side peaks chhoti aur ghatti hui.
- Ek slit ki intensity kam ho: peaks $(\sqrt{I_1} + \sqrt{I_2})^2$, minima zero nahi balki $(\sqrt{I_1} - \sqrt{I_2})^2$.

## Roz ki zindagi
- **Soap bubble / paani pe tel ki patli film me rang:** film ki upar aur neeche wali surface se reflect hui light ka interference. Har jagah film ki motaai alag, to alag rang constructive.
- **Do headlights se fringes kyun nahi:** dono incoherent.
- **Radio waves building ke peeche pahunch jaati hain, light nahi:** radio ka $\lambda$ bada, diffraction zyada.
- **CD ki surface pe rang:** paas-paas ki bahut saari lines se diffraction aur interference.

## Case-based sawal ka tareeka
1. Data likho aur SI me badlo: nm $\times10^{-9}$, mm $\times10^{-3}$.
2. Pehchaano kya poocha hai: $\beta$, kisi fringe ki position, angular width, ya kisi change ka asar.
3. "Kitna guna" wale sawal me poora calculation mat karo, formula ka **ratio** lo.

## Teen common confusions
| Galat soch | Sahi baat |
|---|---|
| Dark fringe pe energy khatam | energy bright fringes pe chali gayi (redistribution) |
| Slit chaudi to diffraction pattern chauda | ulta: $w\propto1/a$ |
| Paani me $\beta$ badhta hai | ghatta hai: $\lambda$ chhota ho jaata hai |

*> 1-mark ke sawal me bhi ek line ka reason likho ("kyunki $\lambda$ paani me $n$ guna kam"). Assertion-Reason me yahi soch kaam aati hai.

?> YDSE me 600 nm se screen ke ek hisse me 12 fringes dikhti hain. 400 nm se usi hisse me kitni? || $N\propto1/\beta\propto1/\lambda$: $12\times600/400 = 18$.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## 1. Do wavelengths ki bright fringes kab milti hain
Condition $n_1\lambda_1 = n_2\lambda_2$. **NCERT:** 650 nm aur 520 nm, $d = 2$ mm, $D = 1.2$ m.
- $650/520 = 5/4$, to $4\times650 = 5\times520 = 2600$ nm: 650 ki **4th** bright = 520 ki **5th** bright.
- $y = \dfrac{4\times650\times10^{-9}\times1.2}{2\times10^{-3}} = 1.56$ mm (pehli jagah jahan dono milti hain).

## 2. Kisi bhi path difference pe intensity
$I = I_{max}\cos^2(\phi/2)$, $\phi = 2\pi\Delta x/\lambda$:
| $\Delta x$ | $\phi$ | $I$ |
|---|---|---|
| 0 | 0 | $I_{max}$ |
| $\lambda/6$ | $\pi/3$ | $\tfrac34I_{max}$ |
| $\lambda/4$ | $\pi/2$ | $\tfrac12I_{max}$ |
| $\lambda/3$ | $2\pi/3$ | $\tfrac14I_{max}$ |
| $\lambda/2$ | $\pi$ | 0 |

## 3. Diffraction ke central maximum me kitni interference fringes
Central maximum ki angular width $2\lambda/a$, ek interference fringe $\lambda/d$. Andar fringes:
$$N = \frac{2\lambda/a}{\lambda/d} = \frac{2d}a$$
**NCERT:** $d = 1$ mm aur 10 maxima chahiye, to $a = 2d/10 = 0.2$ mm.

## 4. Transparent sheet ek slit ke aage
Sheet (motaai $t$, index $n$) us slit ki raah ka optical path $(n - 1)t$ badha deti hai. Central fringe wahan aata hai jahan $\dfrac{yd}D = (n - 1)t$:
$$y_0 = \frac{(n - 1)tD}d$$
Pattern **sheet wale slit ki taraf** khisakta hai, $\beta$ same rehta hai. Agar shift $N$ fringes ho: $(n - 1)t = N\lambda$.
Example: $n = 1.5$, $\lambda = 600$ nm, 5 fringe shift: $t = 5\lambda/0.5 = 6\ \mu$m.

## 5. Pehle minimum se slit ki chaudai
Red (650 nm) ka pehla minimum $30^\circ$ pe: $a\sin30^\circ = \lambda$, to $a = 2\lambda = 1.3\ \mu$m. (Yahan angle bada hai, to $\sin\theta$ hi lagao, $\theta$ nahi.)

## 6. Radio waves aur Fresnel distance (NCERT)
Do towers 40 km door; unhe jodne wali line beech ki pahaadi se 50 m upar se guzarti hai. Aperture $a = 50$ m, doori $z = 20$ km. Diffraction kam rahe, uske liye $z\le z_F = a^2/\lambda$:
$$\lambda\le\frac{a^2}z = \frac{2500}{2\times10^4} = 0.125\text{ m} = 12.5\text{ cm}$$

*> Max level me har formula ki jad yaad rakho: path difference se phase, phase se intensity. Naye type ka sawal bhi isi chain se ban jaata hai.

?> YDSE me slit widths ka ratio 9 : 4 hai. $I_{max}/I_{min}$? || $I_1/I_2 = 9/4$, to $a_1/a_2 = 3/2$. $\left(\dfrac{3 + 2}{3 - 2}\right)^2 = 25$.
` }
],
fs: R`
## Wavefront aur Huygens
- Point source: spherical; line source: cylindrical; door ka source: plane. Ray $\perp$ wavefront.
- Huygens: har point secondary source; naya wavefront = wavelets ka forward envelope.

## Reflection aur refraction (Huygens se)
- Reflection: triangles ABC aur CEA congruent, $i = r$
- Refraction: $\dfrac{\sin i}{\sin r} = \dfrac{v_1}{v_2} = \dfrac{n_2}{n_1}$
- Frequency same; $\lambda_{medium} = \dfrac\lambda n$, $v = \dfrac cn$

## Interference
- $\phi = \dfrac{2\pi}\lambda\Delta x$
- Bright: $\Delta x = n\lambda$; dark: $\Delta x = \left(n + \tfrac12\right)\lambda$
- $I = I_1 + I_2 + 2\sqrt{I_1I_2}\cos\phi$; barabar ho to $I = 4I_0\cos^2\dfrac\phi2$
- $\dfrac{I_{max}}{I_{min}} = \left(\dfrac{a_1 + a_2}{a_1 - a_2}\right)^2$, $\dfrac{a_1}{a_2} = \sqrt{\dfrac{I_1}{I_2}}$

## YDSE
- $\Delta x = \dfrac{yd}D$
- Bright: $y = \dfrac{n\lambda D}d$; dark: $y = \dfrac{(2n - 1)\lambda D}{2d}$
- $\beta = \dfrac{\lambda D}d$, angular $\theta = \dfrac\lambda d$; medium me $\beta/n$

## Single slit diffraction
- Minima: $a\sin\theta = n\lambda$; secondary maxima $\approx\left(n + \tfrac12\right)\dfrac\lambda a$
- Central maximum: angular $\dfrac{2\lambda}a$, screen pe $\dfrac{2\lambda D}a$
- Fresnel distance $z_F = \dfrac{a^2}\lambda$

## Max level
- Coincidence: $n_1\lambda_1 = n_2\lambda_2$
- Central diffraction max me fringes: $\dfrac{2d}a$
- Sheet se shift: $\dfrac{(n - 1)tD}d$, $\beta$ same
`,
qs: R`
=== L1 mcq | Distant source wavefront
Light from a distant star, over the small region where it reaches the Earth, has a wavefront that is:
(a) spherical
(b) cylindrical
(c) plane
(d) elliptical
>> c
Bahut bade radius ke sphere ka chhota hissa lagbhag samtal hota hai: plane wavefront.

=== L1 mcq | Huygens principle
According to Huygens' principle, each point on a wavefront:
(a) acts as a source of secondary wavelets
(b) absorbs the incident light
(c) moves with infinite speed
(d) sends waves only in the backward direction
>> a
Har point secondary wavelets ka source; naya wavefront unka forward envelope.

=== L1 mcq | Ray and wavefront
The angle between a ray of light and the wavefront associated with it is:
(a) 0°
(b) 45°
(c) 180°
(d) 90°
>> d
Ray hamesha wavefront ke perpendicular hoti hai.

=== L1 mcq | Coherent sources
Two sources of light are coherent if they have:
(a) the same amplitude only
(b) the same frequency and a constant phase difference
(c) different frequencies
(d) the same intensity but random phases
>> b
Coherence ki shart: same frequency aur time ke saath constant phase difference.

=== L1 mcq | Dark fringe condition
In an interference pattern, a dark fringe is formed where the path difference between the two waves is ($n = 0, 1, 2, \ldots$):
(a) $(2n + 1)\lambda/2$
(b) $n\lambda$
(c) $n\lambda/4$
(d) $(2n + 1)\lambda$
>> a
Destructive: path difference $\lambda/2$ ka odd multiple.

=== L1 mcq | Fringe width formula
In Young's double-slit experiment with slit separation $d$, screen distance $D$ and wavelength $\lambda$, the fringe width is:
(a) $\lambda d/D$
(b) $Dd/\lambda$
(c) $d/(\lambda D)$
(d) $\lambda D/d$
>> d
$\beta = \lambda D/d$.

=== L1 mcq | Central maximum width
In single-slit diffraction with slit width $a$, the angular width of the central maximum is:
(a) $\lambda/a$
(b) $2\lambda/a$
(c) $a/\lambda$
(d) $\lambda/2a$
>> b
Minima $\pm\lambda/a$ pe, to central maximum $2\lambda/a$ chauda.

=== L1 mcq | Wavelength in glass
Light of wavelength 600 nm in air enters glass of refractive index 1.5. Its wavelength in glass is:
(a) 900 nm
(b) 600 nm
(c) 400 nm
(d) 300 nm
>> c
$\lambda/n = 600/1.5 = 400$ nm (frequency same rehti hai).

=== L1 mcq | Central fringe with white light
When white light is used in Young's double-slit experiment, the central fringe is:
(a) dark
(b) white
(c) red
(d) violet
>> b
Centre pe har rang ka path difference zero: sab rang bright, milke safed.

=== L1 vsa | Wavefront and its shape
Define a wavefront. What is the shape of the wavefront (a) of light diverging from a point source, (b) of light coming out of a convex lens when a point source is placed at its focus?
>> (a) spherical (b) plane
Wavefront: wo surface jis par saare points same phase me vibrate karte hain (1).
(a) Spherical, diverging. (b) Plane (1).

=== L1 vsa | Sustained interference
State two conditions for obtaining a sustained interference pattern of light.
>>
(1) Dono sources coherent hon: same frequency aur constant phase difference (ek hi source se bane).
(1) Amplitudes barabar ya lagbhag barabar hon, aur sources patle aur paas-paas hon ($d$ chhota).

=== L1 vsa | Two lamps, no fringes
Why can't two independent sodium lamps produce a sustained interference pattern?
>>
Har lamp ke atoms random time pe, random phase ke saath light dete hain, to dono ka phase difference lagbhag har $10^{-10}$ s me badal jaata hai (1).
Bright aur dark jagahen itni tezi se badalti hain ki aankh sirf average intensity $I_1 + I_2$ dekhti hai: koi pattern nahi (1).

=== L2 sa | Snell's law from Huygens
Using Huygens' principle, prove Snell's law of refraction for a plane wavefront incident on a plane surface separating two media. Draw a labelled diagram.
>>
(1) Diagram: incident wavefront AB, $BC = v_1\tau$, A se medium 2 me wavelet radius $AE = v_2\tau$, tangent CE = refracted wavefront.
(1) $\sin i = \dfrac{BC}{AC} = \dfrac{v_1\tau}{AC}$, $\sin r = \dfrac{AE}{AC} = \dfrac{v_2\tau}{AC}$.
(1) $\dfrac{\sin i}{\sin r} = \dfrac{v_1}{v_2} = \dfrac{n_2}{n_1}$, yaani $n_1\sin i = n_2\sin r$.

=== L2 sa | Reflection from Huygens
Using Huygens' construction, show that the angle of reflection equals the angle of incidence when a plane wave is reflected by a plane surface.
>>
(1) Diagram: incident wavefront AB, B se C tak $v\tau$; A se wavelet radius $AE = v\tau$; tangent CE = reflected wavefront.
(1) Triangles ABC aur CEA: AC common, $BC = AE = v\tau$, $\angle ABC = \angle CEA = 90^\circ$: congruent (RHS).
(1) Isliye $\angle BAC = \angle ECA$, yaani $i = r$.

=== L2 num | Light into water
Monochromatic light of wavelength 589 nm is incident from air on a water surface ($n = 1.33$). Find the wavelength, frequency and speed of (a) the reflected light, (b) the refracted light.
>> (a) 589 nm, $5.09\times10^{14}$ Hz, $3\times10^8$ m/s (b) 443 nm, $5.09\times10^{14}$ Hz, $2.26\times10^8$ m/s
(a) Reflected light usi medium me: $\lambda = 589$ nm, $\nu = \dfrac{3\times10^8}{589\times10^{-9}} = 5.09\times10^{14}$ Hz, speed $3\times10^8$ m/s.
(b) Frequency same $5.09\times10^{14}$ Hz. Speed $c/n = 2.26\times10^8$ m/s. $\lambda = 589/1.33 = 443$ nm.

=== L2 num | Find the wavelength
In a Young's double-slit experiment, the slits are 0.28 mm apart and the screen is 1.4 m away. The distance between the central bright fringe and the fourth bright fringe is 1.2 cm. Find the wavelength of the light.
>> 600 nm
$y_4 = \dfrac{4\lambda D}d$, to $\lambda = \dfrac{y_4d}{4D}$.
$y_4d = 1.2\times10^{-2}\times0.28\times10^{-3} = 3.36\times10^{-6}$, aur $4D = 5.6$.
$\lambda = 6\times10^{-7}$ m = 600 nm.

=== L2 num | Fringe positions
In a double-slit experiment, $\lambda = 600$ nm, $d = 0.5$ mm and $D = 1$ m. Find (a) the fringe width, (b) the distance between the third bright fringe and the fifth dark fringe on the same side of the centre.
>> (a) 1.2 mm (b) 1.8 mm
(a) $\beta = \dfrac{6\times10^{-7}\times1}{5\times10^{-4}} = 1.2\times10^{-3}$ m = 1.2 mm.
(b) 3rd bright $= 3\beta = 3.6$ mm; 5th dark $= \left(5 - \tfrac12\right)\beta = 5.4$ mm. Doori $= 1.8$ mm.

=== L2 mcq | Change D and d
In Young's experiment, the distance of the screen from the slits is doubled and the slit separation is halved. The fringe width becomes:
(a) four times
(b) one-fourth
(c) double
(d) unchanged
>> a
$\beta = \lambda D/d$: $2\times2 = 4$ guna.

=== L2 mcq | YDSE in water
The whole Young's double-slit apparatus is immersed in water ($n = 4/3$). If the fringe width in air is $\beta$, in water it becomes:
(a) $4\beta/3$
(b) $3\beta/4$
(c) $\beta$
(d) $16\beta/9$
>> b
$\lambda\to\lambda/n$, to $\beta\to\beta/n = 3\beta/4$.

=== L2 num | Maximum to minimum intensity
Two coherent sources have intensities in the ratio 9 : 1. Find the ratio of maximum to minimum intensity in their interference pattern.
>> 4 : 1
Amplitude ratio $a_1/a_2 = \sqrt9 = 3$.
$\dfrac{I_{max}}{I_{min}} = \left(\dfrac{3 + 1}{3 - 1}\right)^2 = 4$.

=== L2 mcq | Intensity at quarter wave
Two coherent waves, each of intensity $I_0$, superpose with a path difference of $\lambda/4$. The resultant intensity is:
(a) 0
(b) $I_0$
(c) $2I_0$
(d) $4I_0$
>> c
$\phi = \dfrac{2\pi}\lambda\cdot\dfrac\lambda4 = \dfrac\pi2$; $I = 4I_0\cos^2\dfrac\pi4 = 2I_0$.

=== L2 sa | Intensity formula
Two coherent waves of equal amplitude $a$ and phase difference $\phi$ superpose at a point. Show that the resultant intensity is $I = 4I_0\cos^2(\phi/2)$. For what values of $\phi$ is the intensity maximum and zero?
>>
(1) $y = a\cos\omega t + a\cos(\omega t + \phi) = 2a\cos\dfrac\phi2\cos\left(\omega t + \dfrac\phi2\right)$.
(1) Amplitude $A = 2a\cos(\phi/2)$; $I\propto A^2$, to $I = 4I_0\cos^2(\phi/2)$ jahan $I_0\propto a^2$.
(1) Maximum $4I_0$ jab $\phi = 0, \pm2\pi, \pm4\pi, \ldots$; zero jab $\phi = \pm\pi, \pm3\pi, \ldots$

=== L2 num | Single slit width of maximum
Light of wavelength 600 nm falls normally on a slit of width 0.1 mm. The diffraction pattern is seen on a screen 1 m away. Find (a) the angular position of the first minimum, (b) the width of the central maximum.
>> (a) $6\times10^{-3}$ rad (b) 1.2 cm
(a) $\theta_1 = \dfrac\lambda a = \dfrac{6\times10^{-7}}{10^{-4}} = 6\times10^{-3}$ rad.
(b) $w = \dfrac{2\lambda D}a = 2\times6\times10^{-3}\times1 = 1.2\times10^{-2}$ m = 1.2 cm.

=== L2 sa | Interference versus diffraction
Give three differences between the interference pattern in Young's double-slit experiment and the diffraction pattern of a single slit.
>>
(1) Interference: do coherent sources ki waves milti hain; diffraction: ek hi wavefront ke alag hisson ke wavelets.
(1) Interference me saari fringes barabar chaudi; diffraction me central maximum baaki se double chauda.
(1) Interference me saari bright fringes ki intensity barabar; diffraction me central sabse tez, baaki tezi se kam.

=== L2 vsa | Shapes of wavefronts
A plane wavefront is incident on (a) a thin prism, (b) a convex lens. Describe, with a sketch, the shape of the emerging wavefront in each case.
>> (a) tilted plane (b) converging spherical
(a) Base wala hissa mota: wavefront ka wo hissa zyada der glass me rehta hai aur peeche reh jaata hai. Nikla wavefront plane par tilted, base ki taraf mudta hai (1).
(b) Lens beech me mota: beech ka hissa peeche reh jaata hai. Nikla wavefront converging spherical, focus pe milta hai (1).

=== L2 mcq | Narrower slit
In single-slit diffraction, the slit width is halved. The angular width of the central maximum:
(a) is halved
(b) stays the same
(c) becomes four times
(d) is doubled
>> d
Width $2\lambda/a\propto1/a$: aadhi chaudai, double width.

=== L2 la 5 | Huygens and refraction
(a) State Huygens' principle. Using it, derive Snell's law of refraction. (b) Light of frequency $5\times10^{14}$ Hz enters glass ($n = 1.5$) from air. Find its speed and wavelength in glass.
>> (b) $2\times10^8$ m/s, 400 nm
(a) (1) Wavefront ka har point secondary wavelets ka source; naya wavefront unka forward envelope.
(2) Diagram; $BC = v_1\tau$, $AE = v_2\tau$; $\sin i = \dfrac{v_1\tau}{AC}$, $\sin r = \dfrac{v_2\tau}{AC}$, to $\dfrac{\sin i}{\sin r} = \dfrac{v_1}{v_2} = \dfrac{n_2}{n_1}$.
(b) (2) $v = c/n = 2\times10^8$ m/s. Frequency same, to $\lambda = \dfrac v\nu = \dfrac{2\times10^8}{5\times10^{14}} = 4\times10^{-7}$ m = 400 nm.

=== L2 la 5 | Young's experiment in full
(a) Draw a labelled diagram of Young's double-slit experiment and write the expression for the fringe width. (b) How does the fringe width change if (i) the screen is moved away from the slits, (ii) the slit separation is increased, (iii) the apparatus is immersed in a liquid of refractive index $n$? (c) For $d = 1$ mm, $D = 1$ m and $\lambda = 500$ nm, find the fringe width.
>> (c) 0.5 mm
(a) (2) Diagram: source S, slits $S_1$, $S_2$, screen, fringes. $\beta = \dfrac{\lambda D}d$.
(b) (2) (i) Badhega ($\beta\propto D$). (ii) Ghatega ($\beta\propto1/d$). (iii) $n$ guna kam ($\lambda\to\lambda/n$).
(c) (1) $\beta = \dfrac{5\times10^{-7}\times1}{10^{-3}} = 5\times10^{-4}$ m = 0.5 mm.

=== L3 ar | Equal spacing
**Assertion (A):** In Young's double-slit experiment, the bright fringes are equally spaced.
**Reason (R):** The fringe width $\beta = \lambda D/d$ does not depend on the order of the fringe.
>> a
Dono sahi, aur $\beta$ me $n$ na hona hi barabar doori ki wajah hai.

=== L3 ar | Independent lamps
**Assertion (A):** Two independent sodium lamps cannot produce a sustained interference pattern.
**Reason (R):** Light from two independent sources maintains a constant phase difference.
>> c
A sahi. R galat: independent sources ka phase difference random tareeke se badalta rehta hai.

=== L3 ar | Fringes in water
**Assertion (A):** The fringe width decreases when the Young's double-slit apparatus is immersed in water.
**Reason (R):** The wavelength of light in water is less than in air.
>> a
$\beta\propto\lambda$, aur paani me $\lambda/n$. R hi A ki wajah hai.

=== L3 ar | Central maximum
**Assertion (A):** In single-slit diffraction, the central maximum is twice as wide as each secondary maximum.
**Reason (R):** The intensity of the secondary maxima decreases as their order increases.
>> b
Dono sahi. Width ki wajah minima ki positions hain ($\pm\lambda/a$ ke beech central); R alag sahi baat hai.

=== L3 ar | Sound versus light
**Assertion (A):** Diffraction of sound is noticed in daily life more easily than diffraction of light.
**Reason (R):** The wavelength of sound is much smaller than that of light.
>> c
A sahi. R galat: sound ka $\lambda$ (~1 m) light (~$5\times10^{-7}$ m) se bahut bada hai, isliye wo darwaze jaisi openings pe mud jaati hai.

=== L3 ar | White central fringe
**Assertion (A):** When white light is used in Young's experiment, the central fringe is white.
**Reason (R):** At the centre the path difference is zero for every wavelength, so every colour has a maximum there.
>> a
Dono sahi, aur R hi A ki wajah hai.

=== L3 ar | Energy in interference
**Assertion (A):** In an interference pattern, energy is destroyed at the dark fringes.
**Reason (R):** Interference only redistributes energy; the energy missing at the dark fringes appears at the bright fringes.
>> d
A galat, R sahi. Average intensity $2I_0 = I_0 + I_0$: energy conserve hoti hai.

=== L3 ar | Star wavefront
**Assertion (A):** Light from a distant star reaching the Earth has a nearly plane wavefront.
**Reason (R):** Light travels in a straight line in a homogeneous medium.
>> b
Dono sahi. A ki wajah ye hai ki bahut bade radius ke spherical wavefront ka chhota hissa samtal hota hai; R uski wajah nahi.

=== L3 case 4 | Case: YDSE in the lab
In a school lab, a student performs Young's double-slit experiment with slits 1.0 mm apart, a screen 1.0 m away and light of wavelength 500 nm.
(i) Find the fringe width.
(ii) Find the distance of the third dark fringe from the central bright fringe.
(iii) What is the fringe width if the whole set-up is placed in water ($n = 4/3$)?
(iv) What will the student see if one slit is covered with an opaque card?
>> (i) 0.5 mm (ii) 1.25 mm (iii) 0.375 mm
(i) $\beta = \dfrac{5\times10^{-7}\times1}{10^{-3}} = 0.5$ mm.
(ii) 3rd dark $= \left(3 - \tfrac12\right)\beta = 2.5\beta = 1.25$ mm.
(iii) $\beta/n = 0.5\times\dfrac34 = 0.375$ mm.
(iv) Interference fringes gayab; sirf ek slit ka diffraction pattern (beech me chauda bright band).

=== L3 case 4 | Case: light through a narrow slit
Monochromatic light of wavelength 600 nm falls normally on a single slit of width 0.2 mm. The pattern is seen on a screen 2 m away.
(i) Find the angular position of the first minimum.
(ii) Find the width of the central maximum on the screen.
(iii) If the slit width is halved, what is the new width of the central maximum?
(iv) If blue light is used instead, does the central maximum become wider or narrower?
>> (i) $3\times10^{-3}$ rad (ii) 12 mm (iii) 24 mm (iv) narrower
(i) $\theta_1 = \dfrac\lambda a = \dfrac{6\times10^{-7}}{2\times10^{-4}} = 3\times10^{-3}$ rad.
(ii) $w = \dfrac{2\lambda D}a = 2\times3\times10^{-3}\times2 = 1.2\times10^{-2}$ m = 12 mm.
(iii) $w\propto1/a$: 24 mm.
(iv) Narrower: blue ka $\lambda$ chhota.

=== L3 mcq | White light: nearest fringe
In Young's experiment with white light, the fringe closest to the central white fringe on either side appears (as explained in NCERT):
(a) red
(b) violet
(c) green
(d) black
>> a
Centre ke paas sabse pehle blue ka dark aata hai ($\Delta x = \lambda_{blue}/2$), to wahan blue gayab aur fringe laal dikhti hai. Thoda aage blue dikhta hai.

=== L3 num | Counting fringes
In Young's experiment, 12 fringes are observed in a certain region of the screen with light of wavelength 600 nm. How many fringes will be observed in the same region with light of wavelength 400 nm?
>> 18
Region fixed, to $N\beta$ constant aur $\beta\propto\lambda$.
$N_2 = 12\times\dfrac{600}{400} = 18$.

=== L3 mcq | Intensity ratio of waves
The ratio of maximum to minimum intensity in an interference pattern is 25 : 1. The ratio of the intensities of the two interfering waves is:
(a) 5 : 1
(b) 25 : 1
(c) 9 : 4
(d) 3 : 2
>> c
$\dfrac{a_1 + a_2}{a_1 - a_2} = 5$, to $a_1/a_2 = 3/2$ aur $I_1/I_2 = 9/4$.

=== L3 sa | Why central maximum is wider
In single-slit diffraction, explain why the central maximum is twice as wide as the other maxima. How does its width change if (i) the slit is made narrower, (ii) red light is replaced by violet light?
>>
(1) Minima $\theta = \pm\lambda/a, \pm2\lambda/a, \ldots$ pe. Central maximum $-\lambda/a$ se $+\lambda/a$ tak (width $2\lambda/a$); baaki maxima do lagatar minima ke beech ($\lambda/a$).
(1) Narrower slit: width badhti hai ($\propto1/a$).
(1) Violet ka $\lambda$ chhota: width ghatti hai.

=== L3 vsa | Angular width in water
In a double-slit experiment the angular width of a fringe is 0.2° with light of wavelength 600 nm. What will it be if the whole apparatus is immersed in water ($n = 4/3$)?
>> 0.15°
$\theta = \lambda/d$, aur paani me $\lambda' = \lambda/n$ (1).
$\theta' = 0.2^\circ\times\dfrac34 = 0.15^\circ$ (1).

=== L4 num | Two wavelengths together
A beam containing light of wavelengths 650 nm and 520 nm is used in Young's experiment with $d = 2$ mm and $D = 1.2$ m. Find (a) the distance of the third bright fringe from the centre for 650 nm, (b) the least distance from the centre where bright fringes of both wavelengths coincide.
>> (a) 1.17 mm (b) 1.56 mm
(a) $y_3 = \dfrac{3\lambda D}d = \dfrac{3\times650\times10^{-9}\times1.2}{2\times10^{-3}} = 1.17\times10^{-3}$ m.
(b) $n_1\times650 = n_2\times520$, to $n_1/n_2 = 4/5$: pehli baar $n_1 = 4$.
$y = \dfrac{4\times650\times10^{-9}\times1.2}{2\times10^{-3}} = 1.56\times10^{-3}$ m.

=== L4 mcq | Intensity at one-third wave
In Young's experiment with monochromatic light, the intensity at a point where the path difference is $\lambda$ is $K$. The intensity at a point where the path difference is $\lambda/3$ is:
(a) $K$
(b) $K/2$
(c) $3K/4$
(d) $K/4$
>> d
$I = K\cos^2(\phi/2)$ aur $\phi = 2\pi/3$: $I = K\cos^2 60^\circ = K/4$.

=== L4 num | Slit width for ten fringes
In a double-slit experiment the slits are 1 mm apart. What should the width of each slit be so that 10 maxima of the double-slit pattern lie within the central maximum of the single-slit diffraction pattern?
>> 0.2 mm
Central maximum ki angular width $2\lambda/a$; ek interference fringe $\lambda/d$.
$\dfrac{2\lambda/a}{\lambda/d} = \dfrac{2d}a = 10$, to $a = 0.2$ mm.

=== L4 mcq | Sheet over one slit
In Young's experiment, a thin transparent sheet is placed in front of one of the slits. Then:
(a) the fringe width increases
(b) the pattern shifts towards the covered slit and the fringe width stays the same
(c) the fringes disappear
(d) the pattern shifts away from the covered slit
>> b
Sheet us slit ka optical path $(n - 1)t$ badhati hai, to zero path difference wala point us slit ki taraf khisakta hai. $\beta = \lambda D/d$ same.

=== L4 num | Towers and radio waves
Two towers on hilltops are 40 km apart. The line joining them passes 50 m above a hill halfway between them. Find the longest wavelength of radio waves that can be sent between the towers without appreciable diffraction.
>> 12.5 cm
Aperture $a = 50$ m, doori $z = 20$ km. Diffraction kam ho, uske liye $z\le z_F = a^2/\lambda$.
$\lambda\le\dfrac{a^2}z = \dfrac{2500}{2\times10^4} = 0.125$ m = 12.5 cm.

=== L4 mcq | Unequal slits
In Young's experiment, the widths of the two slits are in the ratio 4 : 1. The ratio of maximum to minimum intensity in the pattern is:
(a) 4 : 1
(b) 16 : 1
(c) 25 : 1
(d) 9 : 1
>> d
Intensity $\propto$ slit width: $I_1/I_2 = 4$, $a_1/a_2 = 2$. $\left(\dfrac{2 + 1}{2 - 1}\right)^2 = 9$.

=== L4 num | Slit width from first minimum
For red light of wavelength 650 nm, the first minimum of a single-slit diffraction pattern is at $30^\circ$. Find the width of the slit.
>> 1.3 μm
$a\sin\theta = \lambda$: $a = \dfrac{650\times10^{-9}}{0.5} = 1.3\times10^{-6}$ m.
Angle bada hai, isliye $\sin30^\circ$ lagaya, $\theta$ (radian) nahi.

=== L4 la 5 | Film over one slit
(a) In Young's experiment, a thin film of thickness $t$ and refractive index $n$ covers one slit. Show that the central bright fringe shifts by $(n - 1)tD/d$. (b) With $\lambda = 600$ nm and $n = 1.5$, the central fringe shifts to the position of the fifth bright fringe. Find $t$. (c) What happens to the fringe width?
>> (b) 6 μm (c) unchanged
(a) (2) Film se us slit ki raah ka optical path $(n - 1)t$ badh jaata hai. Point $y$ pe path difference $\dfrac{yd}D - (n - 1)t$. Central fringe wahan jahan ye zero: $y_0 = \dfrac{(n - 1)tD}d$, film wale slit ki taraf.
(b) (2) $y_0 = 5\beta$: $(n - 1)t = 5\lambda$, to $t = \dfrac{5\times600\times10^{-9}}{0.5} = 6\times10^{-6}$ m.
(c) (1) Same rehti hai: $\beta = \lambda D/d$ me film ka koi term nahi.
`
});
}
