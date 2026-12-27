import { createFilm } from "./engine";
import { plans } from "./plans";
import { layOut } from "./scenes";

const pictures = ["brand", "web", "app", "store", "ai", "admin"];
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Runs the film in `canvas`, led by the scroll position: every [data-scene] in `story` is a scene, complete while its middle is near the middle of the screen. */
export function startFilm(canvas: HTMLCanvasElement, story: HTMLElement) {
  const phone = innerWidth < 1024 && innerHeight > innerWidth, sharp = Math.min(devicePixelRatio, phone ? 2 : 1.5), big = innerWidth * sharp > 1300;
  const film = createFilm(canvas, big ? { width: 1600, height: 1000, layers: 6 } : { width: 960, height: 600, layers: 6 });
  if (!film) return null;
  const root = document.documentElement, count = phone ? 1200 : 2520, steps = [...story.querySelectorAll<HTMLElement>("[data-scene]")];
  let quality = 1, frame = 0, seen = true, last = 0, time = 0, intro = 0, at = -1, light = root.dataset.theme === "light" ? 1 : 0, aspect = 0, middles: number[] = [], slow = 0, frames = 0, ended = false, known = new Set<number>();
  const mouse = { x: 0, y: 0, on: 0, want: 0, sx: 0, sy: 0 };

  // one scene per frame, the first ones first
  let turn = 0;
  const arrange = () => {
    const mine = ++turn, all = plans(aspect, count), shadows: number[] = [], near = Math.max(0, Math.round(at)), order = all.map((_, i) => i).sort((a, b) => Math.abs(a - near) - Math.abs(b - near));
    film.room(count, all.length); known = new Set();
    const next = () => { if (mine !== turn || ended) return; const i = order.shift(); if (i === undefined) return film.shadows(shadows); film.scene(i, layOut(all[i](), i, count, shadows)); known.add(i); requestAnimationFrame(next); };
    next();
  };
  const measure = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = Math.round(w * sharp * quality); canvas.height = Math.round(h * sharp * quality);
    const top = story.getBoundingClientRect().top + scrollY;
    middles = steps.map((s) => top + s.offsetTop + s.offsetHeight / 2);
    if (Math.abs(aspect - w / h) > 0.02) { aspect = w / h; arrange(); }
  };
  const where = () => {
    const y = scrollY + innerHeight / 2;
    if (y <= middles[0]) return 0;
    for (let i = 1; i < middles.length; i++) if (y < middles[i]) return i - 1 + clamp(((y - middles[i - 1]) / (middles[i] - middles[i - 1]) - 0.16) / 0.62);
    return middles.length - 1;
  };
  const draw = (now: number) => {
    frame = seen && !document.hidden && !ended ? requestAnimationFrame(draw) : 0;
    const passed = last ? now - last : 16.7, dt = Math.min(0.05, passed / 1000); last = now;
    if (!film.ready()) return;
    if (at < 0) at = where();
    if (!known.has(Math.floor(at)) || !known.has(Math.min(steps.length - 1, Math.floor(at) + 1))) return;
    time += dt; intro = Math.min(1, intro + dt / 1.9);
    const to = where(); at += (to - at) * (1 - Math.exp(-dt * 6.5)); if (Math.abs(to - at) < 0.0005) at = to;
    light += ((root.dataset.theme === "light" ? 1 : 0) - light) * (1 - Math.exp(-dt * 7));
    mouse.on += (mouse.want - mouse.on) * (1 - Math.exp(-dt * 6)); const ease = 1 - Math.exp(-dt * 3.5); mouse.sx += (mouse.x * 0.09 * mouse.want - mouse.sx) * ease; mouse.sy += (mouse.y * 0.05 * mouse.want - mouse.sy) * ease;
    const from = Math.min(steps.length - 2, Math.floor(at));
    film.draw({ from, to: from + 1, t: at - from, time, intro, mouse: [mouse.x, mouse.y, mouse.on], sway: [mouse.sx, mouse.sy], light, ribbon: aspect < 0.8 ? [0.24, 0.5, 0.46, 0.22] : [aspect * 0.57, 0.27, 1.42, 0.5] });
    // too slow for this device: fewer pixels
    if (intro === 1 && passed < 200) { slow += passed; if (++frames === 45) { if (slow / frames > 21 && quality > 0.55) { quality *= 0.8; measure(); } slow = frames = 0; } }
  };
  const wake = () => { if (!frame && seen && !document.hidden && !ended) { last = 0; slow = frames = 0; frame = requestAnimationFrame(draw); } };
  const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = 1 - (e.clientY / innerHeight) * 2; mouse.want = 1; };
  const leave = () => { mouse.want = 0; };

  measure();
  const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }); watch.observe(story);
  const size = new ResizeObserver(() => measure()); size.observe(canvas); size.observe(story);
  addEventListener("pointermove", move, { passive: true }); root.addEventListener("pointerleave", leave); document.addEventListener("visibilitychange", wake); wake();

  // the pictures come afterwards, one at a time, so that nothing waits for them
  void (async () => {
    for (const [i, name] of pictures.entries()) {
      const img = await createImageBitmap(await (await fetch(`/home/film-${name}-${big ? 1600 : 960}.webp`)).blob(), { premultiplyAlpha: "premultiply" });
      await new Promise((r) => requestAnimationFrame(r)); if (ended) return;
      film.picture(i, img); img.close();
    }
    film.sharpen();
  })().catch(() => {});

  return () => { ended = true; cancelAnimationFrame(frame); watch.disconnect(); size.disconnect(); removeEventListener("pointermove", move); root.removeEventListener("pointerleave", leave); document.removeEventListener("visibilitychange", wake); film.end(); };
}
