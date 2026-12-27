import * as THREE from "three";
import { screenColor } from "./parts";

/* All hundred levels on a wall that bends around us, five in a column. The arrow flies along it and lights up what it passes. */
export const COLS = 20, ROWS = 5, PITCH = 1.52;

export function makeWall() {
  const g = new THREE.InstancedBufferGeometry(), flat = new THREE.PlaneGeometry(1, 1, 1, 1), n = COLS * ROWS, cell = new Float32Array(n * 2);
  g.setAttribute("position", flat.attributes.position);
  g.setAttribute("uv", flat.attributes.uv);
  g.setIndex(flat.index);
  for (let i = 0; i < n; i++) cell.set([Math.floor(i / ROWS), i % ROWS], i * 2);
  g.setAttribute("cell", new THREE.InstancedBufferAttribute(cell, 2));
  g.instanceCount = n;
  const uniforms = {
    map: { value: null as THREE.Texture | null }, uR: { value: 17 }, uAt: { value: new THREE.Vector2(-3, 2) }, uHover: { value: new THREE.Vector2(-9, -9) }, uPoint: { value: 0 }, uOpen: { value: 0 }, uShow: { value: 0 }, uTime: { value: 0 },
    uLow: { value: screenColor("#0b2a7a") }, uEdge: { value: screenColor("#2f7dff") }, uGold: { value: screenColor("#ffbe45") },
  };
  const mesh = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms,
      vertexShader: `attribute vec2 cell; uniform float uR, uPoint, uTime, uShow; uniform vec2 uAt, uHover; varying vec2 vUv, vCell; varying float vNear, vPast, vHover;
        void main(){
          vUv = uv; vCell = cell; vec2 d = cell - uAt; float r2 = dot(d, d);
          vNear = exp(-r2 * .42); vPast = smoothstep(.6, -.6, d.x); vHover = uPoint * step(length(cell - uHover), .1);
          float out1 = .95 * vNear + .75 * vHover, come = smoothstep(0., 1., uShow * 2.4 - abs(cell.x - uAt.x) * .1 - cell.y * .06);
          vec2 p = position.xy * (1.36 + .14 * vNear + .1 * vHover) * come;
          float tx = clamp(d.x, -1.5, 1.5) * vNear * .5, ty = clamp(d.y, -1.5, 1.5) * vNear * .4; // tiles lean away from the arrow
          float a = (cell.x - ${((COLS - 1) / 2).toFixed(1)}) * ${PITCH.toFixed(2)} / uR, r = uR - out1 + p.x * tx - p.y * ty + (1. - come) * 6.;
          float b = a + p.x / uR, y = (${((ROWS - 1) / 2).toFixed(1)} - cell.y) * ${PITCH.toFixed(2)} + p.y + sin(uTime * .8 + cell.x * .6 + cell.y) * .03;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(sin(b) * r, y, -cos(b) * r, 1.);
        }`,
      fragmentShader: `uniform sampler2D map; uniform float uOpen; uniform vec3 uLow, uEdge, uGold; varying vec2 vUv, vCell; varying float vNear, vPast, vHover;
        void main(){
          vec2 q = abs(vUv - .5) - .5 + .15; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .15, aa = fwidth(d) * 1.2;
          float n = vCell.x * ${ROWS}. + vCell.y; vec2 at = vec2(mod(n, 10.), floor(n / 10.));
          vec4 t = texture2D(map, vec2((at.x + vUv.x) / 10., 1. - (at.y + 1. - vUv.y) / 10.)); t *= uOpen;
          float on = max(vNear, vHover), k = .46 + .3 * vPast + .6 * on;
          vec3 c = uLow * (.42 + .25 * vUv.y + .7 * on), edge = mix(uEdge * (.35 + .35 * vPast), uGold, min(1., on * 1.2));
          c = mix(c, t.rgb * min(1.15, k), t.a);
          c += edge * (1. - smoothstep(0., .018, abs(d + .02))) * (.55 + on) + edge * exp(-abs(d + .02) * 26.) * .5 * on;
          gl_FragColor = vec4(c, (1. - smoothstep(-aa, 0., d)) * (.72 + .28 * on));
        }`,
    }),
  );
  mesh.frustumCulled = false;
  return { mesh, uniforms };
}
