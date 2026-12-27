import * as THREE from "three";
import { band, halo, neon, paint, rounded, shapeOf, solid, type P2 } from "./parts";

/* The A of the app icon. All numbers come from the icon (mini-app-1/game/icon.js), three times as large. */
const K = 3, nl = Math.hypot(1, 0.45), W = 0.142, TOP = 0.5, SLOPE = 0.45, FOOT = -0.62;
const outer = (TOP - FOOT) * SLOPE + W * nl, inner = (TOP - FOOT) * SLOPE - W * nl, peak = TOP + (W * nl) / SLOPE, notch = TOP - (W * nl) / SLOPE;
const corners: [number, number, number][] = [
  [0, peak - 0.03, 0.16], [outer, FOOT, 0.075], [inner, FOOT, 0.06], [0, notch, 0.09], [-inner, FOOT, 0.06], [-outer, FOOT, 0.075],
];
const EDGE = rounded(corners.map(([x, y, r]) => [x * K, y * K, r * K] as [number, number, number]), 0.1, 9);

/** Where the arrow of the icon lies: its middle and its direction, seen from the letter. */
export const REST = { x: 0.045 * K, y: -0.227 * K, z: 0.27 * K, angle: Math.atan2(0.26, 0.82), size: 1 };

export function makeLetter() {
  const group = new THREE.Group(), low = new THREE.Color("#1532f0"), mid = new THREE.Color("#0c7dff"), high = new THREE.Color("#2be0ff"), violet = new THREE.Color("#2a1fb4");
  const geo = solid(shapeOf(EDGE), 0.13 * K, 0.034 * K, (_, y, face, c) => {
    const t = (y / K - FOOT) / (peak - FOOT);
    if (t < 0.5) c.lerpColors(low, mid, t * 2); else c.lerpColors(mid, high, t * 2 - 1);
    if (!face) c.lerp(violet, 0.35).multiplyScalar(0.62);
  });
  const body = new THREE.Mesh(geo, paint({ roughness: 0.2, metalness: 0.15, envMapIntensity: 0.75 }, 0.55));
  const edge = new THREE.Mesh(band(EDGE, true, 0.17, 0.13 * K + 0.006), neon("#39b6ff", { power: 0.95, soft: 0.5, run: 0.09, sharp: 130 }));
  const back = halo(EDGE.map(([x, y]) => [x, y] as P2), 9.5, 9.5, 1.5, "#1a6bff", 320);
  back.position.z = -0.6;
  back.renderOrder = -5;

  // the crescents of light around the icon
  const arc = (r: number, from: number, to: number, wide: number, color: string, lean: number, power: number) => {
    const pts: P2[] = Array.from({ length: 90 }, (_, i) => {
      const a = ((from + ((to - from) * i) / 89) * Math.PI) / 180;
      return [Math.cos(a) * r * K, Math.sin(a) * r * K];
    });
    const m = new THREE.Mesh(band(pts, false, (t) => wide * Math.sin(Math.PI * Math.min(1, t ** lean)) ** 1.2 + 0.002), neon(color, { power: power * 1.15, soft: 0.6, core: color === "#ff9d1f" ? 0.22 : 0.4, sharp: 60 }));
    m.renderOrder = -4;
    return m;
  };
  const blue = new THREE.Group(), gold = new THREE.Group();
  blue.add(arc(0.95, 145, 270, 0.15, "#38a8ff", 1.2, 1), arc(0.86, 172, 240, 0.07, "#2b8dff", 1, 0.7));
  gold.add(arc(0.95, -30, 86, 0.16, "#ff9d1f", 0.8, 1), arc(0.86, -14, 46, 0.07, "#ff9d1f", 1, 0.7));
  const lit = [body, edge];
  group.add(back, blue, gold, ...lit);
  const lines = [...blue.children, ...gold.children].map((m) => ((m as THREE.Mesh).material as THREE.ShaderMaterial).uniforms);

  return {
    group,
    update(time: number, show: number, glow: number) {
      (edge.material as THREE.ShaderMaterial).uniforms.uTime.value = time;
      (edge.material as THREE.ShaderMaterial).uniforms.uPower.value = 0.95 * glow;
      (back.material as THREE.ShaderMaterial).uniforms.uPower.value = (0.85 + 0.07 * Math.sin(time * 1.3)) * glow;
      blue.rotation.z = time * 0.09;
      gold.rotation.z = time * 0.13;
      blue.rotation.x = Math.sin(time * 0.3) * 0.18;
      gold.rotation.y = Math.sin(time * 0.24) * 0.2;
      for (const u of lines) u.uShow.value = show;
    },
  };
}
