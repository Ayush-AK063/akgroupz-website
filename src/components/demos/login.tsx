"use client";

import { useState } from "react";
import { Check, KeyRound, X } from "lucide-react";
import { Btn } from "./kit";

const WAYS = [
  { key: "Debug key", print: "7C:1E:…:90", phone: "Your own phone", how: "started from your computer" },
  { key: "Upload key", print: "A4:52:…:1B", phone: "A friend's phone", how: "got the file you built" },
  { key: "Play's keys", print: "E9:0D:…:F7", phone: "A tester's phone", how: "installed from Google Play" },
];

/** Three phones with the same app, each signed with another key. Google lets in the ones whose fingerprint it knows. */
export default function Login() {
  const [knows, setKnows] = useState([true, true, false]), fine = knows.filter(Boolean).length;
  const say = fine === 3 ? ["All three get in", "This is how it should look before the first tester arrives."]
    : knows[2] ? ["The store version works", "Your testers are happy. Only your own builds can't sign in now, and you will wonder why."]
    : fine ? ["You see no error. Your testers do", "This is the trap: at your desk everything works, so nobody looks at the key."]
    : ["Nobody gets in", "Unpleasant, but at least you notice it at once."];
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-12">
      <div>
        <p className="font-medium text-white">Google Cloud knows the fingerprint of:</p>
        <ul className="mt-3 space-y-2">
          {WAYS.map((w, i) => (
            <li key={w.key}>
              <button type="button" role="switch" aria-checked={knows[i]} onClick={() => setKnows((all) => all.map((k, n) => (n === i ? !k : k)))} className="flex w-full items-center gap-3.5 rounded-2xl bg-white/[0.07] px-4 py-3 text-start transition-colors hover:bg-white/[0.13]">
                <KeyRound aria-hidden className={`size-5 shrink-0 ${knows[i] ? "text-[#cfa8ff]" : "text-white/35"}`} />
                <span className="min-w-0 grow"><span className="block font-medium text-white">{w.key}</span><span className="block font-mono text-[0.8rem]">{w.print}</span></span>
                <span aria-hidden className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${knows[i] ? "bg-[#cfa8ff]" : "bg-white/15"}`}><i className={`absolute top-1 size-5 rounded-full transition-[left] duration-300 ${knows[i] ? "left-6 bg-[#100e1a]" : "left-1 bg-white"}`} /></span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-6" aria-live="polite">
          <p className={`text-xl leading-snug font-semibold text-balance ${fine === 3 ? "text-white" : "text-[#fdb228]"}`}>{say[0]}</p>
          <p className="mt-1.5 leading-relaxed">{say[1]}</p>
        </div>
        {fine < 3 && <div className="mt-4"><Btn main onClick={() => setKnows([true, true, true])}>Add what is missing</Btn></div>}
      </div>
      <ul className="grid grid-cols-3 gap-2 sm:gap-4">
        {WAYS.map((w, i) => (
          <li key={w.key} className="min-w-0 text-center">
            <div className={`mx-auto flex aspect-[9/17] w-full max-w-[10rem] flex-col items-center justify-center rounded-[1.4rem] border-2 px-1.5 transition-colors duration-500 sm:rounded-[1.8rem] sm:px-3 ${knows[i] ? "border-[#cfa8ff]/60 bg-[#cfa8ff]/10" : "border-[#fdb228]/60 bg-[#fdb228]/10"}`}>
              <span key={String(knows[i])} className={`grid size-11 animate-[pop_.45s_cubic-bezier(.2,.9,.3,1.3)] place-items-center rounded-full sm:size-14 ${knows[i] ? "bg-[#cfa8ff]" : "bg-[#fdb228]"} text-[#100e1a]`}>{knows[i] ? <Check aria-hidden className="size-6" /> : <X aria-hidden className="size-6" />}</span>
              <span className="mt-3 text-[0.95rem] leading-tight font-semibold text-white sm:text-base">{knows[i] ? "Signed in" : "Error 10"}</span>
              <span className="mt-1 text-[0.72rem] leading-tight sm:text-[0.82rem]">{knows[i] ? "Welcome" : "key not known"}</span>
            </div>
            <p className="mt-3 text-[0.88rem] leading-tight font-medium text-white sm:text-[0.95rem]">{w.phone}</p>
            <p className="mt-1 text-[0.78rem] leading-snug sm:text-[0.88rem]">{w.how}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
