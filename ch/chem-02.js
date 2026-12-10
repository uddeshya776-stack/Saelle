{
const F = PCM.F;
/* ---------- local helpers ---------- */
const tx = (x, y, html, cls, anchor) => '<text x="' + x + '" y="' + y + '" class="' + (cls || '') + '" text-anchor="' + (anchor || 'middle') + '">' + html + '</text>';
const sb = (m, s, r) => m + '<tspan dy="3.5" font-size="0.75em">' + s + '</tspan>' + (r ? '<tspan dy="-3.5">' + r + '</tspan>' : '');
const fillp = (d, col) => '<path d="' + d + '" style="fill:' + col + ';stroke:none"/>';
const WAT = 'color-mix(in srgb,#2f6fde 14%,transparent)';
const SOL = 'color-mix(in srgb,var(--c) 15%,transparent)';
const GREY = 'color-mix(in srgb,var(--mute) 40%,transparent)';
const dblh = (y, x1, x2, cls) => { const m = (x1 + x2) / 2; return F.ar(m, y, x1 + 1, y, cls || 'k') + F.ar(m, y, x2 - 1, y, cls || 'k'); };
/* ---------- figures ---------- */
const figDaniell = (() => {
  const beaker = x0 => F.p('M' + x0 + ',120 V226 Q' + x0 + ',234 ' + (x0 + 8) + ',234 H' + (x0 + 112) + ' Q' + (x0 + 120) + ',234 ' + (x0 + 120) + ',226 V120', 'k');
  const liquid = (x0, col) => fillp('M' + (x0 + 1) + ',140 H' + (x0 + 119) + ' V226 Q' + (x0 + 119) + ',233 ' + (x0 + 112) + ',233 H' + (x0 + 8) + ' Q' + (x0 + 1) + ',233 ' + (x0 + 1) + ',226 Z', col);
  const rod = (x, col) => fillp('M' + x + ',60 h16 v150 h-16 Z', col) + F.rect(x, 60, 16, 150, 'k');
  let s = liquid(30, 'color-mix(in srgb,var(--mute) 12%,transparent)') + liquid(290, WAT) + F.ln(30, 140, 150, 140, 'm') + F.ln(290, 140, 410, 140, 'm');
  s += '<path d="M123,206 V104 Q123,90 137,90 H303 Q317,90 317,104 V206" style="fill:none;stroke:color-mix(in srgb,var(--c) 22%,transparent);stroke-width:13"/>';
  s += F.p('M116,206 V104 Q116,83 137,83 H303 Q324,83 324,104 V206', 'k') + F.p('M130,206 V104 Q130,97 137,97 H303 Q310,97 310,104 V206', 'k') + F.ln(116, 206, 130, 206, 'k') + F.ln(310, 206, 324, 206, 'k');
  s += beaker(30) + beaker(290) + rod(56, GREY) + rod(368, 'color-mix(in srgb,#c8743a 55%,transparent)');
  s += F.wire([[64, 60], [64, 36], [207, 36]]) + F.meter(220, 36, 'V') + F.wire([[233, 36], [376, 36], [376, 60]]);
  s += F.ar(96, 36, 140, 36, 'b') + F.ar(262, 36, 306, 36, 'b') + F.t(118, 26, 'e⁻', 'sm') + F.t(284, 26, 'e⁻', 'sm');
  s += F.t(50, 104, 'Zn', 'ac', 'end') + F.t(390, 104, 'Cu', 'ac', 'start') + F.t(220, 76, 'salt bridge (KCl gel)', 'sm');
  s += F.t(100, 224, 'ZnSO₄(aq)', 'sm') + F.t(340, 224, 'CuSO₄(aq)', 'sm');
  s += F.t(90, 254, 'anode (−): oxidation', 'sm') + F.t(90, 270, 'Zn → Zn²⁺ + 2e⁻', 'sm') + F.t(350, 254, 'cathode (+): reduction', 'sm') + F.t(350, 270, 'Cu²⁺ + 2e⁻ → Cu', 'sm');
  return F.svg(440, 278, s, 'Daniell cell: a zinc rod in zinc sulphate solution and a copper rod in copper sulphate solution, joined by a salt bridge; electrons flow through the wire and voltmeter from zinc to copper');
})();
const figSHE = (() => {
  let s = fillp('M151,130 H289 V222 Q289,229 282,229 H158 Q151,229 151,222 Z', WAT) + F.ln(150, 130, 290, 130, 'm');
  s += F.p('M150,110 V222 Q150,230 158,230 H282 Q290,230 290,222 V110', 'k') + F.rect(201, 131, 38, 22, 'bgf');
  s += F.p('M200,40 V54 M200,66 V200 M240,40 V200', 'k') + F.ln(200, 40, 240, 40, 'k');
  s += F.p('M120,54 H200 M120,66 H200', 'k') + F.ar(126, 60, 186, 60, 'b');
  s += F.ln(220, 12, 220, 172, 'k') + F.rect(210, 172, 20, 24, 'kf');
  [[196, 206], [190, 188], [244, 206], [250, 188]].forEach(([x, y]) => { s += F.c(x, y, 3, 'm'); });
  s += F.t(116, 64, 'H₂ gas (1 bar)', 'sm', 'end') + F.t(226, 20, 'Pt wire', 'sm', 'start') + F.t(160, 224, '1 M H⁺', 'sm', 'start');
  s += F.ln(232, 184, 300, 184, 'm') + F.t(304, 188, 'Pt foil (Pt black)', 'sm', 'start');
  s += F.t(304, 120, 'SHE: E° = 0 V', 'ac', 'start') + F.t(304, 138, '(maana hua reference)', 'sm', 'start');
  s += F.t(220, 250, 'Pt(s) | H₂(g, 1 bar) | H⁺(aq, 1 M)', 'sm');
  return F.svg(440, 256, s, 'Standard hydrogen electrode: a platinum foil coated with platinum black dips in 1 molar hydrogen ion solution while hydrogen gas at 1 bar bubbles over it; its potential is taken as zero');
})();
const figCellConst = (() => {
  let s = fillp('M61,84 H219 V189 H61 Z', SOL) + F.ln(60, 84, 220, 84, 'm') + F.p('M60,70 V190 H220 V70', 'k');
  s += F.rect(100, 96, 6, 76, 'k bgf') + F.rect(174, 96, 6, 76, 'k bgf');
  s += F.wire([[103, 96], [103, 40], [127, 40]]) + F.acs(140, 40, 13) + F.wire([[153, 40], [177, 40], [177, 96]]);
  s += dblh(182, 106, 174) + F.t(140, 174, 'l', 'it');
  s += F.t(140, 18, 'AC source', 'sm') + F.ln(180, 130, 240, 130, 'm') + F.t(246, 134, 'Pt plate, area A', 'sm', 'start');
  s += F.t(246, 100, 'electrolyte ka solution', 'sm', 'start') + F.ln(200, 96, 240, 96, 'm');
  s += tx(246, 184, '<tspan font-style="italic">G</tspan><tspan dy="-5" font-size="0.8em">*</tspan><tspan dy="5"> = </tspan><tspan font-style="italic">l</tspan> / <tspan font-style="italic">A</tspan>', 'ac', 'start') + F.t(246, 202, '(cell constant)', 'sm', 'start');
  return F.svg(440, 210, s, 'Conductivity cell: two platinum plates of area A, a distance l apart, dipped in the solution and connected to an AC source; the cell constant is l divided by A');
})();
const figLambda = (() => {
  let s = F.ar(60, 210, 424, 210, 'k') + F.ar(60, 210, 60, 24, 'k');
  s += F.ln(60, 70, 84, 73.5, 'a d') + F.ln(84, 73.5, 400, 120, 'a') + F.dot(60, 70);
  let d = '';
  for (let x = 70; x <= 400; x += 2) { const t = (x - 60) / 340; d += (d ? ' L' : 'M') + x + ',' + (210 - 150 * 0.08 / (0.08 + t)).toFixed(1); }
  s += F.p(d, 'b');
  s += tx(50, 75, 'Λ<tspan dy="-6" font-size="0.75em">°</tspan><tspan dx="-4" dy="9.5" font-size="0.75em">m</tspan>', '', 'end');
  s += F.t(92, 58, 'extrapolation', 'sm', 'start') + F.t(300, 92, 'KCl (strong)', 'sm ac') + F.t(250, 174, 'CH₃COOH (weak)', 'sm');
  s += tx(68, 32, sb('Λ', 'm'), '', 'start') + F.t(424, 200, '√c', 'it', 'end');
  return F.svg(440, 222, s, 'Molar conductivity against the square root of concentration: for KCl a gently falling straight line, extrapolated to zero concentration to give the limiting value; for acetic acid a curve that rises steeply at very low concentration');
})();
const figElectrolysis = (() => {
  let s = fillp('M121,104 H319 V212 Q319,219 312,219 H128 Q121,219 121,212 Z', SOL) + F.ln(120, 104, 320, 104, 'm');
  s += F.p('M120,84 V212 Q120,220 128,220 H312 Q320,220 320,212 V84', 'k');
  s += F.rect(152, 50, 16, 150, 'k bgf') + F.rect(272, 50, 16, 150, 'k bgf');
  s += F.wire([[160, 50], [160, 30], [210, 30]]) + F.cell(230, 30, 210, 30) + F.wire([[230, 30], [280, 30], [280, 50]]);
  s += F.t(212, 16, '−', 'sm', 'end') + F.t(228, 16, '+', 'sm', 'start');
  s += F.ar(200, 30, 176, 30, 'b') + F.ar(266, 30, 244, 30, 'b') + F.t(188, 46, 'e⁻', 'sm') + F.t(255, 46, 'e⁻', 'sm');
  [[208, 124], [208, 178]].forEach(([x, y]) => { s += F.q(x, y, 1, 10) + F.ar(194, y, 174, y, 'k'); });
  [[234, 150], [234, 202]].forEach(([x, y]) => { s += F.q(x, y, -1, 10) + F.ar(248, y, 268, y, 'k'); });
  s += F.t(146, 76, 'cathode (−)', 'sm', 'end') + F.t(294, 76, 'anode (+)', 'sm', 'start') + F.t(220, 98, 'pighla NaCl', 'sm');
  s += F.t(220, 242, 'cathode: Na⁺ + e⁻ → Na (reduction)', 'sm') + F.t(220, 258, 'anode: 2Cl⁻ → Cl₂ + 2e⁻ (oxidation)', 'sm');
  return F.svg(440, 264, s, 'Electrolysis of molten sodium chloride: the battery pushes electrons to the cathode; sodium ions move to the cathode and are reduced, chloride ions move to the anode and are oxidised to chlorine');
})();
const figDryCell = (() => {
  let s = fillp('M80,50 V214 Q80,226 92,226 H188 Q200,226 200,214 V50 H192 V212 Q192,218 186,218 H94 Q88,218 88,212 V50 Z', GREY);
  s += fillp('M88,60 H192 V212 Q192,218 186,218 H94 Q88,218 88,212 Z', SOL) + fillp('M112,70 H168 V198 H112 Z', 'color-mix(in srgb,var(--mute) 26%,transparent)');
  s += F.p('M80,50 V214 Q80,226 92,226 H188 Q200,226 200,214 V50', 'k') + F.p('M88,50 V212 Q88,218 94,218 H186 Q192,218 192,212 V50', 'k');
  s += F.rect(112, 70, 56, 128, 'k') + F.rect(88, 50, 104, 10, 'k bgf') + F.rect(132, 30, 16, 168, 'kf') + F.rect(128, 22, 24, 10, 'k bgf');
  s += F.ln(150, 40, 226, 40, 'm') + F.t(230, 44, 'carbon rod: cathode (+)', 'sm', 'start');
  s += F.ln(192, 55, 226, 72, 'm') + F.t(230, 76, 'seal', 'sm', 'start');
  s += F.ln(160, 104, 226, 104, 'm') + F.t(230, 108, 'MnO₂ + carbon ka paste', 'sm', 'start');
  s += F.ln(180, 152, 226, 152, 'm') + F.t(230, 156, 'NH₄Cl + ZnCl₂ paste (electrolyte)', 'sm', 'start');
  s += F.ln(200, 204, 226, 204, 'm') + F.t(230, 208, 'zinc ka cup: anode (−)', 'sm', 'start');
  return F.svg(440, 236, s, 'Dry cell cut open: a zinc cup as the anode, a central carbon rod as the cathode surrounded by manganese dioxide and carbon, a moist paste of ammonium chloride and zinc chloride, and a seal on top');
})();
const figFuelCell = (() => {
  let s = fillp('M165,81 H275 V219 H165 Z', SOL) + F.rect(100, 80, 240, 140, 'k', 6);
  s += fillp('M150,88 h14 v124 h-14 Z', GREY) + F.rect(150, 88, 14, 124, 'k') + fillp('M276,88 h14 v124 h-14 Z', GREY) + F.rect(276, 88, 14, 124, 'k');
  s += F.ar(40, 110, 98, 110, 'b') + F.t(62, 102, 'H₂ andar', 'sm') + F.ar(400, 110, 342, 110, 'r') + F.t(376, 102, 'O₂ andar', 'sm');
  s += F.ar(98, 196, 40, 196, 'b') + F.t(62, 188, 'H₂O bahar', 'sm');
  s += F.wire([[157, 88], [157, 40], [190, 40]]) + F.res(190, 40, 250, 40) + F.wire([[250, 40], [283, 40], [283, 88]]);
  s += F.ar(157, 76, 157, 54, 'b') + F.ar(283, 54, 283, 76, 'b') + F.t(166, 68, 'e⁻', 'sm', 'start') + F.t(274, 68, 'e⁻', 'sm', 'end');
  s += F.t(220, 26, 'load (bulb, motor)', 'sm') + F.t(220, 154, 'NaOH (aq)', 'sm');
  s += F.t(157, 238, 'anode (−)', 'sm') + F.t(283, 238, 'cathode (+)', 'sm') + F.t(220, 256, 'porous carbon electrodes (Pt catalyst)', 'sm');
  return F.svg(440, 262, s, 'Hydrogen oxygen fuel cell: hydrogen enters at the anode and oxygen at the cathode, both porous carbon electrodes in sodium hydroxide solution; electrons flow from anode to cathode through the load and water leaves');
})();
const figRust = (() => {
  let s = fillp('M20,150 H420 V196 H20 Z', 'color-mix(in srgb,var(--mute) 32%,transparent)') + F.rect(20, 150, 400, 46, 'k');
  s += fillp('M110,150 Q220,40 330,150 Z', WAT) + F.p('M110,150 Q220,40 330,150', 'b');
  s += F.c(206, 124, 4, 'af') + F.c(224, 114, 4, 'af') + F.t(236, 120, 'Fe²⁺', 'sm', 'start') + F.t(220, 146, 'anode', 'sm');
  s += F.ar(204, 172, 128, 172, 'b') + F.t(166, 190, 'e⁻ (lohe ke andar)', 'sm') + F.t(28, 186, 'Fe', 'ac', 'start');
  s += F.t(106, 144, 'cathode', 'sm', 'end') + F.ar(118, 98, 118, 136, 'r') + F.t(118, 90, 'O₂ (hawa)', 'sm');
  s += '<ellipse cx="320" cy="146" rx="8" ry="4" style="fill:#a0522d"/><ellipse cx="333" cy="147" rx="6" ry="3" style="fill:#a0522d"/>';
  s += F.t(346, 130, 'jung (rust)', 'sm', 'start') + F.t(346, 146, 'Fe₂O₃·xH₂O', 'sm', 'start');
  s += F.t(220, 22, 'anode (beech me): Fe → Fe²⁺ + 2e⁻', 'sm') + F.t(220, 40, 'cathode (kinaare pe): O₂ + 4H⁺ + 4e⁻ → 2H₂O', 'sm');
  return F.svg(440, 204, s, 'Rusting under a water drop on iron: iron is oxidised at the centre of the drop, electrons travel through the iron to the edge of the drop where oxygen from the air is reduced, and rust forms near the edge');
})();

PCM.add({
id: 'chem-02',
figs: { daniell: figDaniell, she: figSHE, cellconst: figCellConst, lambda: figLambda, electrolysis: figElectrolysis, drycell: figDryCell, fuelcell: figFuelCell, rust: figRust },
intro: R`
Electrochemistry (Unit 2) ke **9 marks** hain: Physical Chemistry ka sabse bhaari chapter. Numericals pakke aate hain, aur theory ke sawal seedhe NCERT se.

## Board me kya aata hai
- Galvanic cell, cell notation aur $E^\circ_{cell}$ (1-2 marks).
- **Nernst equation** ke numericals: $E_{cell}$, $\Delta_rG^\circ$, $K_c$ (3 marks, lagbhag har saal).
- Conductivity, molar conductivity, $\Lambda_m$ vs $\sqrt c$ graph aur **Kohlrausch's law** (3 marks).
- Faraday ke laws aur electrolysis ke products (2-3 marks).
- Batteries, fuel cell aur corrosion (2-3 marks theory).

## Syllabus
Koi bada topic delete nahi: galvanic cells, Nernst equation, conductance, electrolysis, batteries, fuel cells aur corrosion sab padhne hain.

## Pehle se aana chahiye
- Redox: oxidation (electron dena), reduction (electron lena), oxidation number (Class 11).
- Log ki basic values: $\log 10 = 1$, $\log 2 = 0.301$, $\log 3 = 0.477$.
- Ch 1 se molarity.

*> Exam me calculator nahi milta. Log ki 4-5 values yaad rakho aur 298 K pe $\dfrac{2.303RT}{F} = 0.059$ V seedha use karo.
`,
les: [
{ id: 'basics', lv: 0, t: 'Electrochemistry: bilkul zero se', md: R`
## Electrochemistry kya hai
Chemical energy aur electrical energy ka aapas me badalna.
- **Chemical se electrical:** cell aur battery (mobile, torch, car). Apne aap hone wala (spontaneous) redox reaction current banata hai.
- **Electrical se chemical:** electrolysis. Bahar se current dekar reaction karwate hain: electroplating, Na aur Al jaise metals nikaalna.

## Redox, ek baar phir
- **Oxidation:** electron dena. $\ce{Zn -> Zn^2+ + 2e-}$
- **Reduction:** electron lena. $\ce{Cu^2+ + 2e- -> Cu}$
- Dono saath hote hain: $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$

Zinc ki rod copper sulphate me daalo: neela rang halka padta hai aur rod pe laal copper jamta hai. Electrons Zn se $\ce{Cu^2+}$ ko seedhe chale gaye aur energy garmi ban ke bekaar gayi. Agar electrons ko **taar se** bhejein, to wahi energy current ban jaati hai. Yahi galvanic cell hai.

## Do tarah ke cells
| | Galvanic cell | Electrolytic cell |
|---|---|---|
| Energy | chemical se electrical | electrical se chemical |
| Reaction | apne aap hota hai | bahar ke current se |
| Anode | negative | positive |
| Cathode | positive | negative |
| Example | Daniell cell, battery | electroplating |

=> Dono me **anode pe oxidation** aur **cathode pe reduction**. Sirf sign badalte hain. Yaad rakho: "AN-OX, RED-CAT".

## Kuch units
- Charge $Q$ coulomb (C) me, current $I$ ampere (A) me: $Q = It$.
- 1 mol electrons ka charge = **1 faraday (F)** = 96487 C, lagbhag 96500 C.

?> $\ce{Fe^3+ + e- -> Fe^2+}$ oxidation hai ya reduction? || Reduction: electron liya gaya.
` },
{ id: 'galvanic', lv: 1, t: 'Galvanic cell: Daniell cell', md: R`
## Daniell cell
[[fig:daniell|Daniell cell: Zn anode, Cu cathode, beech me salt bridge]]
- Zn ki rod $\ce{ZnSO4}$ me (**anode**, negative): $\ce{Zn -> Zn^2+ + 2e-}$ (oxidation).
- Cu ki rod $\ce{CuSO4}$ me (**cathode**, positive): $\ce{Cu^2+ + 2e- -> Cu}$ (reduction).
- Electrons taar se **Zn se Cu** ki taraf jaate hain; current ulta (Cu se Zn).
- Overall: $\ce{Zn(s) + Cu^2+(aq) ->}$ $\ce{Zn^2+(aq) + Cu(s)}$. 1 M solutions pe voltage **1.1 V**.

## Salt bridge ka kaam
Ulti U tube jisme KCl ya $\ce{NH4NO3}$ ka gel (agar-agar ke saath) bhara hota hai.
- Circuit poora karta hai: andar ions chalte hain.
- Dono taraf ke solutions ko **electrically neutral** rakhta hai: anode wale beaker me $\ce{Zn^2+}$ badhte hain to wahan $\ce{Cl-}$ jaate hain, cathode wale me $\ce{K+}$.
- Salt bridge hata do to current turant ruk jaata hai.

## Cell ko likhne ka tareeka
Anode baayin taraf, cathode daayin taraf. Ek line phase badalne pe, double line salt bridge ke liye:
$$\ce{Zn(s)|Zn^2+(aq)||Cu^2+(aq)|Cu(s)}$$

## Cell ka voltage
$$E_{cell} = E_{right} - E_{left} = E_{cathode} - E_{anode}$$
Jab current na chal raha ho tab ka voltage = **emf**. $E_{cell}$ positive ho to reaction apne aap hoga.

## Bahar se ulta voltage lagao to?
Daniell cell ke saamne bahar se opposing voltage $E_{ext}$:
- $E_{ext} < 1.1$ V: electrons Zn se Cu ki taraf; cell normal chalta hai.
- $E_{ext} = 1.1$ V: koi current nahi; reaction ruk jaata hai.
- $E_{ext} > 1.1$ V: electrons ulte (Cu se Zn); Zn jamta hai aur Cu ghulta hai. Ab ye **electrolytic cell** hai.

!> Galvanic cell me anode **negative** hota hai (yahin electrons bante hain), electrolytic me positive. Sign ratne ke bajaye "anode = oxidation" yaad rakho.

?> Salt bridge hata dein to voltmeter kya dikhayega? || Zero: circuit toot jaata hai aur current ruk jaata hai.
` },
{ id: 'potential', lv: 1, t: 'Electrode potential aur electrochemical series', md: R`
## Electrode potential
Metal ko uske ions ke solution me daalo to beech me ek potential difference banta hai: **electrode potential**. Standard conditions (1 M, 1 bar, 298 K) pe: **standard electrode potential** $E^\circ$.

IUPAC ke hisaab se hamesha **reduction potential** likhte hain, yaani $\ce{M^n+ + ne- -> M}$ ka $E^\circ$.

## Standard hydrogen electrode (SHE)
Akele electrode ka potential naap nahi sakte, isliye ek reference chahiye.
[[fig:she|Standard hydrogen electrode: iska $E^\circ = 0$ V maana gaya hai]]
- Platinum black chadhi Pt foil, 1 M $\ce{H+}$ me, aur upar se 1 bar $\ce{H2}$ gas.
- $\ce{2H+(aq) + 2e- -> H2(g)}$, $E^\circ = 0.00$ V (maana hua).
- Kisi electrode ko SHE ke saath jodke cell banao: cell ka emf hi us electrode ka $E^\circ$ batata hai.

**Jaise:** SHE ke saath Cu cathode banta hai aur emf 0.34 V aata hai, to $E^\circ(\ce{Cu^2+/Cu}) = +0.34$ V. Zn ke saath SHE cathode banta hai aur emf 0.76 V, to $E^\circ(\ce{Zn^2+/Zn}) = -0.76$ V.

## Electrochemical series (kuch zaroori values, 298 K)
| Electrode (reduction) | $E^\circ$ (V) |
|---|---|
| $\ce{F2/F-}$ | +2.87 |
| $\ce{MnO4-/Mn^2+}$ | +1.51 |
| $\ce{Cl2/Cl-}$ | +1.36 |
| $\ce{Cr2O7^2-/Cr^3+}$ | +1.33 |
| $\ce{O2/H2O}$ | +1.23 |
| $\ce{Br2/Br-}$ | +1.09 |
| $\ce{Ag+/Ag}$ | +0.80 |
| $\ce{Fe^3+/Fe^2+}$ | +0.77 |
| $\ce{I2/I-}$ | +0.54 |
| $\ce{Cu^2+/Cu}$ | +0.34 |
| $\ce{H+/H2}$ | 0.00 |
| $\ce{Pb^2+/Pb}$ | −0.13 |
| $\ce{Ni^2+/Ni}$ | −0.25 |
| $\ce{Fe^2+/Fe}$ | −0.44 |
| $\ce{Zn^2+/Zn}$ | −0.76 |
| $\ce{Al^3+/Al}$ | −1.66 |
| $\ce{Mg^2+/Mg}$ | −2.36 |
| $\ce{Na+/Na}$ | −2.71 |
| $\ce{Li+/Li}$ | −3.05 |

## Table kaise padhein
- $E^\circ$ **zyada (upar)**: reduction aasaan, **strong oxidising agent**. $\ce{F2}$ sabse strong.
- $E^\circ$ **kam (neeche)**: oxidation aasaan, **strong reducing agent**. Li sabse strong.
- Cell me zyada $E^\circ$ wala cathode, kam wala anode: $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$.
- $E^\circ_{cell} > 0$: reaction **feasible** (apne aap hoga).
- Jinka $E^\circ < 0$ hai, wo metals dilute acid se $\ce{H2}$ nikaalte hain (Zn, Fe, Mg); Cu aur Ag nahi.

**NCERT intext:** kya $\ce{CuSO4}$ ko zinc ke bartan me rakh sakte hain? Nahi. Zn ka $E^\circ$ ($-0.76$ V) Cu se kam hai: Zn, $\ce{Cu^2+}$ ko reduce karke khud ghul jaayega.

!> $E^\circ$ intensive property hai: equation ko 2 se guna karne pe $E^\circ$ double **nahi** hota.

?> $\ce{Fe^3+}$ aur $\ce{I-}$ ka reaction feasible hai? || Haan: $E^\circ = 0.77 - 0.54 = 0.23$ V, jo positive hai.
` },
{ id: 'nernst', lv: 2, t: 'Nernst equation', md: R`
## Concentration badle to potential badalta hai
$E^\circ$ sirf 1 M pe hai. Kisi bhi concentration pe **Nernst equation**. Electrode $\ce{M^n+(aq) + ne- -> M(s)}$ ke liye:
$$E = E^\circ - \frac{RT}{nF}\ln\frac{1}{[\ce{M^n+}]}$$
298 K pe ($2.303RT/F = 0.059$ V):
$$E = E^\circ - \frac{0.059}{n}\log\frac{1}{[\ce{M^n+}]}$$
Solid metal ki concentration 1 maani jaati hai.

## Poore cell ke liye
Reaction $\ce{aA + bB -> cC + dD}$, $n$ electrons:
$$E_{cell} = E^\circ_{cell} - \frac{0.059}{n}\log\frac{[C]^c[D]^d}{[A]^a[B]^b}$$
**Daniell cell:**
$$E_{cell} = 1.1 - \frac{0.059}{2}\log\frac{[\ce{Zn^2+}]}{[\ce{Cu^2+}]}$$
$[\ce{Cu^2+}]$ badhao ya $[\ce{Zn^2+}]$ ghatao, to $E_{cell}$ badhta hai.

## NCERT example
$\ce{Mg(s) + 2Ag+(0.0001 M) ->}$ $\ce{Mg^2+(0.130 M) + 2Ag(s)}$, $E^\circ_{cell} = 3.17$ V.
1. Cell: $\ce{Mg|Mg^2+(0.130 M)||}$ $\ce{Ag+(0.0001 M)|Ag}$; $n = 2$.
2. $Q = \dfrac{[\ce{Mg^2+}]}{[\ce{Ag+}]^2} = \dfrac{0.130}{(10^{-4})^2} = 1.3\times10^7$.
3. $E_{cell} = 3.17 - \dfrac{0.059}{2}\log(1.3\times10^7)$:
$$E_{cell} = 3.17 - 0.0295\times7.11 = 2.96\text{ V}$$

## Hydrogen electrode aur pH
$\ce{H+ + e- -> 1/2H2}$ (1 bar): $E = 0 - 0.059\log\dfrac{1}{[\ce{H+}]}$, yaani
$$E_H = -0.059\,\text{pH}$$
pH 10 wale solution me: $E = -0.059\times10 = -0.59$ V.

## Ek aur (NCERT intext)
$\ce{Ni(s) + 2Ag+(0.002 M) ->}$ $\ce{Ni^2+(0.160 M) + 2Ag(s)}$, $E^\circ_{cell} = 1.05$ V:
$$E = 1.05 - \frac{0.059}{2}\log\frac{0.160}{(0.002)^2}$$
$$E = 1.05 - 0.0295\times4.60 = 0.91\text{ V}$$

!> $Q$ me products upar, reactants neeche, aur har concentration ki power uske coefficient jitni. Solids aur pure liquids $Q$ me nahi aate.

*> $n$ hamesha **balanced** equation me transfer hue electrons hain. $\ce{Mg + 2Ag+}$ me $n = 2$, 1 nahi.

?> $[\ce{Zn^2+}] = 0.1$ M aur $[\ce{Cu^2+}] = 1$ M ho to Daniell cell ka emf 1.1 V se zyada hoga ya kam? || Zyada: $\log 0.1 = -1$, to $E = 1.1 + 0.0295 = 1.13$ V.
` },
{ id: 'gibbs', lv: 2, t: 'Cell, Gibbs energy aur equilibrium', md: R`
## Equilibrium pe $E_{cell} = 0$
Reaction chalta hai, concentrations badalti hain aur $E_{cell}$ girta jaata hai. Equilibrium pe $E_{cell} = 0$ aur $Q = K_c$:
$$0 = E^\circ_{cell} - \frac{0.059}{n}\log K_c$$
$$\log K_c = \frac{nE^\circ_{cell}}{0.059}$$

**NCERT example:** $\ce{Cu(s) + 2Ag+(aq) ->}$ $\ce{Cu^2+(aq) + 2Ag(s)}$, $E^\circ_{cell} = 0.46$ V.
$$\log K_c = \frac{2\times0.46}{0.059} = 15.6$$
$K_c = 3.92\times10^{15}$: reaction lagbhag poora ho jaata hai.

## Gibbs energy
Cell jitna electrical kaam kar sakta hai, utni hi Gibbs energy ghatti hai:
$$\Delta_rG = -nFE_{cell}\qquad\Delta_rG^\circ = -nFE^\circ_{cell}$$
$E_{cell} > 0$ to $\Delta_rG < 0$: reaction **spontaneous**. Saath hi
$$\Delta_rG^\circ = -RT\ln K = -2.303RT\log K$$

**NCERT example (Daniell cell):** $E^\circ = 1.1$ V, $n = 2$:
$$\Delta_rG^\circ = -2\times96487\times1.1 = -212{,}271\text{ J mol}^{-1}$$
Yaani $-212.27$ kJ mol$^{-1}$.

**NCERT intext:** $\ce{2Fe^3+ + 2I- -> 2Fe^2+ + I2}$, $E^\circ_{cell} = 0.236$ V.
- $\Delta_rG^\circ = -2\times96487\times0.236 = -45.54$ kJ mol$^{-1}$.
- $\log K = \dfrac{2\times0.236}{0.059} = 8.0$, to $K\approx10^8$.

## Teeno ka rishta
| $E^\circ_{cell}$ | $\Delta_rG^\circ$ | $K$ | Matlab |
|---|---|---|---|
| $> 0$ | $< 0$ | $> 1$ | aage ka reaction spontaneous |
| $= 0$ | $= 0$ | $= 1$ | equilibrium |
| $< 0$ | $> 0$ | $< 1$ | ulta reaction spontaneous |

!> $\Delta_rG^\circ$ J me aata hai ($F$ C mol$^{-1}$ me aur $E$ V me). kJ ke liye 1000 se bhaag do, aur minus sign mat bhoolna.

?> $E^\circ_{cell} = 0.059$ V aur $n = 1$ ho to $K$? || $\log K = 1$, to $K = 10$.
` },
{ id: 'conductance', lv: 2, t: 'Conductance: kappa, molar conductivity aur cell constant', md: R`
## Do tarah ke conductors
- **Metallic (electronic):** electrons chalte hain (Cu, Ag). Temperature badhe to conductivity **ghatti** hai.
- **Electrolytic (ionic):** solution ya pighle salt me ions chalte hain. Temperature badhe to conductivity **badhti** hai.

Electrolytic conductivity depend karti hai: electrolyte ka nature, ions ka size aur solvation, solvent ka nature aur viscosity, concentration, aur temperature.

## Definitions
- **Resistance:** $R = \rho\dfrac{l}{A}$; $\rho$ = resistivity ($\Omega$ m).
- **Conductance:** $G = \dfrac1R$; unit siemens (S) $= \Omega^{-1}$.
- **Conductivity:** $\kappa = \dfrac1\rho$; unit S m$^{-1}$ (ya S cm$^{-1}$). Yaani 1 cm lambe, 1 cm² area wale solution ka conductance.
- **Molar conductivity:**
$$\Lambda_m = \frac{\kappa}{c}$$
Jab $\kappa$ S cm$^{-1}$ me aur concentration $M$ (mol L$^{-1}$) me ho:
$$\Lambda_m = \frac{\kappa\times1000}{M}\ \text{S cm}^2\text{ mol}^{-1}$$

## Conductivity cell aur cell constant
[[fig:cellconst|Conductivity cell: do Pt plates, area $A$, doori $l$]]
$$G^* = \frac{l}{A} = R\,\kappa$$
$G^*$ = **cell constant** (cm$^{-1}$ ya m$^{-1}$). Pehle jaane-pehchaane $\kappa$ wale KCl solution se $G^*$ nikaalte hain, phir kisi bhi solution ka $\kappa = G^*/R$.

Resistance naapne ke liye **AC** lagate hain: DC se electrolysis hokar concentration badal jaati.

## NCERT examples
1. 0.1 M KCl ($\kappa = 1.29$ S m$^{-1}$) se bhare cell ka $R = 100\ \Omega$. Usi cell me 0.02 M KCl ka $R = 520\ \Omega$.
- $G^* = 1.29\times100 = 129$ m$^{-1}$ $= 1.29$ cm$^{-1}$.
- 0.02 M KCl: $\kappa = \dfrac{129}{520} = 0.248$ S m$^{-1}$ $= 2.48\times10^{-3}$ S cm$^{-1}$.
- $\Lambda_m = \dfrac{2.48\times10^{-3}\times1000}{0.02} = 124$ S cm² mol$^{-1}$.
2. 0.05 M NaOH ka column: diameter 1 cm, lambai 50 cm, $R = 5.55\times10^3\ \Omega$.
- $A = \pi(0.5)^2 = 0.785$ cm²; $\rho = \dfrac{RA}{l} = \dfrac{5.55\times10^3\times0.785}{50} = 87.1\ \Omega$ cm.
- $\kappa = 1/\rho = 0.0115$ S cm$^{-1}$; $\Lambda_m = \dfrac{0.0115\times1000}{0.05} = 229$ S cm² mol$^{-1}$.

!> Units: $\kappa$ S m$^{-1}$ me ho to S cm$^{-1}$ ke liye 100 se bhaag do ($1\text{ S m}^{-1} = 10^{-2}\text{ S cm}^{-1}$).

?> 0.20 M KCl ka $\kappa = 0.0248$ S cm$^{-1}$ hai. $\Lambda_m$? || $\Lambda_m = 0.0248\times1000/0.20 = 124$ S cm² mol$^{-1}$.
` },
{ id: 'kohlrausch', lv: 2, t: 'Dilution ka asar aur Kohlrausch ka law', md: R`
## Dilution ka asar
- **Conductivity ($\kappa$) ghatti hai:** paani milane pe har cm³ me ions kam ho jaate hain.
- **Molar conductivity ($\Lambda_m$) badhti hai:** $\Lambda_m$ poore 1 mol electrolyte ka conductance hai. Dilution pe ions ke beech khinchaav kam hota hai (strong) ya dissociation badhta hai (weak).

[[fig:lambda|$\Lambda_m$ vs $\sqrt c$: strong electrolyte (seedhi line) aur weak electrolyte (tezi se upar jaata curve)]]
## Strong electrolytes (KCl, NaCl)
Pehle se poore dissociated. Dilution pe $\Lambda_m$ **thoda** badhta hai, aur $\sqrt c$ ke saath seedhi line:
$$\Lambda_m = \Lambda_m^\circ - A\sqrt c$$
Line ko $c = 0$ tak badhao (extrapolate): intercept = **limiting molar conductivity** $\Lambda_m^\circ$. Slope $A$ solvent, temperature aur electrolyte ke type (NaCl 1-1, $\ce{CaCl2}$ 2-1) pe depend karta hai.

## Weak electrolytes ($\ce{CH3COOH}$)
Kam dissociate hote hain. Dilution pe dissociation tezi se badhta hai, to $\Lambda_m$ bahut tezi se badhta hai, khaaskar bahut dilute pe. Curve seedha nahi, isliye **extrapolation se $\Lambda_m^\circ$ nahi nikalta**.

## Kohlrausch ka law
Infinite dilution pe har ion apna fixed hissa deta hai, doosre ion se independent:
$$\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$$
$\nu_+$, $\nu_-$ = ek formula unit me cations aur anions ki ginti.

**NCERT example:** $\lambda^\circ$: $\ce{Ca^2+}$ 119.0, $\ce{Mg^2+}$ 106.0, $\ce{Cl-}$ 76.3, $\ce{SO4^2-}$ 160.0 S cm² mol$^{-1}$.
- $\Lambda^\circ(\ce{CaCl2}) = 119.0 + 2\times76.3 = 271.6$ S cm² mol$^{-1}$
- $\Lambda^\circ(\ce{MgSO4}) = 106.0 + 160.0 = 266$ S cm² mol$^{-1}$

## Use 1: weak electrolyte ka $\Lambda_m^\circ$
Strong electrolytes ke values jodo aur ghatao:
$$\Lambda^\circ_{\ce{CH3COOH}} = \Lambda^\circ_{\ce{HCl}} + \Lambda^\circ_{\ce{CH3COONa}} - \Lambda^\circ_{\ce{NaCl}}$$
NCERT: $425.9 + 91.0 - 126.4 = 390.5$ S cm² mol$^{-1}$.

## Use 2: degree of dissociation aur $K_a$
$$\alpha = \frac{\Lambda_m}{\Lambda_m^\circ}\qquad K_a = \frac{c\alpha^2}{1 - \alpha}$$
**NCERT example:** 0.001028 M acetic acid, $\kappa = 4.95\times10^{-5}$ S cm$^{-1}$, $\Lambda^\circ = 390.5$.
1. $\Lambda_m = \dfrac{4.95\times10^{-5}\times1000}{0.001028} = 48.15$ S cm² mol$^{-1}$.
2. $\alpha = \dfrac{48.15}{390.5} = 0.1233$.
3. $K_a = \dfrac{0.001028\times(0.1233)^2}{1 - 0.1233} = 1.78\times10^{-5}$.

*> Graph wale sawal me dono curves ek hi graph pe banao, strong ke liye dashed extrapolation dikhao, aur intercept pe $\Lambda_m^\circ$ likho.

?> Paani ka $\Lambda_m^\circ$ kaise nikaloge? || $\Lambda^\circ(\ce{H2O}) = \Lambda^\circ(\ce{HCl}) + \Lambda^\circ(\ce{NaOH}) - \Lambda^\circ(\ce{NaCl})$.
` },
{ id: 'electrolysis', lv: 2, t: 'Electrolysis aur Faraday ke laws', md: R`
## Electrolytic cell
[[fig:electrolysis|Pighle NaCl ka electrolysis: $\ce{Na+}$ cathode ki taraf, $\ce{Cl-}$ anode ki taraf]]
Bahar ki battery electrons ko cathode pe dhakelti hai:
- **Cathode (−):** cations electron lete hain (reduction). $\ce{Na+ + e- -> Na}$
- **Anode (+):** anions electron dete hain (oxidation). $\ce{2Cl- -> Cl2 + 2e-}$

Isi tarah Na, Mg aur Al jaise reactive metals nikaale jaate hain (sasti bijli zaroori).

## Faraday ka pehla law
Electrode pe jitna padarth jama hota hai ya ghulta hai, wo bheje gaye charge ke proportional hai:
$$w = ZQ = ZIt$$
$Z$ = electrochemical equivalent. Moles me sochna aasaan hai:
$$\text{moles} = \frac{Q}{nF}\qquad Q = It$$
$n$ = ek ion ko chahiye electrons ($\ce{Ag+}$: 1, $\ce{Cu^2+}$: 2, $\ce{Al^3+}$: 3).

## Faraday ka doosra law
Series me jude cells me same charge jaata hai; jame masses unke **equivalent masses** (molar mass/$n$) ke ratio me hote hain:
$$\frac{w_1}{w_2} = \frac{E_1}{E_2}$$

**NCERT example:** $\ce{CuSO4}$ solution me 1.5 A, 10 min.
1. $Q = 1.5\times600 = 900$ C.
2. $\ce{Cu^2+ + 2e- -> Cu}$: $2\times96487$ C se 63 g Cu.
3. Mass $= \dfrac{63\times900}{2\times96487} = 0.2938$ g.

**Kitna charge (NCERT exercise):** 1 mol $\ce{Al^3+}$ se Al: $3F = 2.89\times10^5$ C. 1 mol $\ce{Cu^2+}$ se Cu: $2F$. 1 mol $\ce{MnO4-}$ se $\ce{Mn^2+}$ (+7 se +2): $5F$.

## Products kaise pehchaanein
Aqueous solution me paani bhi oxidise ya reduce ho sakta hai. Jo aasaan ho (aur jiska overpotential kam ho), wahi hota hai.
| Electrolyte | Cathode pe | Anode pe |
|---|---|---|
| Pighla NaCl | Na | $\ce{Cl2}$ |
| NaCl (aq) | $\ce{H2}$ | $\ce{Cl2}$ |
| $\ce{CuSO4}$ (aq), Pt electrodes | Cu | $\ce{O2}$ |
| $\ce{CuSO4}$ (aq), Cu electrodes | Cu | anode ka Cu ghulta hai |
| $\ce{AgNO3}$ (aq), Ag electrodes | Ag | anode ka Ag ghulta hai |
| Dilute $\ce{H2SO4}$, Pt | $\ce{H2}$ | $\ce{O2}$ |
| Concentrated $\ce{H2SO4}$, Pt | $\ce{H2}$ | $\ce{S2O8^2-}$ |

- NaCl (aq) me cathode pe $\ce{H2}$: paani ka reduction ($-0.83$ V) $\ce{Na+}$ ($-2.71$ V) se kahin aasaan hai.
- Anode pe $\ce{Cl2}$, jabki $\ce{O2}$ ka $E^\circ$ (1.23 V) chhota hai: $\ce{O2}$ banne me **overpotential** zyada lagta hai.

!> Inert electrodes (Pt, graphite) khud reaction me hissa nahi lete. Active electrodes (Cu, Ag) anode pe khud ghul jaate hain.

?> 1 mol $\ce{H2O}$ ko $\ce{O2}$ me oxidise karne ke liye kitna charge? || $\ce{H2O -> 1/2O2 + 2H+ + 2e-}$: $2F = 1.93\times10^5$ C.
` },
{ id: 'batteries', lv: 2, t: 'Batteries aur fuel cells', md: R`
Battery = ek ya zyada galvanic cells jo kaam ka voltage aur current dein. Achhi battery halki aur chhoti ho, aur voltage der tak same rahe.

## Primary batteries (ek baar use)
**Dry cell (Leclanché cell):** torch, remote, ghadi.
[[fig:drycell|Dry cell ke andar]]
- Anode: zinc ka container. $\ce{Zn(s) -> Zn^2+ + 2e-}$
- Cathode: carbon (graphite) rod, $\ce{MnO2}$ aur carbon ke paste se ghiri hui. $\ce{MnO2 + NH4+ + e- -> MnO(OH) + NH3}$
- Electrolyte: $\ce{NH4Cl}$ aur $\ce{ZnCl2}$ ka nam paste. $\ce{NH3}$, $\ce{Zn^2+}$ ke saath $\ce{[Zn(NH3)4]^2+}$ banata hai.
- Voltage lagbhag **1.5 V**. Pada-pada bhi khatam ho jaata hai: acidic $\ce{NH4Cl}$ zinc ko dheere-dheere khaata rehta hai.

**Mercury cell:** hearing aid, ghadi jaise chhote devices.
- Anode: zinc-mercury amalgam; cathode: HgO aur carbon ka paste; electrolyte: KOH aur ZnO ka paste.
- Anode: $\ce{Zn(Hg) + 2OH- ->}$ $\ce{ZnO(s) + H2O + 2e-}$
- Cathode: $\ce{HgO(s) + H2O + 2e- ->}$ $\ce{Hg(l) + 2OH-}$
- Overall: $\ce{Zn(Hg) + HgO(s) ->}$ $\ce{ZnO(s) + Hg(l)}$
- Voltage **1.35 V**, poori life **constant**: overall reaction me koi ion nahi, to concentration badalne ka asar nahi.

## Secondary batteries (recharge hone wali)
**Lead storage battery:** car aur inverter.
- Anode: lead (Pb); cathode: $\ce{PbO2}$ bhari lead ki grid; electrolyte: 38% $\ce{H2SO4}$.
- Anode: $\ce{Pb + SO4^2- -> PbSO4 + 2e-}$
- Cathode: $\ce{PbO2 + SO4^2- + 4H+ + 2e- ->}$ $\ce{PbSO4 + 2H2O}$
- Overall (discharge):
$$\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$$
- **Charging:** bahar se current dene pe reaction ulta chalta hai: $\ce{PbSO4}$ se wapas Pb (anode pe) aur $\ce{PbO2}$ (cathode pe) bante hain, aur $\ce{H2SO4}$ wapas banta hai.

**Nickel-cadmium cell:** lead battery se lambi life, par mehngi. Overall: $\ce{Cd + 2Ni(OH)3 ->}$ $\ce{CdO + 2Ni(OH)2 + H2O}$.

## Fuel cells
Fuel ($\ce{H2}$, methane, methanol) ke jalne ki energy ko **seedhe** bijli me badalte hain. Apollo space programme me $\ce{H2-O2}$ fuel cell lagaya gaya, aur bana hua paani astronauts ne piya.
[[fig:fuelcell|$\ce{H2-O2}$ fuel cell]]
- Porous carbon electrodes (Pt ya Ag catalyst ke saath), electrolyte concentrated NaOH (aq).
- Cathode: $\ce{O2(g) + 2H2O(l) + 4e- ->}$ $\ce{4OH-(aq)}$
- Anode: $\ce{2H2(g) + 4OH-(aq) ->}$ $\ce{4H2O(l) + 4e-}$
- Overall: $\ce{2H2 + O2 -> 2H2O}$
- **Fayde:** efficiency lagbhag **70%** (thermal power plant ~40%), pollution nahi (sirf paani), aur jab tak fuel milta rahe chalta rahe.

=> Primary: dry cell, mercury cell. Secondary: lead storage, Ni-Cd. Fuel cell me reactants bahar se lagaataar aate hain.

?> Mercury cell ka voltage poori life constant kyun rehta hai? || Overall reaction me koi ion nahi, to concentration badalne se $E$ nahi badalta.
` },
{ id: 'corrosion', lv: 2, t: 'Corrosion: lohe me jung', md: R`
## Corrosion kya hai
Metal ki surface pe oxides ya doosre compounds ki parat banna aur metal ka dheere-dheere khatam hona. Lohe pe **jung** (rust), copper pe hari parat, chaandi ka kaala padna. Har saal karodon rupaye ka nuksaan.

## Jung lagna ek chhota electrochemical cell hai
[[fig:rust|Paani ki boond ke neeche lohe ka corrosion]]
Lohe pe paani ki boond (hawa ka $\ce{CO2}$ ghulke $\ce{H+}$ deta hai):
- **Anode** (boond ke beech): $\ce{2Fe(s) -> 2Fe^2+ + 4e-}$, $E^\circ(\ce{Fe^2+/Fe}) = -0.44$ V.
- Electrons lohe ke andar se boond ke kinaare tak jaate hain.
- **Cathode** (kinaare pe, jahan hawa ki $\ce{O2}$ milti hai): $\ce{O2(g) + 4H+(aq) + 4e- ->}$ $\ce{2H2O(l)}$, $E^\circ = 1.23$ V.
- Overall: $\ce{2Fe + O2 + 4H+ -> 2Fe^2+ + 2H2O}$, $E^\circ_{cell} = 1.67$ V.
- $\ce{Fe^2+}$ hawa se aur oxidise hoke **jung** banata hai: $\ce{Fe2O3.xH2O}$ (hydrated ferric oxide).

=> Jung ke liye teeno chahiye: **lohe, paani aur oxygen**. Namak wala paani (samundar ke paas) corrosion tez karta hai: zyada ions, zyada conductivity.

## Bachaav ke tareeke
- **Barrier:** paint, tel/grease, ya chemicals (jaise bisphenol) ki parat, taaki hawa aur paani na pahunche.
- **Sacrificial metal:** zyada active metal (Mg, Zn) se dhako ya jodo; wahi corrode hota hai aur lohe ko bachaata hai. Zinc ki parat = **galvanisation**. Jahaazon aur zameen ke neeche ke pipes pe Mg ke blocks lagaate hain.
- Kam active metal (tin, chromium) ki plating.

!> Galvanised lohe me zinc ki parat toot bhi jaaye to bhi Zn hi pehle corrode hota hai (uska $E^\circ = -0.76$ V, lohe se kam), lohe ko bachaata hai.

?> Samundar ke paas lohe ke structures jaldi jung kyun khaate hain? || Namak wala paani zyada ions deta hai (conductivity zyada), to electrochemical corrosion tez hota hai.
` },
{ id: 'competency', lv: 3, t: 'Competency: feasibility, products aur asli zindagi', md: R`
## 1. Feasibility pehchaano (NCERT exercise)
$E^\circ_{cell} = E^\circ$(jo reduce ho raha) $- E^\circ$(jo oxidise ho raha):
| Reaction | $E^\circ_{cell}$ (V) | Feasible? |
|---|---|---|
| $\ce{Fe^3+}$ aur $\ce{I-}$ | $0.77 - 0.54 = 0.23$ | haan |
| $\ce{Ag+}$ aur Cu | $0.80 - 0.34 = 0.46$ | haan |
| $\ce{Fe^3+}$ aur Cu | $0.77 - 0.34 = 0.43$ | haan |
| Ag aur $\ce{Fe^3+}$ | $0.77 - 0.80 = -0.03$ | nahi |
| $\ce{Br2}$ aur $\ce{Fe^2+}$ | $1.09 - 0.77 = 0.32$ | haan |

## 2. Bartan aur solution
- $\ce{CuSO4}$ ko zinc ya lohe ke bartan me nahi rakh sakte (Zn aur Fe dono ka $E^\circ$ Cu se kam).
- $\ce{AgNO3}$ ko copper ke bartan me nahi rakh sakte (Cu, $\ce{Ag+}$ ko reduce karta hai).
- $\ce{ZnSO4}$ ko copper ke bartan me rakh sakte hain (Cu, $\ce{Zn^2+}$ ko reduce nahi karta).

## 3. Kaun oxidise kar sakta hai?
$\ce{Fe^2+}$ ko $\ce{Fe^3+}$ banane ke liye aisa oxidising agent chahiye jiska $E^\circ$ 0.77 V se zyada ho: $\ce{Br2}$, $\ce{Cl2}$, $\ce{F2}$, acid me $\ce{MnO4-}$ ya $\ce{Cr2O7^2-}$.

## 4. Graph se pehchaano
- $\Lambda_m$ vs $\sqrt c$ seedhi line: strong electrolyte (KCl, NaCl, HCl).
- Bahut dilute pe tezi se upar jaata curve: weak electrolyte ($\ce{CH3COOH}$, $\ce{NH4OH}$).
- $E_{cell}$ vs $\log Q$: seedhi line, slope $-0.059/n$, intercept $E^\circ_{cell}$.

## 5. Asli zindagi
- **Inverter aur gaadi ki battery:** charging = electrolysis (bahar se current), discharging = galvanic cell.
- **Electroplating:** cheez ko cathode banao, plating wala metal anode, aur usi metal ke salt ka solution.
- **Pipelines aur jahaaz:** Mg ke blocks (sacrificial protection).

*> Feasibility wale sawal me pehle likho kaun reduce hoga aur kaun oxidise, phir $E^\circ_{cell}$ aur uska sign. Sirf "haan" ya "nahi" pe poore marks nahi milte.

?> Kya dilute $\ce{H2SO4}$ me copper ghulkar $\ce{H2}$ dega? || Nahi: $E^\circ(\ce{Cu^2+/Cu}) = +0.34$ V, Cu $\ce{H+}$ ko reduce nahi kar sakta.
` },
{ id: 'max', lv: 4, t: 'Max level: lambe numericals', md: R`
## 1. $E^\circ$, $\Delta_rG^\circ$ aur $K$ ek saath (NCERT exercise)
$\ce{2Cr(s) + 3Cd^2+(aq) ->}$ $\ce{2Cr^3+(aq) + 3Cd(s)}$; $E^\circ(\ce{Cr^3+/Cr}) = -0.74$ V, $E^\circ(\ce{Cd^2+/Cd}) = -0.40$ V.
1. $E^\circ_{cell} = -0.40 - (-0.74) = 0.34$ V; $n = 6$.
2. $\Delta_rG^\circ = -6\times96487\times0.34 = -196.8$ kJ mol$^{-1}$.
3. $\log K = \dfrac{6\times0.34}{0.059} = 34.6$, to $K\approx3.8\times10^{34}$.

## 2. Hydrogen electrode wala cell
$\ce{Sn|Sn^2+(0.050 M)||}$ $\ce{H+(0.020 M)|H2(1 bar)|Pt}$; $E^\circ(\ce{Sn^2+/Sn}) = -0.14$ V.
Reaction $\ce{Sn + 2H+ -> Sn^2+ + H2}$, $n = 2$, $E^\circ_{cell} = 0.14$ V.
$$E = 0.14 - \frac{0.059}{2}\log\frac{0.050}{(0.020)^2}$$
$$E = 0.14 - 0.0295\times2.10 = 0.078\text{ V}$$

## 3. Concentration cell
Dono taraf same electrode, sirf concentration alag: $\ce{Cu|Cu^2+(0.01 M)||}$ $\ce{Cu^2+(0.1 M)|Cu}$. Yahan $E^\circ_{cell} = 0$:
$$E = 0 - \frac{0.059}{2}\log\frac{0.01}{0.1} = 0.0295\text{ V}$$
Dilute wala electrode anode banta hai; current tab tak chalta hai jab tak dono concentrations barabar na ho jaayein.

## 4. Series me teen cells (NCERT exercise)
$\ce{ZnSO4}$, $\ce{AgNO3}$ aur $\ce{CuSO4}$ series me; 1.5 A se 1.45 g Ag jama hua.
1. Ag ke moles $= 1.45/108 = 0.01343$; charge $= 0.01343\times96487 = 1296$ C.
2. Time $= 1296/1.5 = 864$ s (lagbhag 14.4 min).
3. Same charge, $n = 2$: Cu $= 0.00671\times63.5 = 0.426$ g; Zn $= 0.00671\times65.3 = 0.438$ g.

## 5. $\Lambda_m$ se $K_a$ (NCERT intext)
0.025 M methanoic acid, $\Lambda_m = 46.1$ S cm² mol$^{-1}$; $\lambda^\circ(\ce{H+}) = 349.6$, $\lambda^\circ(\ce{HCOO-}) = 54.6$.
$$\Lambda^\circ = 349.6 + 54.6 = 404.2\text{ S cm}^2\text{ mol}^{-1}$$
$\alpha = 46.1/404.2 = 0.114$; $K_a = \dfrac{0.025\times(0.114)^2}{1 - 0.114} = 3.67\times10^{-4}$.

## 6. Kitne electrons? (NCERT intext)
0.5 A, 2 ghante: $Q = 0.5\times7200 = 3600$ C. Electrons $= \dfrac{3600}{1.602\times10^{-19}} = 2.25\times10^{22}$.

*> Lambe numericals me pehle balanced equation likho aur $n$ alag se likho. Aadhe galat answers sirf galat $n$ ki wajah se hote hain.

?> pH 3 wale solution me hydrogen electrode ka potential? || $E = -0.059\times3 = -0.177$ V.
` }
],
fs: R`
## Cells
- Anode: oxidation; cathode: reduction (galvanic me anode −, cathode +)
- $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$; $E^\circ_{cell} > 0$ to feasible
- $E^\circ$ zyada: strong oxidising agent ($\ce{F2}$); kam: strong reducing agent (Li)
- SHE: $E^\circ = 0$ V

## Nernst equation (298 K)
- $E = E^\circ - \dfrac{0.059}{n}\log\dfrac{1}{[\ce{M^n+}]}$
- $E_{cell} = E^\circ_{cell} - \dfrac{0.059}{n}\log Q$
- Hydrogen electrode: $E = -0.059\,\text{pH}$
- $\log K_c = \dfrac{nE^\circ_{cell}}{0.059}$
- $\Delta_rG^\circ = -nFE^\circ_{cell} = -2.303RT\log K$

## Conductance
- $G = 1/R$ (S); $\kappa = 1/\rho$ (S cm$^{-1}$); $G^* = l/A = R\kappa$
- $\Lambda_m = \dfrac{\kappa\times1000}{M}$ (S cm² mol$^{-1}$)
- Strong: $\Lambda_m = \Lambda_m^\circ - A\sqrt c$
- Kohlrausch: $\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$
- $\alpha = \Lambda_m/\Lambda_m^\circ$; $K_a = \dfrac{c\alpha^2}{1 - \alpha}$

## Electrolysis
- $Q = It$; moles $= \dfrac{Q}{nF}$; $F = 96487$ C mol$^{-1}$
- Series me: $\dfrac{w_1}{w_2} = \dfrac{E_1}{E_2}$ (equivalent masses)
- NaCl (aq): cathode pe $\ce{H2}$, anode pe $\ce{Cl2}$

## Batteries aur corrosion
- Dry cell 1.5 V; mercury cell 1.35 V (constant)
- Lead storage: $\ce{Pb + PbO2 + 2H2SO4 ->}$ $\ce{2PbSO4 + 2H2O}$
- Fuel cell: $\ce{2H2 + O2 -> 2H2O}$, efficiency ~70%
- Rust: anode $\ce{Fe -> Fe^2+ + 2e-}$; cathode $\ce{O2 + 4H+ + 4e- -> 2H2O}$; jung $\ce{Fe2O3.xH2O}$
`,
qs: R`
=== L1 mcq | Where oxidation happens
In a galvanic cell, oxidation takes place at the:
(a) cathode
(b) anode
(c) salt bridge
(d) both electrodes
>> b
Anode pe oxidation, cathode pe reduction (har cell me).

=== L1 mcq | Potential of SHE
The standard electrode potential of the standard hydrogen electrode is taken as:
(a) 1.00 V
(b) −0.76 V
(c) 0.00 V
(d) 0.34 V
>> c
SHE reference hai; uska $E^\circ = 0$ V maana gaya hai.

=== L1 mcq | Strongest reducing agent
Which of these is the strongest reducing agent? ($E^\circ$: Zn −0.76 V, Cu +0.34 V, Mg −2.36 V, Li −3.05 V)
(a) Zn
(b) Cu
(c) Mg
(d) Li
>> d
Sabse kam $E^\circ$: Li sabse aasaani se oxidise hota hai.

=== L1 mcq | Unit of molar conductivity
The SI unit of molar conductivity is:
(a) S m² mol⁻¹
(b) S m⁻¹
(c) S m mol⁻¹
(d) S m⁻² mol
>> a
$\Lambda_m = \kappa/c$: (S m$^{-1}$)/(mol m$^{-3}$) = S m² mol$^{-1}$.

=== L1 mcq | Rechargeable battery
Which of these is a secondary (rechargeable) battery?
(a) dry cell
(b) mercury cell
(c) lead storage battery
(d) Leclanché cell
>> c
Lead storage battery charge karke dobara use hoti hai.

=== L1 mcq | Conductivity on dilution
On dilution, the conductivity ($\kappa$) of an electrolyte solution:
(a) increases
(b) stays the same
(c) first increases, then decreases
(d) decreases
>> d
Har cm³ me ions kam ho jaate hain.

=== L1 mcq | One faraday
One faraday is the charge carried by:
(a) one electron
(b) one mole of electrons
(c) one gram of electrons
(d) one coulomb
>> b
1 F = 96487 C = 1 mol electrons ka charge.

=== L1 vsa | Salt bridge
Write two functions of a salt bridge.
>>
Circuit poora karta hai: andar ions chalke current ka raasta banate hain (1).
Dono half-cells ke solutions ko electrically neutral rakhta hai (1).

=== L1 vsa | Writing a cell
Write the cell for the reaction $\ce{Zn(s) + Cu^2+(aq) ->}$ $\ce{Zn^2+(aq) + Cu(s)}$ and find its $E^\circ_{cell}$. ($E^\circ$: $\ce{Zn^2+/Zn}$ = −0.76 V, $\ce{Cu^2+/Cu}$ = +0.34 V)
>> 1.10 V
$\ce{Zn(s)|Zn^2+(aq)||}$ $\ce{Cu^2+(aq)|Cu(s)}$ (1).
$E^\circ_{cell} = 0.34 - (-0.76) = 1.10$ V (1).

=== L1 vsa | Molar conductivity
Define molar conductivity. Write its SI unit.
>>
Electrolyte ka conductivity per unit molar concentration: $\Lambda_m = \kappa/c$; yaani 1 mol electrolyte wale solution ka conductance (1).
Unit: S m² mol$^{-1}$ (1).

=== L1 vsa | Kohlrausch's law
State Kohlrausch's law of independent migration of ions.
>>
Infinite dilution pe kisi electrolyte ki limiting molar conductivity uske cations aur anions ke alag-alag hisson ka jod hoti hai (1).
$\Lambda_m^\circ = \nu_+\lambda_+^\circ + \nu_-\lambda_-^\circ$ (1).

=== L1 vsa | Faraday's first law
State Faraday's first law of electrolysis. How much charge is needed to reduce 1 mol of $\ce{Al^3+}$ to Al?
>> 3F = 2.89 × 10⁵ C
Electrode pe jama padarth ka mass bheje gaye charge ke proportional hai: $w = ZQ$ (1).
$\ce{Al^3+ + 3e- -> Al}$: $3F = 3\times96487 = 2.89\times10^5$ C (1).

=== L1 sa | Galvanic versus electrolytic
Give three differences between a galvanic cell and an electrolytic cell.
>>
(1) Galvanic: chemical energy se electrical; electrolytic: electrical se chemical.
(1) Galvanic me reaction apne aap (spontaneous); electrolytic me bahar ke current se (non-spontaneous).
(1) Galvanic me anode negative aur cathode positive; electrolytic me anode positive aur cathode negative.

=== L2 num | Nernst: magnesium and copper
Calculate the emf of this cell at 298 K: $\ce{Mg(s)|Mg^2+(0.001 M)||}$ $\ce{Cu^2+(0.0001 M)|Cu(s)}$. ($E^\circ$: $\ce{Mg^2+/Mg}$ = −2.37 V, $\ce{Cu^2+/Cu}$ = +0.34 V)
>> 2.68 V
$E^\circ_{cell} = 0.34 - (-2.37) = 2.71$ V; reaction $\ce{Mg + Cu^2+ -> Mg^2+ + Cu}$, $n = 2$.
$E = 2.71 - \dfrac{0.059}{2}\log\dfrac{0.001}{0.0001} = 2.71 - 0.0295\times1$.
$E = 2.68$ V.

=== L2 num | Iron and the hydrogen electrode
Calculate the emf of this cell at 298 K: $\ce{Fe(s)|Fe^2+(0.001 M)||}$ $\ce{H+(1 M)|H2(g, 1 bar)|Pt(s)}$. ($E^\circ(\ce{Fe^2+/Fe}) = -0.44$ V)
>> 0.53 V
Reaction $\ce{Fe + 2H+ -> Fe^2+ + H2}$, $n = 2$; $E^\circ_{cell} = 0 - (-0.44) = 0.44$ V.
$E = 0.44 - \dfrac{0.059}{2}\log\dfrac{0.001}{(1)^2} = 0.44 + 0.0295\times3$.
$E = 0.53$ V.

=== L2 num | Button cell
In watch button cells the reaction is $\ce{Zn(s) + Ag2O(s) + H2O(l) ->}$ $\ce{Zn^2+(aq) + 2Ag(s) + 2OH-(aq)}$. Find $E^\circ$ and $\Delta_rG^\circ$. ($E^\circ$: $\ce{Zn^2+/Zn}$ = −0.76 V, $\ce{Ag2O/Ag}$ = +0.344 V)
>> $E^\circ = 1.104$ V, $\Delta_rG^\circ = -2.13\times10^5$ J mol⁻¹
$E^\circ = 0.344 - (-0.76) = 1.104$ V; $n = 2$.
$\Delta_rG^\circ = -nFE^\circ = -2\times96487\times1.104 = -2.13\times10^5$ J mol$^{-1}$.

=== L2 num | Cell constant
The resistance of a conductivity cell filled with 0.001 M KCl at 298 K is 1500 Ω. The conductivity of this solution is $0.146\times10^{-3}$ S cm$^{-1}$. Find the cell constant and the molar conductivity of the solution.
>> $G^* = 0.219$ cm⁻¹, $\Lambda_m = 146$ S cm² mol⁻¹
$G^* = R\kappa = 1500\times0.146\times10^{-3} = 0.219$ cm$^{-1}$.
$\Lambda_m = \dfrac{\kappa\times1000}{M} = \dfrac{0.146\times10^{-3}\times1000}{0.001} = 146$ S cm² mol$^{-1}$.

=== L2 num | Nickel plating
A solution of $\ce{Ni(NO3)2}$ is electrolysed between platinum electrodes with a current of 5 A for 20 minutes. What mass of nickel is deposited at the cathode? (Ni = 58.7)
>> about 1.83 g
$Q = 5\times1200 = 6000$ C.
$\ce{Ni^2+ + 2e- -> Ni}$: moles of Ni $= \dfrac{6000}{2\times96487} = 0.0311$ mol.
Mass $= 0.0311\times58.7 = 1.83$ g.

=== L2 num | Acetic acid from conductivity
The conductivity of 0.00241 M acetic acid is $7.896\times10^{-5}$ S cm$^{-1}$. Find its molar conductivity. If $\Lambda_m^\circ$ of acetic acid is 390.5 S cm² mol$^{-1}$, find its dissociation constant.
>> $\Lambda_m = 32.76$ S cm² mol⁻¹, $K_a = 1.85\times10^{-5}$
$\Lambda_m = \dfrac{7.896\times10^{-5}\times1000}{0.00241} = 32.76$ S cm² mol$^{-1}$.
$\alpha = \dfrac{32.76}{390.5} = 0.0839$.
$K_a = \dfrac{c\alpha^2}{1 - \alpha} = \dfrac{0.00241\times(0.0839)^2}{0.9161} = 1.85\times10^{-5}$.

=== L2 mcq | Zinc-silver cell
For the cell $\ce{Zn|Zn^2+(1 M)||Ag+(1 M)|Ag}$, $E^\circ_{cell}$ is: ($E^\circ$: Zn −0.76 V, Ag +0.80 V)
(a) 0.04 V
(b) 1.56 V
(c) −1.56 V
(d) 2.36 V
>> b
$0.80 - (-0.76) = 1.56$ V. Equation me Ag ka coefficient 2 hone se $E^\circ$ double nahi hota.

=== L2 mcq | Brine electrolysis
In the electrolysis of aqueous NaCl with inert electrodes, the products at the cathode and the anode are:
(a) Na and $\ce{Cl2}$
(b) $\ce{H2}$ and $\ce{O2}$
(c) Na and $\ce{O2}$
(d) $\ce{H2}$ and $\ce{Cl2}$
>> d
Cathode pe paani ka reduction ($\ce{H2}$); anode pe $\ce{O2}$ ka overpotential zyada, to $\ce{Cl2}$.

=== L2 mcq | Sign of E and G
If $E^\circ_{cell}$ for a reaction is positive, then:
(a) $\Delta_rG^\circ > 0$ and $K < 1$
(b) $\Delta_rG^\circ < 0$ and $K > 1$
(c) $\Delta_rG^\circ = 0$ and $K = 1$
(d) $\Delta_rG^\circ < 0$ and $K < 1$
>> b
$\Delta_rG^\circ = -nFE^\circ < 0$ aur $\log K = nE^\circ/0.059 > 0$.

=== L2 vsa | Dead dry cell
Why does a dry cell become dead after a long time even if it has not been used?
>>
Electrolyte ka $\ce{NH4Cl}$ acidic hai (1).
Ye zinc ke container ko dheere-dheere corrode karta rehta hai, chahe cell use na ho (1).

=== L2 vsa | Kappa versus lambda on dilution
On dilution, conductivity decreases but molar conductivity increases. Explain.
>>
$\kappa$: har unit volume me ions ki ginti ghatti hai, isliye kam (1).
$\Lambda_m$: 1 mol ke saare ions ka conductance; dilution pe ions ke beech khinchaav kam (aur weak me dissociation zyada), isliye zyada (1).

=== L2 sa | Rusting of iron
Explain, with reactions, how rusting of iron is an electrochemical process.
>>
(1) Lohe pe paani ki boond me $\ce{CO2}$ ghulke $\ce{H+}$ deta hai. Boond ke beech (anode): $\ce{2Fe -> 2Fe^2+ + 4e-}$.
(1) Electrons lohe se boond ke kinaare (cathode) tak: $\ce{O2 + 4H+ + 4e- -> 2H2O}$. Overall $\ce{2Fe + O2 + 4H+ -> 2Fe^2+ + 2H2O}$, $E^\circ_{cell} = 1.67$ V.
(1) $\ce{Fe^2+}$ hawa se oxidise hoke $\ce{Fe2O3.xH2O}$ (jung) banta hai.

=== L2 sa | Lead storage battery
Write the reactions at the anode and the cathode of a lead storage battery during discharge. What happens during charging?
>>
(1) Anode: $\ce{Pb + SO4^2- -> PbSO4 + 2e-}$.
(1) Cathode: $\ce{PbO2 + SO4^2- + 4H+ + 2e- ->}$ $\ce{PbSO4 + 2H2O}$; overall $\ce{Pb + PbO2 + 2H2SO4 ->}$ $\ce{2PbSO4 + 2H2O}$.
(1) Charging: bahar ka current reaction ulta chalata hai; $\ce{PbSO4}$ se wapas Pb aur $\ce{PbO2}$ bante hain aur $\ce{H2SO4}$ wapas aata hai.

=== L2 sa | Molar conductivity graph
Draw $\Lambda_m$ against $\sqrt c$ for a strong and a weak electrolyte. Why can't $\Lambda_m^\circ$ of a weak electrolyte be found from its graph? How is it found?
>>
(1) Strong (KCl): halki dhalaan wali seedhi line, $\Lambda_m = \Lambda_m^\circ - A\sqrt c$, intercept $\Lambda_m^\circ$. Weak ($\ce{CH3COOH}$): dilute hone pe tezi se upar jaata curve.
(1) Weak me bahut dilute pe dissociation tezi se badhta hai; curve seedha nahi, to $c = 0$ tak extrapolate nahi kar sakte.
(1) Kohlrausch's law se: $\Lambda^\circ(\ce{CH3COOH}) = \Lambda^\circ(\ce{HCl}) + \Lambda^\circ(\ce{CH3COONa}) - \Lambda^\circ(\ce{NaCl})$.

=== L2 la 5 | Daniell cell in full
(a) Draw a labelled diagram of the Daniell cell and write the reactions at the anode and the cathode. (b) Calculate the emf of $\ce{Zn|Zn^2+(0.1 M)||}$ $\ce{Cu^2+(0.01 M)|Cu}$ at 298 K. ($E^\circ_{cell} = 1.10$ V) (c) Find $\Delta_rG$ for the cell under these conditions and the equilibrium constant of the cell reaction.
>> (b) 1.07 V (c) $\Delta_rG = -206.6$ kJ mol⁻¹, $K\approx2\times10^{37}$
(a) (2) Zn rod $\ce{ZnSO4}$ me (anode, −), Cu rod $\ce{CuSO4}$ me (cathode, +), salt bridge aur voltmeter. Anode: $\ce{Zn -> Zn^2+ + 2e-}$; cathode: $\ce{Cu^2+ + 2e- -> Cu}$.
(b) (1) $E = 1.10 - \dfrac{0.059}{2}\log\dfrac{0.1}{0.01} = 1.10 - 0.0295 = 1.07$ V.
(c) (2) $\Delta_rG = -nFE = -2\times96487\times1.0705 = -206.6$ kJ mol$^{-1}$. $\log K = \dfrac{2\times1.10}{0.059} = 37.3$, to $K\approx2\times10^{37}$.

=== L3 ar | Copper sulphate in a zinc pot
**Assertion (A):** Copper sulphate solution cannot be stored in a zinc pot.
**Reason (R):** Zinc has a lower standard reduction potential than copper, so it reduces $\ce{Cu^2+}$ ions.
>> a
Zn, $\ce{Cu^2+}$ ko Cu bana deta hai aur khud ghul jaata hai: R hi wajah hai.

=== L3 ar | Weak electrolyte on dilution
**Assertion (A):** The molar conductivity of a weak electrolyte increases steeply on dilution.
**Reason (R):** The degree of dissociation of a weak electrolyte increases on dilution.
>> a
Zyada dissociation, zyada ions: R sahi wajah hai.

=== L3 ar | Steady mercury cell
**Assertion (A):** A mercury cell gives a constant voltage throughout its life.
**Reason (R):** Its overall reaction does not involve any ion in solution whose concentration changes.
>> a
Nernst equation me $Q$ badalta hi nahi, to $E$ constant.

=== L3 ar | Zinc on iron
**Assertion (A):** A zinc coating protects iron from rusting even after the coating is scratched.
**Reason (R):** Zinc is used as the anode in a dry cell.
>> b
Dono sahi, par R alag baat hai. Asli wajah: Zn ka $E^\circ$ lohe se kam, to Zn khud corrode hota hai (sacrificial protection).

=== L3 ar | Chlorine at the anode
**Assertion (A):** In the electrolysis of aqueous NaCl, chlorine and not oxygen is formed at the anode.
**Reason (R):** The standard reduction potential of $\ce{Cl2/Cl-}$ is +1.36 V.
>> b
Dono sahi, par R se to $\ce{O2}$ ($E^\circ$ 1.23 V, kam) banna chahiye tha. Asli wajah: $\ce{O2}$ ka **overpotential**.

=== L3 ar | Wrong formula
**Assertion (A):** The standard emf of the Daniell cell is 1.10 V.
**Reason (R):** $E^\circ_{cell} = E^\circ_{anode} - E^\circ_{cathode}$.
>> c
A sahi. R galat: $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode} = 0.34 - (-0.76)$.

=== L3 ar | Ions on dilution
**Assertion (A):** The conductivity of an electrolyte solution decreases on dilution.
**Reason (R):** The number of ions per unit volume increases on dilution.
>> c
A sahi. R galat: dilution pe per unit volume ions **ghatte** hain.

=== L3 ar | Extrapolating a weak acid
**Assertion (A):** $\Lambda_m^\circ$ of acetic acid can be found by extrapolating its $\Lambda_m$ vs $\sqrt c$ graph to zero concentration.
**Reason (R):** Kohlrausch's law lets us find $\Lambda_m^\circ$ of a weak electrolyte from the $\Lambda_m^\circ$ values of strong electrolytes.
>> d
A galat: weak electrolyte ka curve seedha nahi, extrapolation nahi hota. R sahi.

=== L3 case 4 | Case: the inverter battery
A home inverter uses a lead storage battery. Its anode is lead, its cathode is a grid of lead packed with lead dioxide, and the electrolyte is about 38% sulphuric acid. When the power is cut, the battery runs the fans and lights; when the power returns, the inverter charges it again.
(i) Write the reaction at the anode during discharge.
(ii) Write the overall reaction during discharge.
(iii) What happens to the concentration (and density) of the sulphuric acid during discharge? How is this used?
(iv) During charging, is the battery working as a galvanic cell or an electrolytic cell? Why?
>> (iii) it decreases
(i) $\ce{Pb + SO4^2- -> PbSO4 + 2e-}$.
(ii) $\ce{Pb + PbO2 + 2H2SO4 ->}$ $\ce{2PbSO4 + 2H2O}$.
(iii) $\ce{H2SO4}$ khatam hota hai aur paani banta hai: concentration aur density ghatti hai. Density naapke pata lagate hain ki battery kitni charged hai.
(iv) Electrolytic cell: bahar ka current non-spontaneous (ulta) reaction karwata hai.

=== L3 case 4 | Case: a weak acid in the lab
A student measures the conductivity of 0.01 M acetic acid as $1.65\times10^{-4}$ S cm$^{-1}$. A data book gives $\Lambda_m^\circ$ for HCl, $\ce{CH3COONa}$ and NaCl as 425.9, 91.0 and 126.4 S cm² mol$^{-1}$.
(i) Find the molar conductivity of the acetic acid solution.
(ii) Use Kohlrausch's law to find $\Lambda_m^\circ$ of acetic acid.
(iii) Find the degree of dissociation.
(iv) Find the dissociation constant.
>> (iv) about $1.9\times10^{-5}$
(i) $\Lambda_m = \dfrac{1.65\times10^{-4}\times1000}{0.01} = 16.5$ S cm² mol$^{-1}$.
(ii) $\Lambda_m^\circ = 425.9 + 91.0 - 126.4 = 390.5$ S cm² mol$^{-1}$.
(iii) $\alpha = 16.5/390.5 = 0.0423$.
(iv) $K_a = \dfrac{0.01\times(0.0423)^2}{1 - 0.0423} = 1.87\times10^{-5}$.

=== L3 mcq | Sacrificial metal
Which metal can protect an iron pipe as a sacrificial anode?
(a) magnesium
(b) copper
(c) silver
(d) lead
>> a
Mg ka $E^\circ$ ($-2.36$ V) lohe se bahut kam: wahi corrode hota hai.

=== L3 mcq | Charge for dichromate
The charge needed to reduce 1 mol of $\ce{Cr2O7^2-}$ to $\ce{Cr^3+}$ is:
(a) 3 F
(b) 2 F
(c) 6 F
(d) 1 F
>> c
$\ce{Cr2O7^2- + 14H+ + 6e- ->}$ $\ce{2Cr^3+ + 7H2O}$: 2 Cr, har ek +6 se +3, to 6 electrons.

=== L3 mcq | Not feasible
Which reaction is NOT feasible under standard conditions? ($E^\circ$ in V: $\ce{Fe^3+/Fe^2+}$ 0.77, $\ce{I2/I-}$ 0.54, $\ce{Ag+/Ag}$ 0.80, $\ce{Cu^2+/Cu}$ 0.34, $\ce{Br2/Br-}$ 1.09)
(a) $\ce{Fe^3+}$ with $\ce{I-}$
(b) $\ce{Ag+}$ with Cu
(c) $\ce{Br2}$ with $\ce{Fe^2+}$
(d) Ag with $\ce{Fe^3+}$
>> d
Ag ka oxidation aur $\ce{Fe^3+}$ ka reduction: $E^\circ = 0.77 - 0.80 = -0.03$ V, negative.

=== L3 sa | Predicting products
Predict the products of electrolysis of: (i) aqueous $\ce{AgNO3}$ with silver electrodes, (ii) aqueous $\ce{AgNO3}$ with platinum electrodes, (iii) aqueous $\ce{CuCl2}$ with platinum electrodes.
>>
(i) (1) Cathode: Ag jama hota hai; anode: Ag ghulkar $\ce{Ag+}$ banta hai.
(ii) (1) Cathode: Ag; anode (inert): paani oxidise hoke $\ce{O2}$.
(iii) (1) Cathode: Cu; anode: $\ce{Cl2}$.

=== L3 vsa | Silver nitrate in a copper vessel
Can a solution of $\ce{AgNO3}$ be stored in a copper vessel? Explain. ($E^\circ$: $\ce{Ag+/Ag}$ = 0.80 V, $\ce{Cu^2+/Cu}$ = 0.34 V)
>> No
Nahi (1).
$\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$ ka $E^\circ = 0.80 - 0.34 = 0.46$ V, positive: copper ghul jaayega aur silver jamega (1).

=== L3 vsa | Fuel cell benefits
Give two advantages of a hydrogen–oxygen fuel cell over a thermal power plant.
>>
Efficiency zyada, lagbhag 70% (thermal ~40%) (1).
Pollution nahi: sirf paani banta hai; aur fuel milta rahe to lagaataar chalta hai (1).

=== L3 la 5 | Conductance in depth
(a) Define conductivity and molar conductivity, and write their units. (b) How do they change with concentration for strong and weak electrolytes? Draw the graph of $\Lambda_m$ against $\sqrt c$. (c) A conductivity cell filled with 0.1 M KCl ($\kappa = 0.0129$ S cm$^{-1}$) has a resistance of 100 Ω. The same cell filled with a 0.02 M solution of an electrolyte X has a resistance of 260 Ω. Find the conductivity and molar conductivity of the solution of X.
>> (c) $\kappa = 4.96\times10^{-3}$ S cm⁻¹, $\Lambda_m = 248$ S cm² mol⁻¹
(a) (1) $\kappa = 1/\rho$ (S cm$^{-1}$); $\Lambda_m = \kappa/c$ (S cm² mol$^{-1}$).
(b) (2) $\kappa$ dono me dilution pe ghatta hai. $\Lambda_m$ badhta hai: strong me thoda ($\Lambda_m = \Lambda_m^\circ - A\sqrt c$, seedhi line), weak me bahut dilute pe tezi se (curve).
(c) (2) $G^* = \kappa R = 0.0129\times100 = 1.29$ cm$^{-1}$. X ke liye $\kappa = G^*/R = 1.29/260 = 4.96\times10^{-3}$ S cm$^{-1}$; $\Lambda_m = \dfrac{4.96\times10^{-3}\times1000}{0.02} = 248$ S cm² mol$^{-1}$.

=== L4 mcq | pH from a potential
A hydrogen electrode dipped in a solution shows a potential of −0.177 V at 298 K. The pH of the solution is:
(a) 3
(b) 1.77
(c) 0.3
(d) 10
>> a
$E = -0.059\,\text{pH}$, to pH $= 0.177/0.059 = 3$.

=== L4 mcq | log K from E
For a cell reaction with $n = 2$ and $E^\circ_{cell} = 0.295$ V at 298 K, $\log K$ is:
(a) 5
(b) 2.5
(c) 10
(d) 20
>> c
$\log K = \dfrac{2\times0.295}{0.059} = 10$.

=== L4 mcq | Silver and copper in series
The same charge passes through $\ce{AgNO3}$ and $\ce{CuSO4}$ solutions in series and deposits 1.08 g of silver. The mass of copper deposited is: (Ag = 108, Cu = 63.5)
(a) 0.635 g
(b) 1.27 g
(c) 0.108 g
(d) 0.3175 g
>> d
Ag ke moles 0.01, to electrons 0.01 mol; Cu ke moles $0.01/2 = 0.005$; mass $= 0.005\times63.5 = 0.3175$ g.

=== L4 num | Iron(II) and silver ions
For $\ce{Fe^2+(aq) + Ag+(aq) ->}$ $\ce{Fe^3+(aq) + Ag(s)}$, calculate $E^\circ_{cell}$, $\Delta_rG^\circ$ and the equilibrium constant. ($E^\circ$: $\ce{Ag+/Ag}$ = 0.80 V, $\ce{Fe^3+/Fe^2+}$ = 0.77 V)
>> 0.03 V, −2.89 kJ mol⁻¹, K ≈ 3.2
$E^\circ_{cell} = 0.80 - 0.77 = 0.03$ V; $n = 1$.
$\Delta_rG^\circ = -1\times96487\times0.03 = -2894$ J mol$^{-1}$ $= -2.89$ kJ mol$^{-1}$.
$\log K = \dfrac{0.03}{0.059} = 0.508$, to $K = 3.2$.

=== L4 num | A cell that runs backwards
Find the emf at 298 K of the cell $\ce{Pt|Br-(0.010 M)|Br2(l)||}$ $\ce{H+(0.030 M)|H2(g, 1 bar)|Pt}$. ($E^\circ(\ce{Br2/Br-}) = 1.09$ V) What does the sign tell you?
>> −1.30 V
Reaction (anode baayin taraf): $\ce{2Br- + 2H+ -> Br2 + H2}$, $n = 2$; $E^\circ_{cell} = 0 - 1.09 = -1.09$ V.
$E = -1.09 - \dfrac{0.059}{2}\log\dfrac{1}{(0.010)^2(0.030)^2} = -1.09 - 0.0295\times7.05$.
$E = -1.30$ V. Negative: likha hua reaction apne aap nahi hoga; ulta reaction ($\ce{Br2 + H2 -> 2Br- + 2H+}$) hoga.

=== L4 num | pH from a cell
The cell $\ce{Pt|H2(g, 1 bar)|H+(aq)||}$ $\ce{Cu^2+(1 M)|Cu}$ has an emf of 0.458 V at 298 K. Find the pH of the solution in the anode compartment. ($E^\circ(\ce{Cu^2+/Cu}) = 0.34$ V)
>> pH = 2
Reaction: $\ce{H2 + Cu^2+ -> 2H+ + Cu}$, $n = 2$, $E^\circ_{cell} = 0.34$ V.
$E = 0.34 - \dfrac{0.059}{2}\log[\ce{H+}]^2 = 0.34 + 0.059\,\text{pH}$.
$0.458 = 0.34 + 0.059\,\text{pH}$, to pH $= 2$.

=== L4 num | Aluminium from alumina
How many faradays are needed to produce 2.0 g of aluminium from molten $\ce{Al2O3}$? How long will it take with a current of 10 A? (Al = 27)
>> 0.222 F; about 2144 s (35.7 min)
$\ce{Al^3+ + 3e- -> Al}$; moles of Al $= 2.0/27 = 0.0741$.
Charge $= 3\times0.0741 = 0.222$ F $= 0.222\times96487 = 21{,}440$ C.
$t = Q/I = 21440/10 = 2144$ s, lagbhag 35.7 min.

=== L4 la 5 | Fuel cell and a zinc-silver cell
(a) Explain the working of the hydrogen–oxygen fuel cell with the electrode reactions, and give two of its advantages. (b) For the cell $\ce{Zn|Zn^2+(0.1 M)||}$ $\ce{Ag+(0.01 M)|Ag}$, write the cell reaction and calculate $E_{cell}$ and $\Delta_rG$ at 298 K. ($E^\circ$: $\ce{Zn^2+/Zn}$ = −0.76 V, $\ce{Ag+/Ag}$ = +0.80 V)
>> (b) 1.47 V, about −284 kJ mol⁻¹
(a) (2) Porous carbon electrodes, NaOH (aq). Cathode: $\ce{O2 + 2H2O + 4e- -> 4OH-}$; anode: $\ce{2H2 + 4OH- -> 4H2O + 4e-}$; overall $\ce{2H2 + O2 -> 2H2O}$. Efficiency ~70%, aur pollution nahi.
(b) (3) $\ce{Zn + 2Ag+ -> Zn^2+ + 2Ag}$, $n = 2$, $E^\circ_{cell} = 1.56$ V. $E = 1.56 - \dfrac{0.059}{2}\log\dfrac{0.1}{(0.01)^2} = 1.56 - 0.0295\times3 = 1.47$ V. $\Delta_rG = -2\times96487\times1.4715 = -284$ kJ mol$^{-1}$.
`
});
}
