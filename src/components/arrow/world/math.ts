export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 before a, 1 after b, soft in between. */
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
export const outBack = (t: number) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;
export const outExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
/** Share of the way to go in this frame, the same on 60 and 120 Hz. */
export const chase = (speed: number, dt: number) => 1 - Math.exp(-speed * dt);

/** A plain, reusable vector: the flight path is worked out some fifty times a frame, so nothing here makes garbage. */
export type V = { x: number; y: number; z: number };
export const v = (x = 0, y = 0, z = 0): V => ({ x, y, z });
export const set = (o: V, x: number, y: number, z: number) => {
  o.x = x;
  o.y = y;
  o.z = z;
  return o;
};
export const copy = (o: V, a: V) => set(o, a.x, a.y, a.z);
export const mix = (o: V, a: V, b: V, k: number) => set(o, lerp(a.x, b.x, k), lerp(a.y, b.y, k), lerp(a.z, b.z, k));
export const dot = (a: V, b: V) => a.x * b.x + a.y * b.y + a.z * b.z;
export const cross = (o: V, a: V, b: V) => set(o, a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
export const norm = (o: V) => {
  const l = Math.hypot(o.x, o.y, o.z) || 1;
  return set(o, o.x / l, o.y / l, o.z / l);
};
