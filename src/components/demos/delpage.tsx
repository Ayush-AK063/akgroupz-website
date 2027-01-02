"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Btn, Choice } from "./kit";

/* Writes the text of a deletion page from a few answers. Everything stays in the browser. */

const HOLDS = ["Name and email address", "Profile photo", "Game progress or content they made", "Purchases in the app", "Chats with support", "Device and push IDs"];
const KEEPS: [id: string, label: string, text: string][] = [
  ["none", "Nothing", "We keep nothing that belongs to the account."],
  ["fraud", "Some records against abuse", "We keep a small set of records to prevent fraud and abuse"],
  ["law", "Invoices, because of the law", "We keep invoices for as long as the law in our country asks for it"],
];
const field = "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#cfa8ff]";

export default function DelPage() {
  const [app, setApp] = useState(""), [maker, setMaker] = useState(""), [mail, setMail] = useState(""), [holds, setHolds] = useState<string[]>(HOLDS.slice(0, 2)), [keep, setKeep] = useState("none"), [time, setTime] = useState("at once"), [done, setDone] = useState(false);
  const a = app.trim() || "[app name]", m = maker.trim() || "[developer name]", e = mail.trim() || "[address]", kept = KEEPS.find(([id]) => id === keep)!;
  const text = `Delete your ${a} account
This page is for ${a} by ${m}.

In the app
1. Open ${a} and go to Settings.
2. Tap "Delete account" and confirm.

Without the app
Write to ${e} from the address you sign in with. Subject: "Delete my ${a} account".

What is deleted
${holds.length ? holds.map((h) => `- ${h}`).join("\n") : "- [what the account holds]"}
This happens ${time === "at once" ? "at once" : `within ${time}`} and can't be undone.

What is kept
${kept[2]}${keep === "fraud" ? ", for [how long]. It is not used for anything else." : keep === "law" ? ", and delete them after that." : ""}

Questions: ${e}`;
  const copy = () => navigator.clipboard.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1800); }).catch(() => undefined);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div className="grid content-start gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[0.95rem]">App name, as in the store<input className={field} value={app} maxLength={60} onChange={(x) => setApp(x.target.value)} placeholder="My App" /></label>
          <label className="block text-[0.95rem]">Developer name, as in the store<input className={field} value={maker} maxLength={60} onChange={(x) => setMaker(x.target.value)} placeholder="My Company" /></label>
        </div>
        <label className="block text-[0.95rem]">Support address<input className={field} type="email" value={mail} maxLength={80} onChange={(x) => setMail(x.target.value)} placeholder="support@example.com" /></label>
        <fieldset>
          <legend className="text-[0.95rem]">What does an account hold?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {HOLDS.map((h) => { const on = holds.includes(h); return <button key={h} type="button" aria-pressed={on} onClick={() => setHolds(on ? holds.filter((o) => o !== h) : HOLDS.filter((o) => o === h || holds.includes(o)))} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-[0.9rem] text-white transition-colors hover:bg-white/[0.17] aria-pressed:bg-[#cfa8ff] aria-pressed:text-[#100e1a]">{on && <Check aria-hidden className="size-4" />}{h}</button>; })}
          </div>
        </fieldset>
        <div><p className="mb-2 text-[0.95rem]">What do you have to keep?</p><Choice label="What do you have to keep?" list={KEEPS.map(([id, l]) => [id, l] as [string, string])} now={keep} set={setKeep} /></div>
        <div><p className="mb-2 text-[0.95rem]">How soon is it done?</p><Choice label="How soon is it done?" list={[["at once", "At once"], ["7 days", "Within 7 days"], ["30 days", "Within 30 days"]]} now={time} set={setTime} /></div>
      </div>
      <div className="rounded-3xl bg-black/30 p-5">
        <div className="flex items-center justify-between gap-4"><p className="font-medium text-white">Your page</p><Btn main onClick={copy}>{done ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}{done ? "Copied" : "Copy the text"}</Btn></div>
        <p className="mt-4 max-h-[32rem] overflow-y-auto leading-relaxed break-words whitespace-pre-wrap text-white/85">{text}</p>
      </div>
    </div>
  );
}
