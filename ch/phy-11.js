{
const F = PCM.F;
/* ---------- local helpers ---------- */
const vdim = (x, y1, y2, label) => F.ln(x, y1, x, y2, 'm') + F.ln(x - 5, y1, x + 5, y1, 'm') + F.ln(x - 5, y2, x + 5, y2, 'm') + F.t(x + 9, (y1 + y2) / 2 + 5, label, 'sm', 'start');
const wave = (x1, y1, x2, y2, n, A, cls) => {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
  let d = '';
  for (let i = 0; i <= 80; i++) {
    const t = i / 80, w = A * Math.sin(t * n * 2 * Math.PI) * (t < 0.85 ? 1 : (1 - t) / 0.15);
    d += (d ? ' L' : 'M') + (x1 + ux * L * t - uy * w).toFixed(1) + ',' + (y1 + uy * L * t + ux * w).toFixed(1);
  }
  return F.p(d, cls) + F.head(x2, y2, Math.atan2(uy, ux) * 180 / Math.PI, cls.split(' ')[0] + 'f');
};
const rise = (x0, x1, base, sat, k) => { let d = ''; for (let x = x0; x <= x1; x += 3) d += (d ? ' L' : 'M') + x + ',' + (base - sat * (1 - Math.exp(-3 * (x - x0) / k))).toFixed(1); return d; };
/* ---------- figures ---------- */
const figSetup = (() => {
  let s = F.rect(70, 32, 290, 124, 'sh', 46) + F.t(215, 24, 'vacuum tube', 'sm');
  s += F.ln(115, 56, 115, 132, 'k thick') + F.ln(315, 56, 315, 132, 'k thick');
  s += F.t(104, 130, 'C', '', 'end') + F.t(326, 96, 'A', '', 'start');
  [66, 86, 106].forEach(y => { s += F.ar(51, y - 59, 112, y, 'r'); });
  s += F.t(46, 14, 'light', 'sm', 'end');
  [[165, 84], [210, 100], [255, 80]].forEach(([x, y]) => { s += F.c(x, y, 4, 'bf') + F.ar(x + 6, y, x + 28, y, 'b'); });
  s += F.t(222, 128, 'photoelectrons (e⁻)', 'sm');
  s += F.ln(115, 132, 115, 240, 'k') + F.ln(315, 132, 315, 240, 'k');
  s += F.ln(115, 200, 170, 200, 'k') + F.cell(230, 200, 170, 200) + F.ln(230, 200, 262, 200, 'k') + F.meter(275, 200, 'μA') + F.ln(288, 200, 315, 200, 'k');
  s += F.ln(115, 240, 197, 240, 'k') + F.meter(210, 240, 'V') + F.ln(223, 240, 315, 240, 'k');
  s += F.dot(115, 200) + F.dot(315, 200) + F.t(206, 183, '+', 'sm') + F.t(192, 183, '−', 'sm');
  s += F.t(106, 178, 'emitter', 'sm', 'end') + F.t(324, 178, 'collector', 'sm', 'start');
  return F.svg(440, 258, s, 'Photoelectric experiment: light falls on emitter plate C in a vacuum tube, photoelectrons travel to collector A; a battery, microammeter and voltmeter complete the circuit');
})();
const figIntensity = (() => {
  let s = F.ar(40, 170, 205, 170, 'k') + F.ar(40, 170, 40, 28, 'k') + F.ln(40, 170, 190, 50, 'a');
  s += F.t(205, 188, 'intensity', 'sm', 'end') + F.t(46, 30, 'photocurrent', 'sm', 'start') + F.t(120, 222, '(a) ν fixed (ν > ν₀)', 'sm');
  const X0 = 330, V0 = 60;
  s += F.ar(240, 170, 445, 170, 'k') + F.ar(X0, 178, X0, 28, 'k');
  s += F.p(rise(X0 - V0, 436, 170, 110, 100), 'a') + F.p(rise(X0 - V0, 436, 170, 60, 100), 'b');
  s += F.dot(X0 - V0, 170) + F.t(X0 - V0, 188, '−V₀', 'sm') + F.t(X0 + 4, 188, '0', 'sm', 'start');
  s += F.t(440, 52, 'I₂ (zyada)', 'sm', 'end') + F.t(440, 102, 'I₁', 'sm', 'end');
  s += F.t(444, 162, 'V', 'it', 'end') + F.t(X0 + 6, 30, 'photocurrent', 'sm', 'start');
  s += F.t(342, 222, '(b) ν same: V₀ same, saturation alag', 'sm');
  return F.svg(450, 230, s, 'Effect of intensity: photocurrent grows linearly with intensity; current against collector potential for two intensities has the same stopping potential but different saturation currents');
})();
const figFrequency = (() => {
  const X0 = 140;
  let s = F.ar(20, 170, 232, 170, 'k') + F.ar(X0, 178, X0, 28, 'k');
  [[22, 'k', '1'], [56, 'b', '2'], [92, 'a', '3']].forEach(([v0, c, n]) => { s += F.p(rise(X0 - v0, 226, 170, 100, 90), c) + F.dot(X0 - v0, 170) + F.t(X0 - v0, 188, '−V₀' + '₁₂₃'[n - 1], 'sm') + F.t(X0 - v0 - 5, 161, 'ν' + '₁₂₃'[n - 1], 'sm', 'end'); });
  s += F.t(X0 + 4, 188, '0', 'sm', 'start');
  s += F.t(X0 + 6, 30, 'photocurrent', 'sm', 'start') + F.t(232, 162, 'V', 'it', 'end');
  s += F.t(120, 230, '(a) ν₃ > ν₂ > ν₁: V₀ alag, saturation same', 'sm');
  const O = [270, 170];
  s += F.ar(O[0], O[1], 445, O[1], 'k') + F.ar(O[0], 214, O[0], 28, 'k');
  s += F.ln(300, 170, 420, 60, 'a') + F.ln(350, 170, 440, 87.5, 'b') + F.ln(O[0], 197.5, 300, 170, 'a d');
  s += F.t(300, 188, 'ν₀₁', 'sm') + F.t(350, 188, 'ν₀₂', 'sm') + F.t(O[0] - 4, 202, '−φ₀₁/e', 'sm', 'end');
  s += F.t(416, 52, 'metal 1', 'sm', 'end') + F.t(446, 140, 'metal 2', 'sm', 'end') + F.t(352, 100, 'slope = h/e', 'sm', 'end');
  s += F.t(O[0] + 6, 30, 'V₀', 'it', 'start') + F.t(444, 162, 'ν', 'it', 'end');
  s += F.t(360, 230, '(b) V₀ vs ν: lines parallel', 'sm');
  return F.svg(450, 238, s, 'Effect of frequency: higher frequency gives a larger stopping potential with the same saturation current; stopping potential against frequency is a straight line of slope h over e, parallel for two metals');
})();
const figEnergy = (() => {
  const KM = 'K<tspan dy="3.5" font-size="0.75em">max</tspan>';
  const tx = (x, y, html, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + cls + '" text-anchor="' + anchor + '">' + html + '</text>';
  let s = F.ln(40, 170, 190, 170, 'k thick') + F.ln(40, 110, 190, 110, 'm d') + F.ln(40, 50, 190, 50, 'k');
  s += F.ar(50, 170, 50, 52, 'r') + F.t(44, 116, 'hν', 'it', 'end');
  s += F.t(62, 188, 'metal me electron', 'sm', 'start') + F.t(62, 104, 'bahar, KE = 0', 'sm', 'start') + F.t(62, 44, 'photon lene ke baad', 'sm', 'start');
  s += vdim(172, 170, 110, 'φ₀') + F.ln(172, 110, 172, 50, 'm') + F.ln(167, 50, 177, 50, 'm') + tx(181, 85, KM, 'sm', 'start');
  s += tx(115, 212, 'hν = φ₀ + ' + KM, 'ac', 'middle');
  s += F.rect(250, 150, 180, 46, 'sh') + F.t(340, 182, 'metal', 'sm');
  s += wave(262, 30, 322, 146, 5, 5, 'r') + F.t(284, 40, 'photon (hν)', 'sm', 'start');
  s += F.c(332, 146, 4.5, 'bf') + F.ar(337, 139, 404, 64, 'b') + tx(436, 128, 'e⁻ (' + KM + '<tspan dy="-3.5">)</tspan>', 'sm', 'end');
  return F.svg(440, 220, s, 'Einstein photoelectric equation as an energy ladder: photon energy h nu lifts the electron through the work function and the rest becomes maximum kinetic energy; a photon hits a metal and an electron flies out');
})();

PCM.add({
id: 'phy-11',
figs: { setup: figSetup, intensity: figIntensity, frequency: figFrequency, energy: figEnergy },
intro: R`
Dual Nature chhota aur **pakka scoring** chapter hai. Unit VII + VIII (Dual Nature + Atoms + Nuclei) ke 12 marks me se is chapter se aam taur pe **4-5 marks** aate hain. Formula kam hain; graphs aur numericals zyada.

## Board me kya aata hai
- **Einstein ka photoelectric equation** aur usse observations samjhaana (3 marks).
- **Graphs:** photocurrent vs collector potential (intensity alag / frequency alag), stopping potential vs frequency.
- **Numericals:** threshold frequency/wavelength, $K_{max}$, stopping potential, photons per second, de Broglie wavelength.
- Wave theory kyun fail hui, photon ki properties.
- A-R aur MCQ: intensity badhao to kya badlega, frequency badhao to kya.

## Is saal syllabus me nahi
Davisson-Germer experiment.

## Pehle se aana chahiye
- $K = \tfrac12mv^2 = \dfrac{p^2}{2m}$; charge $q$ ko potential $V$ se accelerate karne pe energy $qV$.
- Powers of ten ke saath calculation ($10^{-34}$, $10^{-19}$).

*> Is chapter ke 70% numericals do lines me ban jaate hain agar tum **eV** me kaam karo: photon energy $= \dfrac{1240}{\lambda\text{ (nm)}}$ eV.
`,
les: [
{ id: 'basics', lv: 0, t: 'Light ke do roop: bilkul zero se', md: R`
## Ab tak kya padha
Interference aur diffraction ne dikhaya ki light ek **wave** hai, aur Maxwell ne bataya ki ye electromagnetic wave hai.

## Par kuch baatein wave se samajh nahi aati
Metal pe light daalo to electrons nikalte hain (**photoelectric effect**). Iske niyam wave theory se samjhaaye hi nahi ja sake. 1905 me Einstein ne kaha: light ki energy chhote **packets** me aati hai. Ek packet = ek **photon**, jiski energy
$$E = h\nu = \frac{hc}\lambda$$
$h = 6.63\times10^{-34}$ J s (**Planck constant**).

## Electron volt (eV)
Atom ke level pe joule bahut bada unit hai. **1 eV** = ek electron ko 1 volt ke potential difference se accelerate karne pe mili energy:
$$1\text{ eV} = 1.6\times10^{-19}\text{ J}$$
=> Shortcut: $E\ (\text{eV}) = \dfrac{1240}{\lambda\ (\text{nm})}$. Jaise 620 nm ka photon $= 2$ eV.

## Is chapter ki kahani
- Light kabhi wave (interference) aur kabhi particle (photoelectric) ki tarah behave karti hai: **dual nature**.
- de Broglie (1924): agar wave particle jaisi ho sakti hai, to particle (electron) bhi wave jaisa hoga: **matter waves**.

> Dono roop ek saath ek hi experiment me nahi dikhte. Experiment ke hisaab se light ya to wave jaisa ya particle jaisa behave karti hai.

?> 400 nm (violet) photon ki energy eV me? || $E = 1240/400 = 3.1$ eV.
` },
{ id: 'emission', lv: 1, t: 'Electron emission aur work function', md: R`
## Metal ke free electrons
Metal me bahut saare **free electrons** hote hain jo andar ghoom sakte hain, par surface se bahar nahi nikal paate: positive ions unhe kheench ke rakhte hain. Surface pe jaise ek energy ki deewar hai.

## Work function
Electron ko surface se bas bahar nikaalne ke liye **minimum energy** = **work function** $\phi_0$ (aksar eV me).
| Metal | $\phi_0$ (eV) |
|---|---|
| Cs (caesium) | 2.14 |
| K (potassium) | 2.30 |
| Na (sodium) | 2.75 |
| Ca (calcium) | 3.20 |
| Cu (copper) | 4.65 |
| Pt (platinum) | 5.65 |

- $\phi_0$ metal aur uski surface ki halat (saaf ya oxidised) pe depend karta hai.
- Alkali metals (Cs, K, Na) ka $\phi_0$ kam: **visible light** se bhi electrons nikal jaate hain.

## Electron nikaalne ke teen tareeke
1. **Thermionic emission:** metal ko garam karo; heat se energy (jaise purane TV ki picture tube ka filament).
2. **Field emission:** bahut tez electric field ($\sim10^8$ V/m) electrons ko kheench leta hai (spark plug).
3. **Photoelectric emission:** sahi frequency ki light daalo; light ki energy electron ko. Nikle electrons = **photoelectrons**.

!> Work function **energy** hai, potential nahi. $\phi_0 = 2.3$ eV matlab $2.3\times1.6\times10^{-19}$ J.

?> Cs aur Pt me se kisme photoelectric effect aasaani se hoga? || Cs: work function sabse kam (2.14 eV), visible light kaafi hai. Pt (5.65 eV) ko UV chahiye.
` },
{ id: 'experiment', lv: 1, t: 'Photoelectric effect: experiment aur observations', md: R`
## Khoj
- **Hertz (1887):** UV light padne pe spark gap me spark aasaani se uchhalta tha.
- **Hallwachs aur Lenard (1886-1902):** negatively charged zinc plate pe UV daalo to charge khatam; neutral plate positive ho jaati hai. Yaani light se **electrons** nikalte hain. Ek **threshold frequency** se kam frequency pe kuch nahi hota, light kitni bhi tez ho.

[[fig:setup|Photoelectric effect ka experiment (NCERT jaisa)]]
## Setup
Vacuum tube me photosensitive plate C (**emitter**) aur plate A (**collector**). Light quartz window se C pe padti hai. Battery A ko C ke respect me positive, ya polarity ulti karke negative rakh sakti hai. Microammeter photocurrent naapta hai, voltmeter potential.

## Observation 1: intensity ka asar
[[fig:intensity|Intensity ka asar]]
Frequency fixed (threshold se upar), A positive: **photocurrent $\propto$ intensity**. Yaani nikalne wale electrons ki ginti intensity ke proportional.

## Observation 2: collector potential ka asar
- A ka positive potential badhao: current badhta hai, phir ruk jaata hai: **saturation current** (saare nikle electrons A tak pahunch rahe hain).
- A ko negative karo (**retarding potential**): current ghatta hai. Jis negative potential pe current **zero** ho, wo **stopping potential** $V_0$:
$$eV_0 = K_{max} = \tfrac12mv_{max}^2$$
- Intensity alag, frequency same: saturation current alag, par **$V_0$ same**. Yaani $K_{max}$ intensity pe depend nahi karta.

## Observation 3: frequency ka asar
[[fig:frequency|Frequency ka asar]]
- Frequency badhao (intensity same): $V_0$ badhta hai, saturation current same.
- $V_0$ vs $\nu$ **seedhi line** hai. Ek frequency $\nu_0$ (**threshold**) se neeche koi emission nahi.
- Alag metals ki lines **parallel** (same slope), bas $\nu_0$ alag.

## Observation 4: koi der nahi
Light padte hi ($<10^{-9}$ s me) electrons nikalte hain, light kitni bhi dheemi ho.

=> **Chaar niyam:** (1) current $\propto$ intensity; (2) $K_{max}$ intensity se independent, frequency ke saath linearly badhta; (3) har metal ki threshold frequency, usse neeche emission nahi; (4) emission turant.

?> Frequency same rakh ke intensity double ki. Saturation current aur stopping potential? || Saturation current double, stopping potential same.
` },
{ id: 'wave-fail', lv: 1, t: 'Wave theory kyun fail hui', md: R`
Wave theory me light ki energy poore wavefront pe barabar phaili hoti hai, aur energy intensity pe depend karti hai. Isse teen predictions bante hain. Teeno galat nikle:

| Wave theory kehti | Experiment me mila |
|---|---|
| Tez light se electrons ki $K_{max}$ badhni chahiye | $K_{max}$ intensity se independent |
| Koi bhi frequency chalegi, bas light tez ho ya der tak pade | Threshold $\nu_0$ se neeche kabhi emission nahi |
| Dheemi light me electron ko energy jodne me time lagega | Emission turant ($<10^{-9}$ s) |

=> Teeno ka ek hi jawab: energy phail ke nahi, **packets (photons)** me aati hai, aur **ek photon ek hi electron** ko apni poori energy deta hai.

> Dheemi light aur sodium ke liye wave theory ka andaaza: ek electron ko $\phi_0$ jitni energy jodne me ghante lagne chahiye. Asal me electron turant nikalta hai.

*> Board me "wave theory ki teen failures" ka sawal 3 marks ka hota hai. Har point ko "wave theory kehti hai ..., par experiment me ..." format me likho.

?> Wave theory ki ek failure ek line me. || Wave theory ke hisaab se kisi bhi frequency pe, kaafi tez light se emission hona chahiye; par threshold frequency se neeche kabhi nahi hota.
` },
{ id: 'einstein', lv: 2, t: 'Einstein ka photoelectric equation', md: R`
[[fig:energy|Photon ki energy = work function + maximum KE]]
## Equation
Ek photon (energy $h\nu$) ek electron ko apni poori energy deta hai. Usme se $\phi_0$ surface se bahar nikalne me lagti hai; baaki kinetic energy ban jaati hai (sabse upar wale electron ke liye maximum):
$$\boxed{K_{max} = h\nu - \phi_0}$$
$\phi_0 = h\nu_0$ likho to $K_{max} = h(\nu - \nu_0)$. Aur $K_{max} = eV_0$:
$$V_0 = \frac he\,\nu - \frac{\phi_0}e$$

## Saare observations ab samajh aate hain
1. Intensity = photons ki ginti. Zyada photons, zyada electrons: **current $\propto$ intensity**.
2. $K_{max}$ sirf $h\nu$ aur $\phi_0$ pe: **intensity se independent**.
3. $h\nu < \phi_0$ ho to photon electron ko nikaal hi nahi sakta: **threshold** $\nu_0 = \dfrac{\phi_0}h$, threshold wavelength $\lambda_0 = \dfrac{hc}{\phi_0}$.
4. Ek photon, ek electron, ek hi baar me: **koi der nahi**.
5. $V_0$ vs $\nu$ seedhi line, slope $h/e$ (har metal ke liye same). Millikan ne isi graph se $h$ naapa.

## Examples (NCERT)
1. Cs, $\phi_0 = 2.14$ eV: $\nu_0 = \dfrac{2.14\times1.6\times10^{-19}}{6.63\times10^{-34}} = 5.16\times10^{14}$ Hz. Agar $V_0 = 0.60$ V, to photon energy $2.74$ eV aur $\lambda = \dfrac{hc}E = 454$ nm.
2. Threshold $3.3\times10^{14}$ Hz, light $8.2\times10^{14}$ Hz. $V_0 = \dfrac{h(\nu - \nu_0)}e$, yaani
$$V_0 = \frac{6.63\times10^{-34}\times4.9\times10^{14}}{1.6\times10^{-19}} = 2.0\text{ V}$$
3. $\phi_0 = 4.2$ eV, $\lambda = 330$ nm: photon $= 1240/330 = 3.76$ eV $< 4.2$ eV: **emission nahi**.
4. $V_0$-$\nu$ graph ka slope $4.12\times10^{-15}$ V s: $h = e\times\text{slope} = 6.59\times10^{-34}$ J s.

*> $K_{max}$ eV me aaye to stopping potential seedha utne volt: $K_{max} = 0.8$ eV, to $V_0 = 0.8\text{ V}$.

!> Equation me $K_{max}$ hai, har electron ki KE nahi. Andar ke electrons raste me kuch energy kho dete hain, isliye unki KE kam hoti hai.

?> Potassium ($\phi_0 = 2.3$ eV) pe 400 nm light. $K_{max}$ aur $V_0$? || Photon $= 1240/400 = 3.1$ eV. $K_{max} = 0.8$ eV, $V_0 = 0.8$ V.
` },
{ id: 'photon', lv: 2, t: 'Photon: energy, momentum aur ginti', md: R`
## Photon ki properties
- Energy $E = h\nu$, momentum $p = \dfrac{h\nu}c = \dfrac h\lambda$.
- Vacuum me speed $c$; **rest mass zero**.
- **Neutral:** electric ya magnetic field se nahi mudta.
- Photon-electron takkar me total energy aur momentum conserve hote hain, par photon absorb ho ke khatam ho sakta hai ya naya ban sakta hai (photons ki ginti conserve nahi).
- Fixed frequency pe **intensity** = har second, har unit area pe aane wale photons $\times\,h\nu$.

## Har second kitne photons
$$N = \frac P{h\nu} = \frac{P\lambda}{hc}$$
1. **NCERT:** laser, $\nu = 6\times10^{14}$ Hz, $P = 2$ mW. Ek photon $= 6.63\times10^{-34}\times6\times10^{14} = 3.98\times10^{-19}$ J, aur $N = \dfrac{2\times10^{-3}}{3.98\times10^{-19}} = 5\times10^{15}$ per second.
2. **NCERT:** 100 W sodium lamp, 589 nm: ek photon $3.38\times10^{-19}$ J, $N = 3\times10^{20}$ per second.
3. **NCERT:** He-Ne laser, 632.8 nm: $E = 3.14\times10^{-19}$ J, $p = \dfrac h\lambda = 1.05\times10^{-27}$ kg m/s.

=> Ek photon ka momentum bahut chhota, par photons bahut zyada: dhoop me har square metre pe har second lagbhag $4\times10^{21}$ photons padte hain.

## Photon aur electron, same wavelength
$\lambda = 1$ nm: dono ka momentum $p = h/\lambda = 6.63\times10^{-25}$ kg m/s. Photon ki energy $pc = 1.24$ keV, electron ki KE $\dfrac{p^2}{2m} = 1.51$ eV. Momentum same, energy me bahut farq.

?> Ek photon ka $\lambda$ doosre se double hai. Energies aur momenta ka ratio? || $E\propto1/\lambda$ aur $p\propto1/\lambda$: lambi wavelength wale ki energy aur momentum dono aadhe.
` },
{ id: 'debroglie', lv: 2, t: 'Matter waves: de Broglie wavelength', md: R`
## de Broglie ka idea
Light wave hai par particle jaisa bhi behave karti hai. To particle (electron) bhi wave jaisa behave kar sakta hai. Momentum $p$ wale particle ki wavelength:
$$\boxed{\lambda = \frac hp = \frac h{mv}}$$

## KE aur voltage se
$K = \dfrac{p^2}{2m}$, to $p = \sqrt{2mK}$:
$$\lambda = \frac h{\sqrt{2mK}}$$
Charge $q$ wala particle potential $V$ se accelerate ho to $K = qV$, aur $\lambda = \dfrac h{\sqrt{2mqV}}$. **Electron** ke liye values daal ke:
$$\lambda = \frac{1.227}{\sqrt V}\text{ nm}$$

## Examples (NCERT)
1. Electron, $v = 5.4\times10^6$ m/s: $\lambda = \dfrac{6.63\times10^{-34}}{9.1\times10^{-31}\times5.4\times10^6} = 0.135$ nm. Ye atoms ke beech ki doori jitna hai.
2. 150 g ki ball, 30 m/s: $\lambda = \dfrac{6.63\times10^{-34}}{0.15\times30} = 1.47\times10^{-34}$ m. Itna chhota ki koi experiment naap nahi sakta: isliye roz ki cheezon me wave nature nahi dikhta.
3. Electron 100 V se accelerate: $\lambda = 1.227/10 = 0.123$ nm.
4. Electron 56 V se: $p = \sqrt{2meV} = 4.04\times10^{-24}$ kg m/s, $\lambda = 0.164$ nm.

## Comparison ke rules
- **Same momentum:** same $\lambda$ (particle koi bhi ho).
- **Same KE:** $\lambda\propto1/\sqrt m$. Electron, proton, alpha me alpha ka $\lambda$ sabse chhota.
- **Same voltage:** $\lambda\propto1/\sqrt{mq}$. Proton aur alpha: $\dfrac{\lambda_p}{\lambda_\alpha} = \sqrt{\dfrac{m_\alpha q_\alpha}{m_pq_p}} = \sqrt{4\times2} = 2\sqrt2$.

> Electron microscope me electrons ki chhoti wavelength se light microscope se kahin zyada baarik detail dikhti hai. Electron diffraction ka experiment (Davisson-Germer) is saal syllabus me nahi.

!> $\lambda = h/\sqrt{2mK}$ me $K$ **joule** me daalo (eV $\times1.6\times10^{-19}$). Shortcut $1.227/\sqrt V$ nm sirf electron ke liye hai.

?> Ek particle electron se 3 guna tez hai, aur uski de Broglie wavelength electron ki $1.813\times10^{-4}$ guna. Particle ka mass? || $\lambda = h/mv$: $m = \dfrac{m_e}{3\times1.813\times10^{-4}} = 1.67\times10^{-27}$ kg: neutron.
` },
{ id: 'competency', lv: 3, t: 'Competency: graphs, roz ki zindagi aur reasoning', md: R`
## Graphs (sabse zyada pooche jaate)
| Graph | Shape | Kya padhna hai |
|---|---|---|
| Photocurrent vs intensity | origin se seedhi line | current $\propto$ intensity |
| Current vs potential (intensity alag) | same $-V_0$, saturation alag | $V_0$ intensity se independent |
| Current vs potential (frequency alag) | alag $-V_0$, saturation same | zyada $\nu$, zyada $V_0$ |
| $V_0$ vs $\nu$ | seedhi line, $\nu_0$ pe axis kaatti | slope $h/e$, sab metals ke liye same |
| $K_{max}$ vs $\nu$ | seedhi line | slope $h$, y-intercept $-\phi_0$ |
| $\lambda$ vs $p$ | hyperbola | $\lambda p = h$ |

## Roz ki zindagi
- **Photocell:** light padne pe current; automatic darwaze, burglar alarm, street light ka automatic switch, light meter.
- **Solar cell:** light ki energy se semiconductor me electrons ko energy (Ch 14 me aur).
- **Electron microscope:** chhoti de Broglie wavelength, isliye bahut baarik detail.

## Visible light se kaunsa metal (NCERT)
Violet (390 nm) $\approx3.19$ eV, yellow-green (550 nm) $\approx2.26$ eV, red (760 nm) $\approx1.64$ eV. Emission sirf tab jab $\phi_0$ photon energy se kam ho:
- Violet: Na (2.75), K (2.30), Cs (2.14). Ca (3.20) bas thoda zyada, to nahi.
- Yellow-green: sirf Cs.
- Red: koi nahi.

*> Graph wale sawal me axes ke naam, intercept aur slope ka matlab teeno likho. Sirf curve bana dena poore marks nahi dilata.

?> Do metals ke $V_0$-$\nu$ graph parallel kyun hote hain? || Slope $h/e$ hai, jo universal constant hai, metal pe depend nahi karta. Sirf intercept $\nu_0$ alag.
` },
{ id: 'max', lv: 4, t: 'Max level: tricky patterns', md: R`
## 1. Do frequencies se $h$ aur $\phi_0$
$eV_1 = h\nu_1 - \phi_0$ aur $eV_2 = h\nu_2 - \phi_0$. Ghatao:
$$h = \frac{e(V_1 - V_2)}{\nu_1 - \nu_2}$$
Example: $8\times10^{14}$ Hz pe $V_0 = 1.3$ V, $6\times10^{14}$ Hz pe 0.5 V. $h = \dfrac{1.6\times10^{-19}\times0.8}{2\times10^{14}} = 6.4\times10^{-34}$ J s, aur $\phi_0 = h\nu_1 - eV_1 = 3.04\times10^{-19}$ J $= 1.9$ eV.

## 2. Wavelength aadhi to $K_{max}$?
$$K' = \frac{2hc}\lambda - \phi_0 = 2(K + \phi_0) - \phi_0 = 2K + \phi_0$$
Yaani **double se zyada**. Isi tarah frequency double karne pe bhi.

## 3. Same power, zyada frequency
Photons per second $N = P/h\nu$: zyada $\nu$, kam photons, to **saturation current kam**. $V_0$ phir bhi badhega (har photon me zyada energy).

## 4. Photoelectron ki speed
Cs pe $6\times10^{14}$ Hz: $K_{max} = 2.49 - 2.14 = 0.35$ eV. $v = \sqrt{\dfrac{2K}m} = \sqrt{\dfrac{2\times0.35\times1.6\times10^{-19}}{9.1\times10^{-31}}} = 3.5\times10^5$ m/s.

## 5. de Broglie ke ratio
- Electron aur proton, same KE: $\dfrac{\lambda_e}{\lambda_p} = \sqrt{\dfrac{m_p}{m_e}}\approx43$.
- KE double: $\lambda$ ghat ke $1/\sqrt2$ guna. Momentum double: $\lambda$ aadha.
- Thermal neutron (300 K, $K = \tfrac32kT$): $\lambda\approx0.145$ nm, atoms ki doori jitna: isliye neutrons se crystals ki study hoti hai.

## 6. Same wavelength par kiski energy zyada
Same $\lambda$ matlab same $p$. Electron vs proton: $K = \dfrac{p^2}{2m}$, to halke electron ki KE zyada. Photon ki energy $pc$ dono se kahin zyada.

*> Ratio wale sawal me constants ($h$, $e$) cancel ho jaate hain. Pehle sirf badalne wali quantity ka relation likho, phir ratio lo.

?> Photon ki energy $h\nu = 3\phi_0$ hai. Frequency double karne pe $K_{max}$ kitni guna? || Pehle $K = 2\phi_0$. Ab $6\phi_0 - \phi_0 = 5\phi_0$: 2.5 guna.
` }
],
fs: R`
## Photon
- $E = h\nu = \dfrac{hc}\lambda$, $p = \dfrac h\lambda$; $E\text{ (eV)} = \dfrac{1240}{\lambda\text{ (nm)}}$
- Photons per second: $N = \dfrac P{h\nu} = \dfrac{P\lambda}{hc}$
- $1\text{ eV} = 1.6\times10^{-19}$ J, $h = 6.63\times10^{-34}$ J s; rest mass zero, neutral

## Photoelectric effect
- $K_{max} = h\nu - \phi_0 = h(\nu - \nu_0)$
- $eV_0 = K_{max} = \tfrac12mv_{max}^2$
- $\nu_0 = \dfrac{\phi_0}h$, $\lambda_0 = \dfrac{hc}{\phi_0}$
- $V_0 = \dfrac he\nu - \dfrac{\phi_0}e$: slope $h/e$ (sab metals), intercept $\nu_0$

## Experiment ke niyam
- Saturation current $\propto$ intensity
- $V_0$ intensity se independent, $\nu$ ke saath linear
- $\nu < \nu_0$: koi emission nahi; emission turant

## de Broglie
- $\lambda = \dfrac hp = \dfrac h{mv} = \dfrac h{\sqrt{2mK}} = \dfrac h{\sqrt{2mqV}}$
- Electron: $\lambda = \dfrac{1.227}{\sqrt V}$ nm
- Same KE: $\lambda\propto\dfrac1{\sqrt m}$; same $V$: $\lambda\propto\dfrac1{\sqrt{mq}}$

## Max level
- $h = \dfrac{e(V_1 - V_2)}{\nu_1 - \nu_2}$
- $\lambda$ aadha: $K' = 2K + \phi_0$
- Same power, zyada $\nu$: current kam, $V_0$ zyada
`,
qs: R`
=== L1 mcq | Photon energy
The energy of a photon of frequency $\nu$ is:
(a) $h\nu$
(b) $h/\nu$
(c) $h\nu^2$
(d) $\nu/h$
>> a
$E = h\nu$, jahan $h$ Planck constant hai.

=== L1 mcq | Electron volt
One electron volt is equal to:
(a) $6.63\times10^{-34}$ J
(b) $1.6\times10^{-19}$ J
(c) $9.1\times10^{-31}$ J
(d) $3\times10^8$ J
>> b
1 eV = ek electron ko 1 V se accelerate karne pe mili energy $= 1.6\times10^{-19}$ J.

=== L1 mcq | Work function
The minimum energy required to just remove an electron from the surface of a metal is called its:
(a) ionisation energy
(b) stopping potential
(c) work function
(d) threshold frequency
>> c
Yahi work function $\phi_0$ ki definition hai.

=== L1 mcq | What decides stopping potential
For a given metal, the stopping potential in the photoelectric effect depends on:
(a) the frequency of the incident light
(b) the intensity of the incident light
(c) the area of the emitter
(d) the distance of the light source
>> a
$eV_0 = h\nu - \phi_0$: sirf frequency (aur metal) pe.

=== L1 mcq | Saturation current
At a fixed frequency above the threshold, the saturation photocurrent is proportional to:
(a) the frequency
(b) the wavelength
(c) the intensity
(d) the stopping potential
>> c
Intensity = photons ki ginti; zyada photons, zyada electrons.

=== L1 mcq | de Broglie relation
The de Broglie wavelength of a particle of mass $m$ moving with speed $v$ is:
(a) $mv/h$
(b) $hmv$
(c) $h/v$
(d) $h/mv$
>> d
$\lambda = h/p = h/mv$.

=== L1 mcq | Below threshold
No photoelectrons are emitted from a metal if the frequency of the incident light is:
(a) above the threshold frequency
(b) below the threshold frequency
(c) twice the threshold frequency
(d) very high
>> b
Ek photon ki energy $h\nu < \phi_0$: electron nikal hi nahi sakta, intensity kitni bhi ho.

=== L1 mcq | Rest mass of photon
The rest mass of a photon is:
(a) equal to the mass of an electron
(b) infinite
(c) $h\nu/c$
(d) zero
>> d
Photon ka rest mass zero hai; wo hamesha speed $c$ se chalta hai.

=== L1 vsa | Work function and threshold
Define work function and threshold frequency. How are they related?
>> $\phi_0 = h\nu_0$
Work function: metal ki surface se electron ko bas bahar nikaalne ki minimum energy (1).
Threshold frequency: wo minimum frequency jiske upar hi photoemission hota hai; $\phi_0 = h\nu_0$ (1).

=== L1 vsa | Stopping potential
What is meant by stopping potential? How is it related to the maximum kinetic energy of the photoelectrons?
>> $eV_0 = K_{max}$
Collector pe wo negative potential jis pe photocurrent bas zero ho jaata hai (1).
Sabse tez electron bhi ruk jaata hai: $eV_0 = K_{max} = \tfrac12mv_{max}^2$ (1).

=== L1 vsa | Photon energy in eV
Find the energy, in eV, of a photon of wavelength 620 nm. Will it eject electrons from potassium (work function 2.30 eV)?
>> 2.0 eV; no
$E = \dfrac{1240}{620} = 2.0$ eV (1).
$2.0 < 2.30$ eV, to emission nahi hoga (1).

=== L1 vsa | Doubling the intensity
The intensity of light falling on a photosensitive surface is doubled, keeping its frequency the same. What happens to (a) the saturation current, (b) the stopping potential?
>> (a) doubles (b) unchanged
(a) Photons double, electrons double: saturation current double (1).
(b) $K_{max} = h\nu - \phi_0$ same, to $V_0$ same (1).

=== L2 sa | Einstein equation explains
Write Einstein's photoelectric equation. Use it to explain (i) the existence of a threshold frequency, (ii) why the maximum kinetic energy of photoelectrons does not depend on the intensity of light.
>>
(1) $K_{max} = h\nu - \phi_0$: ek photon apni poori energy ek electron ko deta hai; $\phi_0$ bahar nikalne me lagti hai, baaki KE.
(1) $h\nu < \phi_0$ ho to $K_{max}$ negative aata: emission sambhav nahi. Isliye $\nu_0 = \phi_0/h$ se neeche koi electron nahi.
(1) Intensity sirf photons ki ginti badhati hai, har photon ki energy $h\nu$ nahi; to $K_{max}$ intensity se independent.

=== L2 sa | Failure of wave theory
Give three observations of the photoelectric effect that cannot be explained by the wave theory of light.
>>
(1) $K_{max}$ intensity pe depend nahi karta (wave theory: tez light, zyada energy).
(1) Threshold frequency hoti hai; usse neeche tez light se bhi emission nahi (wave theory: kisi bhi frequency pe energy jud sakti hai).
(1) Emission turant hota hai (wave theory: dheemi light me energy jodne me der lagni chahiye).

=== L2 num | Caesium threshold
The work function of caesium is 2.14 eV. Find (a) its threshold frequency, (b) the wavelength of the incident light if the photocurrent is brought to zero by a stopping potential of 0.60 V.
>> (a) $5.16\times10^{14}$ Hz (b) 454 nm
(a) $\nu_0 = \dfrac{\phi_0}h = \dfrac{2.14\times1.6\times10^{-19}}{6.63\times10^{-34}} = 5.16\times10^{14}$ Hz.
(b) Photon energy $= \phi_0 + eV_0 = 2.74$ eV $= 4.38\times10^{-19}$ J.
$\lambda = \dfrac{hc}E = \dfrac{1.99\times10^{-25}}{4.38\times10^{-19}} = 4.54\times10^{-7}$ m.

=== L2 num | Caesium with given light
Light of frequency $6.0\times10^{14}$ Hz falls on caesium (work function 2.14 eV). Find (a) the maximum kinetic energy of the photoelectrons, (b) the stopping potential, (c) the maximum speed of the photoelectrons.
>> (a) 0.35 eV (b) 0.35 V (c) $3.5\times10^5$ m/s
(a) $h\nu = \dfrac{6.63\times10^{-34}\times6\times10^{14}}{1.6\times10^{-19}} = 2.49$ eV; $K_{max} = 2.49 - 2.14 = 0.35$ eV.
(b) $V_0 = 0.35$ V.
(c) $v = \sqrt{\dfrac{2K}m} = \sqrt{\dfrac{2\times0.35\times1.6\times10^{-19}}{9.1\times10^{-31}}} = 3.5\times10^5$ m/s.

=== L2 num | Photons from a laser
A laser emits monochromatic light of frequency $6.0\times10^{14}$ Hz with a power of 2.0 mW. Find (a) the energy of each photon, (b) the number of photons emitted per second.
>> (a) $3.98\times10^{-19}$ J (b) $5.0\times10^{15}$
(a) $E = h\nu = 6.63\times10^{-34}\times6\times10^{14} = 3.98\times10^{-19}$ J.
(b) $N = \dfrac PE = \dfrac{2\times10^{-3}}{3.98\times10^{-19}} = 5.0\times10^{15}$ per second.

=== L2 mcq | From stopping potential
The stopping potential for photoelectrons from a metal is 0.8 V. The maximum kinetic energy of the photoelectrons is:
(a) 0.8 J
(b) 1.6 eV
(c) 0.8 eV
(d) 0.4 eV
>> c
$K_{max} = eV_0 = 0.8$ eV.

=== L2 num | Will it emit
The work function of a metal is 4.2 eV. Will it show photoelectric emission for light of wavelength 330 nm? Justify.
>> No
Photon energy $= \dfrac{1240}{330} = 3.76$ eV.
$3.76 < 4.2$ eV, to ek photon electron ko nahi nikaal sakta: emission nahi, intensity kitni bhi ho.

=== L2 num | Electron through a potential
Find the de Broglie wavelength of an electron accelerated from rest through (a) 100 V, (b) 56 V.
>> (a) 0.123 nm (b) 0.164 nm
$\lambda = \dfrac{1.227}{\sqrt V}$ nm.
(a) $1.227/10 = 0.123$ nm. (b) $1.227/\sqrt{56} = 1.227/7.48 = 0.164$ nm.

=== L2 mcq | Same kinetic energy
An electron, a proton and an alpha particle have the same kinetic energy. The one with the shortest de Broglie wavelength is:
(a) the electron
(b) the proton
(c) the alpha particle
(d) all have the same wavelength
>> c
$\lambda = h/\sqrt{2mK}$: same $K$ pe sabse bhaari (alpha) ka $\lambda$ sabse chhota.

=== L2 sa | Photocurrent graphs
Draw graphs showing the variation of photocurrent with collector potential for (a) two different intensities at the same frequency, (b) two different frequencies at the same intensity. What do they show about the stopping potential?
>>
(1) (a) Dono curves same $-V_0$ se shuru; zyada intensity ka saturation current zyada.
(1) (b) Zyada frequency ka $V_0$ zyada (curve zyada negative se shuru); saturation current same.
(1) Stopping potential intensity se independent hai aur frequency ke saath badhta hai.

=== L2 num | Cut-off voltage from threshold
The threshold frequency of a metal is $3.3\times10^{14}$ Hz. Find the cut-off (stopping) voltage when light of frequency $8.2\times10^{14}$ Hz falls on it.
>> 2.0 V
$V_0 = \dfrac{h(\nu - \nu_0)}e = \dfrac{6.63\times10^{-34}\times4.9\times10^{14}}{1.6\times10^{-19}} = 2.0$ V.

=== L2 mcq | Slope of the graph
The slope of the graph of stopping potential against the frequency of incident light is:
(a) $h$
(b) $e/h$
(c) $\phi_0/e$
(d) $h/e$
>> d
$V_0 = \dfrac he\nu - \dfrac{\phi_0}e$: slope $h/e$.

=== L2 la 5 | Einstein equation and threshold
(a) Write Einstein's photoelectric equation and state three laws of photoelectric emission that it explains. (b) Light of frequency $7.21\times10^{14}$ Hz falls on a metal surface and ejects electrons with a maximum speed of $6.0\times10^5$ m/s. Find the threshold frequency of the metal.
>> (b) $4.74\times10^{14}$ Hz
(a) (1) $K_{max} = h\nu - \phi_0$.
(2) Current $\propto$ intensity (photons ki ginti); $K_{max}$ sirf $\nu$ pe, intensity pe nahi; threshold $\nu_0 = \phi_0/h$; emission turant.
(b) (2) $K_{max} = \tfrac12\times9.1\times10^{-31}\times(6\times10^5)^2 = 1.64\times10^{-19}$ J; $h\nu = 4.78\times10^{-19}$ J.
$h\nu_0 = 3.14\times10^{-19}$ J, to $\nu_0 = \dfrac{3.14\times10^{-19}}{6.63\times10^{-34}} = 4.74\times10^{14}$ Hz.

=== L2 num | Electron with 120 eV
An electron has a kinetic energy of 120 eV. Find its (a) momentum, (b) speed, (c) de Broglie wavelength.
>> (a) $5.9\times10^{-24}$ kg m/s (b) $6.5\times10^6$ m/s (c) 0.112 nm
(a) $K = 120\times1.6\times10^{-19} = 1.92\times10^{-17}$ J.
$p = \sqrt{2mK} = \sqrt{2\times9.1\times10^{-31}\times1.92\times10^{-17}}$ $= 5.9\times10^{-24}$ kg m/s.
(b) $v = p/m = 6.5\times10^6$ m/s.
(c) $\lambda = h/p = 1.12\times10^{-10}$ m = 0.112 nm.

=== L2 mcq | Higher frequency
The frequency of light falling on a photosensitive surface is increased while the intensity is kept the same. The maximum kinetic energy of the photoelectrons:
(a) decreases
(b) increases
(c) stays the same
(d) becomes zero
>> b
$K_{max} = h\nu - \phi_0$: $\nu$ badha to $K_{max}$ badha.

=== L3 ar | Instant emission
**Assertion (A):** Photoelectric emission is practically instantaneous.
**Reason (R):** An electron absorbs the energy of a single photon in one go.
>> a
Dono sahi, aur ek photon ki poori energy ek baar me milna hi turant emission ki wajah hai.

=== L3 ar | Intensity and stopping potential
**Assertion (A):** Increasing the intensity of light increases the stopping potential.
**Reason (R):** The stopping potential depends only on the frequency of light and the work function of the metal.
>> d
A galat: intensity se sirf current badhta hai. R sahi.

=== L3 ar | Caesium and visible light
**Assertion (A):** Caesium emits photoelectrons even with visible light.
**Reason (R):** The work function of caesium is low, about 2.1 eV.
>> a
Visible photons (1.6 se 3.2 eV) me se kai ki energy 2.1 eV se zyada: R hi wajah hai.

=== L3 ar | Parallel lines
**Assertion (A):** The graphs of stopping potential against frequency for different metals are parallel straight lines.
**Reason (R):** Different metals have different threshold frequencies.
>> b
Dono sahi. Parallel hone ki wajah slope $h/e$ ka universal hona hai; alag threshold sirf intercept alag karta hai.

=== L3 ar | Photon properties
**Assertion (A):** A photon has zero rest mass.
**Reason (R):** A photon carries momentum $p = h/\lambda$.
>> b
Dono sahi baatein hain, par momentum hona rest mass zero hone ki wajah nahi.

=== L3 ar | Cricket ball
**Assertion (A):** The wave nature of a moving cricket ball is not observed.
**Reason (R):** The de Broglie wavelength of the ball is extremely large.
>> c
A sahi. R galat: $\lambda$ bahut **chhota** ($\sim10^{-34}$ m) hai, isliye koi wave effect naapa nahi ja sakta.

=== L3 ar | Same kinetic energy
**Assertion (A):** An electron and a proton with the same kinetic energy have equal de Broglie wavelengths.
**Reason (R):** The de Broglie wavelength of a particle is $h/\sqrt{2mK}$.
>> d
A galat: mass alag, to $\lambda$ alag (electron ka bada). R sahi formula hai.

=== L3 ar | Below threshold
**Assertion (A):** No photoelectrons are emitted below the threshold frequency, even with very intense light.
**Reason (R):** Below the threshold, the energy of a single photon is less than the work function.
>> a
Ek photon ek electron ko energy deta hai; wo hi kam hai to kitne bhi photons aa jaayen, emission nahi.

=== L3 case 4 | Case: photocell in an automatic door
An automatic door uses a photocell whose cathode has a work function of 2.0 eV. A beam of light of wavelength 500 nm falls on it; when a person blocks the beam, the current stops and the door opens. (Take $hc = 1240$ eV nm.)
(i) Find the energy of each photon in eV.
(ii) Find the maximum kinetic energy of the emitted electrons and the stopping potential.
(iii) Would the photocell work with red light of wavelength 700 nm? Why?
(iv) If the intensity of the 500 nm beam is doubled, what happens to the photocurrent?
>> (i) 2.48 eV (ii) 0.48 eV, 0.48 V (iii) no (iv) doubles
(i) $1240/500 = 2.48$ eV.
(ii) $K_{max} = 2.48 - 2.0 = 0.48$ eV; $V_0 = 0.48$ V.
(iii) $1240/700 = 1.77$ eV $< 2.0$ eV: nahi chalega.
(iv) Photons double, to photocurrent double ($V_0$ same).

=== L3 case 4 | Case: electron microscope
An electron microscope uses electrons accelerated through 10 kV. Their de Broglie wavelength is far smaller than the wavelength of visible light, which lets the microscope show much finer details.
(i) Find the de Broglie wavelength of these electrons (ignore relativity).
(ii) If the accelerating voltage is made 40 kV, what is the new wavelength?
(iii) About how many times smaller is the wavelength in (i) than green light of 550 nm?
(iv) Why does a smaller wavelength show finer details?
>> (i) 0.0123 nm (ii) 0.0061 nm (iii) about $4.5\times10^4$
(i) $\lambda = \dfrac{1.227}{\sqrt{10^4}} = 0.0123$ nm.
(ii) $\lambda\propto1/\sqrt V$: 4 guna voltage, $\lambda$ aadha: 0.0061 nm.
(iii) $550/0.0123\approx4.5\times10^4$.
(iv) Diffraction se phailaav $\sim\lambda/a$; chhote $\lambda$ se kam phailaav, to paas-paas ke points alag-alag dikhte hain.

=== L3 mcq | Straight line through origin
Which of the following graphs is a straight line passing through the origin?
(a) stopping potential against frequency
(b) de Broglie wavelength against momentum
(c) maximum kinetic energy against wavelength
(d) saturation photocurrent against intensity
>> d
Current $\propto$ intensity: origin se line. $V_0$ vs $\nu$ seedhi hai par $\nu_0$ pe axis kaatti hai; $\lambda$ vs $p$ hyperbola.

=== L3 mcq | Which metal for yellow-green
Yellow-green light of wavelength 550 nm (photon energy about 2.26 eV) can eject photoelectrons from:
(a) sodium (2.75 eV)
(b) potassium (2.30 eV)
(c) caesium (2.14 eV)
(d) copper (4.65 eV)
>> c
Sirf caesium ka work function 2.26 eV se kam hai.

=== L3 num | Planck constant from a graph
In a photoelectric experiment, the slope of the graph of cut-off voltage against frequency is $4.12\times10^{-15}$ V s. Find Planck's constant.
>> $6.59\times10^{-34}$ J s
Slope $= h/e$, to $h = 4.12\times10^{-15}\times1.6\times10^{-19} = 6.59\times10^{-34}$ J s.

=== L3 sa | Photon properties and a lamp
State three properties of photons. A 100 W sodium lamp emits light of wavelength 589 nm. How many photons does it emit per second?
>> $3.0\times10^{20}$ per second
(1) Energy $h\nu$ aur momentum $h/\lambda$; speed $c$; rest mass zero; neutral (koi teen).
(2) $E = \dfrac{hc}\lambda = \dfrac{1.99\times10^{-25}}{5.89\times10^{-7}} = 3.38\times10^{-19}$ J. $N = \dfrac{100}{3.38\times10^{-19}} = 3.0\times10^{20}$ per second.

=== L3 vsa | Wavelength of a ball
Find the de Broglie wavelength of a 150 g ball moving at 30 m/s. Why is the wave nature of such objects never observed?
>> $1.47\times10^{-34}$ m
$\lambda = \dfrac h{mv} = \dfrac{6.63\times10^{-34}}{0.15\times30} = 1.47\times10^{-34}$ m (1).
Ye kisi bhi object ya slit ke size se bahut chhota hai, to interference ya diffraction jaisa koi wave effect naapa nahi ja sakta (1).

=== L3 la 5 | Experiment, graph and a numerical
(a) With a labelled diagram, describe an experimental arrangement to study the photoelectric effect. (b) Draw graphs of stopping potential against the frequency of incident light for two metals A and B, where the work function of A is less than that of B. What do the slope and the intercepts tell you? (c) Light of wavelength 400 nm falls on a metal of work function 2.0 eV. Find the stopping potential.
>> (c) 1.1 V
(a) (2) Vacuum tube me photosensitive emitter C aur collector A; light quartz window se C pe. Battery se A ka potential C ke respect me positive ya negative kar sakte hain; microammeter current aur voltmeter potential naapta hai. Intensity, potential aur frequency badal ke current naapte hain.
(b) (2) Dono seedhi lines, aapas me parallel; A ki line $\nu$-axis ko chhoti frequency pe kaatti hai ($\nu_{0A} < \nu_{0B}$). Slope $h/e$ dono ke liye same (universal constant). $\nu$-axis intercept = threshold frequency $\nu_0 = \phi_0/h$; line ko peeche badhao to $V_0$-axis intercept $= -\phi_0/e$.
(c) (1) Photon $= 1240/400 = 3.10$ eV. $K_{max} = 3.10 - 2.0 = 1.10$ eV, to $V_0 = 1.1$ V.

=== L4 num | Two frequencies
When light of frequency $8.0\times10^{14}$ Hz falls on a metal, the stopping potential is 1.3 V; for $6.0\times10^{14}$ Hz it is 0.5 V. Find Planck's constant and the work function of the metal in eV.
>> $6.4\times10^{-34}$ J s, 1.9 eV
$e(V_1 - V_2) = h(\nu_1 - \nu_2)$: $h = \dfrac{1.6\times10^{-19}\times0.8}{2\times10^{14}} = 6.4\times10^{-34}$ J s.
$\phi_0 = h\nu_1 - eV_1 = 5.12\times10^{-19} - 2.08\times10^{-19} = 3.04\times10^{-19}$ J $= 1.9$ eV.

=== L4 mcq | Halving the wavelength
The wavelength of light falling on a metal is halved. The maximum kinetic energy of the photoelectrons:
(a) is halved
(b) is exactly doubled
(c) becomes more than double
(d) remains the same
>> c
$K' = \dfrac{2hc}\lambda - \phi_0 = 2(K + \phi_0) - \phi_0 = 2K + \phi_0 > 2K$.

=== L4 mcq | Proton and alpha through same voltage
A proton and an alpha particle are accelerated from rest through the same potential difference. The ratio of their de Broglie wavelengths $\lambda_p/\lambda_\alpha$ is:
(a) $2\sqrt2$
(b) 2
(c) $\sqrt2$
(d) $1/(2\sqrt2)$
>> a
$\lambda = \dfrac h{\sqrt{2mqV}}$: $\dfrac{\lambda_p}{\lambda_\alpha} = \sqrt{\dfrac{m_\alpha q_\alpha}{m_pq_p}} = \sqrt{4\times2} = 2\sqrt2$.

=== L4 num | Identify the particle
A particle moves three times as fast as an electron. The ratio of its de Broglie wavelength to that of the electron is $1.813\times10^{-4}$. Find the mass of the particle and identify it.
>> $1.675\times10^{-27}$ kg, neutron
$\dfrac\lambda{\lambda_e} = \dfrac{m_ev_e}{mv}$, to $m = \dfrac{m_e}{3\times1.813\times10^{-4}} = \dfrac{9.11\times10^{-31}}{5.439\times10^{-4}} = 1.675\times10^{-27}$ kg: neutron.

=== L4 num | Electron and photon of same wavelength
An electron and a photon each have a wavelength of 1.00 nm. Find (a) their momenta, (b) the energy of the photon, (c) the kinetic energy of the electron.
>> (a) $6.63\times10^{-25}$ kg m/s each (b) 1.24 keV (c) 1.51 eV
(a) $p = h/\lambda = 6.63\times10^{-25}$ kg m/s (dono ka).
(b) $E = pc = 1.99\times10^{-16}$ J $= 1.24$ keV.
(c) $K = \dfrac{p^2}{2m} = \dfrac{(6.63\times10^{-25})^2}{2\times9.1\times10^{-31}} = 2.42\times10^{-19}$ J $= 1.51$ eV.

=== L4 mcq | Same power, higher frequency
A light source is replaced by another of the same power but higher frequency (both above the threshold). The saturation photocurrent:
(a) increases
(b) decreases
(c) stays the same
(d) becomes zero
>> b
Same power, har photon me zyada energy: photons per second $N = P/h\nu$ kam, to electrons kam aur current kam. ($V_0$ badhega.)

=== L4 num | He-Ne laser photons
A He-Ne laser emits light of wavelength 632.8 nm with a power of 9.42 mW. Find (a) the energy and momentum of each photon, (b) the number of photons emitted per second, (c) the speed a hydrogen atom ($m = 1.67\times10^{-27}$ kg) must have to carry the same momentum as one photon.
>> (a) $3.14\times10^{-19}$ J, $1.05\times10^{-27}$ kg m/s (b) $3.0\times10^{16}$ (c) 0.63 m/s
(a) $E = \dfrac{hc}\lambda = 3.14\times10^{-19}$ J; $p = \dfrac h\lambda = 1.05\times10^{-27}$ kg m/s.
(b) $N = \dfrac{9.42\times10^{-3}}{3.14\times10^{-19}} = 3.0\times10^{16}$ per second.
(c) $v = \dfrac pm = \dfrac{1.05\times10^{-27}}{1.67\times10^{-27}} = 0.63$ m/s.

=== L4 la 5 | de Broglie in depth
(a) Show that the de Broglie wavelength of an electron accelerated from rest through a potential difference $V$ is $\lambda = \dfrac{1.227}{\sqrt V}$ nm. (b) A proton and an alpha particle are accelerated through the same potential difference. Find the ratio of their de Broglie wavelengths. (c) A proton and an electron have the same de Broglie wavelength. Which has more kinetic energy? Explain.
>> (b) $\lambda_p : \lambda_\alpha = 2\sqrt2 : 1$ (c) the electron
(a) (2) $eV = \dfrac{p^2}{2m}$, to $p = \sqrt{2meV}$ aur $\lambda = \dfrac h{\sqrt{2meV}}$. Values: $\dfrac{6.63\times10^{-34}}{\sqrt{2\times9.1\times10^{-31}\times1.6\times10^{-19}}} = \dfrac{1.227\times10^{-9}}{\sqrt V}$ m.
(b) (2) $\dfrac{\lambda_p}{\lambda_\alpha} = \sqrt{\dfrac{m_\alpha q_\alpha}{m_pq_p}} = \sqrt8 = 2\sqrt2$.
(c) (1) Same $\lambda$, to same momentum. $K = \dfrac{p^2}{2m}$: chhota mass, zyada $K$: electron.
`
});
}
