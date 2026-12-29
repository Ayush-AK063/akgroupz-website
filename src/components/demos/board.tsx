"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Hammer, Lightbulb, RotateCcw } from "lucide-react";
import boards from "@/data/arrow-boards.json";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Btn, Choice, Fact } from "./kit";

/* A real board of Arrow Puzzle to play in the page. The arrows stand in the order that clears the board (scripts/make-level-guide.mjs), so backwards is the order in which it was built. */

type Arrow = { d: number; c: number; cells: number[][] };
type Board = { name: string; w: number; h: number; arrows: Arrow[] };
const BOARDS = boards as unknown as Record<string, Board>;
const COLOURS = ["#ffc52f", "#3fb2ff", "#ff6f8f", "#54d98c", "#b48cff", "#ff9a4d"], DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]], CELL = 30, EDGE = 26;

const WORDS: Record<Lang, { left: string; wrong: string; hint: string; again: string; build: string; done: string }> = {
  en: { left: "arrows left", wrong: "wrong taps", hint: "Show a free one", again: "Start again", build: "Watch it being built", done: "Cleared. Every arrow had a way out." },
  hi: { left: "तीर बाकी", wrong: "गलत टैप", hint: "खाली रास्ता दिखाओ", again: "फिर से शुरू", build: "बनते हुए देखो", done: "बोर्ड साफ। हर तीर को रास्ता मिल गया।" },
  es: { left: "flechas quedan", wrong: "toques fallidos", hint: "Muestra una libre", again: "Empezar de nuevo", build: "Ver cómo se construye", done: "Tablero limpio. Cada flecha tenía salida." },
  pt: { left: "setas restantes", wrong: "toques errados", hint: "Mostrar uma livre", again: "Começar de novo", build: "Ver como é montado", done: "Tabuleiro limpo. Cada seta tinha saída." },
  fr: { left: "flèches restantes", wrong: "essais ratés", hint: "Montrer une flèche libre", again: "Recommencer", build: "Voir sa construction", done: "Plateau vidé. Chaque flèche avait une sortie." },
  de: { left: "Pfeile übrig", wrong: "falsche Tipps", hint: "Freien Pfeil zeigen", again: "Neu anfangen", build: "Beim Bauen zusehen", done: "Geschafft. Jeder Pfeil hatte einen Ausgang." },
  ar: { left: "أسهم متبقية", wrong: "نقرات خاطئة", hint: "أظهر سهماً حراً", again: "ابدأ من جديد", build: "شاهد كيف بُنيت", done: "انتهت اللوحة. لكل سهم كان مخرج." },
  id: { left: "panah tersisa", wrong: "ketukan salah", hint: "Tunjukkan yang bebas", again: "Mulai lagi", build: "Lihat cara dibuatnya", done: "Selesai. Setiap panah punya jalan keluar." },
};

export default function PlayBoard({ use, lang }: DemoProps) {
  const list = (Array.isArray(use.levels) ? use.levels : [2]) as number[], t = WORDS[lang];
  const [level, setLevel] = useState(String(list[0])), [gone, setGone] = useState<Set<number>>(new Set()), [wrong, setWrong] = useState(0), [mark, setMark] = useState<{ kind: "hint" | "stop"; a: number; by?: number } | null>(null), [building, setBuilding] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined), board = BOARDS[level], W = board.w * CELL + EDGE * 2, H = board.h * CELL + EDGE * 2;
  useEffect(() => () => clearTimeout(timer.current), []);

  const shapes = useMemo(() => board.arrows.map(({ d, cells }) => {
    const p = cells.map(([x, y]) => [EDGE + (x + 0.5) * CELL, EDGE + (y + 0.5) * CELL]), [dx, dy] = DIR[d], [hx, hy] = p[p.length - 1], long = (cells.length - 1) * CELL - 3, far = Math.max(board.w, board.h) * CELL + EDGE * 2 + long;
    const line = [...p.slice(0, -1), [hx - dx * 3, hy - dy * 3]].map((q) => q.join(" ")).join("L");
    return { body: `M${line}L${hx + dx * far} ${hy + dy * far}`, touch: `M${p.map((q) => q.join(" ")).join("L")}`, head: `M${hx + dx * 13} ${hy + dy * 13}L${hx - dx * 3 - dy * 10} ${hy - dy * 3 - dx * 10}L${hx - dx * 3 + dy * 10} ${hy - dy * 3 + dx * 10}Z`, long, far, go: `translate(${dx * far}px, ${dy * far}px)` };
  }), [board]);

  /** What stands in the way of an arrow: the number of another arrow, or -1. */
  const inWay = (i: number) => {
    const { d, cells } = board.arrows[i], [dx, dy] = DIR[d];
    let [x, y] = cells[cells.length - 1];
    for (x += dx, y += dy; x >= 0 && y >= 0 && x < board.w && y < board.h; x += dx, y += dy) {
      const by = board.arrows.findIndex((a, k) => !gone.has(k) && a.cells.some(([cx, cy]) => cx === x && cy === y));
      if (by >= 0) return by;
    }
    return -1;
  };
  const reset = (n = level) => { clearTimeout(timer.current); setLevel(n); setGone(new Set()); setWrong(0); setMark(null); setBuilding(false); };
  const tap = (i: number) => {
    if (building || gone.has(i)) return;
    clearTimeout(timer.current);
    const by = inWay(i);
    if (by < 0) { setGone(new Set(gone).add(i)); setMark(null); return; }
    setWrong(wrong + 1);
    setMark({ kind: "stop", a: i, by });
    timer.current = setTimeout(() => setMark(null), 700);
  };
  const hint = () => { const i = board.arrows.findIndex((_, k) => !gone.has(k) && inWay(k) < 0); if (i >= 0) setMark({ kind: "hint", a: i }); };
  const build = () => {
    clearTimeout(timer.current);
    setWrong(0); setMark(null); setBuilding(true);
    let n = board.arrows.length;
    const pause = Math.max(110, 3600 / n);
    setGone(new Set(board.arrows.keys()));
    const next = () => { n--; setGone(new Set(Array.from({ length: n }, (_, k) => k))); if (n > 0) timer.current = setTimeout(next, pause); else setBuilding(false); };
    timer.current = setTimeout(next, 750);
  };
  const left = board.arrows.length - gone.size;
  return (
    <div className="grid gap-7 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10">
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto max-h-[31rem] w-full touch-manipulation rounded-2xl bg-[#0a1b48] select-none" role="group" aria-label={board.name}>
        <g fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
          {shapes.map((s, i) => {
            const out = gone.has(i), c = COLOURS[board.arrows[i].c], own = mark?.a === i;
            const move = "transition-[transform,stroke-dashoffset] duration-700 ease-in";
            return (
              <g
                key={`${level}-${i}`}
                role="button"
                tabIndex={out ? -1 : 0}
                aria-label={`${i + 1} ${"↑→↓←"[board.arrows[i].d]}`}
                aria-hidden={out || undefined}
                onClick={() => tap(i)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(i); } }}
                className={`cursor-pointer outline-none [&:focus-visible_.b]:stroke-white ${own && mark?.kind === "stop" ? "animate-[shake_0.18s_linear_3]" : ""} ${out ? "pointer-events-none" : ""}`}
                style={{ opacity: mark?.kind === "stop" && !own && mark.by !== i ? 0.35 : 1, transition: "opacity .2s" }}
              >
                <path d={s.touch} stroke="transparent" strokeWidth="27" />
                <path className={`b ${move}`} d={s.body} stroke={own && mark?.kind === "hint" ? "#fff" : c} strokeDasharray={`${s.long} ${s.far * 2}`} strokeDashoffset={out ? -s.far : 0} />
                <path className={move} d={s.head} fill={own && mark?.kind === "hint" ? "#fff" : c} style={{ transform: out ? s.go : "none" }} />
              </g>
            );
          })}
        </g>
      </svg>
      <div>
        {list.length > 1 && <Choice label="Board" now={level} set={(n) => reset(n)} list={list.map((n) => [String(n), `${BOARDS[n].name} (${BOARDS[n].arrows.length})`])} />}
        <div className="mt-6 grid grid-cols-2 gap-4" aria-live="polite">
          <Fact v={left}>{t.left}</Fact>
          <Fact v={wrong}>{t.wrong}</Fact>
        </div>
        <p className="mt-4 min-h-7 font-medium text-[#fdb228]" aria-live="polite">{!left && !building ? t.done : ""}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Btn main onClick={hint} disabled={building || !left}><Lightbulb className="size-4" />{t.hint}</Btn>
          <Btn onClick={() => reset()}><RotateCcw className="size-4" />{t.again}</Btn>
          <Btn onClick={build} disabled={building}><Hammer className="size-4" />{t.build}</Btn>
        </div>
      </div>
    </div>
  );
}
