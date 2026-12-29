"use client";

import { useState } from "react";
import { GOLD, LILAC, Slide } from "./kit";

const DAYS = 14, LEAVE = 8, BACK = 10; // the day somebody leaves in this example, and the day they come back
type Mood = "stays" | "left" | "back";
const NEXT: Record<Mood, Mood> = { stays: "left", left: "back", back: "stays" };
const SAY: Record<Mood, string> = { stays: "in the test all 14 days, counts", left: `left on day ${LEAVE}, doesn't count`, back: `left on day ${LEAVE}, came back on day ${BACK}, the 14 days start again` };

/** 14 days, one row per tester. Tap a row and see what a tester who leaves does to the count. */
export default function Testers() {
  const [many, setMany] = useState(14), [moods, setMoods] = useState<Mood[]>(() => Array(20).fill("stays").map((m, i) => (i === 4 ? "left" : i === 9 ? "back" : m)));
  const count = moods.slice(0, many).filter((m) => m === "stays").length, ok = count >= 12;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
      <div>
        <ul>
          {moods.slice(0, many).map((m, i) => (
            <li key={i}>
              <button type="button" onClick={() => setMoods((all) => all.map((o, k) => (k === i ? NEXT[o] : o)))} aria-label={`Tester ${i + 1}: ${SAY[m]}. Change`} className="flex w-full items-center gap-3 rounded-lg px-2 py-[3px] transition-colors hover:bg-white/10">
                <span aria-hidden className="w-6 text-end text-xs tabular-nums">{i + 1}</span>
                <span aria-hidden className="grid grow grid-cols-14 gap-1">
                  {Array.from({ length: DAYS }, (_, d) => {
                    const day = d + 1, out = m !== "stays" && day >= LEAVE && (m === "left" || day < BACK), again = m === "back" && day >= BACK;
                    return <span key={d} className="mx-auto size-2.5 rounded-full transition-colors duration-300 sm:size-3" style={{ background: out ? "transparent" : m === "stays" ? LILAC : again ? GOLD : "#6f6894", boxShadow: out ? "inset 0 0 0 1.5px #6f6894" : undefined }} />;
                  })}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 ps-2 text-sm">
          <span className="flex items-center gap-2"><i className="size-2.5 rounded-full" style={{ background: LILAC }} />counts</span>
          <span className="flex items-center gap-2"><i className="size-2.5 rounded-full bg-[#6f6894]" />days that are lost</span>
          <span className="flex items-center gap-2"><i className="size-2.5 rounded-full" style={{ background: GOLD }} />started again</span>
        </p>
      </div>
      <div>
        <p aria-live="polite">
          <span className="block text-6xl font-semibold tracking-[-0.04em] text-white tabular-nums">{count}<span className="text-2xl font-medium tracking-normal text-white/60"> of 12</span></span>
          <span className={`mt-2 block text-lg font-medium ${ok ? "text-white" : "text-[#fdb228]"}`}>{ok ? (count === 12 ? "Just enough. One more loss and you wait again." : "Enough. You can apply for production.") : `Not enough. ${12 - count} ${12 - count === 1 ? "tester is" : "testers are"} missing.`}</span>
        </p>
        <p className="mt-4 text-[0.95rem] leading-relaxed">Every row is one person, every dot one day. Tap a row once and the tester leaves on day {LEAVE}. Tap again and they come back on day {BACK}.</p>
        <div className="mt-6"><Slide label="People who joined" show={String(many)} value={many} min={12} max={20} set={setMany} /></div>
      </div>
    </div>
  );
}
