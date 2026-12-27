import * as THREE from "three";
import { mergeVertices, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type P2 = [number, number];

/** A colour as it should arrive on the screen, for our own shaders. */
export const screenColor = (hex: string) => new THREE.Color(hex).convertLinearToSRGB();

/** Light that only adds: over the page's own text it lights the letters up instead of covering them. */
export const LIGHT = {
  blending: THREE.CustomBlending,
  blendEquation: THREE.AddEquation,
  blendSrc: THREE.OneFactor,
  blendDst: THREE.OneFactor,
  blendSrcAlpha: THREE.ZeroFactor,
  blendDstAlpha: THREE.OneFactor,
  transparent: true,
  depthWrite: false,
} as const;

/** Soft boxes around the scene that show up as reflections on everything glossy. */
export function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x1b2747);
  const boxes: [number, number, number, number, number, number, number][] = [
    // x, y, z, width, height, brightness, colour
    [-7, 7, 5, 4, 9, 9, 0xffffff],
    [9, 4, 2, 2.5, 8, 4, 0xbfe4ff],
    [0, 10, -6, 14, 2, 4, 0xffffff],
    [4, -7, 6, 9, 2, 1.6, 0xffb35a],
    [-9, -4, -4, 5, 6, 1.4, 0x3a7bff],
  ];
  for (const [x, y, z, w, h, k, c] of boxes) {
    const box = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    box.position.set(x, y, z);
    box.lookAt(0, 0, 0);
    room.add(box);
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  const map = pmrem.fromScene(room, 0.025).texture;
  pmrem.dispose();
  return map;
}

/** Corners of a polygon made round. Each corner may bring its own radius. */
export function rounded(points: (P2 | [number, number, number])[], radius: number, steps = 7): P2[] {
  const out: P2[] = [];
  points.forEach((p, i) => {
    const a = points[(i + points.length - 1) % points.length], b = points[(i + 1) % points.length];
    const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const r = Math.min(p[2] ?? radius, la / 2.1, lb / 2.1);
    if (r <= 0) return void out.push([p[0], p[1]]);
    const s = [p[0] + ((a[0] - p[0]) / la) * r, p[1] + ((a[1] - p[1]) / la) * r], e = [p[0] + ((b[0] - p[0]) / lb) * r, p[1] + ((b[1] - p[1]) / lb) * r];
    for (let k = 0; k <= steps; k++) {
      const t = k / steps, u = 1 - t;
      out.push([u * u * s[0] + 2 * u * t * p[0] + t * t * e[0], u * u * s[1] + 2 * u * t * p[1] + t * t * e[1]]);
    }
  });
  return out;
}

export const shapeOf = (points: P2[]) => new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));

/** An outline with thickness: flat faces, soft bevel, and a colour for every point from `tint(x, y, face)`. */
export function solid(shape: THREE.Shape, half: number, bevel: number, tint: (x: number, y: number, face: boolean, c: THREE.Color) => void, bevelSteps = 4) {
  const raw = new THREE.ExtrudeGeometry(shape, { depth: 2 * (half - bevel), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: bevelSteps, curveSegments: 8 });
  raw.translate(0, 0, bevel - half);
  const lids = raw.groups[0];
  const geo = toCreasedNormals(raw, 0.75);
  const pos = geo.attributes.position, nor = geo.attributes.normal, col = new Float32Array(pos.count * 3), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const lid = i >= lids.start && i < lids.start + lids.count;
    if (lid) nor.setXYZ(i, 0, 0, Math.sign(pos.getZ(i)));
    tint(pos.getX(i), pos.getY(i), lid, c);
    c.toArray(col, i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  geo.deleteAttribute("uv");
  geo.clearGroups();
  return mergeVertices(geo, 1e-5);
}

/** Glossy paint that also shines a little by itself, so that colours stay rich in the dark. */
export function paint(options: THREE.MeshStandardMaterialParameters, self: number) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.24, metalness: 0.1, envMapIntensity: 1, ...options });
  const uniform = { value: self };
  m.userData.self = uniform;
  m.onBeforeCompile = (s) => {
    s.uniforms.uSelf = uniform;
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uSelf;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * uSelf;");
  };
  m.customProgramCacheKey = () => "paint";
  return m;
}

/** A flat band along a line; the neon shader turns it into a thin bright line with a glow. */
export function band(points: P2[], closed: boolean, width: number | ((t: number) => number), z = 0) {
  const n = points.length, count = closed ? n + 1 : n;
  const pos = new Float32Array(count * 6), side = new Float32Array(count * 2), at = new Float32Array(count * 2), index: number[] = [];
  for (let i = 0; i < count; i++) {
    const p = points[i % n], a = closed ? points[(i + n - 1) % n] : points[Math.max(0, i - 1)], b = closed ? points[(i + 1) % n] : points[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = typeof width === "number" ? width : width(i / (count - 1));
    pos.set([p[0] - (dy / l) * w, p[1] + (dx / l) * w, z, p[0] + (dy / l) * w, p[1] - (dx / l) * w, z], i * 6);
    side.set([-1, 1], i * 2);
    at.set([i / (count - 1), i / (count - 1)], i * 2);
    if (i < count - 1) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("side", new THREE.BufferAttribute(side, 1));
  g.setAttribute("at", new THREE.BufferAttribute(at, 1));
  g.setIndex(index);
  return g;
}

/** Bright line with a glow. `run` makes a spot of light travel along it. */
export function neon(color: string, { core = 0.75, power = 1, soft = 0.55, run = 0, sharp = 90 } = {}) {
  return new THREE.ShaderMaterial({
    ...LIGHT,
    side: THREE.DoubleSide,
    uniforms: { uColor: { value: screenColor(color) }, uPower: { value: power }, uCore: { value: core }, uSoft: { value: soft }, uRun: { value: run }, uTime: { value: 0 }, uShow: { value: 1 }, uSharp: { value: sharp } },
    vertexShader: `attribute float side, at; varying float vSide, vAt;
      void main(){ vSide = side; vAt = at; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform vec3 uColor; uniform float uPower, uCore, uSoft, uRun, uTime, uShow, uSharp; varying float vSide, vAt;
      void main(){
        float e = abs(vSide), line = exp(-e * e * uSharp), glow = exp(-e * 4.) * (1. - e);
        float spot = uRun > 0. ? pow(.5 + .5 * cos(6.2832 * (vAt - uTime * uRun)), 14.) : 0.;
        vec3 c = mix(uColor, vec3(1.), uCore) * line + uColor * glow * uSoft;
        gl_FragColor = vec4(c * (uPower + spot * 1.6) * smoothstep(vAt - .02, vAt + .02, uShow * 1.04), 0.);
      }`,
  });
}

/** A blurred picture of an outline, for the light behind it. The canvas shadow is used because every browser has it. */
export function halo(points: P2[], w: number, h: number, blur: number, color: string, size = 256) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = Math.round((size * h) / w);
  const g = c.getContext("2d")!, k = size / w, far = 4000;
  g.shadowOffsetX = far;
  g.fillStyle = "#fff";
  for (const [b, a] of [[blur, 0.75], [blur * 0.35, 0.5]]) {
    g.shadowBlur = b * k;
    g.shadowColor = color;
    g.globalAlpha = a;
    g.beginPath();
    points.forEach(([x, y]) => g.lineTo((x + w / 2) * k - far, (h / 2 - y) * k));
    g.fill();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.NoColorSpace;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.ShaderMaterial({
      ...LIGHT,
      uniforms: { map: { value: map }, uPower: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: "uniform sampler2D map; uniform float uPower; uniform vec3 uTint; varying vec2 vUv; void main(){ vec4 t = texture2D(map, vUv); gl_FragColor = vec4(t.rgb * t.a * uTint * uPower, 0.); }",
    }),
  );
}

/** The outline of a small, simple arrow that points up, one unit long. */
export const MINI: P2[] = [[-0.09, -0.5], [0.09, -0.5], [0.09, 0.06], [0.3, 0.06], [0, 0.5], [-0.3, 0.06], [-0.09, 0.06]];
