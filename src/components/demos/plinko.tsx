"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Btn, calm, Fact, GOLD, LILAC } from "./kit";

const ROWS = 12, W = 640, H = 470, TOP = 34, GAP = 24, STEP = 40, FLOOR = H - 6, ROOM = 108; // ROOM: height for the columns
/** How many of the 4,096 ways end in each slot: 1, 12, 66, 220 … */
const WAYS = Array.from({ length: ROWS + 1 }, (_, k) => { let n = 1; for (let i = 0; i < k; i++) n = (n * (ROWS - i)) / (i + 1); return n; });
const ALL = 2 ** ROWS;
type Chip = { path: number[]; at: number };

/** A chip that meets a peg goes left or right. Drop one, then two hundred, and the hill in the middle appears by itself. */
export default function Plinko() {
  const canvas = useRef<HTMLCanvasElement>(null), chips = useRef<Chip[]>([]), wait = useRef(0), raf = useRef(0), counts = useRef<number[]>(Array(ROWS + 1).fill(0));
  const [bins, setBins] = useState<number[]>(() => Array(ROWS + 1).fill(0));

  const draw = useCallback(() => {
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    c.clearRect(0, 0, W, H);
    const total = counts.current.reduce((a, b) => a + b, 0), high = Math.max(6, ...counts.current, (WAYS[ROWS / 2] / ALL) * total), x0 = W / 2;
    c.fillStyle = "rgba(255,255,255,.34)";
    for (let r = 0; r < ROWS; r++) for (let k = 0; k <= r; k++) { c.beginPath(); c.arc(x0 + (k - r / 2) * STEP, TOP + r * GAP, 3, 0, 7); c.fill(); }
    counts.current.forEach((n, k) => {
      const x = x0 + (k - ROWS / 2) * STEP, h = (n / high) * ROOM;
      c.fillStyle = "rgba(255,255,255,.08)"; c.fillRect(x - 12, FLOOR - 3, 24, 3);
      if (n) { c.fillStyle = LILAC; c.beginPath(); c.roundRect(x - 12, FLOOR - h, 24, h, [4, 4, 0, 0]); c.fill(); }
    });
    if (total > 20) { // what the maths expects
      c.strokeStyle = GOLD; c.lineWidth = 2; c.beginPath();
      WAYS.forEach((w, k) => c.lineTo(x0 + (k - ROWS / 2) * STEP, FLOOR - ((w / ALL) * total * ROOM) / high));
      c.stroke();
    }
    c.fillStyle = GOLD;
    for (const { path, at } of chips.current) {
      if (at < 0) continue;
      const r = Math.min(ROWS - 1, Math.floor(at)), f = Math.min(1, at - r), before = path.slice(0, r).reduce((a, b) => a + b, 0) - r / 2, x = x0 + (before + (path[r] - 0.5) * f) * STEP;
      c.beginPath(); c.arc(x, TOP - 10 + r * GAP + GAP * f * f - Math.sin(f * Math.PI) * 5, 6, 0, 7); c.fill();
    }
  }, []);

  const run = useCallback(() => {
    if (raf.current) return;
    let was = performance.now();
    const step = (now: number) => {
      const dt = Math.min(50, now - was) / 1000;
      was = now;
      if (wait.current > 0) for (let i = 0; i < 2 && wait.current > 0; i++, wait.current--) chips.current.push({ path: Array.from({ length: ROWS }, () => (Math.random() < 0.5 ? 0 : 1)), at: i * -0.35 });
      chips.current.forEach((c) => { c.at += dt * 7; });
      const down = chips.current.filter((c) => c.at >= ROWS);
      if (down.length) {
        down.forEach((c) => { counts.current[c.path.reduce((a, b) => a + b, 0)]++; });
        chips.current = chips.current.filter((c) => c.at < ROWS);
        setBins([...counts.current]);
      }
      draw();
      raf.current = chips.current.length || wait.current ? requestAnimationFrame(step) : 0;
    };
    raf.current = requestAnimationFrame(step);
  }, [draw]);

  // A few chips fall by themselves when the board comes into view, so it's clear what it does.
  useEffect(() => {
    const see = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; see.disconnect(); if (!calm()) { wait.current += 24; run(); } }, { threshold: 0.6 });
    see.observe(canvas.current!);
    return () => see.disconnect();
  }, [run]);
  useEffect(() => { draw(); return () => { cancelAnimationFrame(raf.current); raf.current = 0; }; }, [draw]);

  const drop = (n: number) => {
    if (calm()) {
      for (let i = 0; i < n; i++) counts.current[Array.from({ length: ROWS }, () => (Math.random() < 0.5 ? 0 : 1)).reduce<number>((a, b) => a + b, 0)]++;
      setBins([...counts.current]);
      return draw();
    }
    wait.current += n;
    run();
  };
  const clear = () => { chips.current = []; wait.current = 0; counts.current = Array(ROWS + 1).fill(0); setBins([...counts.current]); draw(); };
  const total = bins.reduce((a, b) => a + b, 0), share = (n: number) => (total ? `${Math.round((n / total) * 100)}%` : "–");
  return (
    <div className="grid gap-7 lg:grid-cols-[1.5fr_1fr] lg:items-center">
      <canvas ref={canvas} width={W} height={H} role="img" aria-label="A triangle of pegs. Falling chips collect in 13 slots, most of them in the middle." className="w-full" />
      <div>
        <div className="flex flex-wrap gap-2">
          <Btn main onClick={() => drop(1)}>Drop one chip</Btn>
          <Btn onClick={() => drop(200)}>Drop 200</Btn>
          <Btn onClick={clear} disabled={!total}>Clear</Btn>
        </div>
        <div className="mt-7 grid grid-cols-3 gap-4 lg:grid-cols-1" aria-live="polite">
          <Fact v={total}>chips so far</Fact>
          <Fact v={share(bins[5] + bins[6] + bins[7])}>in the three slots in the middle. The maths says 61%</Fact>
          <Fact v={share(bins[0] + bins[12])}>in the two at the very edge. The maths says 0.05%, one chip in 2,048</Fact>
        </div>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-[3px]" style={{ background: LILAC }} />what fell</span>
          <span className="flex items-center gap-2"><i className="h-0.5 w-5" style={{ background: GOLD }} />what the maths expects</span>
        </p>
      </div>
    </div>
  );
}
