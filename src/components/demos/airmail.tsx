"use client";

import { useState } from "react";
import { Check, Hammer, RotateCcw, Send, Server, Store } from "lucide-react";
import { Btn, GOLD, LILAC } from "./kit";

type Way = "air" | "build" | "server" | "store";
const WAYS: Record<Way, { name: string; icon: typeof Send; color: string }> = {
  server: { name: "Server only", icon: Server, color: "#9be3c4" },
  air: { name: "Over the air", icon: Send, color: LILAC },
  store: { name: "Store page", icon: Store, color: "#7fb0ff" },
  build: { name: "New build", icon: Hammer, color: GOLD },
};
const LIST: { t: string; way: Way; why: string }[] = [
  { t: "A wrong text on a button", way: "air", why: "Texts are part of the JavaScript." },
  { t: "A crash in your own TypeScript", way: "air", why: "Your own code travels with every update." },
  { t: "A new picture inside the app", way: "air", why: "Pictures that the code asks for go along as assets." },
  { t: "A new screen", way: "air", why: "As long as it only uses libraries that are already inside the build." },
  { t: "A price or a text that comes from your server", way: "server", why: "The app asks for it anyway. Nothing has to reach the phone." },
  { t: "Hiding a button that doesn't work", way: "server", why: "If you built a switch for it beforehand. If not, it goes over the air." },
  { t: "A library with native code", way: "build", why: "Kotlin, Swift and C++ are fixed when the build is made." },
  { t: "A new permission, such as the camera", way: "build", why: "It stands in the manifest, and that is part of the installed file." },
  { t: "The app icon", way: "build", why: "The phone reads it from the installed file, not from your code." },
  { t: "A new Expo SDK", way: "build", why: "It brings new native code, and old builds can't run it." },
  { t: "The screenshots on Google Play", way: "store", why: "You change them in the Play Console, without touching the app." },
];

/** Tick what has changed since the last build, and see how each part reaches the phones. */
export default function Airmail() {
  const [on, setOn] = useState<number[]>([0, 8]), mine = LIST.filter((_, i) => on.includes(i)), has = (w: Way) => mine.some((m) => m.way === w), air = mine.filter((m) => m.way === "air").length;
  const say = !mine.length
    ? ["Tick something", "What have you changed since the last build?"]
    : has("build")
      ? air || has("server") || has("store")
        ? ["Two parcels", `${mine.filter((m) => m.way === "build").length} of ${mine.length} can only go with a new build. Don't let the rest wait for it.`]
        : ["A new build", "Everything here is part of the installed file. It goes through the store, with a review."]
      : air
        ? ["Over the air", "No build and no review. People have it the second time they start the app."]
        : ["Not even an update", "Change it where it lives. The app on the phone stays as it is."];
  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <ul className="grid content-start gap-1.5">
        {LIST.map((o, i) => {
          const w = WAYS[o.way], yes = on.includes(i);
          return (
            <li key={o.t}>
              <button type="button" aria-pressed={yes} onClick={() => setOn(yes ? on.filter((n) => n !== i) : [...on, i])} className="flex w-full items-center gap-3.5 rounded-2xl bg-white/[0.05] px-4 py-3 text-start text-white transition-colors hover:bg-white/[0.11] aria-pressed:bg-white/[0.13]">
                <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-lg border-2 transition-colors" style={yes ? { background: w.color, borderColor: w.color, color: "#100e1a" } : { borderColor: "rgb(255 255 255 / .25)" }}>{yes && <Check className="size-4" strokeWidth={3} />}</span>
                <span className="min-w-0 grow leading-snug font-medium">{o.t}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="self-start rounded-3xl bg-black/30 p-5 sm:p-6 lg:sticky lg:top-28" aria-live="polite">
        <p className="text-2xl leading-snug font-semibold text-white">{say[0]}</p>
        <p className="mt-2 leading-relaxed">{say[1]}</p>
        <div className="mt-5 space-y-5">
          {(Object.keys(WAYS) as Way[]).filter(has).map((id) => {
            const w = WAYS[id];
            return (
              <div key={id} className="motion-safe:animate-[chapter_0.35s_ease-out]">
                <p className="flex items-center gap-2.5 font-medium text-white"><span className="grid size-8 place-items-center rounded-full text-[#100e1a]" style={{ background: w.color }}><w.icon aria-hidden className="size-4.5" /></span>{w.name}</p>
                <ul className="mt-2.5 space-y-2.5 border-l-2 pl-4 text-[0.95rem] leading-snug" style={{ borderColor: `${w.color}66` }}>{mine.filter((m) => m.way === id).map((m) => <li key={m.t}><span className="text-white">{m.t}.</span> {m.why}</li>)}</ul>
              </div>
            );
          })}
        </div>
        {mine.length > 0 && <Btn className="mt-6" onClick={() => setOn([])}><RotateCcw aria-hidden className="size-4" />Clear the list</Btn>}
      </div>
    </div>
  );
}
