import * as THREE from "three";
import { band, halo, LIGHT, neon, paint, rounded, screenColor, shapeOf, solid, type P2 } from "./parts";
import { SKINS } from "../skins";
import type { Skin } from "../store";

/* The golden arrow that leads through the page, and the ribbon of light behind it. */

/** Length of the arrow, tail to tip. Its middle is at zero and it points along +x. */
export const LONG = 3.35;
const HALF = 0.26, HEAD = 0.93, WIDE = 0.68, DEEP = 0.27, BEVEL = 0.085;
export const TRAIL = 44;

function outline(kind: string): P2[] {
  const back = -LONG / 2, tip = LONG / 2, neck = tip - HEAD;
  if (kind === "dart") return rounded([[back, HALF], [neck + 0.12, HALF], [neck - 0.32, WIDE + 0.06], [tip, 0, 0.09], [neck - 0.32, -WIDE - 0.06], [neck + 0.12, -HALF], [back, -HALF]], 0.1);
  if (kind === "heart" || kind === "star") {
    const head: P2[] = [];
    if (kind === "heart")
      for (let i = 0; i <= 64; i++) {
        const a = Math.PI * 2 * (i / 64); // from the notch round to the notch, tip in front
        head.push([neck + 0.46 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.047, 16 * Math.sin(a) ** 3 * 0.053]);
      }
    else
      for (let i = 1; i < 10; i++) {
        const a = Math.PI - (Math.PI * i) / 5, r = i % 2 ? 0.86 : 0.42;
        head.push([neck + 0.34 + Math.cos(a) * r * 1.08, Math.sin(a) * r]);
      }
    const out = head.filter(([x, y]) => !(Math.abs(y) < HALF + 0.02 && x < neck + 0.3));
    const all: P2[] = [[back, HALF], [out[0][0] + 0.02, HALF], ...out, [out[0][0] + 0.02, -HALF], [back, -HALF]];
    return kind === "star" ? rounded(all, 0.08) : [...rounded([[back, -HALF, 0.1], [back, HALF, 0.1], [out[0][0], HALF, 0], [out[0][0], -HALF, 0]] as [number, number, number][], 0).slice(0, 17), ...out];
  }
  return rounded([[back, HALF], [neck, HALF, 0.05], [neck, WIDE, 0.11], [tip, 0, 0.13], [neck, -WIDE, 0.11], [neck, -HALF, 0.05], [back, -HALF]], 0.11);
}

export function makeGuide() {
  const group = new THREE.Group(), material = paint({ side: THREE.FrontSide }, 0.5);
  const body = new THREE.Mesh(new THREE.BufferGeometry(), material);
  const lines = [new THREE.Mesh(new THREE.BufferGeometry(), neon("#ffb63d", { power: 0.75, soft: 0.45, sharp: 120 })), new THREE.Mesh(new THREE.BufferGeometry(), neon("#ffb63d", { power: 0.6, soft: 0.3, sharp: 120 }))];
  const light = halo(outline("classic"), 6.4, 4.4, 0.8, "#ffffff", 192);
  light.renderOrder = -3;
  group.add(light, body, ...lines);

  // the ribbon
  const pos = new Float32Array(TRAIL * 6), at = new Float32Array(TRAIL * 2), side = new Float32Array(TRAIL * 2), index: number[] = [];
  for (let i = 0; i < TRAIL; i++) {
    at.fill(i / (TRAIL - 1), i * 2, i * 2 + 2);
    side.set([-1, 1], i * 2);
    if (i < TRAIL - 1) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const ribbon = new THREE.BufferGeometry(), points = new THREE.BufferAttribute(pos, 3);
  points.setUsage(THREE.DynamicDrawUsage);
  ribbon.setAttribute("position", points);
  ribbon.setAttribute("at", new THREE.BufferAttribute(at, 1));
  ribbon.setAttribute("side", new THREE.BufferAttribute(side, 1));
  ribbon.setIndex(index);
  const trail = new THREE.Mesh(
    ribbon,
    new THREE.ShaderMaterial({
      ...LIGHT,
      side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 }, uPower: { value: 1 }, uHot: { value: screenColor("#ffe08a") }, uCold: { value: screenColor("#ff8a1f") } },
      vertexShader: "attribute float at, side; varying float vAt, vSide; void main(){ vAt = at; vSide = side; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",
      fragmentShader: `uniform float uTime, uPower; uniform vec3 uHot, uCold; varying float vAt, vSide;
        void main(){
          float e = abs(vSide), fade = pow(1. - vAt, 1.6) * smoothstep(0., .08, vAt);
          float threads = exp(-e * e * 60.) + .5 * exp(-pow((e - .62) * 9., 2.));
          float run = .72 + .28 * sin(vAt * 46. + uTime * 7.);
          gl_FragColor = vec4(mix(uHot, uCold, smoothstep(0., .55, vAt)) * (threads * run + .26 * (1. - e)) * fade * uPower, 0.);
        }`,
    }),
  );
  trail.frustumCulled = false;
  trail.renderOrder = 3;

  const cache = new Map<string, { body: THREE.BufferGeometry; lines: THREE.BufferGeometry[]; colour: string }>();
  let shape = "";
  function wear(skin: Skin) {
    const colours = SKINS.colour.find((c) => c.id === skin.colour)!.c, finish = SKINS.finish.find((f) => f.id === skin.finish)!, key = skin.shape + skin.colour;
    let made = cache.get(key);
    if (!made) {
      const edge = outline(skin.shape), stops = colours.map((c) => new THREE.Color(c));
      made = {
        colour: colours[Math.floor(colours.length / 2)],
        body: solid(shapeOf(edge), DEEP, BEVEL, (x, _y, face, c) => {
          const t = Math.min(0.9999, Math.max(0, x / LONG + 0.5)) * (stops.length - 1), i = Math.floor(t);
          c.lerpColors(stops[i], stops[i + 1], t - i);
          if (!face) c.multiplyScalar(0.62);
        }),
        lines: [1, -1].map((s) => band(edge, true, 0.13, s * (DEEP + 0.006))),
      };
      cache.set(key, made);
    }
    shape = skin.shape;
    body.geometry = made.body;
    lines.forEach((l, i) => (l.geometry = made.lines[i]));
    const glow = screenColor(made.colour);
    lines.forEach((l) => l.material.uniforms.uColor.value.copy(glow));
    (light.material as THREE.ShaderMaterial).uniforms.uTint.value.copy(glow);
    trail.material.uniforms.uHot.value.copy(glow).lerp(new THREE.Color(1, 1, 1), 0.45);
    trail.material.uniforms.uCold.value.copy(glow);
    material.roughness = finish.rough;
    material.metalness = finish.metal;
    material.envMapIntensity = finish.env;
    material.userData.self.value = finish.self;
    const see = finish.see ?? 1;
    if (material.transparent !== see < 1) {
      material.transparent = see < 1;
      material.needsUpdate = true;
    }
    material.opacity = see;
    lines.forEach((l) => (l.material.uniforms.uPower.value = finish.line));
  }

  return { group, trail, points, wear, light: (light.material as THREE.ShaderMaterial).uniforms.uPower, time: trail.material.uniforms.uTime, power: trail.material.uniforms.uPower, shape: () => shape };
}
