// Ilustracje rysowane kodem, z tych samych klocków na każdej stronie.
const C = {
  ink: "#12343b", sky: "#dceff2", cloud: "#ffffff", sun: "#ffc857",
  hillFar: "#bfe0d6", hillNear: "#93cbb6", grass: "#4a9a79", pine: "#1f5f50", pineLight: "#2d7763",
  roof: "#e4572e", roofDark: "#c4431e", wall: "#fff8ec", wallShade: "#f0e2ca",
  glass: "#a9d8e0", glassLight: "#d3edf1", wood: "#8a5a3c", grey: "#c9d6d8", road: "#35606a",
};
const at = (x, y, s, inner, cls = "") =>
  `<g transform="translate(${x} ${y}) scale(${s})">${cls ? `<g class="${cls}">${inner}</g>` : inner}</g>`;

const pine = (x, y, s = 1, c = C.pine) => at(x, y, s,
  `<path fill="${C.wood}" d="M-5-24H5V0H-5z"/><path fill="${c}" d="M0-150 26-98H14L36-60H20L44-18H-44L-20-60H-36L-14-98H-26z"/>`);
const tree = (x, y, s = 1) => at(x, y, s,
  `<path fill="${C.wood}" d="M-5-60H5V0H-5z"/><circle cy="-88" r="42" fill="${C.pineLight}"/><circle cx="-14" cy="-98" r="16" fill="${C.grass}"/>`);
const bush = (x, y, s = 1) => at(x, y, s, `<path fill="${C.pineLight}" d="M-44 0a22 22 0 0 1 16-36 30 30 0 0 1 56 0A22 22 0 0 1 44 0z"/>`);
const cloud = (x, y, s = 1) => at(x, y, s,
  `<path fill="${C.cloud}" d="M-70 0a22 22 0 0 1 4-43 34 34 0 0 1 62-14 28 28 0 0 1 46 16A21 21 0 0 1 50 0z"/>`);

const wheel = (x) => `<circle cx="${x}" cy="-24" r="25" fill="${C.ink}"/><circle cx="${x}" cy="-24" r="11" fill="${C.grey}"/>`;
const car = (x, y, s = 1, cls = "") => at(x, y, s,
  `<path fill="${C.sun}" d="M8-30c-2-26 8-38 36-42l38-36c7-6 13-8 24-8h60c13 0 22 4 30 13l26 32c24 3 34 14 34 34v7c0 5-3 8-8 8H16c-5 0-8-3-8-8z"/>
  <path fill="#f0b338" d="M8-40h248v10c0 5-3 8-8 8H16c-5 0-8-3-8-8z"/>
  <path fill="${C.glass}" d="M72-74 98-100c3-3 6-4 10-4h22v30z"/><path fill="${C.glass}" d="M140-104h24c9 0 15 3 21 10l16 20h-61z"/>
  <path fill="${C.glassLight}" d="m84-74 26-30h10L94-74zM150-74l20-29 7 3-18 26z"/>
  <path fill="${C.ink}" d="M142-62h16v5h-16z"/><path fill="${C.wall}" d="M246-60c7 3 10 8 10 15h-12z"/><path fill="${C.roof}" d="M9-56h11v13H8z"/>
  ${wheel(60)}${wheel(206)}`, cls);

const win = (x, y, w = 54, h = 56) =>
  `<path fill="${C.ink}" d="M${x - 5} ${y - 5}h${w + 10}v${h + 10}h-${w + 10}z"/><path fill="${C.glass}" d="M${x} ${y}h${w}v${h}h-${w}z"/><path fill="${C.glassLight}" d="M${x} ${y + h}v-20l${w - 18}-${h - 20}h18z"/><path fill="${C.wall}" d="M${x + w / 2 - 2} ${y}h4v${h}h-4z"/>`;
const flowers = (x, y, w) =>
  `<path fill="${C.wood}" d="M${x} ${y}h${w}v11h-${w}z"/>` +
  Array.from({ length: Math.floor(w / 11) }, (_, i) => `<circle cx="${x + 7 + i * 11}" cy="${y - 2}" r="6" fill="${i % 2 ? C.roof : C.sun}"/>`).join("");
const house = (x, y, s = 1) => at(x, y, s,
  `<path fill="${C.roofDark}" d="M214-262h34v76h-34z"/><path fill="${C.ink}" d="M209-270h44v12h-44z"/>
  <path fill="${C.wall}" d="M20-140 150-250 280-140V0H20z"/><path fill="${C.wallShade}" d="M20-16h260V0H20z"/>
  <path fill="${C.roof}" d="M150-272 306-140l-15 17L150-242 9-123l-15-17z"/>
  <circle cx="150" cy="-186" r="20" fill="${C.ink}"/><circle cx="150" cy="-186" r="15" fill="${C.glass}"/>
  ${win(48, -112)}${flowers(42, -48, 66)}${win(198, -112)}${flowers(192, -48, 66)}
  <path fill="${C.ink}" d="M124 0v-104a26 26 0 0 1 52 0V0z"/><circle cx="166" cy="-52" r="4" fill="${C.sun}"/><path fill="${C.glass}" d="M136-98a14 14 0 0 1 28 0v16h-28z"/>
  <path fill="${C.grey}" d="M112-8h76v8h-76z"/>`);

const shop = (x, y, s = 1) => {
  const n = 8, w = 300 / n;
  const awning = Array.from({ length: n }, (_, i) =>
    `<path fill="${i % 2 ? C.wall : C.roof}" d="M${i * w} -150h${w}v34a${w / 2} ${w / 2} 0 0 1-${w} 0z"/>`).join("");
  return at(x, y, s,
    `<path fill="#2f6f7a" d="M10-226h280V0H10z"/><path fill="${C.ink}" d="M0-238h300v18H0z"/>
    <path fill="${C.sun}" d="M70-206h160v36H70z"/><path fill="${C.ink}" d="M86-194h70v5H86zM86-182h104v5H86z"/><circle cx="208" cy="-188" r="9" fill="${C.roof}"/>
    <path fill="${C.ink}" d="M28-120h150v98H28z"/><path fill="${C.glass}" d="M34-120h138v92H34z"/><path fill="${C.glassLight}" d="M34-28v-24l68-68h34L46-28z"/>
    <path fill="${C.wood}" d="M44-44h118v6H44z"/><path fill="${C.wall}" d="M56-68h26v24H56zM90-60h20v16H90z"/><path fill="${C.sun}" d="M118-76h30v32h-30z"/>
    <path fill="${C.ink}" d="M200-120h66V0h-66z"/><path fill="${C.glass}" d="M208-112h50v74h-50z"/><path fill="${C.sun}" d="M250-34h8v16h-8z"/>
    <path fill="#25596a" d="M10-14h190V0H10z"/>${awning}<path fill="${C.ink}" d="M0-154h300v8H0z"/>`);
};

const lamp = (x, y, s = 1) => at(x, y, s,
  `<path fill="${C.ink}" d="M-3-150h6V0h-6zM-10-6h20v6h-20z"/><path fill="${C.sun}" d="M-11-172h22l-4 24H-7z"/><path fill="${C.ink}" d="M-15-178h30v7h-30z"/>`);
const fence = (x, y, n) => {
  let d = `M${x} ${y - 34}h${n * 18}v6h-${n * 18}zM${x} ${y - 16}h${n * 18}v6h-${n * 18}z`;
  for (let i = 0; i < n; i++) d += `M${x + 4 + i * 18} ${y}v-42l5-7 5 7v42z`;
  return `<path fill="${C.wall}" d="${d}"/>`;
};
const road = (w, y, h) => {
  let dash = "";
  for (let x = 20; x < w; x += 96) dash += `M${x} ${y + h / 2 - 3}h48v6h-48z`;
  return `<path fill="${C.road}" d="M0 ${y}h${w}v${h}H0z"/><path fill="${C.sun}" d="${dash}"/>`;
};
const hills = (w, y, amp, c, period) => {
  let d = `M0 ${y}`;
  for (let x = 0; x < w; x += period) d += `q${period / 4}-${amp} ${period / 2} 0t${period / 2} 0`;
  return `<path fill="${c}" d="${d}V600H0z"/>`;
};
const forest = (list, y, c) => list.map(([x, s]) => pine(x, y, s, c)).join("");
const svg = (w, h, cls, body) =>
  `<svg class="${cls}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" focusable="false">${body}</svg>`;

// Szeroka scena pod nagłówkiem: auto, dom i firma stoją nad kolumnami z ofertą.
export const heroWide = () => {
  const w = 2560, g = 372, o = 560; // o = lewy brzeg okna 1440 px
  const row = (from, to, step, base) =>
    Array.from({ length: Math.ceil((to - from) / step) }, (_, i) => [from + i * step, base + ((i * 7) % 5) * 0.09]);
  return svg(w, 440, "scene scene-wide",
    `<circle cx="${o + 1190}" cy="92" r="50" fill="${C.sun}"/>${cloud(o + 330, 168, 1)}${cloud(o + 1330, 176, 0.8)}${cloud(o - 220, 120, 1.2)}${cloud(w - 260, 90, 1)}
    ${hills(w, 300, 90, C.hillFar, 940)}${hills(w, 338, 70, C.hillNear, 1280)}
    ${forest(row(0, o + 150, 62, 0.8), g, C.pine)}${forest(row(o + 1330, w, 66, 0.8), g, C.pine)}
    <path fill="${C.grass}" d="M0 ${g - 12}h${w}v40H0z"/>
    ${pine(o + 455, g, 1.05)}${pine(o + 510, g, 0.75, C.pineLight)}${tree(o + 905, g, 1.1)}${bush(o + 868, g, 0.7)}
    ${fence(o + 468, g, 5)}${house(o + 552, g, 0.98)}${shop(o + 950, g, 1)}${bush(o + 1290, g, 0.8)}${lamp(o + 128, g, 1)}
    ${road(w, g, 68)}${car(o + 160, g + 40, 1, "car")}`);
};
export const heroNarrow = () => {
  const w = 780, g = 300;
  return svg(w, 372, "scene scene-narrow",
    `<circle cx="700" cy="56" r="34" fill="${C.sun}"/>${cloud(592, 62, 0.8)}${cloud(90, 84, 0.8)}
    ${hills(w, 240, 60, C.hillFar, 520)}${hills(w, 268, 50, C.hillNear, 780)}
    ${forest([[14, 0.9], [66, 1.1], [120, 0.85], [172, 1], [222, 0.8]], g, C.pine)}
    <path fill="${C.grass}" d="M0 ${g - 10}h${w}v30H0z"/>${house(238, g, 0.82)}${tree(498, g, 0.8)}${shop(526, g, 0.8)}
    ${road(w, g, 72)}${car(18, g + 44, 0.98, "car")}`);
};

const panel = (body) => svg(640, 460, "spot", `<path fill="${C.sky}" d="M0 0h640v460H0z"/>${body}`);
export const spotCar = () => panel(
  `<circle cx="520" cy="96" r="44" fill="${C.sun}"/>${cloud(200, 116, 1.1)}${cloud(420, 176, 0.7)}
  ${hills(640, 300, 90, C.hillFar, 640)}${hills(640, 336, 60, C.hillNear, 900)}
  ${forest([[30, 0.9], [92, 1.2], [160, 0.95], [560, 1.1], [616, 0.85]], 360, C.pine)}
  <path fill="${C.grass}" d="M0 348h640v30H0z"/>${road(640, 360, 100)}${car(130, 424, 1.45, "car")}`);
export const spotHouse = () => panel(
  `<circle cx="102" cy="96" r="42" fill="${C.sun}"/>${cloud(500, 110, 1.1)}
  ${hills(640, 320, 80, C.hillFar, 700)}${forest([[26, 1.1], [90, 0.85], [566, 1.2], [618, 0.9]], 392, C.pine)}
  <path fill="${C.grass}" d="M0 384h640v76H0z"/><path fill="${C.wallShade}" d="M290 392h60l40 68H250z"/>
  ${house(152, 394, 1.12)}${fence(-6, 412, 9)}${fence(478, 412, 9)}${bush(176, 404, 0.8)}${bush(468, 404, 0.8)}`);
export const spotShop = () => panel(
  `<circle cx="548" cy="84" r="38" fill="${C.sun}"/>${cloud(112, 110, 1)}
  ${hills(640, 330, 80, C.hillFar, 700)}${tree(66, 392, 1.5)}${pine(590, 392, 1.3)}
  <path fill="${C.grass}" d="M0 384h640v20H0z"/><path fill="${C.grey}" d="M0 394h640v66H0z"/><path fill="${C.road}" d="M0 430h640v30H0z"/>
  ${shop(146, 396, 1.18)}${lamp(538, 398, 1.15)}`);
export const spotDesk = () => panel(
  `<path fill="${C.wall}" d="M0 0h640v460H0z"/><path fill="${C.ink}" d="M330 44h256v220H330z"/><path fill="${C.sky}" d="M340 54h236v200H340z"/>
  <circle cx="524" cy="100" r="24" fill="${C.sun}"/><path fill="${C.hillFar}" d="M340 210q60-50 120-10t116-14v68H340z"/>
  ${pine(376, 254, 0.75)}${pine(414, 254, 0.95)}${pine(548, 254, 0.8)}${at(436, 254, 0.3, `<path fill="${C.wall}" d="M20-140 150-250 280-140V0H20z"/><path fill="${C.roof}" d="M150-272 306-140l-15 17L150-242 9-123l-15-17z"/><path fill="${C.ink}" d="M124 0v-90h52V0z"/>`)}
  <path fill="${C.ink}" d="M454 54h8v200h-8z"/><path fill="${C.wallShade}" d="M318 262h280v14H318z"/>
  <path fill="${C.wood}" d="M60 168h200v12H60z"/><path fill="${C.roof}" d="M78 92h28v76H78z"/><path fill="${C.pine}" d="M110 80h24v88h-24z"/><path fill="${C.sun}" d="M138 98h30v70h-30z"/><path fill="#2f6f7a" d="M172 86h22v82h-22z"/><path fill="${C.wall}" d="M84 104h16v5H84zM116 94h12v5h-12zM144 112h18v5h-18z"/>
  <path fill="${C.grass}" d="M232 168c-26-20-22-50-6-64 14 16 14 42 6 64zM232 168c-2-26 10-42 24-46 2 20-6 38-24 46z"/><path fill="${C.roof}" d="M214 146h34l-5 22h-24z"/>
  <path fill="${C.wood}" d="M0 372h640v88H0z"/><path fill="#a8714e" d="M0 360h640v18H0z"/>
  <path fill="${C.ink}" d="M206 224h196a10 10 0 0 1 10 10v118H196V234a10 10 0 0 1 10-10z"/><path fill="${C.glassLight}" d="M206 234h196v108H206z"/><path fill="${C.grey}" d="M176 350h256l10 12H166z"/>
  <path fill="${C.sun}" d="M222 250h70v10h-70z"/><path fill="${C.ink}" d="M222 272h120v6H222zM222 288h96v6h-96zM222 304h110v6H222z"/><circle cx="370" cy="268" r="16" fill="${C.roof}"/>
  <path fill="#ffffff" d="m466 352 100-6 8 14H458z"/><path fill="${C.roof}" d="M92 316h54v44H92z"/><path fill="none" stroke="${C.roof}" stroke-width="8" d="M92 326c-24 0-24 26 0 26"/>
  <path fill="${C.ink}" d="M478 340h66a6 6 0 0 1 6 6v4h-78v-4a6 6 0 0 1 6-6z"/>`);

const stroke = (d, c, w, extra = "") => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${extra}/>`;
const circle = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

// Życie: duże drzewo z huśtawką i młode drzewko obok.
export const spotLife = () => panel(
  `${circle(104, 96, 42, C.sun)}${cloud(236, 128, 0.9)}${hills(640, 316, 80, C.hillFar, 700)}${hills(640, 350, 50, C.hillNear, 980)}
  <path fill="${C.grass}" d="M0 376h640v84H0z"/>
  <path fill="${C.wood}" d="M392 398c10-62 8-118-4-166h46c-8 50-6 106 8 166z"/><path fill="${C.wood}" d="M408 282 286 226l6-12 124 46z"/>
  ${stroke("M312 236V350M360 256V350", C.ink, 4)}<path fill="${C.roof}" d="M300 348h72v10h-72z"/>
  ${circle(412, 156, 88, C.pineLight)}${circle(324, 184, 60, C.pineLight)}${circle(500, 178, 64, C.pineLight)}${circle(366, 104, 56, C.pineLight)}${circle(462, 104, 56, C.pineLight)}${circle(376, 120, 28, C.grass)}${circle(482, 150, 22, C.grass)}${circle(318, 176, 16, C.grass)}
  <path fill="${C.wood}" d="M147 314h7v84h-7z"/>${circle(150, 296, 32, C.pineLight)}${circle(142, 288, 12, C.grass)}${stroke("M172 398V326", C.wallShade, 6)}${stroke("M150 342h22", C.roof, 5)}
  ${bush(584, 396, 0.8)}${bush(60, 396, 0.6)}`);

// Podróż: plaża, parasol, walizka i samolot.
const parasol = (x, y, s) => at(x, y, s, `<path fill="${C.wall}" d="M-4-180h8V0h-8z"/>` + [0, 1, 2, 3, 4, 5].map((i) => {
  const a = -132 + i * 44, b = a + 44;
  return `<path fill="${i % 2 ? C.wall : C.roof}" d="M0-214Q${a * 0.86}-196 ${a}-112a22 13 0 0 0 44 0Q${b * 0.86}-196 0-214z"/>`;
}).join("") + circle(0, -216, 7, C.ink));
export const spotTravel = () => panel(
  `${circle(540, 92, 44, C.sun)}${cloud(110, 96, 0.8)}${cloud(420, 150, 0.6)}
  ${stroke("M40 190Q140 176 226 136", "#8fbcc5", 4, ' stroke-dasharray="2 13"')}
  <g transform="translate(238 128) rotate(-14)"><path fill="#fff" d="M0 0c6-13 26-16 46-16h74c22 0 38 8 42 16-4 8-20 14-42 14H44C22 14 4 11 0 0z"/><path fill="${C.roof}" d="M2-4-16-36h20l24 24z"/><path fill="${C.grey}" d="M66 4 34 46h20L106 4z"/><path fill="${C.ink}" d="M132-9h16c5 2 8 5 10 8h-26zM50-7h9v7h-9zM68-7h9v7h-9zM86-7h9v7h-9zM104-7h9v7h-9z"/></g>
  <path fill="#2f6f7a" d="M0 256h640v110H0z"/>${stroke("M60 284h50M250 300h64M150 322h40M470 286h60M560 316h40", "#6aa9b4", 5)}
  <path fill="${C.ink}" d="M128 268h6v-82h-6z"/><path fill="#fff" d="M138 190 190 258h-52z"/><path fill="${C.sun}" d="M124 200v58H84z"/><path fill="${C.roof}" d="M78 264h118l-18 22H96z"/>
  <path fill="${C.wallShade}" d="M0 350q150-34 330-12t310-10v132H0z"/>
  ${parasol(452, 424, 1.02)}<path fill="#e0cda9" d="M400 418h104v10H400z"/>
  <path fill="none" stroke="${C.ink}" stroke-width="7" d="M226 330v-22h52v22"/><rect x="180" y="328" width="146" height="96" rx="12" fill="${C.roof}"/><path fill="${C.roofDark}" d="M206 328h12v96h-12zM288 328h12v96h-12z"/>${circle(252, 372, 17, C.sun)}<path fill="${C.ink}" d="M198 424h18v9h-18zM290 424h18v9h-18z"/>`);

// NNW: szkoła i rower.
export const spotSchool = () => panel(
  `${circle(560, 92, 42, C.sun)}${cloud(468, 148, 0.8)}${hills(640, 322, 70, C.hillFar, 700)}${pine(30, 384, 1.1)}${tree(610, 384, 1.2)}
  <path fill="${C.grass}" d="M0 376h640v20H0z"/><path fill="${C.grey}" d="M0 390h640v70H0z"/>
  <path fill="${C.ink}" d="M222 74h5v56h-5z"/><path fill="${C.roof}" d="M227 76h46l-10 13 10 13h-46z"/>
  <path fill="${C.wall}" d="M66 212h320v178H66z"/><path fill="${C.ink}" d="M56 200h340v16H56z"/><path fill="${C.wall}" d="M166 200v-22l60-44 60 44v212H166z"/><path fill="${C.roof}" d="m226 118 82 60-10 14-72-52-72 52-10-14z"/>
  ${circle(226, 184, 19, C.ink)}${circle(226, 184, 14, "#fff")}${stroke("M226 184v-9M226 184h7", C.ink, 3)}
  ${win(86, 242, 48, 46)}${win(318, 242, 48, 46)}${win(86, 318, 48, 46)}${win(318, 318, 48, 46)}${win(184, 222, 34, 38)}${win(236, 222, 34, 38)}
  <path fill="${C.ink}" d="M194 294h64v96h-64z"/><path fill="${C.glass}" d="M200 302h23v44h-23zM229 302h23v44h-23z"/>
  ${[428, 560].map((x) => `<circle cx="${x}" cy="388" r="42" fill="none" stroke="${C.ink}" stroke-width="8"/>${circle(x, 388, 6, C.ink)}`).join("")}
  ${stroke("M428 388h58l50-66M486 388l-22-70 74-4M428 388l40-62M560 388l-26-84", C.roof, 8)}${stroke("M464 318l-5-18M534 304l-5-22M529 282l26-6", C.ink, 7)}<path fill="${C.ink}" d="M440 292h40a5 5 0 0 1 0 10h-36z"/>${circle(486, 388, 11, C.sun)}
  ${circle(356, 414, 17, C.sun)}${stroke("M342 408q14 8 28-1M350 429q3-14-1-29", "#d79a22", 3)}`);

// Gospodarstwo: stodoła, silos, ciągnik i pole.
export const spotFarm = () => {
  let rows = "";
  for (let i = -7; i < 8; i += 2) rows += `M${320 + i * 26} 336L${320 + i * 130} 460h130L${320 + (i + 1) * 26} 336z`;
  return panel(
    `${circle(530, 92, 44, C.sun)}${cloud(400, 120, 0.9)}${hills(640, 312, 80, C.hillFar, 700)}${pine(606, 342, 0.9)}${pine(568, 342, 0.7, C.pineLight)}
    <path fill="${C.grass}" d="M0 336h640v124H0z"/><path fill="${C.pineLight}" d="${rows}"/>
    <path fill="${C.grey}" d="M276 176h56v166h-56z"/><path fill="${C.ink}" d="M270 178a34 34 0 0 1 68 0z"/>${stroke("M276 214h56M276 252h56M276 290h56", "#9fb4b8", 4)}
    <path fill="${C.roofDark}" d="M62 342V214l36-52 64-34 64 34 36 52v128z"/><path fill="${C.ink}" d="m162 112 74 38 42 62-14 10-40-56-62-32-62 32-40 56-14-10 42-62z"/>
    <path fill="${C.wall}" d="M112 238h100v104H112z"/><path fill="${C.roof}" d="M119 245h39v90h-39zM166 245h39v90h-39z"/>${stroke("M121 247l35 86M156 247l-35 86M168 247l35 86M203 247l-35 86", C.wall, 5)}<path fill="${C.ink}" d="M142 180h40v34h-40z"/><path fill="${C.sun}" d="M148 186h28v22h-28z"/>
    <path fill="${C.ink}" d="M516 232h9v52h-9z"/><path fill="${C.ink}" d="M392 204h92v10h-92z"/><path fill="${C.glass}" d="M402 214h72v66h-72z"/>${stroke("M402 212v72M476 212l6 72", C.ink, 7)}
    <path fill="${C.sun}" d="M388 282h168c12 0 18 8 18 18v40H388z"/><path fill="#f0b338" d="M484 316h90v24h-90z"/><path fill="${C.wall}" d="M560 292h12v14h-12z"/>${stroke("M500 296h36M500 306h36", C.ink, 4)}
    <path fill="${C.roof}" d="M352 342a68 68 0 0 1 130-22l-16 10a50 50 0 0 0-96 12z"/>
    ${circle(418, 352, 54, C.ink)}${circle(418, 352, 26, C.sun)}${circle(418, 352, 8, C.ink)}${circle(546, 372, 34, C.ink)}${circle(546, 372, 15, C.sun)}`);
};

// Mapka okolicy z prawdziwych współrzędnych, w skali 17 px na kilometr.
const OFFICE = { lat: 50.612994, lng: 18.896211 };
export const areaMap = (towns, active) => {
  const k = 17, ox = 360, oy = 232;
  const pos = (t) => [ox + (t.lng - OFFICE.lng) * 70.6 * k, oy - (t.lat - OFFICE.lat) * 111.2 * k].map(Math.round);
  const ring = (km) => `<circle cx="${ox}" cy="${oy}" r="${km * k}" fill="none" stroke="#9cc7cf" stroke-width="2" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  // [przesunięcie etykiety x, y, wyrównanie]
  const label = { koszecin: [-18, 34, "end"], kalety: [-22, 10, "end"], boronow: [20, 2, "start"], wozniki: [48, 44, "end"], lubliniec: [-12, -24, "start"] };
  const line = (t) => { const [x, y] = pos(t); const on = t.id === active; return `<path d="M${ox} ${oy}L${x} ${y}" stroke="${on ? C.roof : "#7fb3bd"}" stroke-width="${on ? 7 : 4}" stroke-linecap="round"/>`; };
  const dot = (t) => {
    const [x, y] = pos(t), on = t.id === active, [dx, dy, a] = label[t.id];
    return `<circle cx="${x}" cy="${y}" r="${on ? 15 : 11}" fill="${on ? C.roof : C.ink}" stroke="#fff" stroke-width="4"/>` +
      `<text class="map-t" x="${x + dx}" y="${y + dy}" text-anchor="${a}"><tspan class="map-n">${t.name}</tspan><tspan class="map-k" dx="8">${t.km} km</tspan></text>`;
  };
  const trees = [[36, 318, 0.5], [74, 330, 0.62], [112, 318, 0.45], [150, 428, 0.5], [188, 440, 0.6], [226, 428, 0.45], [572, 142, 0.5], [608, 154, 0.62], [452, 436, 0.5], [488, 446, 0.58], [600, 440, 0.5], [34, 436, 0.5], [404, 78, 0.38], [428, 84, 0.46]];
  const body = `<path fill="${C.sky}" d="M0 0h640v460H0z"/><path fill="${C.hillFar}" d="M0 330q120-70 260-20t380-30v180H0z"/>${ring(5)}${ring(10)}${ring(15)}
  ${trees.map(([x, y, s]) => pine(x, y, s, C.pineLight)).join("")}
  ${towns.map(line).join("")}${towns.map(dot).join("")}
  <g transform="translate(${ox - 33} ${oy + 22}) scale(.22)"><path fill="${C.roofDark}" d="M214-262h34v76h-34z"/><path fill="${C.wall}" d="M20-140 150-250 280-140V0H20z"/><path fill="${C.roof}" d="M150-280 316-140l-22 26L150-234 6-114l-22-26z"/><path fill="${C.ink}" d="M112 0v-96h76V0z"/></g>
  <text class="map-t map-home" x="${ox + 40}" y="${oy - 4}">Strzebiń</text>`;
  const alt = `Schemat okolicy, biuro w Strzebiniu w środku. ${towns.map((t) => `${t.name}: około ${t.km} km`).join(", ")}.`;
  return `<svg class="spot map" viewBox="0 0 640 460" width="640" height="460" role="img" aria-label="${alt}">${body}</svg>`;
};
export { C };
