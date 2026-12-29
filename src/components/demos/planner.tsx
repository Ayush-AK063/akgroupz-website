"use client";

import { useState } from "react";
import { Btn, Slide } from "./kit";

const say = (d: Date) => d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" });

/** From the first day of work on the store page to the day the app can go live. Without a date it counts days. */
export default function Planner() {
  const [from, setFrom] = useState(""), [setup, setSetup] = useState(4), [check, setCheck] = useState(3), [join, setJoin] = useState(2);
  const stops = [
    { day: 0, name: "Start of the setup", text: "Store page, forms, privacy policy, first upload" },
    { day: setup + check, name: "The closed test opens", text: "The opt-in link works, invitations go out" },
    { day: setup + check + join, name: "The twelfth tester has joined", text: "From here the 14 days count" },
    { day: setup + check + join + 14, name: "You can apply for production", text: "The form with the three parts" },
    { day: setup + check + join + 21, name: "Answer from Google", text: "Usually seven days or less, sometimes longer" },
  ];
  const when = (n: number) => {
    if (!from) return n ? `Day ${n}` : "Day 0";
    const d = new Date(`${from}T12:00:00`);
    d.setDate(d.getDate() + n);
    return say(d);
  };
  const today = () => { const d = new Date(); setFrom(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`); };
  return (
    <div className="grid gap-9 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
      <div className="space-y-5">
        <label className="block text-[0.95rem]">
          First day of work
          <span className="mt-2 flex flex-wrap gap-2">
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="min-w-0 grow rounded-full bg-white/10 px-4 py-2.5 text-white [color-scheme:dark]" />
            <Btn onClick={today}>Today</Btn>
          </span>
        </label>
        <Slide label="Setting everything up" show={`${setup} days`} value={setup} min={1} max={14} set={setSetup} />
        <Slide label="First review of the test version" show={`${check} ${check === 1 ? "day" : "days"}`} value={check} min={1} max={7} set={setCheck} />
        <Slide label="Until 12 people have joined" show={`${join} ${join === 1 ? "day" : "days"}`} value={join} min={0} max={14} set={setJoin} />
      </div>
      <ol className="relative" aria-live="polite">
        {stops.map((s, i) => (
          <li key={s.name} className="relative ps-8 pb-5 last:pb-0 not-last:before:absolute not-last:before:start-[5px] not-last:before:top-5 not-last:before:bottom-[-6px] not-last:before:w-px not-last:before:bg-white/20">
            <span aria-hidden className={`absolute start-0 top-1.5 size-[11px] rounded-full ${i === stops.length - 1 ? "bg-[#fdb228]" : "bg-[#cfa8ff]"}`} />
            <p className="text-sm font-medium text-[#cfa8ff] tabular-nums">{when(s.day)}</p>
            <p className="font-semibold text-white">{s.name}</p>
            <p className="text-[0.92rem] leading-snug">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
