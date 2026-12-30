"use client";

import { useState } from "react";
import { BellOff, BellRing, Check, Clock, Minus, X } from "lucide-react";

type Case = { name: string; stop: number; ticket: string; receipt: string; sees: "yes" | "no" | "late"; end: string; why: string };
const OK_TICKET = `{ "status": "ok", "id": "a1b2..." }`, OK_RECEIPT = `{ "status": "ok" }`, NONE = "There is none";
const STATIONS = ["Your server", "Expo", "Firebase", "The phone"];

/** `stop`: the station where the message ends, 4 = it is shown. */
const CASES: Case[] = [
  { name: "All is well", stop: 4, ticket: OK_TICKET, receipt: OK_RECEIPT, sees: "yes", end: "The message is on the screen", why: "Two times ok, and nothing in the way on the phone." },
  { name: "The Firebase key is missing", stop: 1, ticket: `{ "status": "error",\n  "details": { "error": "InvalidCredentials" } }`, receipt: NONE, sees: "no", end: "Nothing, on any Android phone", why: "This was our case. Expo can't pass anything on without the key, and says so in the ticket. The answer itself still has the status 200." },
  { name: "The app was removed", stop: 2, ticket: OK_TICKET, receipt: `{ "status": "error",\n  "details": { "error": "DeviceNotRegistered" } }`, sees: "no", end: "Nothing, and that is right", why: "Only the receipt tells you. Forget this token, otherwise you will be sending to nobody for years." },
  { name: "Notifications are switched off", stop: 3, ticket: OK_TICKET, receipt: OK_RECEIPT, sees: "no", end: "Nothing", why: "Two times ok, and still nothing. Only the app itself can find out, by asking the phone for the permission." },
  { name: "The channel doesn't exist", stop: 3, ticket: OK_TICKET, receipt: OK_RECEIPT, sees: "no", end: "Nothing", why: "On Android every message belongs to a channel. If yours names one that the app has never made, it is not shown." },
  { name: "The phone is off", stop: 3, ticket: OK_TICKET, receipt: OK_RECEIPT, sees: "late", end: "Later, or not at all", why: "Google keeps the message for a while and tries again. So ok means: Google has it. It doesn't mean: somebody has read it." },
  { name: "Too many at once", stop: 1, ticket: `HTTP 429\n"TOO_MANY_REQUESTS"`, receipt: NONE, sees: "no", end: "Nothing, unless you send it again", why: "More than 600 a second for one project. Wait a little, then send the same messages once more, and wait longer each time." },
];

/** The way of a push message, and what ticket and receipt say when it gets stuck. */
export default function PushWay() {
  const [now, setNow] = useState(1), c = CASES[now], Bell = c.sees === "yes" ? BellRing : c.sees === "late" ? Clock : BellOff, bad = c.sees !== "yes";
  const paper = (title: string, sub: string, text: string) => {
    const ok = text === OK_TICKET || text === OK_RECEIPT, none = text === NONE;
    return (
      <div className="min-w-0 rounded-2xl bg-black/30 p-4">
        <p className="flex items-center gap-2 font-medium text-white"><span className={`grid size-6 shrink-0 place-items-center rounded-full text-[#100e1a] ${none ? "bg-white/30" : ok ? "bg-[#cfa8ff]" : "bg-[#fdb228]"}`}>{none ? <Minus aria-hidden className="size-4" /> : ok ? <Check aria-hidden className="size-4" /> : <X aria-hidden className="size-4" />}</span>{title}</p>
        <p className="mt-0.5 text-[0.85rem]">{sub}</p>
        <p className={`mt-3 min-h-[4.6rem] text-[0.84rem] leading-relaxed whitespace-pre-wrap ${none ? "" : "font-mono"} ${ok || none ? "text-white/80" : "text-[#fdb228]"}`}>{text}</p>
      </div>
    );
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-12">
      <div role="group" aria-label="What is the matter?" className="flex flex-wrap content-start gap-2 lg:flex-col">
        <p className="w-full font-medium text-white">What is the matter?</p>
        {CASES.map((o, i) => <button key={o.name} type="button" aria-pressed={now === i} onClick={() => setNow(i)} className="rounded-2xl bg-white/[0.07] px-4 py-2.5 text-start text-[0.95rem] font-medium text-white transition-colors hover:bg-white/[0.14] aria-pressed:bg-white aria-pressed:text-[#100e1a]">{o.name}</button>)}
      </div>
      <div className="min-w-0" aria-live="polite">
        <ol className="grid grid-cols-4">
          {STATIONS.map((s, i) => {
            const here = i < c.stop, stuck = i === c.stop;
            return (
              <li key={s} className="relative text-center">
                {i > 0 && <i aria-hidden className={`absolute top-[1.3rem] right-1/2 h-1 w-full transition-colors duration-500 ${here ? "bg-[#cfa8ff]/60" : stuck ? "bg-[linear-gradient(90deg,#cfa8ff99,#fdb228)]" : "bg-white/10"}`} />}
                <span className={`relative mx-auto grid size-11 place-items-center rounded-full transition-colors duration-500 ${here ? "bg-[#cfa8ff] text-[#100e1a]" : stuck ? "bg-[#fdb228] text-[#100e1a]" : "bg-[#2b2742] text-white/40"}`}>{here ? <Check aria-hidden className="size-5" /> : stuck ? <X aria-hidden className="size-5" /> : <Minus aria-hidden className="size-5" />}</span>
                <span className="mt-2 block text-[0.82rem] leading-tight font-medium text-white sm:text-[0.95rem]">{s}</span>
                {stuck && <span className="mt-1 block text-[0.78rem] text-[#fdb228]">ends here</span>}
              </li>
            );
          })}
        </ol>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {paper("The ticket", "At once, in Expo's answer", c.ticket)}
          {paper("The receipt", "15 minutes later, if you ask for it", c.receipt)}
        </div>
        <div className="mt-3 flex gap-4 rounded-2xl bg-white/[0.07] p-4 sm:p-5">
          <span key={now} className={`grid size-11 shrink-0 animate-[pop_.45s_cubic-bezier(.2,.9,.3,1.3)] place-items-center rounded-full text-[#100e1a] ${bad ? "bg-[#fdb228]" : "bg-[#cfa8ff]"}`}><Bell aria-hidden className="size-5" /></span>
          <div className="min-h-28 sm:min-h-20">
            <p className="text-sm">What the person sees</p>
            <p className="text-lg leading-snug font-semibold text-white">{c.end}</p>
            <p className="mt-1.5 leading-relaxed">{c.why}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
