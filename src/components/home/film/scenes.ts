import { TEXELS } from "./engine";

/* Where the tiles lie in every scene. A scene is a few flat panels that together show one picture (public/home/film-*.webp), or a shape of plain tiles. */
export type V3 = [number, number, number];
/** `cut` is the part of the picture (in pixels of 1600 × 1000), `at` the middle, `h` the height, `turn` the angles around x, y, z */
export type Panel = { layer: number; cut: [number, number, number, number]; at: V3; h: number; turn?: V3; thick?: number };
export type Tile = { p: V3; q?: number[]; s: [number, number]; d: number; r?: number; layer?: number; uv?: number[]; c?: V3; glow?: number; kind?: number[] };

/** the turn by three angles; `yFirst`: around y first, then x */
export const euler = ([x, y, z]: V3, yFirst = false) => { const [a, b, c] = [x / 2, y / 2, z / 2], s = Math.sin, k = Math.cos; if (yFirst) return [s(a) * k(b), k(a) * s(b), -s(a) * s(b), k(a) * k(b)]; return [s(a) * k(b) * k(c) + k(a) * s(b) * s(c), k(a) * s(b) * k(c) - s(a) * k(b) * s(c), k(a) * k(b) * s(c) + s(a) * s(b) * k(c), k(a) * k(b) * k(c) - s(a) * s(b) * s(c)]; };
export const spinBy = ([x, y, z, w]: number[], [a, b, c]: V3): V3 => { const i = y * c - z * b + w * a, j = z * a - x * c + w * b, k = x * b - y * a + w * c; return [a + 2 * (y * k - z * j), b + 2 * (z * i - x * k), c + 2 * (x * j - y * i)]; };
const random = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
/** the colours of the logo */
export const PALETTE: V3[] = [[0.5, 0.22, 1], [0.85, 0.3, 0.97], [1, 0.45, 0.28], [0.995, 0.7, 0.17]];
export const ramp = (t: number): V3 => { const k = Math.min(2.999, Math.max(0, t * 3)), i = Math.floor(k), f = k - i; return [0, 1, 2].map((j) => PALETTE[i][j] * (1 - f) + PALETTE[i + 1][j] * f) as V3; };

function panels(list: Panel[], room: number): Tile[] {
  const width = (p: Panel) => (p.h * p.cut[2]) / p.cut[3];
  let size = Math.sqrt(list.reduce((s, p) => s + p.h * width(p), 0) / room), grid: [number, number][];
  do { size *= 1.01; grid = list.map((p) => [Math.max(2, Math.round(width(p) / size)), Math.max(2, Math.round(p.h / size))]); } while (grid.reduce((s, [a, b]) => s + a * b, 0) > room);
  return list.flatMap((p, g) => { const [nx, ny] = grid[g], cut = [p.cut[0] + 2, p.cut[1] + 2, p.cut[2] - 4, p.cut[3] - 4], /* a little inside, away from the clear rim */ q = euler(p.turn ?? [0, 0, 0]), W = width(p), out: Tile[] = [];
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const l = spinBy(q, [((i + 0.5) / nx - 0.5) * W, (0.5 - (j + 0.5) / ny) * p.h, 0]);
      out.push({ p: [p.at[0] + l[0], p.at[1] + l[1], p.at[2] + l[2]], q, s: [(W / nx / 2) * 1.012, (p.h / ny / 2) * 1.012], d: p.thick ?? 0.012, r: 0.0005, layer: p.layer, uv: [(cut[0] + (i / nx) * cut[2]) / 1600, (cut[1] + (j / ny) * cut[3]) / 1000, cut[2] / nx / 1600, cut[3] / ny / 1000], kind: [0, g, 0, 0] }); }
    return out; });
}

export type Plan = { tiles?: Tile[]; panels?: Panel[]; around?: V3; spread?: V3 };

/** a wide band of tiles, 28 across */
export function ribbon(n: number, across: number, wide: number): Tile[] {
  const along = Math.floor(n / across), rnd = random(7);
  return Array.from({ length: along * across }, (_, i) => { const u = Math.floor(i / across), v = i % across, x = rnd(), t = 0.5 + 0.5 * Math.sin((u / along) * Math.PI * 2 + (v / across) * 1.4), lit = x > 0.86;
    const c = ramp(t);
    return { p: [u / along, ((v + 0.5) / across) * 2 - 1, x > 0.95 ? 0.06 * rnd() : 0], s: [0.02, 0.02], d: 0.011, r: 0.012, c, glow: lit ? 0.3 : 0.12, uv: [lit ? 0 : 1, 0, 0, 0], kind: [1, wide, (Math.PI / along) * 0.92, 0.92 / across] }; });
}

/** Works out one scene: six rows of numbers per tile (see `load` in engine.ts), and the shadows of its panels are added to `shadows`. */
export function layOut(plan: Plan, s: number, count: number, shadows: number[]) {
  const data = new Float32Array(count * TEXELS * 4), rnd = random(31 + s), list = [...(plan.panels ? panels(plan.panels, count - (plan.tiles?.length ?? 0) - 40) : []), ...(plan.tiles ?? [])];
  plan.panels?.forEach((p) => { const q = euler(p.turn ?? [0, 0, 0]), back = spinBy(q, [0.02, -0.05, -0.07]); shadows.push(p.at[0] + back[0], p.at[1] + back[1], p.at[2] + back[2], 0, ...q, (p.h * p.cut[2]) / p.cut[3] / 2, p.h / 2, s, 0.13); });
  // what is left over floats around the scene, or waits unseen
  const c = plan.around ?? [0, 0, 0], w = plan.spread ?? [1.12, 0.98, 0.8];
  for (let loose = 0; list.length < count; loose++) { const k = loose < 26 ? 0.005 + rnd() * rnd() * 0.02 : 0; list.push({ p: [c[0] + (rnd() * 2 - 1) * w[0], c[1] + (rnd() * 2 - 1) * w[1], c[2] - rnd() * w[2]], s: [k, k], d: 0.006, r: k * 0.35, c: ramp(rnd()), glow: 0.3, kind: [3, 0, 0, 0] }); }
  // in every scene from left to right, so that most tiles have a short way to the next one
  if (list[0].kind?.[0] !== 1) list.sort((a, b) => a.p[0] + a.p[1] * 0.35 - b.p[0] - b.p[1] * 0.35);
  const row = count * 4, still = [0, 0, 0, 1], none = [0, 0, 0, 0], grey = [0.2, 0.2, 0.25];
  for (let i = 0; i < count; i++) {
    const t = list[i], o = i * 4, q = t.q ?? still, uv = t.uv ?? none, color = t.c ?? grey, kind = t.kind ?? none;
    for (let j = 0; j < 4; j++) { data[row + o + j] = q[j]; data[3 * row + o + j] = uv[j]; data[5 * row + o + j] = kind[j]; }
    for (let j = 0; j < 3; j++) { data[o + j] = t.p[j]; data[4 * row + o + j] = color[j]; }
    data[o + 3] = t.d; data[2 * row + o] = t.s[0]; data[2 * row + o + 1] = t.s[1]; data[2 * row + o + 2] = t.r ?? 0.004; data[2 * row + o + 3] = t.layer ?? -1; data[4 * row + o + 3] = t.glow ?? 0;
  }
  return data;
}
