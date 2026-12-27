import { clamp, copy, cross, dot, lerp, mix, norm, set, smooth, smoother, v, type V } from "./math";
import { LONG } from "./guide";
import { landAt } from "./pace";
import { REST } from "./letter";
import { COLS, PITCH } from "./wall";

/*
 * The whole journey as a function of one number T: where the camera is and where the arrow is.
 * Section i of the page is T = i … i + HOLD while it is on the screen, and i + HOLD … i + 1 while the
 * next one comes up. Because nothing here depends on the past, scrolling back runs the film backwards,
 * and the ribbon behind the arrow is simply the same function a moment earlier.
 */
export const HOLD = 0.7;
export const BOARD = v(0, -22, 0);
/** How deep down the later stops lie: the page goes down, and so does the camera. */
export const LANDS_Y = -50;
const SHOP_Y = -72, HOME_Y = -93;

/** Things of the window and of the moment that the flight depends on. */
export const view = {
  tanX: 0.5, tanY: 0.315, wide: true,
  /** Pointer and breathing: the letter leans with them. */
  leanX: 0, leanY: 0,
  /** Slide-in of the arrow when the page opens, in lengths. */
  intro: 0,
  /** Where the arrow taps the board in the story: place, how hard it presses, and what comes next. */
  tap: (() => undefined) as (p: number, out: V) => number | void,
};

export type Cam = { pos: V; tar: V; sx: number; sy: number; r: V; u: V; f: V };
export const cam = (): Cam => ({ pos: v(), tar: v(), sx: 0, sy: 0, r: v(), u: v(), f: v() });
export type Pose = { pos: V; dir: V; top: V; size: number };
export const pose = (): Pose => ({ pos: v(), dir: v(1), top: v(0, 0, 1), size: 1 });

/* the lands */
export const landGap = () => (view.wide ? 18 : 30);
export const focus = () => (view.wide ? 11.7 : 4.7 / (1.5 * view.tanX));
export const side = (i: number) => (i % 2 ? -1 : 1);
export const landPlace = (i: number) => ({ x: side(i) * (view.wide ? 2.95 : 0.22), y: LANDS_Y, z: -i * landGap(), turn: -side(i) * (view.wide ? 0.34 : 0.14) });
/* the wall */
export const radius = () => (view.wide ? 18.5 : 22);
export const wallAt = () => -9 * landGap() - (view.wide ? 34 : 44);
export const colAt = (p: number) => lerp(-0.4, COLS - 0.6, clamp(p));
export const rowAt = (p: number) => 2 + 1.55 * Math.sin(colAt(p) * 0.62 + 0.5);
const yaw = (c: number) => ((c - (COLS - 1) / 2) * PITCH) / radius();

export const letterAt = (T: number) => (T < 3 ? 0 : HOME_Y);
const letterZ = (T: number) => (T < 3 ? 0 : wallAt());
const TILT = { x: -0.32, y: 0.3 };
export const tilt = (T: number) => {
  const p = clamp(T / HOLD);
  return T < 3 ? { x: TILT.x + view.leanX + p * 0.25, y: TILT.y + view.leanY - smooth(0, 1, p) * 0.75 } : { x: TILT.x + view.leanX, y: TILT.y + view.leanY + (1 - smooth(5.75, 6.25, T)) * 1.4 };
};

function camStage(i: number, p: number, o: Cam) {
  const { wide, tanX } = view, z = wallAt();
  if (i === 0) {
    const D = Math.max(12.4, 3.05 / tanX);
    set(o.pos, 0, p * 0.8, D - p * 0.8); set(o.tar, 0, 0, 0);
    o.sx = wide ? 0.42 : 0; o.sy = wide ? 0.02 : 0.07;
  } else if (i === 1 || i === 2) {
    const D = Math.max(14.5, 3.95 / tanX), k = i === 1 ? smooth(0.02, 0.42, p) : 1, el = lerp(1.5, 0.93, k), az = i === 1 ? Math.sin(k * Math.PI) * -0.16 + k * -0.1 : -0.1 * (1 - smooth(0, 0.3, p));
    set(o.pos, BOARD.x + D * Math.sin(az) * Math.cos(el), BOARD.y + D * Math.sin(el), BOARD.z + D * Math.cos(az) * Math.cos(el)); copy(o.tar, BOARD);
    o.sx = wide ? 0.36 : 0; o.sy = wide ? -0.03 : i === 1 ? -0.1 : 0.02;
  } else if (i === 3) {
    const u = landAt(p), s = Math.cos(Math.PI * u), zc = -u * landGap() + focus();
    set(o.pos, wide ? -s * 0.7 : -s * 0.1, LANDS_Y + 0.25, zc); set(o.tar, wide ? -s * 0.56 : s * 0.12, LANDS_Y, zc - 10);
    o.sx = 0; o.sy = wide ? -0.05 : 0.22;
  } else if (i === 4) {
    const a = yaw(colAt(p));
    set(o.pos, 0, LANDS_Y + 0.4, z); set(o.tar, Math.sin(a) * 10, LANDS_Y, z - Math.cos(a) * 10);
    o.sx = 0; o.sy = wide ? -0.11 : -0.06;
  } else if (i === 5) {
    set(o.pos, 0, SHOP_Y, z + (wide ? 9.5 : Math.max(10, 2.3 / tanX))); set(o.tar, 0, SHOP_Y, z);
    o.sx = wide ? 0.4 : 0; o.sy = wide ? 0.06 : 0.42;
  } else {
    set(o.pos, 0, HOME_Y + 0.2, z + Math.max(wide ? 16 : 13.5, 2.95 / tanX)); set(o.tar, 0, HOME_Y, z);
    o.sx = 0; o.sy = wide ? 0.27 : 0.3;
  }
}

const UP = v(0, 1, 0), ca = cam(), cb = cam();
function basis(o: Cam) {
  norm(set(o.f, o.tar.x - o.pos.x, o.tar.y - o.pos.y, o.tar.z - o.pos.z));
  norm(cross(o.r, o.f, UP));
  cross(o.u, o.r, o.f);
}
export function camAt(T: number, o: Cam) {
  const i = Math.min(6, Math.floor(T)), f = T - i;
  if (f <= HOLD || i === 6) camStage(i, clamp(f / HOLD), o);
  else {
    const k = smoother((f - HOLD) / (1 - HOLD));
    camStage(i, 1, ca); camStage(i + 1, 0, cb);
    mix(o.pos, ca.pos, cb.pos, k); mix(o.tar, ca.tar, cb.tar, k);
    o.sx = lerp(ca.sx, cb.sx, k); o.sy = lerp(ca.sy, cb.sy, k);
  }
  basis(o);
}

/** World place → seen from the camera (x right, y up, z towards us). */
const q = v();
function toLocal(o: V, w: V, c: Cam) { set(q, w.x - c.pos.x, w.y - c.pos.y, w.z - c.pos.z); return set(o, dot(q, c.r), dot(q, c.u), -dot(q, c.f)); }
function turnLocal(o: V, w: V, c: Cam) { copy(q, w); return set(o, dot(q, c.r), dot(q, c.u), -dot(q, c.f)); }
export function toWorld(o: V, l: V, c: Cam) { const { x, y, z } = l; return set(o, c.pos.x + c.r.x * x + c.u.x * y - c.f.x * z, c.pos.y + c.r.y * x + c.u.y * y - c.f.y * z, c.pos.z + c.r.z * x + c.u.z * y - c.f.z * z); }
export function turnWorld(o: V, l: V, c: Cam) { const { x, y, z } = l; return set(o, c.r.x * x + c.u.x * y - c.f.x * z, c.r.y * x + c.u.y * y - c.f.y * z, c.r.z * x + c.u.z * y - c.f.z * z); }
/** A place on the screen (-1 … 1 both ways) at this distance. */
const onScreen = (o: V, x: number, y: number, d: number, c: Cam) => set(o, (x - c.sx) * d * view.tanX, (y - c.sy) * d * view.tanY, -d);

const w1 = v(), w2 = v();
/** The arrow lying in the letter, as in the icon; slide: how far it has moved out. */
function inLetter(T: number, slide: number, c: Cam, o: Pose) {
  const t = tilt(T), cx = Math.cos(t.x), sx = Math.sin(t.x), cy = Math.cos(t.y), sy = Math.sin(t.y);
  const turn = (a: V, x: number, y: number, z: number) => { const X = x * cy + z * sy, Z = z * cy - x * sy; return set(a, X, y * cx - Z * sx, y * sx + Z * cx); };
  const hx = Math.cos(REST.angle), hy = Math.sin(REST.angle), z = REST.z + slide * slide * 0.16;
  turn(w1, REST.x + hx * slide, REST.y + hy * slide, z); w1.y += letterAt(T); w1.z += letterZ(T); toLocal(o.pos, w1, c);
  turn(w1, hx, hy, slide * 0.12); turnLocal(o.dir, norm(w1), c);
  turn(w1, 0, 0, 1); turnLocal(o.top, w1, c);
  o.size = 1;
}

function guideStage(i: number, p: number, T: number, c: Cam, o: Pose) {
  const { wide } = view;
  set(o.top, 0, 0.35, 0.94);
  if (i === 0) inLetter(T, smooth(0.12, 1, p) * (wide ? 2.5 : 2.1) - view.intro, c, o);
  else if (i === 1) {
    const press = view.tap(p, w1) || 0, flat = 1 - smooth(0.02, 0.4, p);
    norm(set(w2, lerp(-0.42, -0.5, flat), lerp(-0.86, -0.35, flat), lerp(0.1, 0.75, flat)));
    o.size = 0.62;
    const gap = (LONG / 2) * o.size + 0.75 - press * 0.62;
    set(w1, w1.x - w2.x * gap, w1.y - w2.y * gap, w1.z - w2.z * gap);
    toLocal(o.pos, w1, c); turnLocal(o.dir, w2, c);
  } else if (i === 2) {
    const d = wide ? 11 : Math.max(11, 2.6 / view.tanX);
    onScreen(o.pos, wide ? -0.09 : 0.66, wide ? 0.5 : 0.6, d, c); norm(set(o.dir, wide ? 0.72 : -0.5, -0.62, -0.42)); o.size = wide ? 0.55 : 0.5;
  } else if (i === 3) {
    const u = landAt(p), d = wide ? 7.2 : focus() * 0.72, a = Math.PI * u, X = wide ? 0.3 : 0.4, Y = wide ? 0.2 : 0.16;
    onScreen(o.pos, X * Math.cos(a + 0.5), (wide ? -0.34 : 0.0) + Y * Math.sin(2 * a + 0.4) * 0.6, d, c);
    norm(set(o.dir, -X * Math.sin(a + 0.5) * 3.4, Y * Math.cos(2 * a + 0.4) * 1.3, -0.5)); o.size = wide ? 0.56 : 0.72;
    norm(set(o.top, -o.dir.x * 0.25, 0.5, 0.86));
  } else if (i === 4) {
    const R = radius() - 3.4, y = (2 - rowAt(p)) * PITCH;
    set(o.pos, 0, y * (R / radius()), -R); norm(set(o.dir, 1, -Math.cos(colAt(p) * 0.62 + 0.5) * 0.9, 0)); set(o.top, 0, 0.25, 0.97); o.size = wide ? 0.62 : 0.8;
  } else if (i === 5) {
    onScreen(o.pos, wide ? 0.4 : 0, wide ? 0.06 : 0.42, wide ? 9.5 : Math.max(10, 2.3 / view.tanX), c); set(o.dir, 0.93, 0.32, 0.17); norm(o.dir); o.size = 1.15;
  } else inLetter(T, -(wide ? 5.6 : 4.4) * (1 - smooth(0, 0.42, p)) ** 2, c, o);
}

const pa = pose(), pb = pose(), ba = v(), bb = v();
/** Bends a place of the window (-1 … 1) softly back inside. */
const inside = (n: number, edge: number) => { const a = Math.abs(n), free = edge - 0.24; return a <= free ? n : Math.sign(n) * (free + 0.24 * Math.tanh((a - free) / 0.24)); };
/** Where the arrow is at T, seen from the camera. */
export function guideAt(T: number, c: Cam, o: Pose) {
  const i = Math.min(6, Math.floor(T)), f = T - i;
  if (f <= HOLD || i === 6) return guideStage(i, clamp(f / HOLD), T, c, o);
  // Between two sections it leaves the way it points and arrives the way it will point: one smooth curve.
  const k = (f - HOLD) / (1 - HOLD), t = lerp(k, k * k * (3 - 2 * k), 0.55), s = 1 - t;
  guideStage(i, 1, i + HOLD, at(i + HOLD, ca2), pa); guideStage(i + 1, 0, i + 1, at(i + 1, cb2), pb);
  const l = Math.hypot(pb.pos.x - pa.pos.x, pb.pos.y - pa.pos.y, pb.pos.z - pa.pos.z), reach = Math.max(2.2, l * (i === 5 ? 0.34 : i === 0 ? 0.36 : 0.5));
  set(ba, pa.pos.x + pa.dir.x * reach, pa.pos.y + pa.dir.y * reach, pa.pos.z + pa.dir.z * reach);
  set(bb, pb.pos.x - pb.dir.x * reach, pb.pos.y - pb.dir.y * reach, pb.pos.z - pb.dir.z * reach);
  const a0 = s * s * s, a1 = 3 * s * s * t, a2 = 3 * s * t * t, a3 = t * t * t, d0 = 3 * s * s, d1 = 6 * s * t, d2 = 3 * t * t;
  for (const n of ["x", "y", "z"] as const) {
    o.pos[n] = pa.pos[n] * a0 + ba[n] * a1 + bb[n] * a2 + pb.pos[n] * a3;
    o.dir[n] = (ba[n] - pa.pos[n]) * d0 + (bb[n] - ba[n]) * d1 + (pb.pos[n] - bb[n]) * d2;
  }
  norm(o.dir);
  // It leads, so it has to stay in sight on the way.
  const near = smooth(0, 0.18, k) * (1 - smooth(0.82, 1, k)), d = Math.max(1, -o.pos.z), x = o.pos.x / d / view.tanX + c.sx, y = o.pos.y / d / view.tanY + c.sy;
  o.pos.x += (inside(x, view.wide ? 0.8 : 0.66) - x) * near * d * view.tanX;
  o.pos.y += (inside(y, 0.66) - y) * near * d * view.tanY;
  mix(o.top, pa.top, pb.top, t);
  o.size = lerp(pa.size, pb.size, t);
}
/* The poses at the two ends of a flight ask for the camera there, not for the one of now. */
const ca2 = cam(), cb2 = cam();
const at = (T: number, c: Cam) => { camAt(T, c); return c; };
