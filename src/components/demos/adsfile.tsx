"use client";

import { useState } from "react";
import { Check, CircleAlert, Wrench } from "lucide-react";
import { Btn, Fact } from "./kit";

const BROKEN = `# app-ads.txt
google.com, ca-app-pub-1234567890123456, DIRECT, f08c47fec0942fa0
admob.com, pub-1234567890123456, DIRECT
https://ads.example.com/, 88213, RESELLER
network.example 5512 RESELLER
exchange.example, 7730, DIRCT
partner.example, 4410, RESELLER,
partner.example, 4410, reseller`;
const NAMES = /^(ownerdomain|managerdomain|contact|subdomain|inventorypartnerdomain)\s*=/i;
type Look = { bad?: string; note?: string; mend?: string; kind?: "DIRECT" | "RESELLER"; from?: string; key?: string };

/** Reads one line the way the standard describes it (ads.txt 1.1). */
function read(raw: string): Look | null {
  const line = raw.replace(/^\uFEFF/, "").split("#")[0].split(";")[0].trim(), rest = raw.includes("#") ? "  " + raw.slice(raw.indexOf("#")) : "";
  if (!line || NAMES.test(line)) return null;
  let parts = line.split(",").map((p) => p.trim());
  if (parts.length < 3) {
    const words = line.split(/[\s,;|]+/).filter(Boolean);
    return words.length === 3 || words.length === 4 ? { bad: "The commas are missing.", mend: words.join(", ") + rest } : { bad: "A line needs at least three parts: company, account number, DIRECT or RESELLER." };
  }
  const put = (i: number, v: string) => parts.map((p, n) => (n === i ? v : p)).join(", ") + rest;
  if (parts.at(-1) === "") return { bad: "There is a comma at the end with nothing after it.", mend: parts.filter(Boolean).join(", ") + rest };
  if (parts.length > 4) return { bad: "More than four parts. One comma too many?" };
  parts = [...parts];
  const [from, id, kind, cert] = parts, clean = from.replace(/^https?:\/\//i, "").replace(/\/.*$/, "").toLowerCase();
  if (clean !== from.toLowerCase()) return { bad: "Only the name of the company's website, without https:// and slashes.", mend: put(0, clean) };
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(from)) return { bad: "The first part should be a web address like google.com." };
  if (clean === "admob.com") return { bad: "AdMob's lines begin with google.com.", mend: put(0, "google.com") };
  if (!id) return { bad: "The account number is missing." };
  const type = kind.toUpperCase();
  if (type !== "DIRECT" && type !== "RESELLER") { const guess = /^d/i.test(kind) ? "DIRECT" : /^r/i.test(kind) ? "RESELLER" : ""; return { bad: "The third part can only be DIRECT or RESELLER.", mend: guess ? put(2, guess) : undefined }; }
  if (clean === "google.com") {
    const number = id.match(/\d{16}/)?.[0];
    if (!/^pub-\d{16}$/.test(id)) return { bad: id.startsWith("ca-") ? "This number names your app. The file wants the one of your account, without \"ca-app-\"." : "Google's account number looks like pub- and 16 digits.", mend: number ? put(1, `pub-${number}`) : undefined };
    if (cert && cert.toLowerCase() !== "f08c47fec0942fa0") return { bad: "Google's code at the end is f08c47fec0942fa0.", mend: put(3, "f08c47fec0942fa0") };
  }
  return { kind: type, from: clean, key: [clean, id, type].join() };
}

/** Paste an app-ads.txt and see line by line what a crawler would think. Nothing leaves the browser. */
export default function AdsFile() {
  const [text, setText] = useState(BROKEN), lines = text.split(/\r?\n/), seen = new Set<string>();
  const found = lines.map((raw) => { const r = read(raw); if (r?.key) { if (seen.has(r.key)) return { ...r, note: "This line is in the file twice. Harmless, one is enough." }; seen.add(r.key); } return r; });
  const good = found.filter((f) => f?.kind), bad = found.flatMap((f, i) => (f?.bad ? [{ ...f, i }] : [])), twice = found.flatMap((f, i) => (f?.note ? [{ ...f, i }] : []));
  const change = (i: number, v: string | null) => setText(lines.flatMap((l, n) => (n === i ? (v === null ? [] : [v]) : [l])).join("\n"));
  const show = [...bad, ...twice].sort((a, b) => a.i - b.i);
  return (
    <div>
      <div>
        <label className="block">
          <span className="font-medium text-white">Your file</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={9} wrap="off" spellCheck={false} autoCapitalize="off" className="mt-2 block w-full resize-y rounded-2xl border border-white/10 bg-black/35 p-4 font-mono text-[0.84rem] leading-[1.75] text-white outline-none focus:border-[#cfa8ff]" />
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Btn onClick={() => setText("")} disabled={!text}>Empty it</Btn>
          <Btn onClick={() => setText(BROKEN)} disabled={text === BROKEN}>Show the example</Btn>
          <span className="text-sm">Stays in your browser. Nothing is sent.</span>
        </div>
      </div>
      <div className="mt-8">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4" aria-live="polite">
          <Fact v={bad.length} gold={bad.length > 0}>to repair</Fact>
          <Fact v={good.length}>in order</Fact>
          <Fact v={good.filter((g) => g!.kind === "DIRECT").length}>of them DIRECT</Fact>
          <Fact v={new Set(good.map((g) => g!.from)).size}>different sellers</Fact>
        </div>
        {show.length ? (
          <ul className="mt-6 grid gap-2.5 md:grid-cols-2">
            {show.slice(0, 8).map((s) => (
              <li key={s.i} className="flex items-start gap-3 rounded-2xl bg-white/[0.06] p-3.5">
                <CircleAlert aria-hidden className={`mt-0.5 size-5 shrink-0 ${s.bad ? "text-[#fdb228]" : "text-white/50"}`} />
                <p className="min-w-0 grow leading-snug"><span className="font-medium text-white">Line {s.i + 1}.</span> {s.bad ?? s.note}</p>
                {(s.mend || s.note) && <button type="button" aria-label={s.mend ? `Repair line ${s.i + 1}` : `Remove line ${s.i + 1}`} onClick={() => change(s.i, s.mend ?? null)} className="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.86rem] font-medium text-[#100e1a] transition-colors hover:bg-white/85"><Wrench aria-hidden className="size-3.5" />{s.mend ? "Repair" : "Remove"}</button>}
              </li>
            ))}
            {show.length > 8 && <li className="self-center ps-1 text-sm">and {show.length - 8} more</li>}
          </ul>
        ) : (
          <p className="mt-6 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 text-lg font-semibold text-white">{good.length ? <><Check aria-hidden className="size-5 text-[#cfa8ff]" />Every line can be read. Ready to upload.</> : "Paste your file, and the lines are checked at once."}</p>
        )}
      </div>
    </div>
  );
}
