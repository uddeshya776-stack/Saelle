{
const F = PCM.F;
/* ---------- local helpers ---------- */
const lensV = (x, y, h, w) => F.p('M' + x + ',' + (y - h) + ' Q' + (x + w) + ',' + y + ' ' + x + ',' + (y + h) + ' Q' + (x - w) + ',' + y + ' ' + x + ',' + (y - h) + ' Z', 'sh');
const tick = (x, y, s, below) => F.ln(x, y - 4, x, y + 4, 'k') + F.t(x, below ? y + 20 : y - 9, s, 'sm');
/* ---------- figures ---------- */
const figMirror = (() => {
  const Y = 120;
  let s = F.ln(20, Y, 400, Y, 'm');
  s += F.p('M358.6,40 A160,160 0 0,1 358.6,200', 'k thick');
  for (let y = 48; y <= 192; y += 12) { const x = 220 + Math.sqrt(25600 - (y - Y) * (y - Y)); s += F.ln(x + 2, y, x + 10, y - 7, 'm'); }
  s += F.ar(140, Y, 140, 70, 'a') + F.t(140, 62, 'object', 'ac');
  s += F.ar(260, Y, 260, 145, 'r') + F.t(262, 168, 'image', 'sm');
  s += F.ar(140, 70, 300, 70, 'k') + F.ln(300, 70, 372, 70, 'k') + F.ln(372, 70, 255, 151, 'k') + F.head(300, 120, 145.2, 'kf');
  s += F.ln(140, 70, 378.1, 144.4, 'b') + F.head(220, 95, 17.4, 'bf') + F.ar(378.1, 144.4, 300, 144.4, 'b') + F.ln(300, 144.4, 250, 144.4, 'b');
  s += F.dot(380, Y) + F.t(388, Y + 18, 'P', '', 'start') + F.dot(300, Y) + F.t(300, Y - 10, 'F') + F.dot(220, Y) + F.t(220, Y - 10, 'C');
  s += F.t(200, 222, 'Object C se aage: image C aur F ke beech, real, ulta, chhota', 'sm');
  return F.svg(420, 230, s, 'Concave mirror ray diagram with the object beyond C and a real inverted diminished image between C and F');
})();
const figLens = (() => {
  const Y = 120;
  let s = F.ln(20, Y, 490, Y, 'm') + lensV(240, Y, 95, 22);
  s += F.ar(135, Y, 135, 80, 'a') + F.t(135, 72, 'object', 'ac');
  s += F.ar(450, Y, 450, 200, 'r') + F.t(452, 218, 'image', 'sm', 'start');
  s += F.ar(135, 80, 200, 80, 'k') + F.ln(200, 80, 240, 80, 'k') + F.ln(240, 80, 450, 200, 'k');
  s += F.ln(135, 80, 450, 200, 'b') + F.head(200, 104.8, 20.9, 'bf');
  s += F.ln(135, 80, 240, 200, 'r') + F.head(190, 142.9, 48.8, 'rf') + F.ar(240, 200, 400, 200, 'r') + F.ln(400, 200, 450, 200, 'r');
  [[170, 'F₁'], [310, 'F₂'], [100, '2F₁'], [380, '2F₂']].forEach(([x, l]) => { s += F.dot(x, Y) + F.t(x, Y - 10, l, 'sm'); });
  s += F.t(244, 16, 'O (optical centre) se guzarti ray seedhi jaati hai', 'sm');
  s += F.dot(240, Y) + F.t(248, 138, 'O', 'sm', 'start');
  return F.svg(500, 232, s, 'Convex lens ray diagram: object between F and 2F gives a real, inverted, magnified image beyond 2F');
})();
const figSurf = (() => {
  const Y = 120, N = [253.4, 70];
  let s = F.p('M296.4,30 A100,100 0 0,0 296.4,210 L470,210 L470,30 Z', 'sh') + F.ln(20, Y, 470, Y, 'm');
  s += F.p('M296.4,30 A100,100 0 0,0 296.4,210', 'k thick');
  s += F.t(120, 44, 'n₁ (rarer)', 'sm') + F.t(410, 52, 'n₂ (denser)', 'sm');
  s += F.ln(340, Y, N[0], N[1], 'm d') + F.ln(N[0], N[1], 190, 33.4, 'm d') + F.ln(N[0], N[1], N[0], Y, 'm d');
  s += F.ln(60, Y, N[0], N[1], 'a') + F.head(160, 94.1, -14.5, 'af');
  s += F.ln(N[0], N[1], 430, Y, 'a') + F.head(350, 97.3, 15.8, 'af');
  s += F.dot(60, Y) + F.t(60, Y + 22, 'O') + F.dot(240, Y) + F.t(230, Y + 22, 'P') + F.dot(340, Y) + F.t(340, Y + 22, 'C') + F.dot(430, Y) + F.t(430, Y + 22, 'I') + F.dot(N[0], N[1]) + F.t(N[0] + 6, N[1] - 8, 'N', '', 'start') + F.t(N[0] + 8, Y + 22, 'M', 'sm', 'start');
  s += F.t(224, 74, 'i', 'it') + F.t(292, 84, 'r', 'it');
  s += F.t(150, 146, 'u (negative)', 'sm') + F.t(340, 166, 'v, R (positive)', 'sm');
  return F.svg(480, 230, s, 'Refraction at a convex spherical surface: object O in medium n1, image I in the denser medium n2, normal through the centre C');
})();
const figTIR = (() => {
  const Sy = 92, S = [60, 172];
  let s = F.rect(10, Sy, 420, 110, 'sh') + F.ln(10, Sy, 430, Sy, 'k');
  s += F.t(424, 80, 'hawa (rarer)', 'sm', 'end') + F.t(424, 194, 'paani (denser)', 'sm', 'end');
  s += F.ln(S[0], S[1], 97.3, Sy, 'k') + F.head(78.7, 132, -65, 'kf') + F.ar(97.3, Sy, 142.3, 25.8, 'k') + F.t(147, 30, 'refraction', 'sm', 'start');
  s += F.ln(151.2, 62, 151.2, 122, 'm d');
  s += F.ln(S[0], S[1], 151.2, Sy, 'a') + F.head(105.6, 132, -41.2, 'af') + F.ar(151.2, Sy - 2.5, 215, Sy - 2.5, 'a') + F.t(206, 78, 'i = C, r = 90°', 'sm');
  s += F.ln(S[0], S[1], 231.6, Sy, 'r') + F.head(145.8, 132, -25, 'rf') + F.ar(231.6, Sy, 403.2, 172, 'r') + F.t(338, 128, 'TIR (i > C)', 'sm', 'start');
  s += F.c(S[0], S[1], 5, 'kf') + F.t(S[0], S[1] + 22, 'source', 'sm');
  s += F.t(220, 226, '(a) i badhate jao: refraction, phir critical, phir TIR', 'sm');
  const top = 266, bot = 314;
  s += F.rect(10, 252, 290, 76, 'sh', 10) + F.ln(10, top, 300, top, 'k') + F.ln(10, bot, 300, bot, 'k');
  s += F.wire([[15, 290], [60, top], [150, bot], [240, top], [290, 292.7]], 'a') + F.head(290, 292.7, 28.1, 'af');
  s += F.t(310, 263, 'cladding (n₂ kam)', 'sm', 'start') + F.t(310, 295, 'core (n₁ zyada)', 'sm', 'start');
  s += F.t(220, 354, '(b) optical fibre: har takkar pe i > C, to TIR', 'sm');
  return F.svg(440, 364, s, 'Total internal reflection: rays from a source in water refract, graze the surface at the critical angle, or reflect totally; light guided inside an optical fibre');
})();
const figPrism = (() => {
  let s = F.p('M200,30 L290,190 L110,190 Z', 'sh');
  s += F.ln(128.9, 95.3, 181.1, 124.7, 'm d') + F.ln(271.1, 95.3, 218.9, 124.7, 'm d') + F.ln(155, 110, 312, 55.3, 'm d');
  s += F.ln(60.6, 142.9, 155, 110, 'a') + F.head(108, 126.4, -19.2, 'af');
  s += F.ln(155, 110, 245, 110, 'a') + F.head(205, 110, 0, 'af');
  s += F.ln(245, 110, 339.4, 142.9, 'a') + F.head(324, 137.5, 19.2, 'af');
  s += F.p('M294.4,61.4 A100,100 0 0,1 294.4,127.2', 'k') + F.t(306, 99, 'δ', 'it', 'start');
  s += F.t(200, 22, 'A') + F.t(124, 108, 'i', 'it') + F.t(276, 108, 'e', 'it') + F.t(186, 126, 'r₁', 'sm', 'start') + F.t(214, 126, 'r₂', 'sm', 'end');
  s += F.t(200, 212, 'Minimum deviation: i = e, andar ray base ke parallel', 'sm');
  return F.svg(400, 220, s, 'Refraction through a prism at minimum deviation: angle of incidence i, emergence e, refraction angles r1 and r2, and deviation delta');
})();
const figDev = (() => {
  const X0 = 50, Y0 = 190, x = i => X0 + (i - 25) * 5.3, y = d => Y0 - (d - 32) * 5.4;
  const dev = i => { const r1 = Math.asin(Math.sin(i * Math.PI / 180) / 1.5), r2 = Math.PI / 3 - r1; return i + Math.asin(Math.min(1, 1.5 * Math.sin(r2))) * 180 / Math.PI - 60; };
  let s = F.ar(X0, Y0, 420, Y0, 'k') + F.ar(X0, Y0, X0, 30, 'k') + F.t(424, Y0 + 5, 'i', 'it', 'start') + F.t(X0, 22, 'δ', 'it');
  let d = '';
  for (let i = 27.92; i <= 90.01; i += 0.5) d += (d ? ' L' : 'M') + x(i).toFixed(1) + ',' + y(dev(i)).toFixed(1);
  s += F.p(d, 'a');
  s += F.ln(X0, y(37.18), x(48.59), y(37.18), 'm d') + F.ln(x(48.59), y(37.18), x(48.59), Y0, 'm d');
  s += F.t(X0 - 6, y(37.18) + 5, 'δm', 'sm', 'end') + F.t(x(48.59), Y0 + 18, 'i = e', 'sm');
  const fz = (lo, hi) => { for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if ((dev(m) - 45) * (dev(lo) - 45) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
  const i1 = fz(28, 48.5), i2 = fz(48.7, 89.9);
  s += F.ln(x(i1), y(45), x(i2), y(45), 'm d') + F.dot(x(i1), y(45), 'mf') + F.dot(x(i2), y(45), 'mf') + F.t((x(i1) + x(i2)) / 2, y(45) - 8, 'ek hi δ, do alag i', 'sm');
  return F.svg(440, 214, s, 'Graph of deviation against angle of incidence for a prism: a U-shaped curve with minimum deviation where i equals e');
})();
const figMicro = (() => {
  const Y = 110;
  let s = F.ln(20, Y, 400, Y, 'm') + lensV(80, Y, 40, 14) + lensV(260, Y, 72, 16);
  s += F.ar(40, Y, 40, 92, 'a');
  s += F.ln(40, 92, 80, 92, 'k') + F.ln(80, 92, 200, 164, 'k') + F.ln(40, 92, 200, 164, 'b');
  s += F.ar(200, Y, 200, 164, 'r') + F.t(196, 184, 'pehli image', 'sm', 'end');
  s += F.ln(200, 164, 260, 164, 'k') + F.ar(260, 164, 340, 92, 'k') + F.ar(200, 164, 340, 38, 'b');
  s += F.dot(50, Y) + F.t(50, Y + 18, 'Fo', 'sm') + F.dot(110, Y) + F.t(114, Y - 8, 'Fo', 'sm', 'start') + F.dot(200, Y) + F.t(200, Y - 8, 'Fe', 'sm') + F.dot(320, Y) + F.t(326, Y + 20, 'Fe', 'sm');
  s += F.t(80, 60, 'objective', 'ac') + F.t(260, 28, 'eyepiece', 'ac') + F.t(346, 66, 'aankh tak', 'sm', 'start');
  s += F.ln(110, 200, 200, 200, 'm') + F.ln(110, 194, 110, 206, 'm') + F.ln(200, 194, 200, 206, 'm') + F.t(155, 218, 'L (tube length)', 'sm');
  s += F.t(330, 218, 'final image infinity pe', 'sm');
  return F.svg(420, 226, s, 'Compound microscope in normal adjustment: the objective forms a real, inverted, magnified image at the focus of the eyepiece, which sends parallel rays to the eye');
})();
const figTele = (() => {
  const Y = 110;
  let s = F.ln(10, Y, 430, Y, 'm') + lensV(60, Y, 52, 16) + lensV(340, Y, 58, 14);
  const ins = [[75, 'k'], [110, 'b'], [145, 'k']];
  ins.forEach(([yy, c]) => {
    s += F.ln(0, yy - 60 * 0.1304, 60, yy, c) + F.ln(60, yy, 290, 140, c);
    const k = (140 - yy) / 230, ye = 140 + k * 50;
    s += F.ln(290, 140, 340, ye, c) + F.ln(340, ye, 420, ye - 48, c);
  });
  s += F.head(30, 106.1, 7.4, 'bf') + F.head(400, 110.5, -31, 'bf');
  s += F.dot(290, Y) + F.t(290, Y - 10, 'Fo = Fe', 'sm');
  s += F.ar(290, Y, 290, 140, 'r');
  s += F.t(60, 44, 'objective (fo bada)', 'ac') + F.t(340, 36, 'eyepiece (fe chhota)', 'ac');
  s += F.ln(60, 196, 340, 196, 'm') + F.ln(60, 190, 60, 202, 'm') + F.ln(340, 190, 340, 202, 'm') + F.t(200, 214, 'L = fo + fe (normal adjustment)', 'sm');
  s += F.t(14, 92, 'α', 'it', 'start') + F.t(424, 70, 'β', 'it', 'end');
  return F.svg(440, 222, s, 'Astronomical refracting telescope in normal adjustment: parallel rays from a distant star leave the eyepiece parallel at a larger angle');
})();
PCM.add({
id: 'phy-09',
figs: { mirror: figMirror, lens: figLens, surf: figSurf, tir: figTIR, prism: figPrism, dev: figDev, micro: figMicro, tele: figTele },
intro: R`
Ray Optics Physics paper ka **sabse bhara chapter** hai. Unit V + VI (EM waves + Optics) ke 18 marks me se is chapter se aam taur pe **8-10 marks** aate hain: ray diagram, derivation aur numericals teeno. Achhi baat: formula kam hain, bas **sign convention** pakka hona chahiye.

## Board me kya aata hai
- **Ray diagrams (2-3 marks):** concave mirror, convex lens, compound microscope, astronomical telescope, reflecting telescope.
- **Derivations (3-5 marks):** mirror formula, $\dfrac{n_2}{v}-\dfrac{n_1}{u}=\dfrac{n_2-n_1}{R}$, lens maker's formula, lenses in contact, prism formula.
- **Numericals:** mirror/lens formula, power, combination, prism ($\delta_m$), microscope aur telescope ki magnifying power.
- **1-markers / A-R:** TIR ki conditions, critical angle, optical fibre, lens in water, half-covered lens.

## Pehle se aana chahiye
- Class 10: reflection, refraction, $n = c/v$, image formation ki basic tables.
- Geometry: chhote angle ke liye $\sin\theta\approx\tan\theta\approx\theta$ (radian me).
- Algebra: $\dfrac1v+\dfrac1u$ type fractions jaldi solve karna (LCM wala tareeka).

*> Is chapter me 80% galtiyan **sign** ki hoti hain. Har numerical me pehle likho: $u = -\dots$, $f = \pm\dots$ (concave mirror/lens ka $f$ negative, convex ka positive). Phir formula lagao.
`,
les: [
{ id: 'basics', lv: 0, t: 'Light, reflection aur mirrors: bilkul zero se', md: R`
## Ray kya hai
Light seedhi line me chalti hai. Us line ko **ray** kehte hain, aur bahut saari rays ka group **beam**. Is chapter me hum light ko sirf rays ki tarah dekhte hain (isliye naam "ray optics").

## Reflection ke do laws
1. Incident ray, reflected ray aur normal (surface pe perpendicular) teeno **ek hi plane** me.
2. **Angle of incidence = angle of reflection** ($i = r$, dono normal se naape).

Ye laws plane aur curved (spherical) dono mirrors pe har point pe lagte hain. Curved mirror me har point ka normal us point ko **centre of curvature** se jodne wali line hai.

## Spherical mirror ke naam
- **Pole (P):** mirror ka beech ka point.
- **Centre of curvature (C):** jis sphere ka mirror hissa hai, uska centre. **Radius of curvature R** = PC.
- **Principal axis:** P aur C se guzarti line.
- **Focus (F):** principal axis ke parallel aati rays reflect hoke jis point pe milti hain (concave) ya jahan se aati dikhti hain (convex).
- **Focal length f** = PF.

## Concave aur convex
- **Concave** (andar ki taraf muda, jaise chammach ka andar): parallel rays ko **milata** hai (converging). Shaving mirror, torch reflector, dentist mirror.
- **Convex** (bahar ki taraf ubhra): parallel rays ko **phailata** hai (diverging). Gaadi ka rear-view mirror.

## Real aur virtual image
- **Real:** rays sach me milti hain; screen pe aa sakti hai; single mirror/lens se real object ki real image hamesha **ulti (inverted)**.
- **Virtual:** rays sirf milti hui **dikhti** hain (peeche extend karne pe); screen pe nahi aati; seedhi (erect).

> Plane mirror ki image virtual, seedhi, same size, aur mirror ke peeche utni hi doori pe jitna object aage. Iski focal length infinity maan sakte ho.

?> Ek mirror kisi bhi position pe object rakho, hamesha seedhi aur chhoti image deta hai. Kaun sa mirror? || Convex mirror. Isliye gaadi ke rear-view me lagta hai: bada area (wide field of view) dikhta hai.
` },
{ id: 'mirror', lv: 1, t: 'Spherical mirror: sign convention aur mirror formula', md: R`
## New Cartesian sign convention
1. Saari doori **pole (P)** se naapo.
2. **Incident light ki direction** me naapi doori **positive**, ulti direction me **negative**. (Object hamesha left me rakho, light left se right; to $u$ hamesha negative.)
3. Principal axis ke **upar** height positive, **neeche** negative.

=> Concave mirror: $f$ aur $R$ **negative**. Convex mirror: $f$ aur $R$ **positive**. Real image (mirror ke aage): $v$ negative. Virtual image (peeche): $v$ positive.

## f = R/2 (derivation, 2 marks)
Parallel ray mirror ke point M pe girti hai; M se axis pe perpendicular MD. CM normal hai, to angle of incidence $\theta = \angle MCP$. Reflected ray F se guzarti hai, aur exterior angle se $\angle MFP = 2\theta$.
$\tan\theta = \dfrac{MD}{CD}$, $\tan2\theta = \dfrac{MD}{FD}$. Chhote $\theta$ ke liye $\tan\theta\approx\theta$:
$$\frac{MD}{FD} = 2\frac{MD}{CD}\;\Rightarrow\; FD = \frac{CD}{2}$$
Paraxial rays ke liye D, P ke bilkul paas, to $f = \dfrac R2$.

## Mirror formula (derivation, 3 marks)
[[fig:mirror|Concave mirror: object C se aage]]
Object AB, image A'B'. Ray parallel to axis M pe reflect hoke F se jaati hai.
- $\triangle A'B'F \sim \triangle MPF$ (paraxial rays ke liye MP ko seedhi line maano, aur $PM = BA$):
$$\frac{B'A'}{BA} = \frac{B'F}{FP}$$
- $\triangle A'B'P \sim \triangle ABP$:
$$\frac{B'A'}{BA} = \frac{B'P}{BP}$$
- Dono barabar, aur $B'F = B'P - FP$:
$$\frac{B'P - FP}{FP} = \frac{B'P}{BP}$$
Signs lagao: $B'P = -v$, $FP = -f$, $BP = -u$:
$$\frac{-v + f}{-f} = \frac{-v}{-u}\;\Rightarrow\;\frac vf - 1 = \frac vu$$
Poore equation ko $v$ se divide karo:
$$\boxed{\frac1v + \frac1u = \frac1f}$$

## Magnification
$$m = \frac{h'}{h} = -\frac vu$$
$m$ negative: image ulti aur real. $m$ positive: seedhi aur virtual. $|m| > 1$: badi.

## Concave mirror: image kahan banti hai
| Object kahan | Image kahan | Nature |
|---|---|---|
| Infinity | F pe | real, ulti, bahut chhoti |
| C se aage | C aur F ke beech | real, ulti, chhoti |
| C pe | C pe | real, ulti, same size |
| C aur F ke beech | C se aage | real, ulti, badi |
| F pe | infinity | real, ulti, bahut badi |
| F aur P ke beech | mirror ke peeche | **virtual, seedhi, badi** (shaving mirror) |

Convex mirror: hamesha peeche, P aur F ke beech, virtual, seedhi, chhoti.

## Example 1 (concave)
$f = 15$ cm ka concave mirror, object 25 cm pe. $f = -15$, $u = -25$:
$$\frac1v = \frac1f - \frac1u = -\frac1{15} + \frac1{25}$$
$$= \frac{-5 + 3}{75} = -\frac2{75}\;\Rightarrow\; v = -37.5\text{ cm}$$
$m = -\dfrac vu = -\dfrac{-37.5}{-25} = -1.5$. Image mirror ke aage 37.5 cm pe, real, ulti, 1.5 guna badi.

## Example 2 (convex, NCERT)
4.5 cm ki needle convex mirror ($f = 15$ cm) se 12 cm door. $f = +15$, $u = -12$:
$$\frac1v = \frac1{15} + \frac1{12} = \frac{4 + 5}{60}\;\Rightarrow\;v = +6.7\text{ cm}$$
Image mirror ke peeche. $m = -\dfrac{6.7}{-12} = 0.56$, image height $= 4.5\times0.56 = 2.5$ cm, seedhi, virtual.

!> Formula me value daalte waqt sign ke saath daalo, aur answer ka sign padh ke nature batao. "$v$ negative aaya to galat hai" sochna galti hai: concave mirror ki real image ka $v$ negative hi hota hai.

?> Radius of curvature 36 cm ka concave mirror, 2.5 cm ki candle 27 cm pe. Screen kahan rakhein? || $f = -18$, $u = -27$: $\frac1v = -\frac1{18} + \frac1{27} = -\frac1{54}$, $v = -54$ cm. Screen mirror ke aage 54 cm pe. $m = -2$: image 5 cm, ulti.
` },
{ id: 'refraction', lv: 1, t: 'Refraction aur apparent depth', md: R`
## Refraction ke laws
Light ek medium se doosre me jaate waqt **mud** jaati hai.
1. Incident ray, refracted ray aur normal ek plane me.
2. **Snell's law:** $\dfrac{\sin i}{\sin r} = n_{21} = \dfrac{n_2}{n_1}$, yaani $n_1\sin i = n_2\sin r$.

## Refractive index
- Absolute: $n = \dfrac cv$ (vacuum me speed / medium me speed). Glass ~1.5, paani ~1.33, diamond ~2.42.
- Relative: $n_{21} = \dfrac{n_2}{n_1} = \dfrac{v_1}{v_2}$. Aur $n_{12} = \dfrac1{n_{21}}$.
- Rarer se denser ($n$ badhe): ray **normal ki taraf** mudti hai. Denser se rarer: normal se **door**.

=> Medium badalne pe **frequency nahi badalti**. Speed aur wavelength dono $n$ guna kam ho jaate hain: $\lambda_{medium} = \dfrac{\lambda_{vacuum}}{n}$.

## Glass slab
Parallel slab se nikli ray incident ray ke **parallel** hoti hai, bas thodi side me khisak jaati hai (lateral shift). Slab ke peeche object dekhne pe woh $t\left(1 - \dfrac1n\right)$ paas dikhta hai ($t$ = moti).

## Apparent depth
Paani ke andar padi cheez upar se dekho to **kam gehri** dikhti hai.
Seedha upar se dekhne pe:
$$\frac{\text{real depth}}{\text{apparent depth}} = n$$
Ooper uthne ki doori (normal shift) $= d\left(1 - \dfrac1n\right)$.

## Example (NCERT)
Tank me 12.5 cm paani; neeche padi needle microscope se 9.4 cm gehri dikhti hai.
- $n = \dfrac{12.5}{9.4} = 1.33$
- Paani ki jagah $n = 1.63$ wala liquid same height tak: apparent depth $= \dfrac{12.5}{1.63} = 7.67$ cm. Image 9.4 − 7.67 = **1.73 cm upar** aa gayi, to microscope ko 1.73 cm upar le jaana padega.

> Swimming pool asli se kam gehra dikhta hai, isliye bina andaaza lagaye kood jaana khatarnak hai. Paani me aadhi doobi pencil mudi hui dikhti hai: same reason.

?> 20 cm gehre paani ($n = 4/3$) me sikka kitni gehrai pe dikhega? || Apparent depth $= \dfrac{20}{4/3} = 15$ cm. Sikka 5 cm upar utha hua dikhta hai.
` },
{ id: 'tir', lv: 1, t: 'Total internal reflection aur optical fibre', md: R`
[[fig:tir|TIR: angle badhate jao to light bahar nikalna band]]
## Critical angle
Denser se rarer medium me jaati ray normal se door mudti hai. Angle of incidence badhate jao: ek angle pe refracted ray surface ke saath-saath ($r = 90^\circ$) chalti hai. Is $i$ ko **critical angle C** kehte hain.
$$n_1\sin C = n_2\sin90^\circ\;\Rightarrow\;\sin C = \frac{n_2}{n_1}$$
Denser medium se hawa me ($n_2 = 1$): $\sin C = \dfrac1n$.

## Total internal reflection (TIR)
$i > C$ hone pe light bilkul refract nahi hoti; **poori ki poori wapas** usi medium me reflect hoti hai. Koi energy loss nahi (isliye "total").

=> TIR ki **do conditions**: (1) light **denser se rarer** medium me ja rahi ho, (2) angle of incidence **critical angle se zyada** ho.

| Medium | $n$ | Critical angle (air ke saath) |
|---|---|---|
| Paani | 1.33 | 48.6° |
| Crown glass | 1.5 | 41.8° |
| Diamond | 2.42 | 24.4° |

## Applications
- **Diamond ki chamak:** $C$ sirf 24.4°, to andar gayi light baar-baar TIR karke kai jagah se nikalti hai. Cutting aisi ki zyada se zyada TIR ho.
- **Totally reflecting prism:** 45-90-45 prism me andar 45° pe ray girti hai (45° > 41.8°), TIR: ray 90° ya 180° mud jaati hai. Periscope, binoculars me mirror se behtar (poora reflect, koi silvering ghisti nahi).
- **Mirage:** garam sadak ke paas hawa rarer; door ki cheez se aati light baar-baar mudke TIR karti hai, neeche ulti image paani jaisi dikhti hai.
- **Optical fibre:** neeche dekho.

## Optical fibre
- Patli glass/quartz ki fibre: andar **core** (zyada $n_1$), bahar **cladding** (kam $n_2$).
- Ek sire se ghusi light core-cladding boundary pe baar-baar $i > C$ se TIR karti hai aur mudi hui fibre me bhi aage chalti rehti hai, bahut kam loss ke saath.
- Uses: telephone/internet signals (bahut zyada data), **endoscopy** (pet ke andar dekhna), decorative lamps.

## Example
Core $n_1 = 1.5$, cladding $n_2 = 1.45$: $\sin C = 1.45/1.5 = 0.967$, to $C = 75.2^\circ$. Andar ki rays core-cladding wall pe $75.2^\circ$ se zyada pe girni chahiye.

!> TIR air se glass me jaate waqt **kabhi nahi** hota (rarer se denser). Aur $\sin C = n_2/n_1$ me upar hamesha **chhota** $n$ aata hai.

?> Paani me bulb 80 cm gehra hai ($n = 1.33$). Surface ke kitne area se light bahar nikal sakti hai? || $\sin C = 1/1.33$, $C = 48.75^\circ$, radius $r = h\tan C = 0.8\times1.14 = 0.91$ m. Area $= \pi r^2 = 2.6$ m². Bahar sirf is circle se light aati hai.
` },
{ id: 'surface', lv: 2, t: 'Spherical surface pe refraction (derivation)', md: R`
Lens do curved surfaces se banta hai. Isliye pehle **ek** curved surface pe refraction ka formula chahiye; isi se lens maker's formula banega.

[[fig:surf|Convex surface: O se chali ray N pe mudke I pe]]
## Derivation (3 marks, board me aata hai)
Medium $n_1$ me object O, curved surface ka pole P, centre C, image I (medium $n_2$ me). Ray ON surface pe N pe girti hai; CN normal hai. N se axis pe perpendicular NM.

Chhote angles ke liye ($\tan\theta\approx\theta$):
$\angle NOM = \dfrac{MN}{OM}$, $\angle NCM = \dfrac{MN}{MC}$, $\angle NIM = \dfrac{MN}{MI}$
- $\triangle NOC$ ka exterior angle: $i = \angle NOM + \angle NCM$
- $\triangle NCI$: $r = \angle NCM - \angle NIM$
- Snell (chhote angles): $n_1 i = n_2 r$

Daalo:
$$n_1\left(\frac{MN}{OM} + \frac{MN}{MC}\right) = n_2\left(\frac{MN}{MC} - \frac{MN}{MI}\right)$$
MN cancel karo:
$$\frac{n_1}{OM} + \frac{n_2}{MI} = \frac{n_2 - n_1}{MC}$$
Paraxial: M ≈ P. Signs: $OM = -u$, $MI = +v$, $MC = +R$:
$$\boxed{\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}}$$

=> $n_1$ = jis medium me **object** hai, $n_2$ = jisme light **ja rahi** hai. $R$ ka sign bhi sign convention se: centre light ki direction me ho to positive.

## Example (NCERT)
Hawa me point source, glass surface ($n = 1.5$, $R = 20$ cm convex), source 100 cm door:
$$\frac{1.5}{v} - \frac{1}{-100} = \frac{1.5 - 1}{20}$$
$$\frac{1.5}{v} = 0.025 - 0.01 = 0.015\;\Rightarrow\; v = 100\text{ cm}$$
Real image glass ke andar 100 cm pe.

!> Surface concave ho (centre object ki taraf) to $R$ negative lagao. Ye ek sign poora answer badal deta hai.

?> Plane surface ($R = \infty$) ke liye formula kya banta hai? || $\dfrac{n_2}{v} = \dfrac{n_1}{u}$, yaani $v = \dfrac{n_2}{n_1}u$. Yahi apparent depth ka formula hai (paani se hawa me dekhne pe $n_2/n_1 = 1/n$).
` },
{ id: 'lens', lv: 2, t: "Lens: lens maker's formula, lens formula, power", md: R`
## Lens maker's formula (derivation, 3-5 marks)
Patla lens, refractive index $n_2$, bahar medium $n_1$. Do surfaces: radius $R_1$ (pehli), $R_2$ (doosri).

**Pehli surface** object O ki image $I_1$ banati hai (agar sirf glass hi hota):
$$\frac{n_2}{v_1} - \frac{n_1}{u} = \frac{n_2 - n_1}{R_1}$$
**Doosri surface** ke liye $I_1$ object hai (glass me), final image hawa me:
$$\frac{n_1}{v} - \frac{n_2}{v_1} = \frac{n_1 - n_2}{R_2}$$
**Jodo** ($n_2/v_1$ cancel):
$$\frac{n_1}{v} - \frac{n_1}{u} = (n_2 - n_1)\left(\frac1{R_1} - \frac1{R_2}\right)$$
$n_1$ se divide karo ($n_{21} = n_2/n_1$):
$$\frac1v - \frac1u = (n_{21} - 1)\left(\frac1{R_1} - \frac1{R_2}\right)$$
$u = \infty$ pe $v = f$, to **lens maker's formula**:
$$\boxed{\frac1f = (n_{21} - 1)\left(\frac1{R_1} - \frac1{R_2}\right)}$$
Upar wale equation me daalo to **thin lens formula**:
$$\boxed{\frac1v - \frac1u = \frac1f}$$

## Biconvex lens example
$R_1 = +20$ cm, $R_2 = -20$ cm, $n = 1.5$: $\dfrac1f = 0.5\left(\dfrac1{20} + \dfrac1{20}\right) = \dfrac1{20}$, $f = 20$ cm.
- **Paani me** ($n_w = 4/3$): $n_{21} = \dfrac{1.5}{4/3} = 1.125$, $\dfrac1f = 0.125\times\dfrac{2}{20}$, $f = 80$ cm. Converging hi hai, par kamzor.
- **Liquid $n = 1.6$ me**: $n_{21} = 0.9375$, $\dfrac1f = -0.0625\times0.1$, $f = -160$ cm: **diverging** ban gaya.

=> Lens ka $f$ medium pe depend karta hai (mirror ka nahi). Medium ka $n$ lens se zyada ho to convex lens diverging ban jaata hai.

[[fig:lens|Convex lens: object F aur 2F ke beech]]
## Magnification aur image table
$$m = \frac{h'}{h} = \frac vu$$
| Convex lens: object kahan | Image kahan | Nature |
|---|---|---|
| Infinity | F₂ pe | real, ulti, bahut chhoti |
| 2F₁ se aage | F₂ aur 2F₂ ke beech | real, ulti, chhoti |
| 2F₁ pe | 2F₂ pe | real, ulti, same size |
| F₁ aur 2F₁ ke beech | 2F₂ se aage | real, ulti, badi |
| F₁ pe | infinity | real, ulti, bahut badi |
| F₁ aur O ke beech | object ki taraf | **virtual, seedhi, badi** (magnifying glass) |

Concave lens: hamesha virtual, seedhi, chhoti, object ki taraf F aur O ke beech.

## Power
$$P = \frac1{f\text{ (metre me)}}\qquad\text{unit: dioptre (D)}$$
Convex: $P$ positive; concave: negative. $f = 50$ cm: $P = +2$ D. $P = -2.5$ D: $f = -40$ cm (concave).

## Example
$f = 10$ cm convex lens, 2 cm ki object 15 cm pe: $\dfrac1v = \dfrac1{10} + \dfrac1{-15} = \dfrac1{30}$, $v = 30$ cm. $m = \dfrac{30}{-15} = -2$: image 4 cm, ulti, real, lens ke doosri taraf.

!> Lens formula me **minus** hai ($\frac1v - \frac1u$), mirror me **plus** ($\frac1v + \frac1u$). Aur magnification: lens $m = v/u$, mirror $m = -v/u$. Ye do jagah sabse zyada marks katte hain.

?> Glass $n = 1.55$ se biconvex lens banana hai, dono surfaces same radius, $f = 20$ cm. Radius? || $\dfrac1{20} = 0.55\times\dfrac2R$, to $R = 22$ cm.
` },
{ id: 'combo', lv: 2, t: 'Lenses ka combination', md: R`
## Do patle lens contact me (derivation, 2-3 marks)
Pehla lens object ki image $I_1$ ($v_1$) banata hai: $\dfrac1{v_1} - \dfrac1u = \dfrac1{f_1}$
$I_1$ doosre lens ke liye object hai (contact me, to doori same): $\dfrac1v - \dfrac1{v_1} = \dfrac1{f_2}$
Jodo:
$$\frac1v - \frac1u = \frac1{f_1} + \frac1{f_2}$$
Ye ek hi lens jaisa hai jiska focal length $F$ ho:
$$\boxed{\frac1F = \frac1{f_1} + \frac1{f_2},\quad P = P_1 + P_2}$$
Magnification multiply hota hai: $m = m_1m_2$.

## Example
$f_1 = +10$ cm aur $f_2 = -15$ cm contact me: $\dfrac1F = \dfrac1{10} - \dfrac1{15} = \dfrac1{30}$, $F = +30$ cm, $P = +3.33$ D (converging).

## Lenses doori pe (step by step)
Rule: pehle lens ki image ko doosre lens ka object maano, aur **naya $u$ doosre lens se** naapo.

**Example:** convex $f_1 = 10$ cm, object 15 cm pe. Uske 40 cm aage concave $f_2 = -10$ cm.
1. Lens 1: $\dfrac1{v_1} = \dfrac1{10} - \dfrac1{15} = \dfrac1{30}$, $v_1 = 30$ cm, $m_1 = -2$.
2. $I_1$ lens 2 se $40 - 30 = 10$ cm **pehle** hai: $u_2 = -10$ cm.
3. Lens 2: $\dfrac1{v_2} = -\dfrac1{10} + \dfrac1{-10} = -\dfrac2{10}$, $v_2 = -5$ cm, $m_2 = \dfrac{-5}{-10} = 0.5$.
4. Final image lens 2 se 5 cm pehle (virtual), $m = m_1m_2 = -1$: ulti, same size.

## Virtual object
Agar converging beam lens tak pahunchne se pehle hi kat jaaye, to jis point pe beam milne wala tha woh **virtual object** hai: $u$ **positive**.
NCERT: beam P pe milne wali thi, convex lens ($f = 20$) P se 12 cm pehle: $u = +12$, $\dfrac1v = \dfrac1{20} + \dfrac1{12}$, $v = 7.5$ cm. Concave ($f = -16$) ho to $\dfrac1v = -\dfrac1{16} + \dfrac1{12} = \dfrac1{48}$, $v = 48$ cm.

> Camera aur microscope ke objective me kai lens jod ke ek lens ki tarah use karte hain: magnification badhta hai aur defects (aberration) kam hote hain.

?> $P_1 = +5$ D aur $P_2 = -3$ D contact me. Combination ka $f$? || $P = +2$ D, $f = +50$ cm (converging).
` },
{ id: 'prism', lv: 2, t: 'Prism aur minimum deviation', md: R`
[[fig:prism|Prism se refraction (minimum deviation)]]
## Geometry
Prism angle $A$. Pehli face pe incidence $i$, refraction $r_1$; doosri face pe andar $r_2$, bahar emergence $e$.
- Dono normals aur prism ke edges se bane quadrilateral se: $\boxed{r_1 + r_2 = A}$
- Deviation pehli face pe $(i - r_1)$, doosri pe $(e - r_2)$:
$$\delta = (i - r_1) + (e - r_2) = i + e - A$$

## Minimum deviation (derivation, 3 marks)
[[fig:dev|δ vs i graph: ek minimum]]
$i$ badhao to $\delta$ pehle ghatta hai, ek minimum $\delta_m$ pe pahunchta hai, phir badhta hai. Minimum pe ray **symmetric** jaati hai:
$$i = e,\qquad r_1 = r_2 = r = \frac A2$$
Ray andar base ke parallel (isosceles/equilateral prism me). Tab $\delta_m = 2i - A$, yaani $i = \dfrac{A + \delta_m}2$. Snell:
$$\boxed{n = \frac{\sin\frac{A + \delta_m}{2}}{\sin\frac A2}}$$

## Thin prism ($A$ chhota)
Sab angles chhote: $i\approx nr_1$, $e\approx nr_2$:
$$\delta = n(r_1 + r_2) - A = (n - 1)A$$

## Examples
1. $A = 60^\circ$, $\delta_m = 30^\circ$: $n = \dfrac{\sin45^\circ}{\sin30^\circ} = \sqrt2 = 1.414$. Us waqt $i = 45^\circ$.
2. $n = 1.5$, $A = 60^\circ$: $\sin\dfrac{60 + \delta_m}2 = 1.5\times0.5 = 0.75$, $\dfrac{60 + \delta_m}2 = 48.6^\circ$, $\delta_m = 37.2^\circ$.
3. Thin prism $A = 4^\circ$, $n = 1.5$: $\delta = 0.5\times4 = 2^\circ$.

## Dispersion (sirf idea)
$n$ wavelength pe depend karta hai: **violet ke liye zyada**, red ke liye kam. Isliye violet zyada mudta hai aur white light prism se rangon me bat jaati hai. Isi wajah se lens ka focal length violet ke liye thoda chhota hota hai. (Dispersion ki detailed theory is saal syllabus me nahi.)

!> Graph me $\delta$ kabhi zero tak nahi aata, aur minimum ke dono taraf curve symmetric nahi hota. $\delta_m$ pe $i = e$ hota hai, $i = 0$ nahi.

?> Kisi prism ke liye $\delta = 40^\circ$ do alag $i$ pe milta hai: $i_1 = 35^\circ$. Doosra $i$ kya hoga agar $A = 60^\circ$? || Reversibility: ray ulti chalao to $i$ aur $e$ badal jaate hain, $\delta$ same. $e_1 = \delta + A - i_1 = 40 + 60 - 35 = 65^\circ$. To doosra $i = 65^\circ$.
` },
{ id: 'microscope', lv: 2, t: 'Microscope: simple aur compound', md: R`
## Angular magnification
Cheez badi tab dikhti hai jab aankh pe **bada angle** banaye. Nange aankh se sabse achha tab dikhta hai jab object **near point** ($D = 25$ cm) pe ho. Magnifying power $m = \dfrac{\beta}{\alpha}$ (instrument se angle / near point pe nange aankh ka angle).

## Simple microscope (magnifying glass)
Convex lens, object $F$ ke andar: virtual, seedhi, badi image.
- Image near point pe: $m = 1 + \dfrac Df$
- Image infinity pe (aankh relaxed): $m = \dfrac Df$

$f = 5$ cm: $m = 6$ (near point) ya 5 (infinity).

[[fig:micro|Compound microscope (normal adjustment)]]
## Compound microscope
- **Objective:** chhota $f_o$, chhota aperture. Object $F_o$ se thoda bahar: **real, ulti, badi** image (pehli image).
- **Eyepiece:** ye pehli image ko simple microscope ki tarah aur bada karta hai. Final image **ulti** (object ke respect me), virtual.
$$m = m_om_e,\qquad m_o = \frac{v_o}{u_o}\approx\frac L{f_o}$$
($L$ = tube length: objective ke second focus aur eyepiece ke first focus ke beech ki doori.)
- Final image near point pe: $m_e = 1 + \dfrac D{f_e}$
- Final image infinity pe (normal adjustment): $m_e = \dfrac D{f_e}$, aur
$$\boxed{m\approx\frac L{f_o}\cdot\frac D{f_e}}$$

=> Zyada magnification ke liye **dono** lens ka focal length **chhota**.

## Example (NCERT)
$f_o = 2.0$ cm, $f_e = 6.25$ cm, lenses ke beech 15 cm.
**(a) Final image 25 cm pe:** eyepiece: $v_e = -25$, $\dfrac1{u_e} = \dfrac1{v_e} - \dfrac1{f_e} = -0.04 - 0.16$, $u_e = -5$ cm. Pehli image objective se $15 - 5 = 10$ cm: $v_o = 10$. $\dfrac1{u_o} = \dfrac1{10} - \dfrac12 = -0.4$, $u_o = -2.5$ cm.
$m = \dfrac{v_o}{|u_o|}\left(1 + \dfrac D{f_e}\right) = 4\times5 = 20$.
**(b) Final image infinity pe:** $u_e = -6.25$, $v_o = 8.75$ cm, $\dfrac1{u_o} = \dfrac1{8.75} - \dfrac12$, $u_o = -2.59$ cm. $m = \dfrac{8.75}{2.59}\times\dfrac{25}{6.25} = 13.5$.

!> Ray diagram me arrows lagana, pehli image ka **real** hona (solid line) aur final image ka virtual hona (dashed) dikhana zaroori hai. Bina arrow ke diagram ke marks kat-te hain.

?> Microscope ka objective chhota focal length aur chhota aperture kyun? || Chhota $f_o$ se $m_o = L/f_o$ bada. Object bahut paas aur chhota hota hai, to bada aperture nahi chahiye; chhota aperture se aberration bhi kam.
` },
{ id: 'telescope', lv: 2, t: 'Telescope: refracting aur reflecting', md: R`
[[fig:tele|Astronomical telescope (normal adjustment)]]
## Refracting (astronomical) telescope
- **Objective:** bada $f_o$, **bada aperture**. Door ki cheez (star) ki real, ulti image apne focus pe banata hai.
- **Eyepiece:** chhota $f_e$; us image ko bada karke dikhata hai.
- **Normal adjustment:** pehli image eyepiece ke focus pe; final image **infinity** pe. Tube length $L = f_o + f_e$.
$$\boxed{m = \frac\beta\alpha = \frac{f_o}{f_e}}$$
- Final image near point pe: $m = \dfrac{f_o}{f_e}\left(1 + \dfrac{f_e}D\right)$.

Bada aperture kyun: zyada light pakadta hai, to dhundhle tare bhi dikhte hain aur image saaf (detail) aati hai.

## Examples (NCERT)
1. $f_o = 140$ cm, $f_e = 5$ cm: normal adjustment $m = 28$, length 145 cm. Final image 25 cm pe: $m = 28\times1.2 = 33.6$.
2. Bada telescope, $f_o = 15$ m, $f_e = 1$ cm: $m = 1500$. Moon (diameter $3.48\times10^6$ m, doori $3.8\times10^8$ m) ki objective se bani image ka size $= f_o\times\dfrac{3.48\times10^6}{3.8\times10^8} = 15\times9.16\times10^{-3} = 0.137$ m = **13.7 cm**.

## Reflecting telescope (Cassegrain)
Objective lens ki jagah bada **concave (paraboloidal) mirror**. Light ek chhote convex secondary mirror se wapas aake primary mirror ke beech ke chhed se eyepiece tak jaati hai.

**Refracting se behtar kyun (board me 2-3 marks):**
1. **Chromatic aberration nahi** (mirror me dispersion nahi).
2. Paraboloidal mirror se **spherical aberration** bhi hata sakte hain.
3. Mirror sirf ek side polish karna padta hai, aur peeche se support ho sakta hai; bada lens bhari aur toot-ne wala hota hai, sirf kinaaron se pakad sakte hain.
4. Bada aperture sasta: zyada light.

!> Telescope me objective ka $f$ **bada**, microscope me **chhota**. Ulta mat likhna. Dono me eyepiece ka $f$ chhota.

?> Normal adjustment me $f_o = 1$ m, $f_e = 5$ cm. $m$ aur tube length? || $m = \dfrac{100}{5} = 20$; $L = 105$ cm.
` },
{ id: 'competency', lv: 3, t: 'Competency: graphs, lens in liquid, real cases', md: R`
## Graphs jo pooche jaate hain
- **$\frac1v$ vs $\frac1u$ (convex lens):** $\frac1v = \frac1u + \frac1f$: seedhi line, slope $+1$, intercept $\frac1f$.
- **$\delta$ vs $i$ (prism):** U jaisa curve, minimum $\delta_m$ pe $i = e$.
- **$v$ vs $u$ (concave mirror, real image):** hyperbola; $u = v = 2f$ pe dono barabar (C pe object).

## Lens ka behaviour medium me
$\dfrac1f\propto\left(\dfrac{n_{lens}}{n_{medium}} - 1\right)$:
| Condition | Convex lens |
|---|---|
| $n_{medium} < n_{lens}$ (paani) | converging, $f$ bada |
| $n_{medium} = n_{lens}$ | lens **gayab** (koi bending nahi), $P = 0$ |
| $n_{medium} > n_{lens}$ | **diverging** |

**Hawa ka bubble paani me** = concave jaisi shape ke bina bhi: biconvex shape ka air bubble paani me **diverging lens** ki tarah kaam karta hai (kyunki andar $n$ kam).

## Real-life cases
- **Rear-view mirror:** convex; image chhoti, par field of view bada.
- **Shaving / makeup mirror:** concave; chehra F ke andar, image seedhi aur badi.
- **Torch / headlight:** bulb concave mirror ke focus pe: parallel beam.
- **Solar cooker:** concave mirror sunlight ko focus pe jama karta hai.
- **Endoscope:** optical fibres ka bundle, TIR.

## Half-covered lens
Lens ka aadha hissa kaala kar do: **poori image** banti hai (har point se aane wali rays ab bhi lens ke bache hisse se guzarti hain), bas **brightness kam** (aadhi light).

## Lens ko kaatna
- Principal axis ke **along** (upar-neeche do tukde): har tukde ka $f$ **same**.
- Axis ke **perpendicular** (biconvex ko beech se do plano-convex me): har tukda $\dfrac1{f'} = (n-1)\dfrac1R$, yaani $f' = 2f$.

*> Case-based sawal me pehle data likho, phir formula; aakhri sub-part aksar "kyun" wala hota hai: TIR, aperture, ya sign ka reason ek line me likho.

?> Biconvex lens ($f = 20$ cm) ko axis ke perpendicular beech se kaata. Ek tukde ka focal length? || 40 cm (har tukda plano-convex, ek hi curved surface).
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## 1. Real image ke liye minimum doori = 4f
Convex lens se object aur uski real image ke beech doori $D = |u| + v$. Minimum tab jab $|u| = v = 2f$: $D_{min} = 4f$. Isse kam doori pe screen pe image nahi aa sakti.

## 2. Displacement method
Object aur screen ke beech fixed doori $D$ ($> 4f$). Lens ki do positions pe sharp image aati hai, jinke beech doori $d$:
$$f = \frac{D^2 - d^2}{4D}$$
$D = 100$ cm, $d = 60$ cm: $f = \dfrac{10000 - 3600}{400} = 16$ cm. (Check: positions pe $u = 20$, $v = 80$: $\frac1{80} + \frac1{20} = \frac1{16}$ ✓.)

## 3. Silvered lens = mirror
Plano-convex lens ($R$, $n$) ki **plane** side silver ki: light lens se do baar guzarti hai aur plane mirror se reflect:
$P = 2P_{lens} + P_{mirror} = \dfrac{2(n-1)}R$, to ye concave mirror jaisa, $F = \dfrac R{2(n-1)}$. $n = 1.5$, $R = 20$: $F = 20$ cm.

## 4. Prism se ray nikle hi nahi
Doosri face pe $r_2 > C$ ho to TIR, ray bahar nahi aayegi. $r_1\le C$ hamesha (kyunki $i\le90^\circ$), aur $r_2 = A - r_1$. Agar $A > 2C$ to **kisi bhi** $i$ pe ray nahi niklegi. $n = 1.5$: $2C = 83.6^\circ$.

## 5. Snell's window
Paani me $h$ gehrai pe source/aankh: surface pe radius $r = h\tan C = \dfrac h{\sqrt{n^2 - 1}}$ ke circle se hi light aar-paar hoti hai. Machhli ko poora bahar ka aasmaan is ek circle me dikhta hai.

## 6. Three-lens system (NCERT)
$f_1 = +10$, $f_2 = -10$, $f_3 = +30$ cm, har lens 5 cm door. Object pehle lens se 30 cm.
- Lens 1: $\frac1{v_1} = \frac1{10} - \frac1{30}$, $v_1 = 15$ cm.
- Lens 2 se $15 - 5 = 10$ cm aage (virtual object): $u_2 = +10$, $\frac1{v_2} = -\frac1{10} + \frac1{10} = 0$: $v_2 = \infty$ (parallel beam).
- Lens 3: parallel rays, image focus pe: **30 cm** teesre lens ke aage.

## 7. Slab aur mirror ke saamne
Mirror ke aage $t$ moti glass slab rakho: object ki image utni hi shift ho jaati hai jitna object slab se "paas" dikhta hai, $t\left(1 - \frac1n\right)$, aur ye effect reflection ke baad bhi lagta hai (light do baar slab se guzarti hai, to mirror se image ki shift $2t(1 - \frac1n)$ tak ho sakti hai, setup dekh ke).

*> Max level wale sawalon me diagram zaroor banao aur har step pe naya $u$ likho. Jaldbazi me pichhle lens se naapi doori use karna sabse common galti hai.

?> $f = 15$ cm convex lens se screen pe real image chahiye. Object aur screen ke beech kam se kam kitni doori? || $4f = 60$ cm.
` }
],
fs: R`
## Sign convention
- Saari doori pole / optical centre se; incident light ki direction me positive.
- Concave mirror, concave lens: $f$ negative. Convex mirror, convex lens: $f$ positive.
- Object hamesha left: $u$ negative (virtual object ho to positive).

## Mirror
- $f = \dfrac R2$, $\dfrac1v + \dfrac1u = \dfrac1f$, $m = -\dfrac vu = \dfrac{h'}h$

## Refraction
- $n_1\sin i = n_2\sin r$, $n = \dfrac cv$, $\lambda_m = \dfrac\lambda n$ (frequency same)
- Apparent depth $= \dfrac{\text{real}}n$; slab shift $= t\left(1 - \dfrac1n\right)$
- $\sin C = \dfrac{n_2}{n_1}$ (denser $n_1$), air ke saath $\sin C = \dfrac1n$

## Spherical surface aur lens
- $\dfrac{n_2}v - \dfrac{n_1}u = \dfrac{n_2 - n_1}R$
- $\dfrac1f = (n_{21} - 1)\left(\dfrac1{R_1} - \dfrac1{R_2}\right)$
- $\dfrac1v - \dfrac1u = \dfrac1f$, $m = \dfrac vu$
- $P = \dfrac1{f(\text{m})}$ dioptre; contact me $P = P_1 + P_2$, $m = m_1m_2$

## Prism
- $r_1 + r_2 = A$, $\delta = i + e - A$
- $n = \dfrac{\sin\frac{A + \delta_m}2}{\sin\frac A2}$; thin prism $\delta = (n-1)A$

## Instruments ($D = 25$ cm)
- Simple microscope: $m = 1 + \dfrac Df$ (near point), $\dfrac Df$ (infinity)
- Compound: $m = m_om_e$, $m\approx\dfrac L{f_o}\dfrac D{f_e}$ (infinity), $m_e = 1 + \dfrac D{f_e}$ (near point)
- Telescope: $m = \dfrac{f_o}{f_e}$, $L = f_o + f_e$; near point $m = \dfrac{f_o}{f_e}\left(1 + \dfrac{f_e}D\right)$

## Max level
- Real image ke liye min doori $4f$; displacement $f = \dfrac{D^2 - d^2}{4D}$
- Silvered plano-convex (plane side): $F = \dfrac R{2(n-1)}$
- $A > 2C$: prism se ray nahi niklegi
`,
qs: R`
=== L1 mcq | Focal length sign
A concave mirror has a radius of curvature of 30 cm. Using the New Cartesian sign convention, its focal length is:
(a) +15 cm
(b) −15 cm
(c) −30 cm
(d) +30 cm
>> b
$f = R/2$, aur concave mirror ka $R$ negative: $f = -15$ cm.

=== L1 mcq | Convex mirror image
The image formed by a convex mirror of a real object is always:
(a) real, inverted and diminished
(b) virtual, erect and magnified
(c) virtual, erect and diminished
(d) real, erect and magnified
>> c
Convex mirror hamesha peeche, chhoti, seedhi, virtual image deta hai.

=== L1 mcq | What stays same
When light passes from air into glass, which of the following does NOT change?
(a) speed
(b) wavelength
(c) direction (for oblique incidence)
(d) frequency
>> d
Frequency source tay karta hai; speed aur wavelength $n$ guna kam ho jaate hain.

=== L1 mcq | Critical angle of glass
The critical angle for a glass-air interface ($n = 1.5$) is about:
(a) 41.8°
(b) 30°
(c) 48.6°
(d) 60°
>> a
$\sin C = 1/1.5 = 0.667$, $C = 41.8^\circ$.

=== L1 mcq | Power of lens
The power of a convex lens of focal length 50 cm is:
(a) +0.5 D
(b) −2 D
(c) +2 D
(d) +50 D
>> c
$P = 1/f = 1/0.5 = +2$ D.

=== L1 mcq | Optical fibre principle
Optical fibres transmit light by:
(a) refraction only
(b) total internal reflection
(c) dispersion
(d) scattering
>> b
Core-cladding boundary pe baar-baar TIR.

=== L1 mcq | Apparent depth
A coin lies at the bottom of a tank filled with water ($n = 4/3$) to a depth of 20 cm. Seen from directly above, it appears to be at a depth of:
(a) 26.7 cm
(b) 20 cm
(c) 10 cm
(d) 15 cm
>> d
Apparent depth $= 20/(4/3) = 15$ cm.

=== L1 mcq | Telescope magnification
In normal adjustment, the magnifying power of an astronomical telescope is:
(a) $f_o/f_e$
(b) $f_e/f_o$
(c) $f_o + f_e$
(d) $f_of_e$
>> a
$m = f_o/f_e$; tube length $f_o + f_e$.

=== L1 mcq | Thin prism deviation
The deviation produced by a thin prism of angle $A$ and refractive index $n$ is:
(a) $nA$
(b) $(n + 1)A$
(c) $A/n$
(d) $(n - 1)A$
>> d
Chhote angles: $\delta = (n - 1)A$.

=== L1 vsa | Conditions for TIR
State the two conditions for total internal reflection. Name one application.
>> Denser to rarer; i > C
(1) Light optically denser medium se rarer medium me ja rahi ho. (2) Angle of incidence critical angle se zyada ho.
Application: optical fibre (ya diamond ki chamak, totally reflecting prism).

=== L1 vsa | Power and nature
A lens has a power of −4 D. Find its focal length and state whether it is converging or diverging.
>> −25 cm, diverging
$f = 1/P = -0.25$ m $= -25$ cm. Negative: concave lens, diverging.

=== L1 vsa | Telescope objective
Why should the objective of an astronomical telescope have a large focal length and a large aperture?
>>
Bada $f_o$: $m = f_o/f_e$ bada hota hai.
Bada aperture: zyada light pakadta hai, to dhundhli cheezein bhi chamakdaar aur saaf dikhti hain.

=== L2 num | Concave mirror image
An object is placed 25 cm in front of a concave mirror of focal length 15 cm. Find the position, magnification and nature of the image.
>> v = −37.5 cm, m = −1.5
$f = -15$, $u = -25$: $\dfrac1v = -\dfrac1{15} + \dfrac1{25} = -\dfrac2{75}$, $v = -37.5$ cm.
$m = -\dfrac vu = -1.5$: real, ulti, 1.5 guna badi, mirror ke aage 37.5 cm pe.

=== L2 num | Convex mirror image
An object is 30 cm in front of a convex mirror of focal length 20 cm. Find the image position and magnification.
>> v = +12 cm, m = 0.4
$f = +20$, $u = -30$: $\dfrac1v = \dfrac1{20} + \dfrac1{30} = \dfrac5{60}$, $v = +12$ cm (peeche).
$m = -\dfrac{12}{-30} = +0.4$: virtual, seedhi, chhoti.

=== L2 sa | Mirror formula
Derive the mirror formula for a concave mirror forming a real image of an object placed beyond its centre of curvature. Draw the ray diagram.
>>
(1) Diagram: object AB, ray parallel to axis reflect hoke F se, ray C se wapas usi line pe; image A'B' C aur F ke beech.
(1) $\triangle A'B'F\sim\triangle MPF$: $\dfrac{B'A'}{BA} = \dfrac{B'F}{FP}$ (PM = BA); $\triangle A'B'P\sim\triangle ABP$: $\dfrac{B'A'}{BA} = \dfrac{B'P}{BP}$.
(1) $\dfrac{B'P - FP}{FP} = \dfrac{B'P}{BP}$; $B'P = -v$, $FP = -f$, $BP = -u$ daalne pe $\dfrac1v + \dfrac1u = \dfrac1f$.

=== L2 sa | Spherical surface formula
Derive the relation $\dfrac{n_2}{v} - \dfrac{n_1}{u} = \dfrac{n_2 - n_1}{R}$ for refraction at a convex spherical surface, when the object is in the rarer medium ($n_1$) and a real image is formed in the denser medium ($n_2$).
>>
(1) Diagram + small angles: $\angle NOM = MN/OM$, $\angle NCM = MN/MC$, $\angle NIM = MN/MI$.
(1) $i = \angle NOM + \angle NCM$, $r = \angle NCM - \angle NIM$, Snell $n_1i = n_2r$.
(1) $\dfrac{n_1}{OM} + \dfrac{n_2}{MI} = \dfrac{n_2 - n_1}{MC}$; $OM = -u$, $MI = v$, $MC = R$ se result.

=== L2 la 5 | Lens maker's formula
(a) Derive the lens maker's formula for a thin double convex lens. (b) A double convex lens of glass ($n = 1.5$) has both radii of curvature equal to 20 cm. Find its focal length in air and in water ($n = 4/3$).
>> f = 20 cm (air), 80 cm (water)
(a) (3) Pehli surface: $\dfrac{n_2}{v_1} - \dfrac{n_1}{u} = \dfrac{n_2 - n_1}{R_1}$. Doosri surface ($I_1$ object): $\dfrac{n_1}{v} - \dfrac{n_2}{v_1} = \dfrac{n_1 - n_2}{R_2}$. Jodne pe $\dfrac1v - \dfrac1u = (n_{21} - 1)\left(\dfrac1{R_1} - \dfrac1{R_2}\right)$; $u = \infty$, $v = f$ se $\dfrac1f = (n_{21} - 1)\left(\dfrac1{R_1} - \dfrac1{R_2}\right)$.
(b) (2) Hawa: $\dfrac1f = 0.5\times\dfrac2{20}$, $f = 20$ cm. Paani: $n_{21} = 1.125$, $\dfrac1f = 0.125\times0.1$, $f = 80$ cm.

=== L2 sa | Prism formula
Show that for a prism, $n = \dfrac{\sin\frac{A + \delta_m}{2}}{\sin\frac A2}$. Draw the ray diagram for minimum deviation.
>>
(1) Diagram: $i$, $r_1$, $r_2$, $e$, $\delta$; quadrilateral se $r_1 + r_2 = A$; $\delta = i + e - A$.
(1) Minimum deviation pe $i = e$, $r_1 = r_2 = A/2$; $\delta_m = 2i - A$, $i = \dfrac{A + \delta_m}2$.
(1) Snell: $n = \dfrac{\sin i}{\sin r} = \dfrac{\sin\frac{A + \delta_m}2}{\sin\frac A2}$.

=== L2 num | Prism minimum deviation
The angle of minimum deviation for a prism of angle 60° is 30°. Find the refractive index of the prism and the angle of incidence at minimum deviation.
>> n = √2 ≈ 1.414, i = 45°
$n = \dfrac{\sin45^\circ}{\sin30^\circ} = \dfrac{1/\sqrt2}{1/2} = \sqrt2 = 1.414$.
$i = \dfrac{A + \delta_m}2 = 45^\circ$.

=== L2 mcq | Lenses in contact
A convex lens of focal length 10 cm is placed in contact with a concave lens of focal length 15 cm. The combination has a focal length of:
(a) +6 cm
(b) −30 cm
(c) +25 cm
(d) +30 cm
>> d
$\dfrac1F = \dfrac1{10} - \dfrac1{15} = \dfrac1{30}$: $F = +30$ cm, converging.

=== L2 num | Convex lens image
A 2 cm tall object is placed 15 cm from a convex lens of focal length 10 cm. Find the position, size and nature of the image.
>> v = 30 cm, image 4 cm, inverted
$\dfrac1v = \dfrac1{10} - \dfrac1{15} = \dfrac1{30}$, $v = +30$ cm. $m = \dfrac{30}{-15} = -2$: image 4 cm, ulti, real, lens ke doosri taraf.

=== L2 vsa | Diamond sparkle
Why does a diamond sparkle more than a glass piece cut in the same shape?
>>
Diamond ka $n = 2.42$, critical angle sirf $24.4^\circ$ (glass ka $41.8^\circ$). Andar gayi light ki zyada tar rays $C$ se bade angle pe surfaces pe girti hain aur baar-baar TIR karti hain, phir kuch hi jagahon se tez roshni ki tarah nikalti hain. Isliye chamak.

=== L2 sa | Compound microscope
Draw a ray diagram of a compound microscope with the final image at infinity. Write the expression for its magnifying power. Why are both lenses of short focal length?
>>
(1) Diagram: object $F_o$ se thoda bahar; real, ulti, badi pehli image eyepiece ke focus pe; nikalti rays parallel.
(1) $m = m_om_e\approx\dfrac L{f_o}\cdot\dfrac D{f_e}$.
(1) $m$ dono focal lengths ke ulte proportional hai, to dono chhote hone se magnification zyada.

=== L2 la 5 | Microscope numerical
A compound microscope has an objective of focal length 2.0 cm and an eyepiece of focal length 6.25 cm, separated by 15 cm. How far from the objective should an object be placed to obtain the final image (a) at 25 cm, (b) at infinity? Find the magnifying power in each case.
>> (a) 2.5 cm, m = 20 (b) 2.59 cm, m = 13.5
(a) Eyepiece: $v_e = -25$, $\dfrac1{u_e} = -\dfrac1{25} - \dfrac1{6.25} = -0.2$, $u_e = -5$ cm. $v_o = 15 - 5 = 10$ cm; $\dfrac1{u_o} = \dfrac1{10} - \dfrac12$, $u_o = -2.5$ cm. $m = \dfrac{10}{2.5}\left(1 + \dfrac{25}{6.25}\right) = 4\times5 = 20$.
(b) $u_e = -6.25$ cm, $v_o = 8.75$ cm; $\dfrac1{u_o} = \dfrac1{8.75} - \dfrac12$, $u_o = -2.59$ cm. $m = \dfrac{8.75}{2.59}\times\dfrac{25}{6.25} = 13.5$.

=== L2 sa | Telescope and reflecting type
Draw the ray diagram of an astronomical telescope in normal adjustment and write its magnifying power. Give two advantages of a reflecting telescope over a refracting one.
>>
(1) Diagram: parallel rays objective se focus pe ulti image; eyepiece ka focus same point pe; nikalti rays parallel, bade angle pe.
(1) $m = f_o/f_e$, length $f_o + f_e$.
(1) Reflecting: chromatic aberration nahi; paraboloidal mirror se spherical aberration nahi; mirror halka aur peeche se support ho sakta hai, bada aperture sasta.

=== L2 num | Moon image
The objective of a large telescope has a focal length of 15 m and the eyepiece 1.0 cm. Find the angular magnification. Find the diameter of the image of the Moon formed by the objective (Moon's diameter $3.48\times10^6$ m, radius of its orbit $3.8\times10^8$ m).
>> m = 1500, 13.7 cm
$m = \dfrac{15}{0.01} = 1500$.
Moon ka angle $\alpha = \dfrac{3.48\times10^6}{3.8\times10^8} = 9.16\times10^{-3}$ rad. Image size $= f_o\alpha = 15\times9.16\times10^{-3} = 0.137$ m = 13.7 cm.

=== L2 mcq | Object inside focus
An object is placed between the pole and the focus of a concave mirror. The image is:
(a) real, inverted and magnified
(b) virtual, erect and magnified
(c) real, inverted and diminished
(d) virtual, erect and diminished
>> b
F ke andar object: image mirror ke peeche, seedhi, badi (shaving mirror).

=== L2 mcq | Lens in denser liquid
A biconvex glass lens ($n = 1.5$) is immersed in a liquid of refractive index 1.6. The lens will:
(a) act as a converging lens of larger focal length
(b) act as a converging lens of smaller focal length
(c) behave like a plane glass sheet
(d) act as a diverging lens
>> d
$n_{21} = 1.5/1.6 < 1$, to $\dfrac1f$ negative: diverging. ($f = -160$ cm, agar $R = 20$ cm.)

=== L3 case 4 | Case: optical fibre
An optical fibre has a core of refractive index 1.50 surrounded by a cladding of refractive index 1.45. Light entering one end travels long distances inside the core with very little loss, even when the fibre is bent.
(i) Find the critical angle at the core-cladding boundary.
(ii) Why must the cladding have a lower refractive index than the core?
(iii) Which phenomenon allows the light to follow a bent fibre?
(iv) State one use of optical fibres in medicine.
>> (i) 75.2°
(i) $\sin C = \dfrac{1.45}{1.50} = 0.967$, $C = 75.2^\circ$.
(ii) TIR sirf denser se rarer jaate waqt hota hai; core denser hona chahiye.
(iii) Total internal reflection: har bend pe bhi ray boundary pe $C$ se bade angle pe girti hai.
(iv) Endoscopy (sharir ke andar dekhna).

=== L3 case 4 | Case: microscope in the lab
A student builds a compound microscope with an objective of focal length 1.0 cm and an eyepiece of focal length 5.0 cm, with a tube length of 16 cm. She views with a relaxed eye (final image at infinity), $D = 25$ cm.
(i) Which lens should have the shorter focal length?
(ii) Find the approximate magnifying power.
(iii) If the eyepiece is replaced by one of focal length 2.5 cm, what is the new magnifying power?
(iv) Is the final image erect or inverted with respect to the object?
>> (ii) 80 (iii) 160
(i) Objective (1.0 cm).
(ii) $m\approx\dfrac L{f_o}\cdot\dfrac D{f_e} = \dfrac{16}{1}\times\dfrac{25}{5} = 80$.
(iii) $16\times\dfrac{25}{2.5} = 160$.
(iv) Inverted: objective ulti image banata hai, eyepiece use seedha nahi karta.

=== L3 ar | Lens in water
**Assertion (A):** The focal length of a glass convex lens increases when it is immersed in water.
**Reason (R):** The refractive index of glass relative to water is less than its refractive index relative to air.
>> a
$\dfrac1f\propto(n_{21} - 1)$: paani me $n_{21} = 1.125$ (hawa me 1.5), to $\dfrac1f$ chhota, $f$ bada. R hi A ki wajah hai.

=== L3 ar | Rear-view mirror
**Assertion (A):** Convex mirrors are used as rear-view mirrors in vehicles.
**Reason (R):** The focal length of a convex mirror is taken as positive in the New Cartesian sign convention.
>> b
Dono sahi. Par rear-view me use ki wajah wide field of view aur hamesha seedhi image hai, sign convention nahi.

=== L3 ar | Telescope final image
**Assertion (A):** The magnifying power of an astronomical telescope in normal adjustment is $f_o/f_e$.
**Reason (R):** In normal adjustment, the final image is formed at the least distance of distinct vision.
>> c
A sahi. R galat: normal adjustment me final image infinity pe hoti hai.

=== L3 ar | TIR direction
**Assertion (A):** Total internal reflection can take place when light travels from air into glass.
**Reason (R):** For total internal reflection, light must travel from an optically denser to a rarer medium at an angle greater than the critical angle.
>> d
A galat: hawa se glass (rarer se denser) me TIR nahi hota. R sahi condition hai.

=== L3 ar | Diamond
**Assertion (A):** A diamond sparkles more than a glass imitation cut to the same shape.
**Reason (R):** The critical angle for diamond is much smaller than that for glass, so light undergoes repeated total internal reflection inside it.
>> a
Dono sahi, aur chhota critical angle (24.4°) hi baar-baar TIR aur chamak ki wajah hai.

=== L3 ar | Dioptre
**Assertion (A):** The power of a lens is expressed in dioptre.
**Reason (R):** One dioptre is the power of a lens of focal length 1 cm.
>> c
A sahi. R galat: 1 D = 1 metre focal length wale lens ki power.

=== L3 ar | Concave lens image
**Assertion (A):** A concave lens can form a real image of a real object.
**Reason (R):** A concave lens always forms a virtual, erect and diminished image of a real object.
>> d
A galat, R sahi: real object ke liye concave lens ki image hamesha virtual hoti hai.

=== L3 ar | Real image
**Assertion (A):** A real image can be obtained on a screen.
**Reason (R):** For a single mirror or lens with a real object, a real image is always inverted.
>> b
Dono sahi. Screen pe aane ki wajah ye hai ki rays sach me us point pe milti hain; "ulti hoti hai" wajah nahi.

=== L3 mcq | 1/v vs 1/u graph
For a thin convex lens, the graph of $\dfrac1v$ against $\dfrac1u$ is a straight line with slope:
(a) −1
(b) +1
(c) $f$
(d) $1/f$
>> b
$\dfrac1v = \dfrac1u + \dfrac1f$: slope $+1$, intercept $1/f$.

=== L3 mcq | Half-covered lens
The lower half of a convex lens is covered with black paper. The image of an object formed by it will:
(a) show only the upper half of the object
(b) show only the lower half of the object
(c) be complete but less bright
(d) not be formed at all
>> c
Har point se aati rays ab bhi upar wale hisse se guzarti hain: poori image, par kam light.

=== L3 mcq | Lens cut along axis
A convex lens of focal length $f$ is cut into two equal halves along its principal axis (each half keeps both curved surfaces). The focal length of each half is:
(a) $f$
(b) $2f$
(c) $f/2$
(d) $4f$
>> a
Dono surfaces aur unke radius same rehte hain: $f$ nahi badalta (sirf light aadhi).

=== L3 mcq | Glass slab shift
An object is viewed through a glass slab 6 cm thick ($n = 1.5$). The object appears shifted towards the observer by:
(a) 4 cm
(b) 2 cm
(c) 3 cm
(d) 1.5 cm
>> b
Shift $= t\left(1 - \dfrac1n\right) = 6\times\dfrac13 = 2$ cm.

=== L3 sa | Deviation graph
Draw the graph showing the variation of the angle of deviation with the angle of incidence for a prism. What is the relation between the angle of incidence and the angle of emergence at minimum deviation? For a given deviation other than $\delta_m$, how many angles of incidence are possible, and why?
>>
(1) U jaisa curve; minimum point $\delta_m$.
(1) Minimum deviation pe $i = e$ (aur $r_1 = r_2$).
(1) Do: light ka raasta reversible hai, $i$ aur $e$ ki jagah badalne pe same $\delta$ milta hai.

=== L3 num | Bulb under water
A small bulb is placed at the bottom of a tank containing water ($n = 1.33$) to a depth of 80 cm. Find the area of the water surface through which light from the bulb can emerge.
>> about 2.6 m²
$\sin C = 1/1.33$, $C = 48.75^\circ$, $\tan C = 1.14$. Radius $r = h\tan C = 0.80\times1.14 = 0.91$ m. Area $= \pi r^2 = 3.14\times0.83 = 2.6$ m².

=== L4 mcq | Minimum object-image distance
The minimum distance between an object and its real image formed by a convex lens of focal length $f$ is:
(a) $2f$
(b) $3f$
(c) $f$
(d) $4f$
>> d
$|u| = v = 2f$ pe $D_{min} = 4f$.

=== L4 mcq | Silvered lens
A plano-convex lens ($n = 1.5$, radius of curved surface 20 cm) is silvered on its plane face. It behaves like a concave mirror of focal length:
(a) 10 cm
(b) 6.67 cm
(c) 20 cm
(d) 40 cm
>> c
$P = 2P_{lens} = \dfrac{2(n - 1)}R$, $F = \dfrac R{2(n - 1)} = \dfrac{20}{1} = 20$ cm.

=== L4 mcq | Prism no emergence
For a prism made of glass of refractive index 1.5 (critical angle ≈ 41.8°), no ray can emerge from the second face, whatever the angle of incidence, if the prism angle exceeds about:
(a) 83.6°
(b) 60°
(c) 41.8°
(d) 90°
>> a
$r_1\le C$ aur $r_2 = A - r_1$: $A > 2C = 83.6^\circ$ pe hamesha $r_2 > C$, TIR.

=== L4 num | Displacement method
An object and a screen are fixed 100 cm apart. A convex lens gives a sharp image on the screen for two positions of the lens that are 60 cm apart. Find the focal length of the lens.
>> f = 16 cm
$f = \dfrac{D^2 - d^2}{4D} = \dfrac{10000 - 3600}{400} = 16$ cm.
Check: positions pe $u = 20$, $v = 80$ cm: $\dfrac1{80} + \dfrac1{20} = \dfrac1{16}$ ✓.

=== L4 num | Converging beam
A beam of light converges at a point P. A lens is placed in its path 12 cm before P. Where does the beam converge if the lens is (a) convex of focal length 20 cm, (b) concave of focal length 16 cm?
>> (a) 7.5 cm (b) 48 cm from the lens
P virtual object hai: $u = +12$ cm.
(a) $\dfrac1v = \dfrac1{20} + \dfrac1{12} = \dfrac8{60}$, $v = 7.5$ cm.
(b) $\dfrac1v = -\dfrac1{16} + \dfrac1{12} = \dfrac1{48}$, $v = 48$ cm.

=== L4 sa | Two separated lenses
A convex lens of focal length 10 cm forms an image of an object placed 15 cm from it. A concave lens of focal length 10 cm is placed coaxially 40 cm beyond the convex lens. Find the position and magnification of the final image.
>> 5 cm before the concave lens, m = −1
Lens 1: $v_1 = 30$ cm, $m_1 = -2$.
Lens 2 se image $40 - 30 = 10$ cm pehle: $u_2 = -10$. $\dfrac1{v_2} = -\dfrac1{10} - \dfrac1{10}$, $v_2 = -5$ cm (virtual, lens 2 se 5 cm pehle). $m_2 = 0.5$.
$m = -1$: ulti, same size.

=== L4 la 5 | Three-lens system
Three thin lenses of focal lengths +10 cm, −10 cm and +30 cm are placed coaxially, 5 cm apart in that order. An object is 30 cm in front of the first lens. Find the position of the final image. Is it real or virtual?
>> 30 cm beyond the third lens, real
(1) Lens 1: $\dfrac1{v_1} = \dfrac1{10} - \dfrac1{30}$, $v_1 = 15$ cm.
(2) Lens 2 se $15 - 5 = 10$ cm aage: virtual object, $u_2 = +10$. $\dfrac1{v_2} = -\dfrac1{10} + \dfrac1{10} = 0$: $v_2 = \infty$ (parallel rays).
(2) Lens 3 pe parallel rays: image uske focus pe, 30 cm aage. Real image (rays sach me milti hain).
`
});
}
