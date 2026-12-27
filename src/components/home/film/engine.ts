/**
 * The film of the home page: some two thousand small tiles that are a ribbon at first and then fly together into whatever a scene shows.
 * One draw call and no 3D library. Where every tile lies in every scene is worked out once (scenes.ts) and kept in a texture;
 * the graphics card mixes two scenes, so scrolling costs the processor next to nothing.
 *
 * Units: the picture is 2 high, y up, (0,0) in the middle, z towards the viewer.
 */
export const TEXELS = 6;

const VERT = `#version 300 es
precision highp float; precision highp sampler2D;
layout(location=0) in vec4 aShape; layout(location=1) in vec3 aRing;
uniform sampler2D uPose; uniform mat4 uView; uniform vec4 uMouse; uniform vec4 uRibbon; uniform vec3 uMix; uniform float uTime, uCam, uIntro, uLight; uniform vec2 uAspect; uniform float uTwist, uTurn;
out vec3 vN; out vec3 vP; out vec4 vUv; out vec3 vColor; flat out vec4 vArt; out float vFar;
const float PI = 3.14159265;
struct Pose { vec3 p; vec4 q; vec3 s; float r; vec4 uv; float layer; vec4 color; };
vec4 at(int s, int k) { return texelFetch(uPose, ivec2(gl_InstanceID, s * ${TEXELS} + k), 0); }
float rnd(float n) { return fract(sin(float(gl_InstanceID) * 12.9898 + n * 78.233) * 43758.5453); }
vec3 turn(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec4 mul(vec4 a, vec4 b) { return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }
vec4 spin(vec3 axis, float a) { return vec4(axis * sin(a * .5), cos(a * .5)); }
vec4 quat(vec3 x, vec3 y, vec3 z) { float t = x.x + y.y + z.z; vec4 q;
  if (t > 0.) { float s = sqrt(t + 1.) * 2.; q = vec4((y.z - z.y) / s, (z.x - x.z) / s, (x.y - y.x) / s, .25 * s); }
  else if (x.x > y.y && x.x > z.z) { float s = sqrt(1. + x.x - y.y - z.z) * 2.; q = vec4(.25 * s, (y.x + x.y) / s, (z.x + x.z) / s, (y.z - z.y) / s); }
  else if (y.y > z.z) { float s = sqrt(1. + y.y - x.x - z.z) * 2.; q = vec4((y.x + x.y) / s, .25 * s, (z.y + y.z) / s, (z.x - x.z) / s); }
  else { float s = sqrt(1. + z.z - x.x - y.y) * 2.; q = vec4((z.x + x.z) / s, (z.y + y.z) / s, .25 * s, (x.y - y.x) / s); }
  return normalize(q); }
vec3 curve(float a) { return vec3(uRibbon.z * sin(a) + .12 * cos(2. * a), uRibbon.w * sin(2. * a + .55) + .3 * cos(a), 1.35 * cos(a) - .75); }
Pose load(int s) {
  Pose o; vec4 a = at(s, 0), q = at(s, 1), c = at(s, 2), k = at(s, 5); o.uv = at(s, 3); o.color = at(s, 4); o.p = a.xyz; o.q = q; o.s = vec3(c.xy, a.w); o.r = c.z; o.layer = c.w;
  if (k.x == 1.) { // the ribbon: p.x is how far along, p.y how far across
    float u = a.x * 2. * PI + uTime * .055, e = .01; vec3 d = (curve(u + e) - curve(u - e)) / (2. * e), t = normalize(d), b = normalize(cross(t, vec3(0., 1., .15))), n = cross(b, t); float w = u + uTwist + .25 * sin(uTime * .21), l = length(d);
    vec3 side = cos(w) * b + sin(w) * n; float wide = k.y * (1. + .22 * sin(u * 2. + 1.));
    o.p = vec3(uRibbon.xy, 0.) + curve(u) + side * a.y * wide; o.q = quat(t, side, cross(t, side)); o.s = vec3(l * k.z, wide * k.w, a.w); 
    // plain on one side, coloured on the other
    vec3 plain = mix(vec3(.17, .16, .22) + o.color.rgb * .07, vec3(.95, .945, .96), uLight); if (aRing.y > 0. && k.x > 0. && o.uv.x > .5) o.color = vec4(plain, 0.);
    o.p += cross(t, side) * (.035 * sin(a.y * 5. + u * 7. - uTime * .9) + a.z);
  } else if (k.x == 2.) { vec4 r = spin(normalize(vec3(.12, 1., .05)), uTime * .16); vec3 c0 = k.yzw; o.p = c0 + turn(r, a.xyz - c0) * (1. + .035 * sin(uTime * 1.6 - a.y * 7.)); o.q = mul(r, q); float beat = pow(.5 + .5 * sin(uTime * 1.4 - (a.y - c0.y) * 5. + rnd(7.) * 1.2), 6.); o.color.a += beat; o.s.xy *= 1. + .25 * beat; }
  else if (k.x == 3.) { float g = rnd(3.) * 6.28; o.p += .06 * vec3(sin(uTime * .3 + g), cos(uTime * .24 + g * 2.), sin(uTime * .27 + g * 3.)); o.q = mul(spin(normalize(vec3(rnd(4.) - .5, rnd(5.) - .5, rnd(6.) - .5)), uTime * .3 + g), q); }
  else { if (k.x == 4.) o.color.rgb = mix(o.color.rgb, vec3(.17, .09, .36), uLight); /* letters of the logo: dark on a white page */ o.p.y += .009 * sin(uTime * .8 + k.y * 2.1); o.p.z += .012 * sin(uTime * .6 + k.y * 1.3); }
  return o; }
void main() {
  Pose a = load(int(uMix.x)); Pose b = load(int(uMix.y)); float T = uMix.z;
  float late = clamp(.62 * (b.p.x / uAspect.x * .5 + .5) + .38 * rnd(1.), 0., 1.), t = clamp(T * 1.9 - late * .9, 0., 1.); t = t * t * t * (t * (t * 6. - 15.) + 10.);
  float mid = sin(PI * t); vec3 away = vec3(rnd(8.) - .5, rnd(9.) - .5, rnd(10.) * .9);
  // on the way every tile swings around the middle, like leaves in a turn of wind
  vec3 p = mix(a.p, b.p, t); float swing = mid * (1.15 + .5 * rnd(13.)) * uTurn, sc = cos(swing), ss = sin(swing); vec3 hub = vec3(mix(a.p.x, b.p.x, .5) * .25, 0., -.2), rel = p - hub; p = hub + vec3(rel.x * sc + rel.z * ss, rel.y + mid * .34 * sin(rel.x * 2.2 + rnd(14.) * 1.5), rel.z * sc - rel.x * ss) + mid * away * vec3(.5, .55, .7); if (dot(a.q, b.q) < 0.) b.q = -b.q; vec4 q = normalize(mix(a.q, b.q, t)); q = mul(spin(normalize(vec3(rnd(2.) - .5, .7, rnd(5.) - .5)), t * 2. * PI), q);
  vec3 s = mix(a.s, b.s, t) * (1. - .25 * mid); float r = mix(a.r, b.r, t); vec4 color = mix(a.color, b.color, t);
  // the start: the tiles come in from the right, one after the other
  float in0 = clamp(uIntro * 1.7 - rnd(11.) * .7, 0., 1.); in0 = 1. - pow(1. - in0, 4.); p = mix(p * 1.5 + vec3(2.2, (rnd(12.) - .5) * 1.5, 1.8), p, in0); s *= in0; if (in0 < 1.) q = mul(spin(vec3(0., 1., 0.), (1. - in0) * 4.), q);
  vec4 c = uView * vec4(p, 1.); vec2 to = (c.xy / c.w - uMouse.xy) * uAspect; float push = uMouse.z * exp(-dot(to, to) * 26.); vec3 n = turn(q, vec3(0., 0., 1.)); p += n * push * .13 * (n.z < 0. ? -1. : 1.); q = mul(spin(vec3(-to.y, to.x, 0.) * 2.2 * push, 1.), q); q = normalize(q);
  r = min(r, min(s.x, s.y)); float bev = min(min(r, s.z), .012); vec2 rim = aShape.xy * (s.xy - r) + aShape.zw * (r - aRing.x * bev);
  vec3 local = vec3(rim, aRing.y * (s.z - aRing.z * bev)), nn = aRing.z > .5 ? vec3(aShape.zw, 0.) : vec3(0., 0., aRing.y); vec3 w = p + turn(q, local);
  vN = turn(q, nn); vP = w; vec2 f = local.xy / max(s.xy, vec2(1e-5)) * .5 + .5; f.y = 1. - f.y; vUv = vec4(a.uv.xy + f * a.uv.zw, b.uv.xy + f * b.uv.zw); vColor = color.rgb; vArt = vec4(a.layer, b.layer, t, color.a + push * .5);
  gl_Position = uView * vec4(w, 1.); vFar = clamp((-w.z - .3) / 2.6, 0., 1.);
}`;

const FRAG = `#version 300 es
precision highp float; precision highp sampler2DArray;
in vec3 vN; in vec3 vP; in vec4 vUv; in vec3 vColor; flat in vec4 vArt; in float vFar;
uniform sampler2DArray uArt; uniform float uCam, uLight; uniform vec3 uFog; uniform vec3 uTint; out vec4 o;
vec3 env(vec3 d) { // a studio: a warm lamp on the right, a violet one on the left, a long white window above
  vec3 c = mix(vec3(.012, .011, .02), vec3(.62, .62, .66), uLight);
  c += vec3(1., .5, .16) * 3.4 * pow(max(dot(d, normalize(vec3(.85, .15, .42))), 0.), 9.);
  c += vec3(.36, .2, 1.) * 3.2 * pow(max(dot(d, normalize(vec3(-.8, .1, .5))), 0.), 5.);
  c += vec3(1., .22, .5) * 1.5 * pow(max(dot(d, normalize(vec3(.1, -.9, .35))), 0.), 4.);
  c += vec3(1., .97, .94) * 2.6 * exp(-pow((d.y - .62) / .13, 2.)) * smoothstep(-.9, .5, d.z); return c; }
void main() {
  vec3 n = normalize(vN), v = normalize(vec3(0., 0., uCam) - vP); if (dot(n, v) < 0.) n = -n; float nv = max(dot(n, v), 0.), fres = pow(1. - nv, 5.);
  vec3 r = reflect(-v, n), l = env(r), base = vColor * vColor; float shine = mix(.34, .16, uLight);
  float key = max(dot(n, normalize(vec3(.35, .6, .7))), 0.);
  vec3 c = base * (mix(.32, .55, uLight) + mix(.75, .55, uLight) * key) + l * (shine * (.25 + .75 * nv) + .5 * fres) * mix(vec3(1.), base + .3, .55); c += base * vArt.w * 1.5; float alpha = 1.;
  float layer = vArt.z < .5 ? vArt.x : vArt.y; vec2 uv = vArt.z < .5 ? vUv.xy : vUv.zw;
  if (layer >= 0.) { vec4 a = texture(uArt, vec3(uv, layer)); float face = smoothstep(.6, .95, abs(normalize(vN).z)) , seen = 1. - smoothstep(.0, .5, 2. * min(vArt.z, 1. - vArt.z)); vec3 art = a.rgb / max(a.a, .001); art *= art; vec3 on = art * (1. + vArt.w * .35) + l * (.006 + .3 * fres); vec3 rim = art * .82 + l * .02; vec3 shown = mix(rim, on, step(.5, abs(nv * 0. + face) + step(.7, nv))); c = mix(shown, art * .5 + c * .6, 1. - seen); alpha = mix(1., a.a, seen); if (alpha < .02) discard; }
  c = mix(c, uFog, vFar * .92); c = c / (1. + max(max(c.r, max(c.g, c.b)) - .85, 0.) * .6); o = vec4(sqrt(clamp(c, 0., 1.)) * alpha, alpha);
}`;

/* soft shadows behind the panels, and light on the ground of the picture */
const VERT2 = `#version 300 es
precision highp float; precision highp sampler2D; layout(location=0) in vec2 aAt; layout(location=1) in vec4 aBox; layout(location=2) in vec4 aTurn; layout(location=3) in vec4 aMore; uniform mat4 uView; uniform vec3 uMix; uniform float uTime; out vec2 vAt; flat out vec4 vBox; flat out float vOn;
vec3 turn(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main() { float on = aMore.z == uMix.x ? 1. - smoothstep(.0, .35, uMix.z) : aMore.z == uMix.y ? smoothstep(.7, 1., uMix.z) : 0.; float soft = aMore.w; vec2 h = aMore.xy + soft; vAt = aAt * h; vBox = vec4(aMore.xy, soft, 0.); vOn = on; vec3 p = aBox.xyz + turn(aTurn, vec3(aAt * h, 0.)); gl_Position = on > 0. ? uView * vec4(p, 1.) : vec4(2., 2., 2., 1.); }`;
const FRAG2 = `#version 300 es
precision highp float; in vec2 vAt; flat in vec4 vBox; flat in float vOn; uniform float uLight; out vec4 o;
void main() { vec2 d = abs(vAt) - vBox.xy + vBox.z * .6; float s = length(max(d, 0.)) + min(max(d.x, d.y), 0.); float a = 1. - smoothstep(-vBox.z * .55, vBox.z * 1.5, s); o = vec4(0., 0., 0., a * a * vOn * mix(.72, .26, uLight)); }`;

function shape() {
  const q = 3, ring: number[][] = [], v: number[] = [], ix: number[] = [], n = 4 * (q + 1);
  for (let c = 0; c < 4; c++) for (let i = 0; i <= q; i++) { const a = (c + i / q) * Math.PI / 2; ring.push([c === 0 || c === 3 ? 1 : -1, c < 2 ? 1 : -1, Math.cos(a), Math.sin(a)]); }
  // front face, the two edges of the side, back face: [taken in, front or back, belongs to the side]
  for (const [inset, z, side] of [[1, 1, 0], [0, 1, 1], [0, -1, 1], [1, -1, 0]]) for (const r of ring) v.push(...r, inset, z, side);
  for (let i = 1; i < n - 1; i++) ix.push(0, i, i + 1, 3 * n, 3 * n + i + 1, 3 * n + i);
  for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = k * n + i, b = k * n + j; ix.push(a, a + n, b, b, a + n, b + n); }
  return { v: new Float32Array(v), ix: new Uint16Array(ix) };
}

export function createFilm(canvas: HTMLCanvasElement, art: { width: number; height: number; layers: number }) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const build = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }
    gl.linkProgram(p);
    return p;
  };
  const tiles = build(VERT, FRAG), soft = build(VERT2, FRAG2);
  const at = (p: WebGLProgram) => { const m = new Map<string, WebGLUniformLocation | null>(); return (n: string) => { if (!m.has(n)) m.set(n, gl.getUniformLocation(p, n)); return m.get(n)!; }; };
  const u = at(tiles), w = at(soft), { v, ix } = shape();
  const body = gl.createVertexArray(); gl.bindVertexArray(body);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 28, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 16);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
  const flat = gl.createVertexArray(), boxes = gl.createBuffer(); gl.bindVertexArray(flat);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, boxes); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i + 1, 1); }
  const pose = gl.createTexture(), pictures = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, pose); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, pictures); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 5, gl.RGBA8, art.width, art.height, art.layers);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fine = gl.getExtension("EXT_texture_filter_anisotropic"); if (fine) gl.texParameterf(gl.TEXTURE_2D_ARRAY, fine.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  const waits = gl.getExtension("KHR_parallel_shader_compile");
  let count = 0, shadows = 0;
  const FOV = 0.52, CAM = 1 / Math.tan(FOV / 2);

  return {
    /** false while the graphics card is still preparing the programs */
    ready: () => !waits || [tiles, soft].every((p) => gl.getProgramParameter(p, waits.COMPLETION_STATUS_KHR)),
    works: () => [tiles, soft].every((p) => gl.getProgramParameter(p, gl.LINK_STATUS)),
    /** makes room for the places of all tiles in all scenes */
    room(tiles: number, scenes: number) {
      count = tiles; shadows = 0;
      gl.activeTexture(gl.TEXTURE0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, tiles, scenes * TEXELS, 0, gl.RGBA, gl.FLOAT, null);
    },
    scene(s: number, data: Float32Array) { gl.activeTexture(gl.TEXTURE0); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, s * TEXELS, count, TEXELS, gl.RGBA, gl.FLOAT, data); },
    shadows(list: number[]) { shadows = list.length / 12; gl.bindBuffer(gl.ARRAY_BUFFER, boxes); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(list), gl.STATIC_DRAW); },
    picture(layer: number, img: ImageBitmap | HTMLCanvasElement | HTMLImageElement) {
      gl.activeTexture(gl.TEXTURE1); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, art.width, art.height, 1, gl.RGBA, gl.UNSIGNED_BYTE, img);
    },
    sharpen() { gl.activeTexture(gl.TEXTURE1); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); },
    draw(f: { from: number; to: number; t: number; time: number; intro: number; mouse: [number, number, number]; sway: [number, number]; light: number; ribbon: [number, number, number, number] }) {
      const W = canvas.width, H = canvas.height, aspect = W / H, [sx, sy] = f.sway;
      gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      // the camera swings a little around the middle with the mouse
      const cx = Math.cos(sx), nx = Math.sin(sx), cy = Math.cos(sy), ny = Math.sin(sy), near = 0.1, far = 20, k = (far + near) / (near - far), m = (2 * far * near) / (near - far);
      const r = [cx, ny * nx, -cy * nx, 0, cy, ny, nx, -ny * cx, cy * cx]; // columns of the turn
      const view = new Float32Array(16);
      for (let c = 0; c < 3; c++) { const [a, b, z] = [r[c * 3], r[c * 3 + 1], r[c * 3 + 2]]; view.set([(a * CAM) / aspect, b * CAM, z * k, -z], c * 4); }
      view.set([0, 0, -CAM * k + m, CAM], 12);
      gl.useProgram(tiles); gl.bindVertexArray(body); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
      gl.uniform1i(u("uPose"), 0); gl.uniform1i(u("uArt"), 1); gl.uniformMatrix4fv(u("uView"), false, view); gl.uniform4f(u("uMouse"), f.mouse[0], f.mouse[1], f.mouse[2], 0); gl.uniform4f(u("uRibbon"), ...f.ribbon);
      gl.uniform3f(u("uMix"), f.from, f.to, f.t); gl.uniform1f(u("uTime"), f.time); gl.uniform1f(u("uCam"), CAM); gl.uniform1f(u("uIntro"), f.intro); gl.uniform2f(u("uAspect"), aspect, 1); gl.uniform1f(u("uLight"), f.light); gl.uniform1f(u("uTwist"), 4.2); gl.uniform1f(u("uTurn"), f.to % 2 ? 1 : -1);
      const fog = f.light * 0.93; gl.uniform3f(u("uFog"), 0.0006 + fog, 0.0006 + fog, 0.0014 + fog * 1.01);
      gl.drawElementsInstanced(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0, count);
      if (shadows) { gl.useProgram(soft); gl.bindVertexArray(flat); gl.depthMask(false); gl.uniformMatrix4fv(w("uView"), false, view); gl.uniform3f(w("uMix"), f.from, f.to, f.t); gl.uniform1f(w("uLight"), f.light); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, shadows); }
    },
    end() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
