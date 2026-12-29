"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Btn } from "./kit";

const ASK: [name: string, example: string][] = [
  ["The first minute", "Opens it, picks a table, gets a confirmation"],
  ["App or website", "App, because regulars order every week"],
  ["Platform", "Android first, iPhone after half a year"],
  ["Not in version one", "Loyalty points, second language, chat"],
  ["Who changes the content", "My manager, on a page of her own"],
  ["Sign-in", "With Google, and as a guest"],
  ["Data we need", "Name and phone number, nothing else"],
  ["After the launch", "One update a month, a fixed price for care"],
  ["Ownership", "All accounts are in our name"],
];

/** The nine answers on one page. Everything stays in the browser. */
export default function Answers() {
  const [said, setSaid] = useState<string[]>(Array(ASK.length).fill("")), [copied, setCopied] = useState(false), done = said.filter((s) => s.trim()).length;
  const copy = async () => {
    try { await navigator.clipboard.writeText(ASK.map(([n], i) => `${i + 1}. ${n}: ${said[i].trim() || "(open)"}`).join("\n")); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
  };
  return (
    <div>
      <div className="grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
        {ASK.map(([n, e], i) => (
          <label key={n} className="block text-[0.95rem]">
            <span className="font-medium text-white">{i + 1}. {n}</span>
            <textarea rows={2} value={said[i]} placeholder={e} onChange={(ev) => setSaid(said.map((s, k) => (k === i ? ev.target.value : s)))} className="mt-1.5 block w-full resize-none rounded-xl bg-white/[0.08] px-4 py-3 leading-snug text-white placeholder:text-white/40" />
          </label>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Btn main onClick={copy} disabled={!done}>{copied ? <Check className="size-4" /> : <Copy className="size-4" />}{copied ? "Copied" : "Copy my page"}</Btn>
        <p className="text-[0.95rem]" aria-live="polite">{done} of 9 answered. What you write stays in this browser window, we don&apos;t see it.</p>
      </div>
    </div>
  );
}
