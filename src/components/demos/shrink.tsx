"use client";

import { useState } from "react";
import { Check, ClipboardCopy, Globe, ImageUp, LogIn, Scissors, TriangleAlert } from "lucide-react";
import { Choice } from "./kit";

type Mode = "debug" | "release" | "rule";
type Fate = "kept" | "short" | "gone" | "broken";
const FATE: Record<Fate, [word: string, look: string]> = {
  kept: ["stays as it is", "bg-white/15 text-white"],
  short: ["stays, gets a short name", "bg-[#cfa8ff] text-[#100e1a]"],
  gone: ["thrown away, rightly", "bg-white/[0.06] text-white/45"],
  broken: ["damaged", "bg-[#fdb228] text-[#100e1a]"],
};
const PARTS: { name: string; who: string; at: Record<Mode, Fate> }[] = [
  { name: "The login code", who: "Called directly by another piece of code. R8 sees that", at: { debug: "kept", release: "short", rule: "short" } },
  { name: "An old helper from 2025", who: "Called by nobody any more", at: { debug: "kept", release: "gone", rule: "gone" } },
  { name: "The ads library", who: "Called by its name, and it brings its own keep rules", at: { debug: "kept", release: "kept", rule: "kept" } },
  { name: "Expo's note on every option", who: "Read only while the app runs, through reflection. R8 sees nobody", at: { debug: "kept", release: "broken", rule: "kept" } },
];
const BUTTONS = [
  { name: "Sign in", icon: LogIn, needs: false, good: "Signed in", call: "" },
  { name: "Copy code", icon: ClipboardCopy, needs: true, good: "Code copied", call: "ExpoClipboard.setStringAsync" },
  { name: "Open the page", icon: Globe, needs: true, good: "Page opens inside the app", call: "ExpoWebBrowser.openBrowserAsync" },
  { name: "Choose a photo", icon: ImageUp, needs: true, good: "The gallery opens", call: "ExponentImagePicker.launchImageLibraryAsync" },
];

/** The same app as a debug build, as a release build with R8, and with the missing rule. */
export default function Shrink() {
  const [mode, setMode] = useState<Mode>("debug"), [tap, setTap] = useState<number | null>(null);
  const b = tap === null ? null : BUTTONS[tap], bad = Boolean(b?.needs) && mode === "release";
  return (
    <div>
      <Choice label="Which build?" list={[["debug", "Debug build"], ["release", "Release with R8"], ["rule", "With the rule"]]} now={mode} set={setMode} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
        <ul className="grid content-start gap-2.5">
          {PARTS.map((p) => {
            const f = p.at[mode], [word, look] = FATE[f];
            return (
              <li key={p.name} className={`flex flex-wrap items-center justify-between gap-x-5 gap-y-2 rounded-2xl p-4 transition-colors duration-300 ${f === "broken" ? "bg-[#fdb228]/12" : "bg-white/[0.06]"}`}>
                <span className="min-w-0 grow basis-56"><span className={`block font-medium transition-colors ${f === "gone" ? "text-white/45 line-through" : "text-white"}`}>{p.name}</span><span className="mt-0.5 block text-[0.9rem] leading-snug">{p.who}</span></span>
                <span className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.86rem] font-medium transition-colors duration-300 ${look}`}>{f === "gone" ? <Scissors aria-hidden className="size-4" /> : f === "broken" ? <TriangleAlert aria-hidden className="size-4" /> : <Check aria-hidden className="size-4" />}{word}</span>
              </li>
            );
          })}
        </ul>
        <div className="rounded-3xl bg-black/30 p-4 sm:p-5">
          <p className="font-medium text-white">Now tap, as a user would</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {BUTTONS.map((o, i) => <button key={o.name} type="button" aria-pressed={tap === i} onClick={() => setTap(i)} className="flex flex-col items-start gap-2 rounded-2xl bg-white/10 p-3.5 text-start text-[0.95rem] leading-tight font-medium text-white transition-colors hover:bg-white/[0.17] aria-pressed:bg-white aria-pressed:text-[#100e1a]"><o.icon aria-hidden className="size-5" strokeWidth={1.8} />{o.name}</button>)}
          </div>
          <div aria-live="polite" className="mt-3 min-h-44">
            {b && (
              <div key={`${mode}${tap}`} className="motion-safe:animate-[chapter_0.35s_ease-out]">
                <p className={`rounded-2xl px-4 py-3 font-medium ${bad ? "bg-[#fdb228] text-[#100e1a]" : "bg-[#cfa8ff] text-[#100e1a]"}`}>{bad ? "Please check your internet and try again." : b.good}</p>
                <p className="mt-3 font-mono text-[0.8rem] leading-relaxed break-words whitespace-pre-wrap">{bad ? `Call to function '${b.call}' has been rejected.\n→ Caused by: The 1st argument cannot be cast to type …\n→ Caused by: java.lang.NullPointerException` : "No error in the log."}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
