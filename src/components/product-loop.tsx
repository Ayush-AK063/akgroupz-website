"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

const REST = 5500; // how long a card stays, in ms
const GAP = 24;

/**
 * Big product cards at one place, one after the other: 1, 2, 1, 2 … The next one always comes in from the right and the loop never runs back.
 * It moves by itself while it is on the screen, and by a swipe, a drag, a sideways wheel or the names below it.
 * The browser does all the moving (CSS transitions, and an animation of the line below the name that also counts the time), so nothing runs per frame.
 */
export function ProductLoop({ items, className = "" }: { items: { name: string; card: ReactNode }[]; className?: string }) {
  const n = items.length;
  const box = useRef<HTMLDivElement>(null), cards = useRef<(HTMLDivElement | null)[]>([]), bars = useRef<(HTMLSpanElement | null)[]>([]);
  const [on, setOn] = useState(0);
  // where the loop stands (p, in cards, only ever growing), where it goes (to), and what holds it back
  const s = useRef({ p: 0, to: 0, seen: false, calm: true, clock: null as Animation | null, moving: false, wish: -1, timer: 0, held: false, down: null as null | { x: number; y: number; id: number; v: number; last: number; t: number }, dragged: false }).current;

  /** Puts every card where it belongs when the loop stands at p: at once, or gliding there. The gliding is a CSS transition, which the graphics card does alone. */
  function place(p: number, glide = 0, left = false) {
    s.p = p;
    cards.current.forEach((el, i) => {
      if (!el) return;
      let o = (((i - p) % n) + n) % n;
      if (o > n - 1 || (left && o > n - 1.5)) o -= n; // it leaves on the left
      const far = Math.min(1, Math.abs(o));
      el.style.transition = glide ? `transform ${glide}ms cubic-bezier(0.6, 0, 0.15, 1), opacity ${glide}ms cubic-bezier(0.6, 0, 0.15, 1)` : "none";
      el.style.opacity = String(Math.max(0.001, 1 - far * far)); // never quite 0: the browser then has the card painted before it comes in
      el.style.transform = `translate3d(calc(${o * 100}% + ${o * GAP}px), 0, 0)`;
    });
  }
  function move(to: number, duration: number) {
    const left = to !== s.to || s.p < to, ms = s.calm ? 0 : duration * 1000;
    s.moving = true;
    s.clock?.cancel();
    s.to = to;
    setOn(to % n);
    void box.current!.offsetWidth; // the start has to be on the page before the glide begins
    place(to, ms, left);
    s.timer = window.setTimeout(() => {
      place(to);
      s.moving = false;
      const wish = s.wish;
      s.wish = -1;
      if (wish >= 0 && wish !== s.to % n) go(wish);
      else wait();
    }, ms + 30);
  }
  const next = (steps = 1, duration = 1.1) => { if (!s.moving && n > 1) move(s.to + steps, duration); };

  /** To card i, forwards. Asked for while the loop is moving, it goes there right after. */
  function go(i: number) {
    if (s.moving) s.wish = i;
    else if (i !== s.to % n) next((((i - s.to) % n) + n) % n);
  }

  /** The line under the name fills while the card rests; when it is full, the next card comes. */
  function wait() {
    if (n < 2 || s.calm) return;
    s.clock?.cancel();
    s.clock = bars.current[s.to % n]!.animate({ transform: ["scaleX(0)", "scaleX(1)"] }, { duration: REST, fill: "forwards" });
    s.clock.onfinish = () => next();
    hold();
  }
  /** The time stands still while nobody sees the loop, or somebody is about to use the card. */
  function hold() {
    if (s.clock?.playState !== "running" && s.clock?.playState !== "paused") return;
    if (s.seen && !s.held && !s.down) s.clock.play();
    else s.clock.pause();
  }

  useEffect(() => {
    s.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    place(0);
    wait();
    const watch = new IntersectionObserver(([e]) => { s.seen = e.isIntersecting; hold(); if (s.seen) box.current?.querySelectorAll("img").forEach((img) => img.decode().catch(() => {})); }, { threshold: 0.35 });
    watch.observe(box.current!);
    return () => { watch.disconnect(); clearTimeout(s.timer); s.clock?.cancel(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* sideways on a trackpad: one push, one card */
  const forward = useRef(next);
  useEffect(() => { forward.current = next; });
  useEffect(() => {
    const el = box.current!;
    let sum = 0, late = 0, done = false;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (e.timeStamp - late > 180) { sum = 0; done = false; }
      late = e.timeStamp;
      sum += e.deltaX;
      if (!done && sum > 40) { done = true; forward.current(); }
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, []);

  function keep(held: boolean) {
    if (held === s.held) return;
    s.held = held;
    hold();
  }

  /* finger or mouse */
  function down(e: PointerEvent) {
    s.dragged = false;
    if (s.moving || n < 2 || (e.pointerType === "mouse" && e.button !== 0)) return;
    s.down = { x: e.clientX, y: e.clientY, id: e.pointerId, v: 0, last: e.clientX, t: e.timeStamp };
    hold();
  }
  function drag(e: PointerEvent) {
    if (e.pointerType === "mouse") keep(!!(e.target as HTMLElement).closest("a")); // do not take a link away from under the mouse
    const d = s.down;
    if (!d || d.id !== e.pointerId) return;
    const dx = d.x - e.clientX;
    if (!s.dragged) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(d.y - e.clientY)) return;
      s.dragged = true;
      e.currentTarget.setPointerCapture(d.id);
    }
    if (e.timeStamp > d.t) d.v = d.v * 0.6 + ((d.last - e.clientX) / (e.timeStamp - d.t)) * 0.4;
    d.last = e.clientX;
    d.t = e.timeStamp;
    const part = dx / (box.current!.offsetWidth + GAP);
    place(s.to + (part > 0 ? Math.min(1, part) : Math.max(-0.05, part * 0.15))); // backwards it only gives way a little
  }
  function up() {
    const d = s.down;
    s.down = null;
    if (!d || !s.dragged) return hold();
    setTimeout(() => { s.dragged = false; }, 60); // the click that follows a drag is not meant for the link
    const part = s.p - s.to;
    if (part > 0.18 || (part > 0.02 && d.v > 0.35)) move(s.to + 1, 0.35 + 0.45 * (1 - part));
    else move(s.to, 0.4);
  }

  return (
    <div
      ref={box}
      role="group"
      aria-roledescription="carousel"
      aria-label="Our products"
      className={className}
      onPointerDown={down}
      onPointerMove={drag}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") keep(false); }}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) keep(true); }}
      onBlur={() => keep(false)}
      onDragStart={(e) => e.preventDefault()}
      onClickCapture={(e) => { if (s.dragged) { e.preventDefault(); e.stopPropagation(); s.dragged = false; } }}
    >
      <div className="grid touch-pan-y select-none">
        {items.map((item, i) => (
          <div key={item.name} ref={(el) => { cards.current[i] = el; }} inert={i !== on} className="col-start-1 row-start-1 min-w-0 will-change-[transform,opacity]" style={{ opacity: i ? 0.001 : 1, transform: i ? `translateX(${i * 100}%)` : undefined }}>
            {item.card}
          </div>
        ))}
      </div>
      {n > 1 && (
        <div className="mt-3 flex justify-center gap-3 md:mt-5">
          {items.map((item, i) => (
            <button key={item.name} type="button" aria-current={i === on} onClick={() => go(i)} className={`px-1 py-2 text-sm transition-opacity duration-500 ${i === on ? "" : "opacity-60 hover:opacity-100"}`}>
              {item.name}
              <span className="relative mt-2 block h-0.5 w-24 overflow-hidden rounded-full">
                <span className="absolute inset-0 bg-current opacity-20" />
                <span ref={(el) => { bars.current[i] = el; }} className={`relative block h-full origin-left rounded-full bg-current ${i === on ? "motion-reduce:!transform-none" : ""}`} style={{ transform: "scaleX(0)" }} />
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
