// Petal and butterfly artwork, painted once into small canvases and reused.

type RGB = [number, number, number];

const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const blend = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

// Seeded, so the artwork is the same on every visit.
function random(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function noise(x: number, y: number) {
  const hash = (i: number, j: number) => {
    const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const i = Math.floor(x), j = Math.floor(y);
  const u = smooth(0, 1, x - i), v = smooth(0, 1, y - j);
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v)
    + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}

export const PETAL_SIZE = 168;

interface PetalForm {
  /** Sideways curve of the spine, half width, and how far one edge rolls over. */
  bend: number; width: number; roll: number;
}

const FORMS: PetalForm[] = [
  { bend: 0.03, width: 0.33, roll: 0 },
  { bend: 0.16, width: 0.29, roll: 0.42 },
  { bend: -0.24, width: 0.21, roll: 0.62 },
];

/** A lotus petal: cupped, finely veined, pale at the base and deep at the tip. */
function paintPetal(light: RGB, deep: RGB, form: PetalForm) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = PETAL_SIZE;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(PETAL_SIZE, PETAL_SIZE);
  const heart: RGB = [255, 247, 214];
  const white: RGB = [255, 255, 250];
  const shade = blend(deep, [52, 42, 78], 0.34);

  for (let py = 0; py < PETAL_SIZE; py++) {
    for (let px = 0; px < PETAL_SIZE; px++) {
      const x = px / PETAL_SIZE - 0.5;
      const u = 1 - (py / PETAL_SIZE - 0.03) / 0.94; // 0 at the base, 1 at the tip
      if (u <= 0 || u >= 1) continue;
      const spine = form.bend * (4 * u * (1 - u) - 0.5) + 0.012 * Math.sin(u * 9);
      // Narrow claw, broad shoulder, drawn-out point.
      const outline = form.width * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.8)
        * (0.55 + 0.62 * smooth(0, 0.5, u)) * (1 + 0.025 * Math.sin(u * 21));
      const v = (x - spine) / Math.max(outline, 0.001);
      const edge = (1 - Math.abs(v)) * outline * PETAL_SIZE;
      if (edge <= 0) continue;

      const fold = 1 - form.roll * Math.sin(Math.PI * clamp(u * 1.05)) * 0.75;
      const under = form.roll > 0 && v > fold;

      let colour = blend(heart, light, smooth(0, 0.34, u));
      colour = blend(colour, deep, 0.78 * smooth(0.5, 1, u + 0.12 * Math.abs(v)));

      // Veins run from the claw and fan out along the petal.
      const fan = v * (1 + 0.25 * u);
      const vein = Math.pow(0.5 + 0.5 * Math.cos(fan * 41 + 0.5 * Math.sin(u * 13)), 9);
      const fine = Math.pow(0.5 + 0.5 * Math.cos(fan * 103 + noise(u * 14, v * 6) * 4), 5);
      colour = blend(colour, deep, (0.42 * vein + 0.16 * fine) * smooth(0.02, 0.2, u) * (1 - 0.35 * u));
      const midrib = Math.exp(-Math.pow(v * 15, 2)) * (1 - u * 0.75);
      colour = blend(colour, heart, midrib * 0.55);

      // Light from the upper left across a cupped surface.
      const cup = -v * 0.5 + 0.18 * (u - 0.4);
      colour = blend(colour, white, clamp(cup) * 0.85);
      colour = blend(colour, shade, clamp(-cup) * 0.72);
      const gloss = Math.exp(-(Math.pow((v + 0.36) * 4.4, 2) + Math.pow((u - 0.6) * 3.3, 2)));
      colour = blend(colour, white, gloss * (0.5 + 0.3 * fine));

      if (under) {
        const across = (v - fold) / (1 - fold);
        colour = blend(blend(deep, light, 0.35 + 0.5 * across), shade, 0.42 * (1 - across));
        colour = blend(colour, deep, 0.22 * fine);
      } else if (form.roll > 0) {
        colour = blend(colour, shade, 0.5 * smooth(fold - 0.22, fold, v));
      }

      const grain = (noise(px * 0.55, py * 0.55) - 0.5) * 13;
      const rim = Math.exp(-edge / 2.2);
      colour = blend(colour, v < 0 ? white : deep, rim * 0.55);

      const at = (py * PETAL_SIZE + px) * 4;
      image.data[at] = colour[0] + grain;
      image.data[at + 1] = colour[1] + grain;
      image.data[at + 2] = colour[2] + grain;
      image.data[at + 3] = 255 * clamp(edge / 1.4) * (0.93 + 0.07 * vein);
    }
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

let petals: HTMLCanvasElement[] | undefined;

/** Every petal form in every colour. */
export function petalArt(tints: [light: string, deep: string][]) {
  petals ??= tints.flatMap(([light, deep]) =>
    FORMS.map((form) => paintPetal(rgb(light), rgb(deep), form)));
  return petals;
}

export interface WingColours {
  pale: string; body: string; deep: string; rim: string; eye: string;
}

const FOREWING = "M6 150C30 96 92 26 190 10C214 7 226 22 220 44C212 78 196 104 176 126C140 148 66 160 6 156Z";
const HINDWING = "M6 152C62 148 136 146 172 160C190 172 188 196 172 214C166 222 168 236 160 250C152 258 146 244 140 236C110 242 76 226 48 200C28 182 12 168 6 158Z";

/** One right-hand wing pair. The hinge is on the left edge of the canvas. */
export function paintWings(canvas: HTMLCanvasElement, colours: WingColours) {
  canvas.width = 456;
  canvas.height = 536;
  const c = canvas.getContext("2d")!;
  c.scale(2, 2);
  const roll = random(7);

  const wing = (outline: string, tip: [number, number], fore: boolean) => {
    const shape = new Path2D(outline);
    c.save();
    c.clip(shape);
    const wash = c.createRadialGradient(8, 154, 6, 8, 154, Math.hypot(tip[0] - 8, tip[1] - 154) * 1.06);
    wash.addColorStop(0, colours.deep);
    wash.addColorStop(0.16, colours.body);
    wash.addColorStop(0.48, colours.pale);
    wash.addColorStop(0.76, colours.body);
    wash.addColorStop(1, colours.deep);
    c.fillStyle = wash;
    c.fillRect(0, 0, 230, 268);

    // Overlapping scales give the wing its powdery surface.
    for (let i = 0; i < 3600; i++) {
      const x = roll() * 228, y = fore ? roll() * 160 : 140 + roll() * 122;
      const angle = Math.atan2(y - 154, x - 8);
      c.strokeStyle = roll() < 0.55 ? "#ffffff" : colours.deep;
      c.globalAlpha = 0.07 + roll() * 0.17;
      c.lineWidth = 0.7;
      c.beginPath();
      c.arc(x, y, 1.9, angle - 1.1, angle + 1.1);
      c.stroke();
    }

    // Main veins, each with its forks near the margin.
    c.globalAlpha = 1;
    c.lineCap = "round";
    const count = fore ? 8 : 7;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const angle = fore ? -0.86 + t * 0.82 : 0.02 + t * 0.92;
      const reach = fore ? 246 - t * 66 : 176 - Math.abs(t - 0.45) * 28;
      const ex = 8 + Math.cos(angle) * reach, ey = 154 + Math.sin(angle) * reach;
      const mx = 8 + Math.cos(angle - 0.09) * reach * 0.56, my = 154 + Math.sin(angle - 0.09) * reach * 0.56;
      for (const [width, colour, alpha] of [[3.2, colours.deep, 0.28], [1.15, colours.rim, 0.86]] as const) {
        c.strokeStyle = colour;
        c.globalAlpha = alpha;
        c.lineWidth = width;
        c.beginPath();
        c.moveTo(8, 154);
        c.quadraticCurveTo(mx, my, ex, ey);
        c.moveTo(mx, my);
        c.quadraticCurveTo(mx + Math.cos(angle + 0.12) * reach * 0.2, my + Math.sin(angle + 0.12) * reach * 0.2,
          8 + Math.cos(angle + 0.09) * reach, 154 + Math.sin(angle + 0.09) * reach);
        c.stroke();
      }
    }

    // A dark, scalloped margin with two rows of pearls.
    c.globalAlpha = 0.95;
    c.strokeStyle = colours.rim;
    c.lineWidth = fore ? 25 : 21;
    c.stroke(shape);
    c.globalAlpha = 0.5;
    c.strokeStyle = colours.deep;
    c.lineWidth = 6;
    c.stroke(shape);
    c.restore();
  };

  // The hindwing sits beneath and catches the shadow of the forewing.
  wing(HINDWING, [172, 230], false);
  c.save();
  c.shadowColor = "#20183c88";
  c.shadowBlur = 12;
  c.shadowOffsetY = 8;
  c.fillStyle = colours.rim;
  c.fill(new Path2D(FOREWING));
  c.restore();
  wing(FOREWING, [214, 14], true);

  const pearl = (x: number, y: number, r: number) => {
    const g = c.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.65, "#fff1c9");
    g.addColorStop(1, "#d9a94f");
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  };
  for (const [x, y, r] of [
    [203, 18, 3.4], [213, 30, 3.2], [211, 47, 3], [204, 64, 2.8], [196, 81, 2.7], [186, 98, 2.6], [175, 113, 2.5],
    [186, 24, 2], [196, 36, 1.9], [195, 51, 1.8], [189, 66, 1.7], [181, 82, 1.6],
    [178, 172, 2.8], [178, 188, 2.8], [169, 203, 2.7], [159, 217, 2.6], [147, 227, 2.5], [131, 231, 2.4], [113, 227, 2.3], [95, 219, 2.1],
  ]) pearl(x, y, r);

  const eye = (x: number, y: number, r: number) => {
    for (const [size, colour] of [
      [1, colours.rim], [0.84, "#f3cf82"], [0.66, colours.rim], [0.5, colours.eye], [0.24, "#1c1733"],
    ] as const) {
      c.fillStyle = colour;
      c.beginPath();
      c.arc(x, y, r * size, 0, 7);
      c.fill();
    }
    c.fillStyle = "#ffffffdd";
    c.beginPath();
    c.arc(x - r * 0.24, y - r * 0.28, r * 0.15, 0, 7);
    c.fill();
  };
  eye(155, 58, 12);
  eye(134, 196, 11);
  eye(105, 192, 6.5);

  // Fine gold edging.
  c.strokeStyle = "#dcae58";
  c.lineWidth = 1.3;
  c.stroke(new Path2D(HINDWING));
  c.stroke(new Path2D(FOREWING));
}

/** Furred thorax, ringed abdomen and clubbed antennae. */
export function paintBody(canvas: HTMLCanvasElement) {
  canvas.width = 160;
  canvas.height = 536;
  const c = canvas.getContext("2d")!;
  c.scale(2, 2);
  const roll = random(21);
  c.lineCap = "round";
  c.strokeStyle = "#3a2a1c";
  for (const side of [-1, 1]) {
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(40 + side * 3, 122);
    c.bezierCurveTo(40 + side * 7, 94, 40 + side * 17, 74, 40 + side * 29, 60);
    c.stroke();
    c.fillStyle = "#e3b45c";
    c.beginPath();
    c.ellipse(40 + side * 30, 58, 2.4, 4.4, side * 0.8, 0, 7);
    c.fill();
  }
  const round = (x: number, y: number, rx: number, ry: number) => {
    const g = c.createRadialGradient(x - rx * 0.4, y - ry * 0.4, 0, x, y, Math.max(rx, ry));
    g.addColorStop(0, "#a98350");
    g.addColorStop(0.5, "#5d4228");
    g.addColorStop(1, "#251a14");
    c.fillStyle = g;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, 7);
    c.fill();
  };
  round(40, 193, 5.6, 37);
  c.strokeStyle = "#e0b86a";
  c.lineWidth = 1.1;
  for (let y = 172; y < 226; y += 6.5) {
    const half = 5.2 * Math.sqrt(Math.max(0, 1 - ((y - 193) / 37) ** 2));
    c.beginPath();
    c.moveTo(40 - half, y);
    c.quadraticCurveTo(40, y + 2.6, 40 + half, y);
    c.stroke();
  }
  round(40, 149, 8.6, 17);
  for (let i = 0; i < 420; i++) {
    const a = roll() * 6.3, d = Math.sqrt(roll());
    const x = 40 + Math.cos(a) * d * 8.6, y = 149 + Math.sin(a) * d * 17;
    c.strokeStyle = ["#d8b57c", "#7a5836", "#f1dcae"][Math.floor(roll() * 3)];
    c.globalAlpha = 0.55;
    c.lineWidth = 0.7;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + (x - 40) * 0.24, y + 3.6);
    c.stroke();
  }
  c.globalAlpha = 1;
  round(40, 128, 6, 6.4);
  for (const side of [-1, 1]) round(40 + side * 4.6, 125.5, 2.6, 3);
}
