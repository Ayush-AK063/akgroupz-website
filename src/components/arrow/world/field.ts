import * as THREE from "three";
import { LIGHT, MINI, screenColor, shapeOf } from "./parts";

/* A sky of little arrows. Every one of them turns to where the big arrow (or the pointer) is: near ones at once, far ones a moment later. */
const DEEP = 17, STEP = 1.02;

export function makeField() {
  const flat = new THREE.ShapeGeometry(shapeOf(MINI)), g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", flat.attributes.position);
  g.setIndex(flat.index);
  const uniforms = { uAim: { value: new THREE.Vector2() }, uLate: { value: new THREE.Vector2() }, uShift: { value: new THREE.Vector2() }, uSize: { value: new THREE.Vector2(20, 10) }, uFade: { value: 1 }, uText: { value: new THREE.Vector4() }, uTime: { value: 0 }, uFar: { value: screenColor("#2a5fe0") }, uNear: { value: screenColor("#7fe3ff") }, uHot: { value: screenColor("#ffc04a") } };
  const mesh = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      ...LIGHT,
      transparent: false, // drawn with the solid things, that is behind them
      depthTest: false,
      uniforms,
      vertexShader: `attribute vec2 cell; uniform vec2 uAim, uLate, uShift, uSize; uniform float uTime, uFade; uniform vec4 uText; uniform vec3 uFar, uNear, uHot; varying vec3 vColor;
        void main(){
          vec2 at = mod(cell + uShift + uSize * .5, uSize) - uSize * .5;
          vec2 edge = smoothstep(uSize * .5, uSize * .5 - 1.6, abs(at));
          // it gets dark where the page's text stands
          vec2 in0 = smoothstep(uText.xy - .9, uText.xy + .5, at) * (1. - smoothstep(uText.zw - .5, uText.zw + .9, at));
          float d = distance(at, uAim), near = exp(-d * d * .055);
          vec2 to = mix(uAim, uLate, smoothstep(1., 11., d)) - at;
          float a = atan(to.x, to.y), wave = sin(at.x * .55 + at.y * .4 - uTime * 1.1);
          float s = .2 + .28 * near + .035 * wave; vec2 p = position.xy * s;
          p = vec2(p.x * cos(a) + p.y * sin(a), p.y * cos(a) - p.x * sin(a));
          vColor = (mix(uFar, uNear, smoothstep(.05, .75, near)) + uHot * smoothstep(.72, 1., near) * .6) * (.18 + .07 * wave + .46 * near) * edge.x * edge.y * uFade * (1. - .93 * in0.x * in0.y);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(at + p, 0., 1.);
        }`,
      fragmentShader: "varying vec3 vColor; void main(){ gl_FragColor = vec4(vColor, 0.); }",
    }),
  );
  mesh.position.z = -DEEP;
  mesh.frustumCulled = false;
  mesh.renderOrder = -50;
  let made = "";
  return {
    mesh,
    uniforms,
    deep: DEEP,
    /** Fills a view that is this wide and high at one unit away. */
    fit(tanX: number, tanY: number) {
      const cols = Math.ceil((2 * DEEP * tanX) / STEP) + 3, rows = Math.ceil((2 * DEEP * tanY) / STEP) + 3;
      if (made === cols + "x" + rows) return;
      made = cols + "x" + rows;
      const cell = new Float32Array(cols * rows * 2);
      for (let i = 0; i < cols * rows; i++) cell.set([((i % cols) + (Math.floor(i / cols) % 2) * 0.5) * STEP, Math.floor(i / cols) * STEP], i * 2);
      g.setAttribute("cell", new THREE.InstancedBufferAttribute(cell, 2));
      g.instanceCount = cols * rows;
      uniforms.uSize.value.set(cols * STEP, rows * STEP);
    },
  };
}

/** Little arrows that fly apart from a place: a click, a finished level. */
export function makeBurst(max = 90) {
  const g = new THREE.ExtrudeGeometry(shapeOf(MINI), { depth: 0.1, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
  g.translate(0, 0, -0.05);
  const mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0.2, emissive: "#442200" }), max);
  mesh.frustumCulled = false;
  mesh.visible = false;
  const COLORS = ["#ffb327", "#ffd862", "#39b6ff", "#2be0ff", "#ff7a3d"].map((c) => new THREE.Color(c));
  const bits = Array.from({ length: max }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, long: 1, size: 1 }));
  for (let i = 0; i < max; i++) mesh.setColorAt(i, COLORS[i % COLORS.length]);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3(), s = new THREE.Vector3(), none = new THREE.Matrix4().makeScale(0, 0, 0);
  let next = 0;
  return {
    mesh,
    /** right and top: how the camera lies, so that the arrows fly across the view. */
    fire(at: THREE.Vector3, right: THREE.Vector3, top: THREE.Vector3, n: number, power: number, size: number) {
      for (let k = 0; k < n; k++) {
        const b = bits[(next = (next + 1) % max)], a = (k / n) * Math.PI * 2 + Math.random() * 0.5, f = power * (0.55 + Math.random() * 0.7);
        b.p.copy(at);
        b.v.copy(right).multiplyScalar(Math.cos(a) * f).addScaledVector(top, Math.sin(a) * f);
        b.long = b.life = 0.8 + Math.random() * 0.5;
        b.size = size * (0.6 + Math.random() * 0.7);
      }
      mesh.visible = true;
    },
    update(dt: number) {
      if (!mesh.visible) return;
      let alive = false;
      bits.forEach((b, i) => {
        if (b.life <= 0) return void mesh.setMatrixAt(i, none);
        alive = true;
        b.life -= dt;
        b.v.multiplyScalar(Math.exp(-2.4 * dt));
        b.v.y -= 1.2 * dt;
        b.p.addScaledVector(b.v, dt);
        const k = Math.max(0, b.life / b.long);
        q.setFromUnitVectors(up, d.copy(b.v).normalize());
        mesh.setMatrixAt(i, m.compose(b.p, q, s.setScalar(b.size * Math.min(1, k * 2.2))));
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.visible = alive;
    },
  };
}
