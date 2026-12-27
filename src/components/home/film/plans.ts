import { COLOURS, SIGNS, SMALL, WIDE } from "./logo-tiles";
import { euler, ramp, ribbon, spinBy, type Panel, type Plan, type Tile, type V3 } from "./scenes";

/* The scenes of the film, one per part of the story: the ribbon, six services, the logo. `a` is width / height of the screen. */
type Cut = [number, number, number, number];
/** pieces of one picture, lying as they do in the picture, but lifted off each other (dz) and turned together */
function board(layer: number, unit: number, at: V3, turn: V3, items: [cut: Cut, dz: number, dx?: number, dy?: number, grow?: number][], mid: [number, number] = [800, 480]): Panel[] {
  const q = euler(turn);
  return items.map(([cut, dz, dx = 0, dy = 0, grow = 1]) => { const l = spinBy(q, [(cut[0] + cut[2] / 2 - mid[0]) * unit + dx, (mid[1] - cut[1] - cut[3] / 2) * unit + dy, dz]); return { layer, cut, at: [at[0] + l[0], at[1] + l[1], at[2] + l[2]], h: cut[3] * unit * grow, turn }; });
}

function ball(n: number, r: number, c: V3): Tile[] {
  const s = Math.sqrt((4 * Math.PI * r * r) / n) * 0.4;
  return Array.from({ length: n }, (_, i) => { const y = 1 - (2 * (i + 0.5)) / n, k = Math.sqrt(1 - y * y), f = i * 2.39996, d: V3 = [Math.cos(f) * k, y, Math.sin(f) * k];
    return { p: [c[0] + d[0] * r, c[1] + d[1] * r, c[2] + d[2] * r], q: euler([-Math.asin(y), Math.atan2(d[0], d[2]), 0], true), s: [s, s], d: 0.012, r: s * 0.45, c: ramp(0.5 - y * 0.5), glow: 0.05, kind: [2, ...c] }; });
}

function stacks(heights: number[], at: V3, step: number, size: number): Tile[] {
  return heights.flatMap((h, i) => Array.from({ length: h }, (_, j): Tile => ({ p: [at[0] + i * step, at[1] + j * size * 0.62, at[2] + i * 0.02], q: euler([Math.PI / 2, 0, 0.12 * Math.sin(i * 3 + j * 1.7)]), s: [size, size], d: size * 0.27, r: size * 0.35, c: ramp(j / 17), glow: 0.15, kind: [0, 5 + i * 0.2, 0, 0] })));
}

/** The logo, one tile per cell of its grid (logo-tiles.ts). Every shape swells towards its middle, so the heads become balls. `wide` is its width. */
function logo(from: typeof WIDE, wide: number, at: V3): Tile[] {
  const rows = from.rows.split("|"), { w, h } = from, g = wide / w, colours = COLOURS.split(" ").map((c) => [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255) as V3);
  const sign = (x: number, y: number) => (y < 0 || x < 0 ? -1 : SIGNS.indexOf(rows[y]?.[x] ?? " ")), out: Tile[] = [];
  // how far it is to the rim of the shape, and which way is out
  const rim = (x: number, y: number) => { let best = 7, nx = 0, ny = 0; for (let v = -7; v <= 7; v++) for (let u = -7; u <= 7; u++) { const l = Math.hypot(u, v); if (l < best && sign(x + u, y + v) < 0) { best = l; nx = u / l; ny = v / l; } } return [best, nx, ny]; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = sign(x, y); if (k < 0) continue;
    const [d, nx, ny] = rim(x, y), up = Math.sqrt(Math.max(0, d - 0.5) * (13 - d)) * 0.62, lean = 0.62 * (1 - Math.min(1, d / 6.5)), s = (g / 2) * [0.62, 0.8, 0.94][k % 3], letter = k >= 57;
    out.push({ p: [at[0] + (x + 0.5 - w / 2) * g, at[1] - (y + 0.5 - h / 2) * g, at[2] + up * g + (letter ? 0.05 : 0)], q: euler([ny * lean, nx * lean, 0]), s: [s, s], d: g * 0.42, r: s * 0.3, c: colours[Math.floor(k / 3)], glow: letter ? 0.05 : 0.16, kind: [letter ? 4 : 0, 0, 0, 0] });
  }
  return out;
}

/** every scene is a function, so that each can be worked out in a moment of its own */
export function plans(a: number, count: number): (() => Plan)[] {
  if (a < 0.8) {
    const y = 0.27;
    return [
      () => ({ tiles: ribbon(count, 20, 0.34) }),
      () => ({ panels: board(0, 0.00083, [0.03, y, 0], [-0.12, -0.3, 0.03], [[[0, 0, 640, 900], 0, 0.12], [[680, 0, 560, 330], 0.26, -0.16, -0.5], [[1280, 0, 300, 300], 0.24, -0.36, 0.05]], [660, 470]), around: [0, y, 0], spread: [0.7, 0.7, 0.6] }),
      () => ({ panels: board(1, 0.00071, [0.035, y + 0.02, 0], [-0.05, 0.3, 0], [[[0, 0, 1240, 900], -0.22, -0.02], [[1280, 0, 300, 640], 0.2, -0.38, -0.27, 1.1]], [620, 450]), around: [0, y, 0], spread: [0.7, 0.7, 0.6] }),
      () => ({ panels: board(2, 0.00091, [0, y, 0], [0, -0.22, 0], [[[565, 0, 470, 1000], 0.12], [[0, 0, 470, 1000], -0.3, 0.13], [[1130, 0, 470, 1000], -0.3, -0.13]], [800, 500]), around: [0, y, 0], spread: [0.7, 0.7, 0.6] }),
      () => ({ panels: board(3, 0.00097, [0, y, 0], [-0.1, 0.25, 0], [[[10, 10, 380, 480], 0.1], [[410, 10, 380, 480], -0.05], [[10, 510, 380, 480], -0.05], [[410, 510, 380, 480], 0.14]], [400, 500]), around: [0, y, 0], spread: [0.7, 0.7, 0.6] }),
      () => ({ tiles: ball(420, 0.46, [0.1, y + 0.08, -0.7]), panels: board(4, 0.00086, [0, y - 0.02, 0], [0, -0.22, 0], [[[0, 0, 700, 1000], 0.05, -0.06], [[760, 0, 560, 330], 0.3, -0.42, -0.28]], [350, 500]), around: [0, y, 0], spread: [0.7, 0.7, 0.6] }),
      () => ({ tiles: stacks([2, 3, 3, 4, 6, 8], [-0.32, y - 0.43, 0.25], 0.085, 0.034), panels: board(5, 0.0007, [0, y + 0.04, 0], [-0.1, 0.28, 0], [[[0, 0, 1290, 900], 0], [[1320, 0, 270, 330], 0.24, -0.34, -0.36, 1.1]], [645, 450]), around: [0, y, 0], spread: [0.7, 0.7, 0.6] }),
      () => ({ tiles: logo(SMALL, 0.84, [0, y, 0]), around: [0, y, 0], spread: [0.6, 0.8, 0.6] }),
    ];
  }
  // wide screens: the text changes sides, the picture takes the other one
  const k = Math.min(1, a / 1.74), x = a * 0.355;
  return [
    () => ({ tiles: ribbon(count, 28, 0.5) }),
    () => ({ panels: board(0, 0.00123 * k, [x, 0, 0], [-0.1, -0.32, 0.03], [[[0, 0, 640, 900], 0], [[680, 0, 560, 330], 0.16], [[680, 370, 560, 330], 0.05], [[1280, 0, 300, 300], 0.22, -0.02, -0.02], [[1280, 340, 300, 560], 0.08], [[680, 740, 560, 250], 0.2]]), around: [x, 0, 0] }),
    () => ({ panels: board(1, 0.00137 * k, [-x, 0.02, 0], [-0.06, 0.32, 0], [[[0, 0, 1240, 900], 0, 0.13], [[1280, 0, 300, 640], 0.36, -0.08, -0.28, 1.05], [[1280, 680, 300, 220], 0.26, -1.5, -0.02]]), around: [-x, 0, 0] }),
    () => ({ panels: board(2, 0.00134 * k, [x, 0, 0], [0.02, -0.3, 0], [[[0, 0, 470, 1000], -0.16, 0.08, -0.03], [[565, 0, 470, 1000], 0.16, 0, 0.02], [[1130, 0, 470, 1000], -0.1, -0.1, -0.05]], [800, 500]), around: [x, 0, 0] }),
    () => ({ panels: board(3, 0.00121 * k, [-x, 0, 0], [-0.12, 0.34, -0.03], [[[10, 10, 380, 480], 0.05], [[410, 10, 380, 480], 0.2], [[810, 10, 380, 480], 0.02], [[1210, 10, 380, 480], 0.16], [[10, 510, 380, 480], 0.16], [[410, 510, 380, 480], 0], [[810, 510, 380, 480], 0.22], [[1210, 510, 380, 480], 0.06]], [800, 500]), around: [-x, 0, 0] }),
    () => ({ tiles: ball(950, 0.92 * k, [x + 0.34 * k, 0.1, -1.25]), panels: board(4, 0.00132 * k, [x, 0, 0], [-0.02, -0.26, 0], [[[0, 0, 700, 1000], 0.02], [[760, 0, 560, 330], 0.3, -0.06, -0.16], [[760, 370, 560, 300], 0.16, 0.02, -0.3]], [660, 500]), around: [x, 0, 0] }),
    () => ({ tiles: stacks([4, 7, 6, 10, 13, 18], [-x - 0.72 * k, -0.84, 0.36], 0.125 * k, 0.048 * k), panels: board(5, 0.0013 * k, [-x, 0.07, 0], [-0.1, 0.32, 0], [[[0, 0, 1290, 900], 0, 0.08], [[1320, 0, 270, 330], 0.26, -0.02, 0.03, 1.1], [[1320, 360, 270, 270], 0.34, -0.1, -0.06, 1.1]]), around: [-x, 0, 0] }),
    () => ({ tiles: logo(WIDE, 1.72 * k, [x - 0.02, 0.02, 0]), around: [x, 0, 0], spread: [1.3, 1, 0.8] }),
  ];
}
