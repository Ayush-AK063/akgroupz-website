import * as THREE from "three";
import { LANDS } from "../lands";
import { now, tell, type Skin } from "../store";
import { Board } from "./board";
import { makeBurst, makeField } from "./field";
import { BOARD, HOLD, LANDS_Y, cam, camAt, colAt, focus, guideAt, landPlace, letterAt, pose, radius, rowAt, tilt, toWorld, turnWorld, view, wallAt } from "./flight";
import { landAt } from "./pace";
import { LONG, makeGuide, TRAIL } from "./guide";
import { makeLands } from "./lands";
import { makeLetter } from "./letter";
import { chase, clamp, lerp, norm, outExpo, smooth, v, type V } from "./math";
import { screenColor, studio } from "./parts";
import { Play } from "./play";
import { COLS, makeWall, PITCH, ROWS } from "./wall";

const FOV = 35;

export type World = NonNullable<Awaited<ReturnType<typeof createWorld>>>;

/** Lets the page answer (scrolling, tapping) between two pieces of work. */
const breathe = () => new Promise<void>((go) => setTimeout(go, 0));

/**
 * The one 3D scene behind the Arrow Puzzle page. `root` is the page; its `[data-stage]` children are the stops of the journey, in order.
 * It is built in small pieces, so that the page never stands still meanwhile. `gone` says that the visitor left before it was finished.
 */
export async function createWorld(canvas: HTMLCanvasElement, root: HTMLElement, gone: () => boolean) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance", stencil: false });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(FOV, 1, 0.5, 170);
  await breathe();
  scene.environment = studio(renderer);
  await breathe();
  scene.add(camera);
  const key = new THREE.DirectionalLight(0xffffff, 1.05);
  key.position.set(-5, 8, 7);
  camera.add(key, key.target);
  key.target.position.set(0, 0, -10);
  const sun = new THREE.DirectionalLight(0xcfe2ff, 1.5);
  sun.position.set(BOARD.x - 7, BOARD.y + 17, BOARD.z + 5);
  sun.target.position.set(BOARD.x, BOARD.y, BOARD.z);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 4, far: 34 });
  scene.add(sun, sun.target);

  /* the sky behind everything; see-through at the top of the page, where the big name stands behind the letter */
  const sky = { uTop: { value: new THREE.Color() }, uLow: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uSpot: { value: new THREE.Vector2(0.5, 0.5) }, uFull: { value: 0 }, uRatio: { value: 1 } };
  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      // not "transparent" for three.js, so that it is drawn before everything solid; it blends all the same
      blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      depthTest: false, depthWrite: false, uniforms: sky,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 1., 1.); }",
      fragmentShader: `uniform vec3 uTop, uLow, uGlow; uniform vec2 uSpot; uniform float uFull, uRatio; varying vec2 vUv;
        void main(){ vec2 d = (vUv - uSpot) * vec2(uRatio, 1.); vec3 c = mix(uLow, uTop, smoothstep(0., 1., vUv.y)) + uGlow * exp(-dot(d, d) * (uRatio < 1. ? 6. : 3.2)) * (uRatio < 1. ? .75 : 1.);
          c *= 1. - .35 * smoothstep(.35, 1.1, length((vUv - .5) * vec2(1.2, 1.)));
          c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.; gl_FragColor = vec4(c, uFull); }`,
    }),
  );
  back.frustumCulled = false;
  back.renderOrder = -100;
  scene.add(back);
  const day = (top: string, low: string, glow: string) => ({ top: screenColor(top), low: screenColor(low), glow: screenColor(glow) });
  const HERE = [day("#0b1f57", "#040a20", "#0e2f86"), day("#0a1d52", "#040a20", "#10399c"), day("#0a1d52", "#040a20", "#12409f"), null, day("#0a1450", "#040822", "#0d1f78"), day("#0a1436", "#04081a", "#0d2666"), day("#0a1b4e", "#040a20", "#0d3192")];
  const LAND = LANDS.map((l) => ({ top: screenColor(l.sky).multiplyScalar(0.62), low: screenColor(l.deep).multiplyScalar(0.72), glow: screenColor(l.sky).multiplyScalar(0.55) }));

  const letter = makeLetter();
  await breathe();
  const guide = makeGuide(), field = makeField(), burst = makeBurst();
  await breathe();
  const lands = makeLands(landPlace), wall = makeWall();
  await breathe();
  camera.add(field.mesh);
  scene.add(letter.group, guide.group, guide.trail, lands.group, wall.mesh, burst.mesh);
  guide.wear(now().skin);

  /* the board of the story, and the one to play on, lie at the same place */
  const demo = new Board(4);
  await breathe();
  const play = new Play(2), stand = new THREE.Group();
  await breathe();
  if (gone()) return void renderer.dispose();
  const holder = new THREE.Group();
  holder.add(demo.group, play.root);
  holder.position.set(BOARD.x, BOARD.y, BOARD.z);
  stand.add(holder);
  scene.add(stand);
  /* The story: which arrow goes when (as a share of the section), and one that cannot. */
  const order = demo.order(), blocked = (() => {
    order.slice(0, 2).forEach((i) => demo.take(i));
    const stuck = demo.arrows.map((_, i) => i).filter((i) => !demo.arrows[i].gone).map((i) => ({ i, b: demo.blocker(i) })).filter((s) => s.b && s.b.gap <= 1).sort((a, b) => demo.arrows[b.i].cells.length - demo.arrows[a.i].cells.length)[0];
    demo.arrows.forEach((a, i) => a.cells.forEach(([x, y]) => (demo.own[y * demo.w + x] = i)));
    demo.arrows.forEach((a) => (a.gone = false));
    return { i: stuck.i, far: stuck.b!.gap + 0.32 };
  })();
  const plan = [
    { i: order[0], at: 0.17, go: true }, { i: order[1], at: 0.3, go: true }, { i: blocked.i, at: 0.48, go: false },
    ...order.slice(2).map((i, k) => ({ i, at: 0.63 + (k / (order.length - 2)) * 0.3, go: true })),
  ];
  const spots = plan.map(({ i }) => { const t = demo.tip(i), d = demo.dir(i); return [t[0] + d[0] * 0.1, t[1] + d[1] * 0.1]; });
  let demoScale = 0.7;
  view.tap = (p: number, out: V) => {
    let k = 0;
    while (k < plan.length - 1 && p > plan[k].at + 0.02) k++;
    const from = k ? plan[k - 1].at + 0.02 : 0, m = smooth(from, plan[k].at - 0.008, p), a = spots[Math.max(0, k - 1)], b = spots[k];
    out.x = BOARD.x + lerp(a[0], b[0], m) * demoScale;
    out.z = BOARD.z + lerp(a[1], b[1], m) * demoScale;
    out.y = BOARD.y + 0.2 * demoScale;
    const last = p > plan[plan.length - 1].at + 0.02 ? 0 : 1, hop = k ? Math.sin(Math.PI * m) * 0.5 * Math.min(1, (plan[k].at - from) * 18) : 0;
    return last * Math.max(0, 1 - Math.abs(p - plan[k].at) / 0.03) + last * Math.max(0, k ? 1 - (p - plan[k - 1].at) / 0.03 : 0) * 0.9 - hop - (1 - last) * smooth(0.95, 1, p) * 1.5;
  };
  const story = (p: number) =>
    plan.forEach(({ i, at, go }) => {
      const a = demo.arrows[i];
      if (go) demo.move(i, a.far * clamp((p - at) / 0.13) ** 1.7);
      else { const k = clamp((p - at) / 0.09); demo.glow(i, k > 0 && k < 1 ? Math.sin(Math.PI * k) : 0, 0); if (k > 0 && k < 1) demo.move(i, blocked.far * Math.sin(Math.PI * k)); else if (p < 0.6) demo.move(i, 0); }
    });

  /* ---------- the window ---------- */
  let W = 1, H = 1, ratio = 1, tops: number[] = [], ends: number[] = [], rootTop = 0, boardFit = { w: 8, h: 6.6 };
  const fine = matchMedia("(pointer: fine)").matches;
  function measure() {
    rootTop = root.getBoundingClientRect().top + window.scrollY;
    const list = [...root.querySelectorAll<HTMLElement>("[data-stage]")];
    tops = list.map((s) => s.getBoundingClientRect().top + window.scrollY - rootTop);
    ends = list.map((s, i) => tops[i] + Math.max(1, s.offsetHeight - H));
  }
  function resize() {
    const box = canvas.parentElement!;
    W = box.clientWidth; H = box.clientHeight;
    const aspect = W / H;
    view.wide = aspect > 0.95;
    view.tanY = Math.tan((FOV * Math.PI) / 360);
    view.tanX = view.tanY * aspect;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    ratio = Math.min(ratio === 1 ? 9 : ratio, devicePixelRatio || 1, view.wide ? 1.6 : 2);
    renderer.setDrawingBufferSize(W, H, ratio);
    field.fit(view.tanX, view.tanY);
    wall.uniforms.uR.value = radius();
    sky.uRatio.value = aspect;
    boardFit = view.wide ? { w: Math.min(8.4, 14.5 * view.tanX * 1.12), h: 7 } : { w: 7.1, h: 9.6 };
    demoScale = Math.min(boardFit.w / (demo.w + 0.8), boardFit.h / (demo.h + 0.8));
    lands.arrange();
    measure();
  }
  function progress() {
    const y = window.scrollY - rootTop;
    let i = 0;
    while (i < tops.length - 1 && y >= tops[i + 1]) i++;
    if (y <= ends[i] || i === tops.length - 1) return i + HOLD * clamp((y - tops[i]) / (ends[i] - tops[i]));
    return i + HOLD + (1 - HOLD) * clamp((y - ends[i]) / (tops[i + 1] - ends[i]));
  }

  /* ---------- pictures, one after the other so that no frame has to wait ---------- */
  const loader = new THREE.ImageBitmapLoader().setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" }), waiting: (() => void)[] = [];
  const fetchPicture = (url: string, use: (t: THREE.Texture) => void) =>
    loader.load(url, (image) => {
      // unpacked by the browser on the side, not in the middle of a frame
      const t = new THREE.Texture(image);
      t.flipY = false;
      t.needsUpdate = true;
      t.colorSpace = THREE.NoColorSpace;
      t.anisotropy = 4;
      waiting.push(() => { renderer.initTexture(t); use(t); });
    });
  let asked = 0;
  function pictures(T: number) {
    if (asked < 1) {
      asked = 1;
      fetchPicture("/arrow-puzzle/characters.webp", (t) => lands.art(t));
      for (let i = 0; i < 3; i++) fetchPicture(`/arrow-puzzle/lands/${i + 1}.webp`, (t) => lands.picture(i, t));
    }
    if (asked < 2 && T > 1.2) {
      asked = 2;
      for (let i = 3; i < 10; i++) fetchPicture(`/arrow-puzzle/lands/${i + 1}.webp`, (t) => lands.picture(i, t));
      fetchPicture("/arrow-puzzle/boards.webp", (t) => { wall.uniforms.map.value = t; wall.uniforms.uOpen.value = 0.001; });
    }
    waiting.shift()?.();
  }

  /* ---------- pointer ---------- */
  const point = { x: 0, y: 0, sx: 0, sy: 0, on: 0, seen: false }, ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hitAt = new THREE.Vector3(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), -BOARD.y);
  const aimRay = (x: number, y: number) => {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(ndc.set(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2), camera);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    point.x = (e.clientX / innerWidth) * 2 - 1;
    point.y = 1 - (e.clientY / innerHeight) * 2;
    point.seen = true;
  };
  const onLeave = () => { point.seen = false; };

  /* ---------- the film ---------- */
  const C = cam(), old = cam(), G = pose(), P = pose(), far = pose(), at = v(), dir = v(), top = v(), mat = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), spot = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
  let T = -1, time = 0, last = 0, frame = 0, opened = -1, roll = 0, rollTo = 0, spin = 0, spinV = 0, dragged = 0, hint = 0, shown = false, slow = 0, count = 0, level = 1, dead = false;
  const hintAt = new THREE.Vector3(), trail: V[] = Array.from({ length: TRAIL + 1 }, () => v());

  function applyCamera() {
    camera.position.set(C.pos.x, C.pos.y, C.pos.z);
    mat.makeBasis(X.set(C.r.x, C.r.y, C.r.z), Y.set(C.u.x, C.u.y, C.u.z), Z.set(-C.f.x, -C.f.y, -C.f.z));
    camera.quaternion.setFromRotationMatrix(mat);
    // Moves the middle of the picture aside, so that the text has its own half of the window.
    camera.projectionMatrix.elements[8] = -C.sx;
    camera.projectionMatrix.elements[9] = -C.sy;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
  }

  function draw(dt: number) {
    time += dt;
    const goal = progress();
    T = T < 0 ? goal : Math.abs(goal - T) > 1.6 ? goal - Math.sign(goal - T) * 1.2 : T + (goal - T) * chase(9, dt);
    if (Math.abs(goal - T) < 1e-5) T = goal;
    pictures(T);

    const soft = chase(5, dt), sees = fine && point.seen;
    point.sx += ((sees ? point.x : 0) - point.sx) * soft;
    point.sy += ((sees ? point.y : 0) - point.sy) * soft;
    if (opened < 0) opened = time;
    const intro = clamp((time - opened) / 1.9);
    view.intro = (1 - outExpo(clamp((intro - 0.18) / 0.82))) * 17;
    view.leanX = -point.sy * 0.16 + Math.sin(time * 0.7) * 0.025;
    view.leanY = point.sx * 0.3 + Math.sin(time * 0.5) * 0.05 + (1 - outExpo(intro)) * 1.5;

    camAt(T, C);
    applyCamera();

    /* the letter */
    letter.group.visible = T < 1 || T > 5.6;
    if (letter.group.visible) {
      const t = tilt(T), end = T > 3;
      letter.group.position.set(0, letterAt(T), end ? wallAt() : 0);
      letter.group.rotation.set(t.x, t.y, 0);
      letter.group.scale.setScalar(end ? 1 : lerp(0.7, 1, outExpo(intro)));
      const home = end ? smooth(6.2, 6.42, T) : 1;
      letter.update(time, end ? home : outExpo(clamp(intro * 1.3 - 0.3)), end ? 0.7 + 0.35 * home : smooth(0, 0.4, intro));
    }

    /* the boards */
    const story1 = smooth(view.wide ? 0.62 : 0.88, view.wide ? 0.95 : 1.03, T) * (1 - smooth(1.74, 1.86, T)), playing = smooth(1.84, 1.98, T);
    stand.visible = T > 0.6 && T < 2.99;
    if (stand.visible) {
      demo.group.visible = story1 > 0.001;
      play.root.visible = playing > 0.001;
      const lean = smooth(1.7, 2, T);
      holder.rotation.set(-point.sy * 0.07 * lean, 0, -point.sx * 0.09 * lean);
      if (demo.group.visible) { demo.group.scale.setScalar(demoScale * story1); story(clamp((T - 1) / HOLD)); demo.time(time); if (story1 < 1) demo.dirty = true; }
      if (play.root.visible) {
        const b = play.board, s = Math.min(boardFit.w / (b.w + 0.8), boardFit.h / (b.h + 0.8));
        play.root.scale.setScalar(s * playing);
        if (sees && T > 1.95 && T < 2.75) { play.hover = tapped(point.x, point.y, true); } else play.hover = -1;
        play.update(dt, time);
        play.board.time(time);
        if (playing < 1 || play.busy) play.board.dirty = true;
      }
      if (demo.dirty || play.board.dirty || lean * (Math.abs(point.sx - point.x) + Math.abs(point.sy - point.y)) > 0.01) { renderer.shadowMap.needsUpdate = true; demo.dirty = play.board.dirty = false; }
    }

    /* lands and wall */
    lands.group.visible = T > 2.75 && T < 4.1;
    if (lands.group.visible) lands.update(time, dt, C.pos.z, focus(), view.wide ? [0.22, 0.5] : [0.5, 0.88]);
    const w = wall.uniforms;
    wall.mesh.visible = T > 3.72 && T < 5;
    if (wall.mesh.visible) {
      const p = (T - 4) / HOLD, col = colAt(p), row = rowAt(p);
      wall.mesh.position.set(0, LANDS_Y, wallAt());
      w.uTime.value = time;
      w.uShow.value = T < 4.4 ? smooth(3.76, 4.06, T) : 1;
      w.uAt.value.set(T < 4 ? lerp(-3, col, smooth(3.86, 4, T)) : col, row);
      if (w.uOpen.value > 0 && w.uOpen.value < 1) w.uOpen.value = Math.min(1, w.uOpen.value + dt * 1.5);
      let c = Math.round(col), r = Math.round(row), pointed = 0;
      if (sees && T > 4 && T < 4.75) {
        ray.setFromCamera(ndc.set(point.x, point.y), camera);
        const o = ray.ray.origin, d = ray.ray.direction, R = radius(), ox = o.x, oz = o.z - wallAt(), a = d.x * d.x + d.z * d.z, b = ox * d.x + oz * d.z, k = (-b + Math.sqrt(Math.max(0, b * b - a * (ox * ox + oz * oz - R * R)))) / a;
        const hc = Math.round((Math.atan2(ox + d.x * k, -(oz + d.z * k)) * R) / PITCH + (COLS - 1) / 2), hr = Math.round((ROWS - 1) / 2 - (o.y + d.y * k - LANDS_Y) / PITCH);
        if (hc >= 0 && hc < COLS && hr >= 0 && hr < ROWS) { c = hc; r = hr; pointed = 1; w.uHover.value.set(hc, hr); }
      }
      w.uPoint.value += (pointed - w.uPoint.value) * chase(12, dt);
      const n = clamp(c, 0, COLS - 1) * ROWS + clamp(r, 0, ROWS - 1) + 1;
      if (n !== level) tell({ level: (level = n) });
    }

    /* the arrow and its ribbon */
    guideAt(T, C, G);
    spinV *= Math.exp(-1.6 * dt);
    if (!dragged) spin += spinV * dt;
    const table = smooth(5, 5.14, T) * (1 - smooth(5.6, 5.7, T));
    if (table < 0.001) spin = 0;
    if (table > 0) {
      const a = (spin + Math.sin(time * 0.55) * 0.55) * table, ca = Math.cos(a), sa = Math.sin(a);
      for (const q of [G.dir, G.top]) { const x = q.x * ca + q.z * sa, z = q.z * ca - q.x * sa; q.x = x; q.z = z; }
    }
    const loose = smooth(0.55, 0.8, T) * (1 - smooth(6, 6.2, T)) * (1 - (T > 0.95 && T < 1.75 ? 1 : 0));
    G.pos.x += point.sx * 0.35 * loose;
    G.pos.y += (point.sy * 0.25 + Math.sin(time * 1.5) * 0.07) * loose;
    toWorld(at, G.pos, C);
    turnWorld(dir, G.dir, C);
    turnWorld(top, G.top, C);
    /* asked for a hint: it comes over and points */
    const hinting = play.hinted >= 0 && T > 1.95 && T < 2.72;
    hint += ((hinting ? 1 : 0) - hint) * chase(7, dt);
    if (hinting) { const [x, z] = play.board.tip(play.hinted); play.board.group.localToWorld(spot.set(x, 0.3, z)); if (hint < 0.03) hintAt.copy(spot); else hintAt.lerp(spot, chase(10, dt)); }
    if (hint > 0.002) {
      const gap = LONG * 0.29 + 0.35 + Math.abs(Math.sin(time * 4)) * 0.3, d = norm({ x: -0.42, y: -0.86, z: 0.1 });
      at.x = lerp(at.x, hintAt.x - d.x * gap, hint); at.y = lerp(at.y, hintAt.y - d.y * gap, hint); at.z = lerp(at.z, hintAt.z - d.z * gap, hint);
      dir.x = lerp(dir.x, d.x, hint); dir.y = lerp(dir.y, d.y, hint); dir.z = lerp(dir.z, d.z, hint); norm(dir);
    }
    X.set(dir.x, dir.y, dir.z).normalize();
    Z.set(top.x, top.y, top.z).addScaledVector(X, -Z.dot(X)).normalize();
    Y.crossVectors(Z, X);
    guide.group.quaternion.setFromRotationMatrix(mat.makeBasis(X, Y, Z));
    roll += (rollTo - roll) * chase(3.2, dt);
    if (rollTo - roll > 0.001) guide.group.rotateX(roll);
    guide.group.position.set(at.x, at.y, at.z);
    guide.group.scale.setScalar(G.size);
    guide.light.value = 0.32 + 0.1 * Math.sin(time * 2);

    const inLands = smooth(2.8, 3, T) * (1 - smooth(3.7, 3.9, T)), inWall = smooth(3.9, 4, T) * (1 - smooth(4.7, 4.85, T)), long = lerp(lerp(0.13, 0.05, inLands), 0.075, inWall);
    const power = smooth(0.02, 0.2, T) * (1 - smooth(0.97, 1.02, T) * (1 - smooth(1.72, 1.78, T))) * (1 - smooth(1.95, 2, T) * (1 - smooth(2.7, 2.75, T))) * (1 - smooth(5, 5.1, T) * (1 - smooth(5.7, 5.75, T))) * (1 - smooth(6.25, 6.4, T));
    guide.trail.visible = power > 0.01;
    guide.time.value = time;
    guide.power.value = power;
    if (guide.trail.visible) {
      const back0 = LONG * 0.42 * G.size;
      for (let i = 0; i <= TRAIL; i++) {
        const t = Math.max(0, T - (long * i) / TRAIL);
        camAt(t, old);
        guideAt(t, old, P);
        toWorld(trail[i], P.pos, old);
        const k = 1 - i / TRAIL; // the start hangs on the tail of the arrow, also while the arrow sways
        if (i === 0) { far.pos.x = at.x - trail[0].x; far.pos.y = at.y - trail[0].y; far.pos.z = at.z - trail[0].z; }
        trail[i].x += far.pos.x * k * k - dir.x * back0 * k * k; trail[i].y += far.pos.y * k * k - dir.y * back0 * k * k; trail[i].z += far.pos.z * k * k - dir.z * back0 * k * k;
      }
      const a = guide.points.array as Float32Array;
      for (let i = 0; i < TRAIL; i++) {
        const p = trail[i], n = trail[i + 1];
        X.set(n.x - p.x, n.y - p.y, n.z - p.z);
        const still = clamp((X.length() - 0.03 * G.size) / (0.2 * G.size)); // hardly moved: no ribbon, instead of a knot of light
        Y.set(C.pos.x - p.x, C.pos.y - p.y, C.pos.z - p.z);
        Z.crossVectors(X, Y);
        const l = Z.length();
        Z.multiplyScalar(l > 1e-7 ? (still * G.size * 0.3 * (1 - (i / TRAIL) * 0.55)) / l : 0);
        a.set([p.x - Z.x, p.y - Z.y, p.z - Z.z, p.x + Z.x, p.y + Z.y, p.z + Z.z], i * 6);
      }
      guide.points.needsUpdate = true;
    }

    /* the sky */
    const s = Math.floor(T), f = smooth(HOLD, 1, T - s);
    const pick = (i: number, name: "top" | "low" | "glow", o: THREE.Color) => {
      if (i !== 3) return o.copy(HERE[Math.min(i, 6)]![name]);
      const u = clamp(landAt((T - 3) / HOLD), 0, 9), a = Math.min(8, Math.floor(u));
      return o.copy(LAND[a][name]).lerp(LAND[a + 1][name], smooth(0.25, 0.75, u - a));
    };
    for (const [name, o] of [["top", sky.uTop.value], ["low", sky.uLow.value], ["glow", sky.uGlow.value]] as const) { pick(s, name, o); if (f > 0) o.lerp(pick(s + 1, name, tint), f); }
    sky.uFull.value = smooth(0.35, 0.75, T);
    back.visible = sky.uFull.value > 0;
    sky.uSpot.value.set(0.5 + C.sx * 0.5, 0.52 + C.sy * 0.5);
    const fu = field.uniforms, D = field.deep;
    field.mesh.position.x = C.sx * -D * view.tanX;
    field.mesh.position.y = C.sy * -D * view.tanY;
    fu.uFade.value = (T < 1 ? lerp(1, 0.4, smooth(0.3, 1, T)) : T < 2.7 ? 0.4 : T < 3 ? lerp(0.4, 0, smooth(2.7, 2.95, T)) : T < 5 ? smooth(4.7, 5, T) * 0.6 : 0.6) * smooth(0, 0.5, intro);
    field.mesh.visible = fu.uFade.value > 0.01;
    if (field.mesh.visible) {
      spot.set(at.x, at.y, at.z).project(camera);
      const ax = sees ? point.sx : spot.x, ay = sees ? point.sy : spot.y, tx = ax * D * view.tanX, ty = ay * D * view.tanY;
      fu.uAim.value.x += (tx - fu.uAim.value.x) * chase(9, dt); fu.uAim.value.y += (ty - fu.uAim.value.y) * chase(9, dt);
      fu.uLate.value.x += (tx - fu.uLate.value.x) * chase(2.2, dt); fu.uLate.value.y += (ty - fu.uLate.value.y) * chase(2.2, dt);
      fu.uText.value.copy(boxOf(s, textBox)).lerp(boxOf(s + 1, textNext), f);
      fu.uShift.value.set(0, T * 5);
      fu.uTime.value = time;
    }
    burst.update(dt);
    renderer.render(scene, camera);
  }
  const tint = new THREE.Color();
  /* where the text of every stop stands, as left, bottom, right, top of the window (-1 … 1): there the little arrows go dark */
  const WIDE = [[-1, -0.95, -0.3, -0.5], [-1, -0.45, -0.28, 0.45], [-1, -0.6, -0.28, 0.6], null, null, [-1, -0.75, -0.18, 0.75], [-0.62, -1, 0.62, -0.38]], TALL = [[-1, -1, 1, -0.42], [-1, 0.5, 1, 0.82], [-1, 0.5, 1, 0.82], null, null, [-1, -1, 1, 0.24], [-1, -1, 1, -0.2]];
  const textBox = new THREE.Vector4(), textNext = new THREE.Vector4();
  const boxOf = (i: number, o: THREE.Vector4) => { const b = (view.wide ? WIDE : TALL)[Math.min(i, 6)] ?? (view.wide ? WIDE : TALL)[i < 4 ? 2 : 5]!, w = field.deep * view.tanX, h = field.deep * view.tanY; return o.set(b[0] * w, b[1] * h, b[2] * w, b[3] * h); };

  /** The arrow of the board under a place of the window (-1 … 1), or -1. */
  function tapped(x: number, y: number, isNdc = false) {
    if (isNdc) ray.setFromCamera(ndc.set(x, y), camera); else aimRay(x, y);
    if (!ray.ray.intersectPlane(floor, hitAt)) return -1;
    play.board.group.worldToLocal(hitAt);
    return play.board.hit(hitAt.x, hitAt.z);
  }
  const boom = (p: THREE.Vector3, n: number, power: number, size: number) => burst.fire(p, right.setFromMatrixColumn(camera.matrixWorld, 0), up.setFromMatrixColumn(camera.matrixWorld, 1), n, power, size);
  play.onWin = () => { rollTo += Math.PI * 4; boom(spot.set(BOARD.x, BOARD.y + 1.5, BOARD.z), 60, 13, 0.62); };

  function loop(t: number) {
    if (dead) return;
    frame = requestAnimationFrame(loop);
    const step = (t - last) / 1000;
    last = t;
    const y = window.scrollY - rootTop;
    if (y > root.offsetHeight || document.hidden) return;
    draw(Math.min(0.05, Math.max(0.001, step)));
    if (!shown) { shown = true; tell({ ready: true }); }
    // Too slow for this device? Then a few pixels less, once in a while, instead of a jerky film.
    if (step < 0.1 && time > 2.5) { slow += step; if (++count === 50) { if (slow / count > 0.0205 && ratio > 0.8) { ratio = Math.max(0.8, ratio * 0.84); renderer.setDrawingBufferSize(W, H, ratio); } slow = count = 0; } }
  }

  resize();
  /* Everything is drawn once, tiny and unseen, one thing after the other, so that nothing has to be made while somebody scrolls. */
  const all = [back, field.mesh, letter.group, demo.group, play.root, lands.group, wall.mesh, guide.trail, burst.mesh], culled: THREE.Object3D[] = [];
  all.forEach((o) => (o.visible = true));
  scene.traverse((o) => { if (o.frustumCulled) { culled.push(o); o.frustumCulled = false; } });
  camAt(0, C);
  applyCamera();
  for (const one of all) { renderer.compile(one, camera, scene); await breathe(); }
  await renderer.compileAsync(scene, camera);
  renderer.setViewport(0, 0, 8, 8);
  for (const one of all) {
    if (gone()) return void renderer.dispose();
    all.forEach((o) => (o.visible = o === one));
    renderer.shadowMap.needsUpdate = one === demo.group || one === play.root;
    renderer.render(scene, camera);
    await breathe();
  }
  renderer.setViewport(0, 0, W, H);
  culled.forEach((o) => (o.frustumCulled = true));
  burst.mesh.visible = false;
  demo.dirty = true;
  if (gone()) return void renderer.dispose();
  addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  last = performance.now();
  frame = requestAnimationFrame(loop);

  const watch = new ResizeObserver(() => { const box = canvas.parentElement!; if (box.clientWidth !== W || box.clientHeight !== H) resize(); else measure(); });
  watch.observe(canvas.parentElement!);
  watch.observe(root);

  return {
    /** A tap somewhere on the page: on the board it plays, anywhere else little arrows fly. */
    tap(x: number, y: number) {
      if (T > 1.95 && T < 2.75) { play.tap(tapped(x, y)); return; }
      aimRay(x, y);
      boom(spot.copy(ray.ray.origin).addScaledVector(ray.ray.direction, 9), 12, 5.5, 0.42);
      if (T < 0.7) rollTo += Math.PI * 2;
    },
    over: () => play.hover >= 0,
    hint: () => play.hint(),
    /** For the keyboard: takes the arrow the hint points at. */
    go() { play.tap(play.hinted >= 0 ? play.hinted : play.hint()); },
    level(n: number) { play.load(n); },
    wear(skin: Skin) { tell({ skin }); guide.wear(skin); rollTo += Math.PI * 2; },
    turn(dx: number, dt: number) { dragged = 1; spin += dx * 0.009; spinV = lerp(spinV, (dx * 0.009) / Math.max(0.008, dt), 0.4); },
    drop() { dragged = 0; },
    state: () => ({ T, ratio, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, programs: renderer.info.programs?.length }),
    dispose() {
      dead = true;
      cancelAnimationFrame(frame);
      watch.disconnect();
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); [o.material].flat().forEach((m: THREE.Material) => m.dispose()); } });
      renderer.dispose();
      tell({ ready: false });
    },
  };
}
