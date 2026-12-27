import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { LEVELS } from "../levels";
import { band, neon, paint, type P2 } from "./parts";
import { clamp } from "./math";

/* One level of the game in 3D, by the game's own rules: an arrow leaves the way it points, if nothing is in front of it. */

const DIRS: P2[] = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const PAINTS = [["#ffe14d", "#ff9f43", "#ff6470"], ["#a6ff9e", "#36e2c4", "#4fb6ff"], ["#ffa3d7", "#ff7296", "#ffbb57"], ["#8deaff", "#6cabff", "#c09bff"], ["#f6ff7a", "#9be658", "#34d6a6"]];
const HW = 0.125, UP = 0.14, SIDES = 12, CAP = 5, PER = 7;

export type Arrow = {
  cells: P2[]; d: number; pts: P2[]; at: number[]; s0: number; s1: number; edge: number;
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>; rings: number; off: number; far: number; gone: boolean; warm: number; hot: number;
};

const ring = Array.from({ length: SIDES }, (_, i) => {
  const t = (i / SIDES) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), soft = (v: number) => Math.sign(v) * Math.abs(v) ** 0.8;
  return [soft(c) * HW, soft(s) * HW, c, s];
});
let head: { v: Float32Array; n: Float32Array; index: number[]; count: number } | null = null;
function headOf() {
  if (head) return head;
  const s = new THREE.Shape();
  s.moveTo(0.05, 0.33); s.quadraticCurveTo(0, 0.4, -0.05, 0.33); s.lineTo(-0.23, 0.02); s.quadraticCurveTo(-0.27, -0.08, -0.17, -0.08); s.lineTo(0.17, -0.08); s.quadraticCurveTo(0.27, -0.08, 0.23, 0.02);
  s.closePath();
  const raw = new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.085, bevelSize: 0.06, bevelSegments: 4, curveSegments: 4 });
  raw.translate(0, 0, -0.04);
  raw.deleteAttribute("uv"); raw.deleteAttribute("normal");
  const g = mergeVertices(raw, 1e-4);
  g.computeVertexNormals();
  return (head = { v: g.attributes.position.array as Float32Array, n: g.attributes.normal.array as Float32Array, index: [...g.index!.array], count: g.attributes.position.count });
}

export class Board {
  group = new THREE.Group();
  arrows: Arrow[] = [];
  w: number; h: number;
  own: Int16Array;
  /** Something moved: the shadow has to be drawn again. */
  dirty = true;
  private rim: ReturnType<typeof neon>;
  private spot: P2 = [0, 0];

  constructor(public level: number) {
    const [, w, h, text] = LEVELS[level];
    this.w = w; this.h = h;
    this.own = new Int16Array(w * h).fill(-1);
    // a little deeper than on the flat board of the app, because the light adds white
    const paints = PAINTS[(level - 1) % 5].map((c) => { const k = new THREE.Color(c), hsl = { h: 0, s: 0, l: 0 }; k.getHSL(hsl); return k.setHSL(hsl.h, 1, hsl.l * 0.78); });
    const colour = (x: number, y: number) => {
      const t = clamp((x / w + 0.5) * 0.35 + (y / h + 0.5) * 0.65, 0, 0.9999) * (paints.length - 1), i = Math.floor(t);
      return new THREE.Color().lerpColors(paints[i], paints[i + 1], t - i);
    };
    this.rim = neon("#2f9dff", { power: 0.9, soft: 0.6, run: 0.12, sharp: 120 });
    this.plate();
    text.split(" ").forEach((code, i) => {
      let x = parseInt(code[0], 36), y = parseInt(code[1], 36);
      const cells: P2[] = [[x, y]];
      for (const c of code.slice(2)) cells.push([(x += DIRS[+c][0]), (y += DIRS[+c][1])]);
      cells.forEach(([p, q]) => (this.own[q * w + p] = i));
      this.arrows.push(this.build(cells, +code.at(-1)!, colour));
    });
    this.dots();
  }

  /** The arrow in front of arrow i, or null when its way out is free. */
  blocker(i: number) {
    const a = this.arrows[i], [dx, dy] = DIRS[a.d];
    let [x, y] = a.cells[a.cells.length - 1];
    for (let gap = 0; ; gap++) {
      x += dx; y += dy;
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null;
      const id = this.own[y * this.w + x];
      if (id >= 0) return { id, gap };
    }
  }
  free() { return this.arrows.map((a, i) => i).filter((i) => !this.arrows[i].gone && !this.blocker(i)); }
  take(i: number) {
    this.arrows[i].gone = true;
    this.arrows[i].cells.forEach(([x, y]) => (this.own[y * this.w + x] = -1));
  }
  /** One order in which everything gets out, as in the game. */
  order() {
    const list: number[] = [], keep = this.own.slice();
    for (let f = this.free(); f.length; f = this.free()) {
      const last = list.length ? this.tip(list[list.length - 1]) : [0, 9];
      f.sort((a, b) => { const p = this.tip(a), q = this.tip(b); return Math.hypot(q[0] - last[0], q[1] - last[1]) - Math.hypot(p[0] - last[0], p[1] - last[1]); });
      list.push(f[0]);
      this.take(f[0]);
    }
    this.own = keep;
    this.arrows.forEach((a) => (a.gone = false));
    return list;
  }
  tip(i: number): P2 { const a = this.arrows[i]; const p = this.along(a, a.s1); return [p[0], p[1]]; }
  dir(i: number): P2 { return DIRS[this.arrows[i].d]; }

  /** Which arrow lies at this place of the board (own units)? Near misses count: fingers are thick. */
  hit(x: number, z: number) {
    let best = -1, near = 0.85;
    const cx = Math.round(x + (this.w - 1) / 2), cy = Math.round(z + (this.h - 1) / 2);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const p = cx + dx, q = cy + dy;
      if (p < 0 || q < 0 || p >= this.w || q >= this.h || this.own[q * this.w + p] < 0) continue;
      const far = Math.hypot(p - (this.w - 1) / 2 - x, q - (this.h - 1) / 2 - z);
      if (far < near) { near = far; best = this.own[q * this.w + p]; }
    }
    return best;
  }

  move(i: number, off: number) {
    const a = this.arrows[i];
    if (a.off === off) return;
    a.off = off;
    a.mesh.visible = off < a.far;
    if (a.mesh.visible) this.pose(a);
    this.dirty = true;
  }
  glow(i: number, hot: number, warm: number) {
    const a = this.arrows[i];
    if (a.hot === hot && a.warm === warm) return;
    a.hot = hot; a.warm = warm;
    a.mesh.material.emissive.setRGB(0.12 * warm + 0.9 * hot, 0.12 * warm, 0.12 * warm + 0.05 * hot);
  }
  time(t: number) { this.rim.uniforms.uTime.value = t; }

  private along(a: Pick<Arrow, "pts" | "at">, s: number) {
    const { pts, at } = a;
    let lo = 0, hi = at.length - 1;
    s = clamp(s, 0, at[hi]);
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (at[m] <= s) lo = m; else hi = m; }
    const k = (s - at[lo]) / (at[hi] - at[lo] || 1);
    this.spot[0] = pts[lo][0] + (pts[hi][0] - pts[lo][0]) * k;
    this.spot[1] = pts[lo][1] + (pts[hi][1] - pts[lo][1]) * k;
    return this.spot;
  }

  private build(cells: P2[], d: number, colour: (x: number, y: number) => THREE.Color): Arrow {
    const { w, h } = this, c = cells.map(([x, y]) => [x - (w - 1) / 2, y - (h - 1) / 2] as P2), n = c.length - 1, B = 0.36, pts: P2[] = [], out = DIRS[d];
    const go = (p: P2, q: P2): P2 => [Math.sign(q[0] - p[0]), Math.sign(q[1] - p[1])];
    const add = (p: P2, u: P2, k: number, e?: P2, m = 0) => pts.push([p[0] + u[0] * k + (e ? e[0] * m : 0), p[1] + u[1] * k + (e ? e[1] * m : 0)]);
    add(c[0], go(c[0], c[1]), -1);
    for (let i = 1; i < n; i++) {
      const p = go(c[i - 1], c[i]), q = go(c[i], c[i + 1]);
      if (p[0] === q[0] && p[1] === q[1]) continue;
      for (let k = 0; k <= 6; k++) { const t = (k / 6) * (Math.PI / 2); add(c[i], p, -B + B * Math.sin(t), q, B - B * Math.cos(t)); }
    }
    const from = pts.length;
    pts.push(c[n]);
    const [hx, hy] = cells[n], edge = [hy, w - 1 - hx, h - 1 - hy, hx][d];
    add(c[n], out, edge + cells.length + 15);
    const at = [0];
    for (let i = 1; i < pts.length; i++) at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const s0 = 0.78, s1 = at[from], H = headOf(), rings = CAP + Math.ceil((s1 - s0) * PER), count = rings * SIDES + H.count;
    const g = new THREE.BufferGeometry(), col = new Float32Array(count * 3), index = H.index.map((i) => rings * SIDES + i);
    for (const k of ["position", "normal"]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage));
    const line = { pts, at };
    for (let i = 0; i < rings; i++) {
      const p = this.along(line, s0 + ((s1 - s0) * Math.max(0, i - CAP + 1)) / (rings - CAP)), k = colour(p[0], p[1]);
      for (let j = 0; j < SIDES; j++) k.toArray(col, (i * SIDES + j) * 3);
      if (i < rings - 1) for (let j = 0; j < SIDES; j++) { const a = i * SIDES + j, b = i * SIDES + ((j + 1) % SIDES); index.push(a, b, a + SIDES, b, b + SIDES, a + SIDES); }
    }
    const tip = colour(c[n][0], c[n][1]);
    for (let i = 0; i < H.count; i++) tip.toArray(col, (rings * SIDES + i) * 3);
    g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    g.setIndex(index);
    const mesh = new THREE.Mesh(g, paint({ roughness: 0.2, metalness: 0.15, envMapIntensity: 0.55 }, 0.16));
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    this.group.add(mesh);
    const a: Arrow = { cells, d, pts, at, s0, s1, edge, mesh, rings, off: 0, far: edge + cells.length + 9, gone: false, warm: 0, hot: 0 };
    this.pose(a);
    return a;
  }

  /** Puts every point of an arrow to its place along the path, `off` further than where it lies. */
  private pose(a: Arrow) {
    const pos = a.mesh.geometry.attributes.position.array as Float32Array, nor = a.mesh.geometry.attributes.normal.array as Float32Array;
    const s0 = a.s0 + a.off, s1 = a.s1 + a.off, lift = a.s1 + a.edge + 0.7;
    const rise = (s: number) => { const o = Math.max(0, s - lift); return 0.05 * o * o; };
    let v = 0, px = 0, py = 0, pz = 0, fx = 0, fy = 0, fz = 0, ex = 0, ez = 0, ux = 0, uy = 0, uz = 0;
    const frame = (s: number) => {
      let p = this.along(a, s + 0.04); fx = p[0]; fy = rise(s + 0.04); fz = p[1];
      p = this.along(a, s - 0.04); fx -= p[0]; fy -= rise(s - 0.04); fz -= p[1];
      const l = Math.hypot(fx, fy, fz) || 1; fx /= l; fy /= l; fz /= l;
      p = this.along(a, s); px = p[0]; py = UP + rise(s); pz = p[1];
      const e = Math.hypot(fx, fz) || 1; ex = fz / e; ez = -fx / e; // up × forward
      ux = fy * ez; uy = fz * ex - fx * ez; uz = -fy * ex;
    };
    const put = (x: number, y: number, f: number, nx: number, ny: number, nf: number) => {
      pos[v] = px + ex * x + ux * y + fx * f; pos[v + 1] = py + uy * y + fy * f; pos[v + 2] = pz + ez * x + uz * y + fz * f;
      nor[v] = ex * nx + ux * ny + fx * nf; nor[v + 1] = uy * ny + fy * nf; nor[v + 2] = ez * nx + uz * ny + fz * nf;
      v += 3;
    };
    for (let i = 0; i < a.rings; i++) {
      const cap = i < CAP, q = cap ? (i / (CAP - 1)) * (Math.PI / 2) : Math.PI / 2, k = Math.max(0.03, Math.sin(q)), back = Math.cos(q);
      frame(cap ? s0 + HW * (1 - back) : s0 + HW + ((s1 - s0 - HW) * (i - CAP + 1)) / (a.rings - CAP));
      for (const [x, y, nx, ny] of ring) put(x * k, y * k, 0, nx * k, ny * k, -back);
    }
    frame(s1);
    const H = headOf();
    for (let i = 0; i < H.count; i++) put(-H.v[i * 3], H.v[i * 3 + 2], H.v[i * 3 + 1], -H.n[i * 3], H.n[i * 3 + 2], H.n[i * 3 + 1]);
    a.mesh.geometry.attributes.position.needsUpdate = a.mesh.geometry.attributes.normal.needsUpdate = true;
  }

  /** The board itself has the shape of the picture, like in the app. */
  private plate() {
    const { w, h } = this, [, , , text] = LEVELS[this.level], full = new Set<number>(), key = (x: number, y: number) => (y + 1) * (w + 2) + x + 1;
    text.split(" ").forEach((code) => {
      let x = parseInt(code[0], 36), y = parseInt(code[1], 36);
      full.add(key(x, y));
      for (const c of code.slice(2)) full.add(key((x += DIRS[+c][0]), (y += DIRS[+c][1])));
    });
    const away = new Set<number>(), todo: P2[] = [[-1, -1]];
    while (todo.length) {
      const [x, y] = todo.pop()!;
      if (x < -1 || y < -1 || x > w || y > h || away.has(key(x, y)) || full.has(key(x, y))) continue;
      away.add(key(x, y));
      DIRS.forEach(([a, b]) => todo.push([x + a, y + b]));
    }
    const on = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && !away.has(key(x, y));
    const edges = new Map<string, number[]>();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (on(x, y))
      ([[0, -1, x, y, 1], [1, 0, x + 1, y, 2], [0, 1, x + 1, y + 1, 3], [-1, 0, x, y + 1, 0]] as const).forEach(([a, b, p, q, d]) => {
        if (!on(x + a, y + b)) { const k = p + "," + q; edges.set(k, [...(edges.get(k) ?? []), d]); }
      });
    const loops: [number, number, number, number][][] = [];
    while (edges.size) {
      let [x, y] = edges.keys().next().value!.split(",").map(Number), was = -1;
      const v: [number, number, number, number][] = [];
      for (;;) {
        const k = x + "," + y, list = edges.get(k);
        if (!list) break;
        const d = was < 0 ? list[0] : list.includes((was + 1) % 4) ? (was + 1) % 4 : list[0];
        list.splice(list.indexOf(d), 1);
        if (!list.length) edges.delete(k);
        if (d !== was) v.push([x, y, was, d]);
        was = d; x += DIRS[d][0]; y += DIRS[d][1];
      }
      if (v[0][3] === was) v.shift(); else v[0][2] = was;
      loops.push(v);
    }
    const outline = (m: number) => loops.map((v) => {
      const corner = v.map(([p, q, a, b]) => [p - w / 2 + m * (DIRS[a][1] + DIRS[b][1]), q - h / 2 - m * (DIRS[a][0] + DIRS[b][0])] as P2), out: P2[] = [];
      corner.forEach((p, i) => {
        const a = corner[(i + corner.length - 1) % corner.length], b = corner[(i + 1) % corner.length], la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), r = Math.min(0.62, la / 2, lb / 2);
        const s = [p[0] + ((a[0] - p[0]) / la) * r, p[1] + ((a[1] - p[1]) / la) * r], e = [p[0] + ((b[0] - p[0]) / lb) * r, p[1] + ((b[1] - p[1]) / lb) * r];
        for (let k = 0; k <= 5; k++) { const t = k / 5, u = 1 - t; out.push([u * u * s[0] + 2 * u * t * p[0] + t * t * e[0], u * u * s[1] + 2 * u * t * p[1] + t * t * e[1]]); }
      });
      return out;
    });
    const layer = (m: number, depth: number, bevel: number, top: number, material: THREE.Material) => {
      const g = new THREE.ExtrudeGeometry(outline(m).map((l) => new THREE.Shape(l.map(([x, y]) => new THREE.Vector2(x, -y)))), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4 });
      g.rotateX(-Math.PI / 2);
      g.translate(0, top - depth - bevel, 0);
      const mesh = new THREE.Mesh(g, material);
      mesh.receiveShadow = true;
      this.group.add(mesh);
    };
    layer(0.36, 0.55, 0.14, -0.02, new THREE.MeshStandardMaterial({ color: "#1546d6", roughness: 0.3, metalness: 0.3, envMapIntensity: 0.6 }));
    layer(0.2, 0.05, 0.03, 0.01, new THREE.MeshLambertMaterial({ color: "#061a55", envMap: null, emissive: "#030b2b" }));
    for (const l of outline(0.4)) {
      const line = new THREE.Mesh(band(l, true, 0.2), this.rim);
      line.rotation.x = Math.PI / 2;
      line.position.y = 0.02;
      this.group.add(line);
    }
  }

  private dots() {
    const cells = this.arrows.flatMap((a) => a.cells), g = new THREE.CircleGeometry(0.075, 14);
    g.rotateX(-Math.PI / 2);
    const marks = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: "#2a62d8" }), cells.length), m = new THREE.Matrix4();
    cells.forEach(([x, y], i) => marks.setMatrixAt(i, m.makeTranslation(x - (this.w - 1) / 2, 0.02, y - (this.h - 1) / 2)));
    marks.frustumCulled = false;
    this.group.add(marks);
  }

  dispose() {
    this.group.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
    this.group.removeFromParent();
  }
}
