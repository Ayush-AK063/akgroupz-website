import * as THREE from "three";
import { LANDS } from "../lands";
import { band, neon, rounded, screenColor, type P2 } from "./parts";
import { smooth } from "./math";

/* Ten windows into the ten lands. The picture lies a little behind the frame, and three characters lean out of it. */
export const WIN = { w: 4.7, h: 5.98 };
const FIT = [[1, 0.58], [0.69, 1], [1, 0.69], [0.88, 1], [0.71, 1], [1, 0.93], [1, 0.97], [0.65, 1], [0.8, 1], [0.7, 1], [1, 0.52], [0.6, 1], [0.52, 1], [0.87, 1], [0.83, 1], [0.55, 1], [1, 1], [0.91, 1], [0.78, 1], [0.68, 1], [1, 0.63], [0.98, 1], [1, 0.83], [1, 0.56], [0.88, 1], [1, 1], [1, 0.69], [1, 0.96], [1, 0.61], [0.79, 1]];

export function makeLands(place: (i: number) => { x: number; y: number; z: number; turn: number }) {
  const group = new THREE.Group(), R = 0.42;
  const box = (m: number): P2[] => {
    const w = WIN.w / 2 + m, h = WIN.h / 2 + m;
    return rounded([[-w, -h], [w, -h], [w, h], [-w, h]], (R + m) * 1.7, 10);
  };
  const ring = new THREE.Shape(box(0.13).map(([x, y]) => new THREE.Vector2(x, y)));
  ring.holes.push(new THREE.Path(box(-0.02).reverse().map(([x, y]) => new THREE.Vector2(x, y))));
  const frame = new THREE.ExtrudeGeometry(ring, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3 });
  frame.translate(0, 0, -0.1);
  const line = band(box(0.09), true, 0.26, 0.18), pane = new THREE.PlaneGeometry(WIN.w, WIN.h);
  const art = { value: null as THREE.Texture | null };

  const windows = LANDS.map((land, i) => {
    const at = place(i), one = new THREE.Group(), side = at.turn < 0 ? 1 : -1;
    one.position.set(at.x, at.y, at.z);
    one.rotation.y = at.turn;
    const picture = { value: null as THREE.Texture | null }, near = { value: 1 };
    const glass = new THREE.Mesh(
      pane,
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { map: picture, uNear: near, uSize: { value: new THREE.Vector2(WIN.w, WIN.h) }, uDeep: { value: screenColor(land.deep) }, uOpen: { value: 0 } },
        vertexShader: "varying vec2 vUv, vView; void main(){ vUv = uv; vec3 v = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz - position; vView = v.xy / max(v.z, 1.); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: `uniform sampler2D map; uniform float uNear, uOpen; uniform vec2 uSize; uniform vec3 uDeep; varying vec2 vUv, vView;
          void main(){
            vec2 p = (vUv - .5) * uSize, q = abs(p) - uSize * .5 + .42; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .42;
            vec2 uv = .5 + (vUv - .5) * .84 - clamp(vView, -1.2, 1.2) * .075;
            vec3 c = mix(uDeep, texture2D(map, uv).rgb, uOpen);
            c *= mix(.42, 1., smoothstep(0., .5, -d + (p.x * vView.x + p.y * vView.y) * .03));
            float shine = p.x + p.y * .6 - vView.x * 2.6; c += vec3(.10) * (smoothstep(.0, .05, shine) - smoothstep(.75, .8, shine)) + vec3(.05) * (smoothstep(.95, 1., shine) - smoothstep(1.15, 1.2, shine));
            gl_FragColor = vec4(mix(uDeep, c, .35 + .65 * uNear), (1. - smoothstep(-.02, 0., d)) * smoothstep(0., .25, uNear));
          }`,
      }),
    );
    glass.renderOrder = 0;
    const rim = new THREE.Mesh(frame, new THREE.MeshStandardMaterial({ color: land.rim, roughness: 0.28, metalness: 0.35, envMapIntensity: 0.9, transparent: true }));
    const light = new THREE.Mesh(line, neon(land.rim, { power: 0.8, soft: 0.5, run: 0.1, sharp: 170 }));

    // three characters in one mesh: in front of the frame, each at its own depth
    const spots = [[-side * 2.35, -2.2, 0.75, 2.3], [side * 2.3, 1.75, 0.45, 1.75], [side * 1.55, -2.85, 1.25, 1.5]];
    const pos: number[] = [], uv: number[] = [], own: number[] = [], index: number[] = [];
    spots.forEach(([x, y, z, s], k) => {
      const n = i * 3 + k, cx = n % 6, cy = Math.floor(n / 6), [fw, fh] = FIT[n], grow = 1 / Math.max(fw, fh);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => {
        pos.push(x + (a * s * grow) / 2, y + (b * s * grow) / 2, z);
        uv.push((cx + 0.5 + a * 0.495) / 6, 1 - (cy + 0.5 - b * 0.495) / 5);
        own.push(k + i * 1.7);
      });
      index.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute("own", new THREE.Float32BufferAttribute(own, 1));
    g.setIndex(index);
    const time = { value: 0 };
    const cast = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { map: art, uNear: near, uTime: time },
        vertexShader: "attribute float own; uniform float uTime, uNear; varying vec2 vUv; void main(){ vUv = uv; vec3 p = position; p.y += sin(uTime * 1.1 + own * 2.1) * .11; p.x += cos(uTime * .7 + own * 1.7) * .05; p.z *= .3 + .7 * uNear; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",
        fragmentShader: "uniform sampler2D map; uniform float uNear; varying vec2 vUv; void main(){ vec4 t = texture2D(map, vUv); gl_FragColor = vec4(t.rgb, t.a * smoothstep(.15, .6, uNear)); }",
      }),
    );
    cast.renderOrder = 2;
    one.add(glass, rim, light, cast);
    group.add(one);
    return { one, picture, near, time, rim: rim.material, light: light.material.uniforms, open: (glass.material as THREE.ShaderMaterial).uniforms.uOpen, cast };
  });

  return {
    group,
    count: LANDS.length,
    art(t: THREE.Texture) { art.value = t; },
    picture(i: number, t: THREE.Texture) { windows[i].picture.value = t; },
    /** Moves everything to where it belongs in this kind of window (wide or tall). */
    arrange() {
      windows.forEach((w, i) => { const at = place(i); w.one.position.set(at.x, at.y, at.z); w.one.rotation.y = at.turn; });
    },
    update(time: number, dt: number, camZ: number, focus: number, leave: [number, number]) {
      windows.forEach((w) => {
        const far = camZ - w.one.position.z; // how far in front of us
        const k = smooth(focus * 3.4, focus * 1.25, far) * smooth(focus * leave[0], focus * leave[1], far);
        w.one.visible = k > 0.01;
        if (!w.one.visible) return;
        w.near.value = k;
        w.time.value = time;
        w.light.uTime.value = time;
        w.light.uPower.value = 0.15 + 0.7 * k * k;
        w.rim.opacity = Math.min(1, k * 3);
        w.cast.visible = !!art.value;
        if (w.picture.value) w.open.value += (1 - w.open.value) * (1 - Math.exp(-5 * dt));
      });
    },
  };
}
