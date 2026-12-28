import { colors } from "@/constants/theme";

/**
 * Huế court motifs, drawn from scratch as SVG: scrolling cloud, water waves,
 * flowers, paired dragons and a palace gate, in the colours of Huế enamel. They follow the traditional vocabulary and do not
 * trace any published artwork.
 */
const { gold, indigo, indigoDeep, indigoWash, goldWash } = colors.primary;
const { jade, navy, lotusPink, saffron } = colors.enamel;

const uri = (width: number, height: number, body: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
  )}`;

const n = (value: number) => value.toFixed(1);

/** One curl of cloud: a filled disc with a line winding into its centre. */
function curl(x: number, y: number, r: number, dir: 1 | -1, start: number, fill: string, line: string) {
  let path = "";
  const steps = 44;
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const angle = start + dir * k * Math.PI * 3.3;
    const radius = r * (0.74 - 0.6 * k);
    path += `${i ? "L" : "M"}${n(x + Math.cos(angle) * radius)} ${n(y + Math.sin(angle) * radius)}`;
  }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${line}" stroke-width="2.4"/><path d="${path}" stroke="${line}" stroke-width="2"/>`;
}

/** A cloud with its tail streaming to the right. Fits a 260 x 120 box. */
function cloud(fill: string, line: string, accent = fill) {
  const tail = [0, 9, 18]
    .map(
      (gap) =>
        `<path d="M118 ${92 - gap}C160 ${96 - gap} 172 ${66 - gap * 0.6} 206 ${70 - gap * 0.7}S238 ${84 - gap} 254 ${62 - gap * 0.4}" stroke="${line}" stroke-width="2.2"/>`
    )
    .join("");
  return (
    tail +
    curl(66, 42, 26, 1, 2.6, fill, line) +
    curl(104, 52, 22, -1, 0.4, accent, line) +
    curl(28, 74, 22, 1, 2.2, fill, line) +
    curl(134, 80, 17, -1, 0.6, accent, line) +
    curl(64, 82, 24, -1, 0.8, accent, line) +
    curl(100, 88, 20, 1, 2.4, fill, line)
  );
}

/** Overlapping crests, back row first so each row covers the one behind. */
function waves(width: number, top: number, rows: number, fills: string[], line: string) {
  const r = 34;
  let out = "";
  for (let row = 0; row < rows; row++) {
    const y = top + r + row * 17;
    for (let x = row % 2 ? 0 : r; x <= width + r; x += r * 2) {
      out += [r, r * 0.74, r * 0.48, r * 0.22]
        .map(
          (radius, ring) =>
            `<circle cx="${x}" cy="${y}" r="${n(radius)}" fill="${ring === 3 ? line : ring ? "none" : fills[(row + Math.floor(x / (r * 2))) % fills.length]}" stroke="${line}" stroke-width="2"/>`
        )
        .join("");
    }
  }
  return out;
}

/** A sweeping tiled roof with upturned eaves, centred on x. */
function roof(x: number, y: number, half: number, rise: number, fill: string, line: string) {
  const ridge = half * 0.58;
  return `<path d="M${x - half - 14} ${y - 12}C${x - half + 2} ${y - 4} ${x - ridge - 10} ${y - rise * 0.5} ${x - ridge} ${y - rise}H${x + ridge}C${x + ridge + 10} ${y - rise * 0.5} ${x + half - 2} ${y - 4} ${x + half + 14} ${y - 12}L${x + half} ${y + 5}H${x - half}Z" fill="${fill}" stroke="${line}" stroke-width="2.4"/>`;
}

function pavilion(x: number, y: number, half: number, scale: number) {
  const body = 26 * scale;
  let out = `<rect x="${x - half + 8}" y="${y}" width="${half * 2 - 16}" height="${body}" fill="${indigo}"/>`;
  for (let c = x - half + 12; c <= x + half - 12; c += 17) {
    out += `<rect x="${n(c - 2.5)}" y="${y}" width="5" height="${body}" fill="${goldWash}"/>`;
  }
  return out + roof(x, y, half, 24 * scale, indigoDeep, gold);
}

function gate(x: number, ground: number) {
  const base = ground - 66;
  const door = (cx: number, w: number, h: number) =>
    `<path d="M${cx - w} ${ground}V${ground - h}Q${cx} ${ground - h - 12} ${cx + w} ${ground - h}V${ground}Z" fill="${indigoDeep}" stroke="${gold}" stroke-width="2"/>`;
  return (
    pavilion(x - 128, base - 24, 40, 0.95) +
    pavilion(x + 128, base - 24, 40, 0.95) +
    `<rect x="${x - 34}" y="${base - 66}" width="68" height="20" fill="${indigo}"/>` +
    pavilion(x, base - 26, 82, 1.05) +
    `<rect x="${x - 40}" y="${base - 72}" width="80" height="20" fill="${indigo}"/>` +
    roof(x, base - 72, 54, 24, indigoDeep, gold) +
    `<circle cx="${x}" cy="${base - 106}" r="6" fill="${gold}"/>` +
    `<path d="M${x - 188} ${ground}L${x - 178} ${base}H${x + 178}L${x + 188} ${ground}Z" fill="${indigoWash}" stroke="${gold}" stroke-width="2.4"/>` +
    `<path d="M${x - 178} ${base + 10}H${x + 178}" stroke="${gold}" stroke-width="2"/>` +
    door(x, 14, 34) +
    door(x - 48, 11, 28) +
    door(x + 48, 11, 28)
  );
}

/** Petals fanned around a point, from one angle to another. */
function fan(
  x: number,
  y: number,
  count: number,
  from: number,
  to: number,
  length: number,
  width: number,
  fill: string,
  line = gold
) {
  let out = "";
  for (let i = 0; i < count; i++) {
    const angle = count === 1 ? from : from + ((to - from) * i) / (count - 1);
    out += `<path transform="translate(${x} ${y}) rotate(${n(angle)})" d="M0 0C${n(-width)} ${n(-length * 0.35)} ${n(-width * 0.8)} ${n(-length * 0.75)} 0 ${-length}C${n(width * 0.8)} ${n(-length * 0.75)} ${n(width)} ${n(-length * 0.35)} 0 0Z" fill="${fill}" stroke="${line}" stroke-width="1.8"/>`;
  }
  return out;
}

const lotus = (x: number, y: number, k: number) =>
  fan(x, y, 2, -82, 82, 27 * k, 8 * k, jade) +
  fan(x, y, 4, -66, 66, 28 * k, 9 * k, lotusPink) +
  fan(x, y, 3, -30, 30, 32 * k, 10 * k, indigoWash) +
  fan(x, y, 1, 0, 0, 33 * k, 9 * k, lotusPink);

const chrysanthemum = (x: number, y: number, k: number) =>
  fan(x, y, 16, 0, 337.5, 34 * k, 6 * k, saffron) +
  fan(x, y, 12, 11, 341, 23 * k, 5 * k, goldWash) +
  `<circle cx="${x}" cy="${y}" r="${n(5 * k)}" fill="${indigo}" stroke="${gold}" stroke-width="1.8"/>`;

const apricot = (x: number, y: number, k: number) =>
  fan(x, y, 5, 0, 288, 22 * k, 13 * k, saffron) +
  `<circle cx="${x}" cy="${y}" r="${n(5 * k)}" fill="${indigo}"/>`;

/** The sun with its flames, between the two dragons. */
function sun(x: number, y: number) {
  return (
    fan(x, y, 12, 0, 330, 34, 6, indigo) +
    `<circle cx="${x}" cy="${y}" r="19" fill="${saffron}" stroke="${gold}" stroke-width="2.4"/>` +
    `<path d="M${x} ${y - 14}A7 7 0 0 1 ${x} ${y}A7 7 0 0 0 ${x} ${y + 14}" stroke="${indigo}" stroke-width="2.4"/>`
  );
}

/** A dragon facing right, its body a tapering wave. Fits a 340 x 150 box. */
function dragon() {
  const steps = 72;
  const spine = Array.from({ length: steps + 1 }, (_, i) => {
    const u = i / steps;
    const phase = 0.6 + u * Math.PI * 3.35;
    const swell = 12 + 16 * u;
    const x = 14 + 250 * u;
    const y = 88 - 14 * u + Math.sin(phase) * swell;
    const slope = Math.atan2(-14 + Math.cos(phase) * Math.PI * 3.35 * swell, 250);
    const half = 1.5 + 11 * Math.min(1, u * 1.7);
    return { x, y, half, nx: Math.sin(slope), ny: -Math.cos(slope), slope };
  });
  const edge = (side: 1 | -1, amount = 1) =>
    spine.map((p) => `${n(p.x + p.nx * p.half * side * amount)} ${n(p.y + p.ny * p.half * side * amount)}`);

  let fins = "";
  let scales = "";
  for (let i = 6; i < steps - 2; i += 4) {
    const p = spine[i];
    const q = spine[i + 4] ?? p;
    const tipX = (p.x + q.x) / 2 + p.nx * (p.half + 10) - 7;
    const tipY = (p.y + q.y) / 2 + p.ny * (p.half + 10);
    fins += `<path d="M${n(p.x + p.nx * p.half)} ${n(p.y + p.ny * p.half)}L${n(tipX)} ${n(tipY)}L${n(q.x + q.nx * q.half)} ${n(q.y + q.ny * q.half)}Z" fill="${saffron}" stroke="${gold}" stroke-width="1.4"/>`;
  }
  for (let i = 10; i < steps; i += 3) {
    const p = spine[i];
    const w = p.half * 0.72;
    scales += `<path transform="translate(${n(p.x)} ${n(p.y)}) rotate(${n((p.slope * 180) / Math.PI)})" d="M0 ${n(-w)}Q${n(-w * 0.9)} 0 0 ${n(w * 0.4)}" stroke="${gold}" stroke-width="1.4"/>`;
  }
  const leg = (i: number, reach: number) => {
    const p = spine[i];
    return `<g transform="translate(${n(p.x)} ${n(p.y + 6)})"><path d="M-6 0C-10 14 2 16 ${reach} 24L${reach + 2} 31C-6 28 -20 18 -14 0Z" fill="${jade}" stroke="${gold}" stroke-width="1.8"/><path d="M${reach} 26l12 -5M${reach + 1} 28l14 1M${reach} 30l11 7M${reach - 2} 31l3 11" stroke="${gold}" stroke-width="2.6"/></g>`;
  };
  const neck = spine[steps];
  const tail = [-34, -10, 14, 38]
    .map((a) => `<path transform="translate(18 ${n(spine[0].y)}) rotate(${a})" d="M0 0C-10 -8 -16 4 -26 -4C-18 8 -8 6 0 0Z" fill="${indigo}" stroke="${gold}" stroke-width="1.4"/>`)
    .join("");
  const mane = [-62, -40, -18, 4, 26]
    .map((a) => `<path transform="rotate(${a})" d="M2 -4C-14 -14 -22 2 -40 -8C-30 6 -14 6 2 4Z" fill="${indigo}" stroke="${gold}" stroke-width="1.6"/>`)
    .join("");
  const head =
    `<g transform="translate(${n(neck.x + 4)} ${n(neck.y - 2)})">${mane}` +
    `<path d="M10 -20C4 -34 -6 -38 -20 -40M16 -22C14 -36 6 -46 -8 -52M4 -32L-2 -42" stroke="${gold}" stroke-width="3.4"/>` +
    `<path d="M-8 -12C-2 -24 14 -28 26 -20C32 -22 40 -20 46 -18C54 -16 55 -8 48 -5C42 -3 36 -4 30 -3C36 1 42 3 45 7C38 14 24 14 14 11C2 14 -10 8 -8 -12Z" fill="${jade}" stroke="${gold}" stroke-width="2.4"/>` +
    `<path d="M30 -3C24 -2 20 0 18 4C26 6 36 8 45 7" fill="${indigo}" stroke="${gold}" stroke-width="1.6"/><path d="M33 -3l2 5l3 -5M40 -4l2 5l3 -6" fill="${goldWash}"/>` +
    `<circle cx="20" cy="-14" r="5" fill="${goldWash}" stroke="${gold}" stroke-width="1.8"/><circle cx="21.5" cy="-14" r="2" fill="${indigoDeep}"/><path d="M12 -21Q20 -25 28 -19" stroke="${saffron}" stroke-width="3"/>` +
    `<path d="M48 -8C60 -10 62 2 54 6M44 -5C56 2 54 14 46 18M20 12C18 22 8 24 4 32M28 13C30 22 22 28 22 34" stroke="${gold}" stroke-width="2"/><path d="M44 -14a3 3 0 1 1 3 3" stroke="${gold}" stroke-width="1.8"/></g>`;
  return (
    leg(20, 4) +
    leg(46, 8) +
    tail +
    fins +
    `<path d="M${edge(1).join("L")}L${edge(-1).reverse().join("L")}Z" fill="${jade}" stroke="${gold}" stroke-width="2.2"/>` +
    scales +
    leg(32, 6) +
    leg(60, 10) +
    head
  );
}

const at = (x: number, y: number, scale: number, body: string, flip = false) =>
  `<g transform="translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})">${body}</g>`;

/** Sweeping silk bands, laid edge to edge. */
const silk = (path: string, width: number) =>
  [saffron, navy, goldWash, indigo, jade]
    .map(
      (color, i) =>
        `<path transform="translate(0 ${i * width})" d="${path}" stroke="${color}" stroke-width="${width + 1}" stroke-linecap="butt"/>`
    )
    .join("");

/** Gold line on brick red, for the header. */
export const headerCloud = uri(260, 120, cloud(indigoDeep, saffron, jade));

/** Faint scattered clouds. Tints a header or a page without competing with text. */
const scatter = (line: string) => {
  let out = `<defs><g id="c">${cloud("none", line)}</g></defs>`;
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      out += at(col * 220 + (row % 2) * 110 - 40, row * 124 + 10, 0.42, `<use href="#c"/>`, (row + col) % 3 === 0);
    }
  }
  return out;
};
export const headerPattern = uri(1900, 1100, scatter(saffron));
export const pagePattern = uri(1900, 1100, scatter(gold));

/** Two dragons attending the sun, as on the palace ridges. */
export const twinDragons = uri(
  760,
  170,
  at(20, 14, 1, dragon()) +
    at(740, 14, 1, dragon(), true) +
    sun(380, 66) +
    lotus(380, 158, 1.15)
);

/** Runs from beyond the left edge of the scene to behind the gate. */
const SILK = "M-492 200C-400 262 -160 308 -20 214C120 120 200 262 330 214S420 150 470 150";

/** One side of the scene; the other is its mirror. */
const bank =
  silk(SILK, 13) +
  at(30, 34, 0.95, cloud(goldWash, gold, lotusPink)) +
  at(236, 96, 0.5, cloud(goldWash, gold, jade)) +
  at(-330, 60, 0.8, cloud(goldWash, gold, jade)) +
  lotus(-150, 298, 1.5) +
  lotus(-250, 300, 1.1) +
  lotus(110, 296, 1.9) +
  lotus(206, 300, 1.3);

/**
 * Silk, clouds, lotus and gate. Stands on `waveBand` at the foot of a page.
 * The gate fills the middle 960 units; the rest only shows on a wide screen.
 */
export const palaceScene = uri(
  1904,
  300,
  at(472, 0, 1, bank) + at(1432, 0, 1, bank, true) + at(472, 0, 1, gate(480, 299))
);

/** A strip of water that can be cropped to any width. */
export const waveBand = uri(1904, 64, waves(1904, 2, 4, [navy, jade], saffron));

/** A hanging panel of the seasons, for the margins of a wide screen. Its ends meet, so it stacks. */
export const seasonPanel = uri(
  230,
  820,
  `<path d="M0 0H150C214 90 96 170 150 270S206 420 140 520S100 710 150 820H0Z" fill="${indigo}"/>` +
    at(-60, 40, 0.6, cloud("none", saffron)) +
    at(10, 210, 0.5, cloud("none", saffron)) +
    at(-50, 420, 0.6, cloud("none", saffron)) +
    at(-10, 640, 0.6, cloud("none", saffron)) +
    [saffron, navy, goldWash, jade]
      .map(
        (color, i) =>
          `<path d="M${156 + i * 11} 0C${220 + i * 11} 90 ${102 + i * 11} 170 ${156 + i * 11} 270S${212 + i * 11} 420 ${146 + i * 11} 520S${106 + i * 11} 710 ${156 + i * 11} 820" stroke="${color}" stroke-width="12" stroke-linecap="butt"/>`
      )
      .join("") +
    `<path d="M20 160C60 130 90 150 120 96M66 138C70 110 60 100 54 84" stroke="${indigoDeep}" stroke-width="6"/>` +
    apricot(122, 92, 1.2) +
    apricot(54, 80, 0.95) +
    apricot(30, 156, 0.8) +
    `<path d="M92 420C96 380 88 360 90 330" stroke="${jade}" stroke-width="5"/>` +
    lotus(88, 352, 2.1) +
    lotus(40, 404, 1.2) +
    chrysanthemum(92, 566, 1.35) +
    chrysanthemum(40, 622, 0.85) +
    at(20, 716, 0.72, cloud(goldWash, gold, jade))
);

/** A lobed name board, for a page title. */
export const nameBoard = uri(
  380,
  104,
  `<path d="M56 26H324Q332 40 352 42Q370 46 368 62Q370 80 350 84Q332 86 324 98H56Q48 86 30 84Q10 80 12 62Q10 46 28 42Q48 40 56 26Z" fill="${navy}" stroke="${jade}" stroke-width="7"/>` +
    `<path d="M60 33H320Q328 46 346 48Q360 50 360 62Q360 76 344 78Q328 80 320 91H60Q52 80 36 78Q20 76 20 62Q20 50 34 48Q52 46 60 33Z" stroke="${saffron}" stroke-width="1.8"/>` +
    at(112, 0, 0.36, cloud(indigo, saffron, jade)) +
    at(268, 0, 0.36, cloud(indigo, saffron, jade), true) +
    lotus(190, 32, 0.95)
);

/** The top left corner of a gold frame. Turn it for the other three. */
export const frameCorner = uri(
  72,
  72,
  `<path d="M4 72V24Q4 4 24 4H72M12 72V30Q12 12 30 12H72" stroke="${saffron}" stroke-width="2.4"/>` +
    curl(27, 27, 12, 1, 2.4, indigoDeep, saffron) +
    curl(46, 21, 7, -1, 0.4, jade, saffron) +
    curl(21, 46, 7, 1, 2.4, jade, saffron)
);

/** A lotus between two tapering lines, to open a section. */
export const lotusDivider = uri(
  360,
  56,
  `<path d="M8 44H112M248 44H352" stroke="${gold}" stroke-width="1.8"/>` +
    at(84, 20, 0.27, cloud(goldWash, gold, jade)) +
    at(276, 20, 0.27, cloud(goldWash, gold, jade), true) +
    lotus(180, 50, 1.35)
);
