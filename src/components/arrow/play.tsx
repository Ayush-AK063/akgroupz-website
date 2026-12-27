"use client";

import { Heart, Lightbulb, RotateCcw } from "lucide-react";
import { ALL, LEVELS } from "./levels";
import { stage, useArrow } from "./store";
import { Lean, Stop, Title, useFlat } from "./kit";

const PICK = Object.keys(LEVELS).map(Number);

/** A few real levels of the game, played on the 3D board behind this section. */
export function Play() {
  const flat = useFlat(), { level, left, total, hearts, state } = useArrow((s) => s.play);
  if (flat) return null;
  const next = PICK[PICK.indexOf(level) + 1];
  const say = state === "won" ? "Cleared. Every arrow found its way out." : state === "lost" ? "Out of hearts. Here is a fresh board." : `${left} of ${total} arrows left`;
  const round = "grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/15 active:scale-95";
  const tools = state === "won" ? (
        <button type="button" onClick={() => stage.world?.level(next ?? PICK[0])} className="rounded-full bg-[#ffb327] px-5 py-3 text-sm font-semibold text-[#0a1b48] transition-colors hover:bg-[#ffc552] active:scale-95">
          {next ? "Next board" : "Play again"}
        </button>
  ) : (
      <>
        <button type="button" aria-label="Show me an arrow that can go" title="Hint" onClick={() => stage.world?.hint()} className={round}><Lightbulb className="size-[18px]" /></button>
        <button type="button" aria-label="Start this board again" title="Start again" onClick={() => stage.world?.level(level)} className={round}><RotateCcw className="size-[18px]" /></button>
        <button type="button" onClick={() => stage.world?.go()} className="sr-only focus:not-sr-only focus:rounded-full focus:bg-white focus:px-4 focus:text-sm focus:text-[#0a1b48]">Send the shown arrow off</button>
      </>
  );
  return (
    <Stop
      id="play"
      long={1.9}
      onPointerMove={(e) => {
        // the page's own cursor grows over an arrow that can be tapped
        if (e.pointerType !== "touch") e.currentTarget.toggleAttribute("data-cursor", !!stage.world?.over());
      }}
    >
      <div className="pointer-events-none absolute inset-x-5 top-[11svh] sm:inset-x-8 md:inset-x-auto md:left-[6vw] md:top-1/2 md:w-[31vw] md:-translate-y-1/2">
        <Title>Your <Lean>turn.</Lean></Title>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-[#b4c8ee] md:mt-5 md:text-lg">
          These are real levels from the game<span className="max-md:hidden">, and the board is live. Tap an arrow that has a clear way out</span>.
        </p>
        <div className="mt-8 hidden md:block"><Levels level={level} /></div>
        <div className="pointer-events-auto mt-3 flex items-center gap-3 md:mt-8">
          <span className="flex gap-1" role="img" aria-label={`${hearts} of 3 hearts left`}>
            {[0, 1, 2].map((i) => <Heart key={i} className={`size-5 transition-all duration-300 ${i < hearts ? "fill-[#ff5a78] text-[#ff5a78]" : "scale-75 text-white/25"}`} />)}
          </span>
          <span aria-live="polite" className="text-sm text-white/80 tabular-nums">{say}</span>
        </div>
        <div className="pointer-events-auto mt-6 hidden gap-2.5 md:flex">{tools}</div>
      </div>
      <div className="absolute inset-x-4 bottom-[3.5svh] flex items-center justify-between gap-2 md:hidden">
        <Levels level={level} />
        <div className="flex gap-2">{tools}</div>
      </div>
    </Stop>
  );
}

function Levels({ level }: { level: number }) {
  return (
    <div className="pointer-events-auto flex gap-1.5 md:flex-wrap md:gap-2">
      {PICK.map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={n === level}
          aria-label={`Level ${n}, ${ALL[n - 1][0]}, ${ALL[n - 1][1]} arrows`}
          onClick={() => stage.world?.level(n)}
          className={`rounded-full border px-3.5 py-2.5 text-sm transition-colors md:px-4 ${n === level ? "border-[#39b6ff] bg-[#0c7dff]/30 text-white" : "border-white/12 bg-white/[0.04] text-white/65 hover:border-white/30 hover:text-white"}`}
        >
          <span className="tabular-nums md:hidden">{n}</span>
          <span className="max-md:hidden">{ALL[n - 1][0]} <span className="ml-1 text-white/45 tabular-nums">{ALL[n - 1][1]}</span></span>
        </button>
      ))}
    </div>
  );
}
