"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Fact, Slide } from "./kit";

/** A real piece of IPLocate's list (CC BY-SA 4.0, December 2026). All of it begins with 192.175. Between 47 and 49 one block is missing. */
const ROWS: [from: number, to: number, code: string, name: string][] = [
  [14, 15, "KZ", "Kazakhstan"], [16, 31, "US", "United States"], [32, 36, "FI", "Finland"], [37, 37, "FR", "France"], [38, 39, "CH", "Switzerland"],
  [40, 43, "GB", "United Kingdom"], [44, 47, "FI", "Finland"], [49, 87, "US", "United States"], [88, 127, "CA", "Canada"],
];
const BASE = 192 * 256 ** 3 + 175 * 256 ** 2, name = (r: (typeof ROWS)[number]) => `192.175.${r[0]}.0`;

/** Looking up one address, in the two steps the database does it in. */
export default function IpRange() {
  const [n, setN] = useState(41), [last, setLast] = useState(200);
  const at = ROWS.findLastIndex((r) => r[0] <= n), row = ROWS[at], inside = row[1] >= n;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
      <div>
        <p className="font-mono text-[clamp(1.6rem,5vw,2.4rem)] leading-tight font-semibold text-white tabular-nums">192.175.<span className="text-[#fdb228]">{n}</span>.{last}</p>
        <div className="mt-6 grid gap-5">
          <Slide label="The third number" show={String(n)} value={n} min={14} max={127} set={setN} />
          <Slide label="The last number" show={String(last)} value={last} min={0} max={255} set={setLast} />
        </div>
        <button type="button" onClick={() => setN(48)} className="mt-4 py-1 text-[0.95rem] font-medium text-white underline decoration-white/35 decoration-2 underline-offset-[6px] hover:decoration-white">Take 48, the hole in the list</button>
        <div className="mt-7 grid grid-cols-[1.7fr_1fr] gap-5" aria-live="polite">
          <Fact v={(BASE + n * 256 + last).toLocaleString("en")}>the same address as one number</Fact>
          <Fact gold v={inside ? row[2] : "none"}>{inside ? row[3] : "not on the list"}</Fact>
        </div>
      </div>
      <div className="min-w-0">
        <ol className="overflow-hidden rounded-2xl bg-black/30 font-mono text-[0.78rem] sm:text-[0.92rem]">
          {ROWS.map((r, i) => (
            <li key={r[0]} className={`grid grid-cols-[1fr_1fr_auto] items-center gap-2 px-3.5 sm:gap-3 sm:px-4 py-2.5 transition-colors duration-200 ${i === at ? (inside ? "bg-[#cfa8ff] text-[#100e1a]" : "bg-[#fdb228] text-[#100e1a]") : i > at ? "text-white/30" : "text-white/80"}`}>
              <span>{name(r)}</span><span>192.175.{r[1]}.255</span><span className="text-end font-semibold">{r[2]}</span>
            </li>
          ))}
        </ol>
        <ul className="mt-4 grid gap-3 leading-snug" aria-live="polite">
          <li className="flex gap-3"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-[#cfa8ff]" /><span><span className="font-medium text-white">Step 1.</span> The last range that begins at or before the address: {name(row)}</span></li>
          <li className="flex gap-3">{inside ? <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-[#cfa8ff]" /> : <X aria-hidden className="mt-0.5 size-5 shrink-0 text-[#fdb228]" />}<span><span className="font-medium text-white">Step 2.</span> {inside ? `It ends at 192.175.${row[1]}.255, so the address is inside.` : `It ends at 192.175.${row[1]}.255, before our address. So the answer is "unknown", and not Finland.`}</span></li>
        </ul>
      </div>
    </div>
  );
}
