"use client";

import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { Choice, Fact, Slide } from "./kit";

/* Example numbers, only there to show the effect. */
const FILES = 300, LIMIT = 9000, SHOWN = 60;

/** Many builds behind one address, and a library that counts per address. With a copy in between hardly anything arrives there. */
export default function Gate() {
  const [builds, setBuilds] = useState(12), [way, setWay] = useState<"direct" | "copy">("direct"), [again, setAgain] = useState<"wait" | "retry">("wait");
  const plain = builds * FILES, full = way === "direct" && plain > LIMIT, asks = way === "copy" ? FILES : full && again === "retry" ? plain * 3 : plain, share = Math.min(100, (asks / (LIMIT * 2)) * 100);
  const n = (v: number) => v.toLocaleString("en-GB");
  const say = way === "copy" ? ["Everybody gets their files", "The first build fetches them, all others take them from the copy. The library hardly notices you."]
    : !full ? ["Still quiet", "All builds together stay under the limit. Move the slider: the others grow, your build stays the same."]
    : again === "retry" ? ["Now it gets worse", "Every new start asks for all files once more. The address climbs further above the limit, and the block lasts longer."]
    : ["429, and yours is among them", `You asked for ${FILES} files. The address asked for ${n(asks)}, and the address is what counts.`];
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-14">
      <div className="space-y-6">
        <Slide label="Builds within an hour behind the same address" show={String(builds)} value={builds} min={1} max={SHOWN} set={setBuilds} />
        <div>
          <p className="mb-2 font-medium text-white">Where do they get the libraries?</p>
          <Choice label="Where the libraries come from" now={way} set={setWay} list={[["direct", "From the library itself"], ["copy", "From a copy in between"]]} />
        </div>
        <div className={way === "copy" ? "opacity-40" : ""}>
          <p className="mb-2 font-medium text-white">What do they do after an error?</p>
          <Choice label="After an error" now={again} set={setAgain} list={[["wait", "Wait"], ["retry", "Start again at once"]]} />
        </div>
      </div>
      <div>
        <div className="flex items-center gap-3 sm:gap-5" aria-hidden>
          <div className="grid grow grid-cols-10 gap-1.5">
            {Array.from({ length: SHOWN }, (_, i) => <i key={i} className="aspect-square rounded-[4px] transition-colors duration-300" style={{ background: i === 0 ? (full ? "#fdb228" : "#fff") : i < builds ? (full ? "rgb(253 178 40 / .38)" : "rgb(207 168 255 / .55)") : "rgb(255 255 255 / .06)" }} />)}
          </div>
          <ArrowRight className="size-5 shrink-0 text-white/40" />
          <span className={`grid size-20 shrink-0 place-items-center rounded-3xl transition-colors duration-500 sm:size-24 ${full ? "bg-[#fdb228]" : "bg-[#cfa8ff]"} text-[#100e1a]`}>
            <span key={String(full)} className="flex animate-[pop_.45s_cubic-bezier(.2,.9,.3,1.3)] flex-col items-center font-semibold">{full ? <X className="size-7" /> : <Check className="size-7" />}{full ? "429" : "200"}</span>
          </span>
        </div>
        <p className="mt-3 text-sm">Every square is a build. The first one is yours.</p>
        <div aria-hidden className="relative mt-6 h-3 rounded-full bg-white/10"><i className="absolute inset-y-0 left-0 rounded-full transition-[width,background-color] duration-500" style={{ width: `${Math.max(1.5, share)}%`, background: full ? "#fdb228" : "#cfa8ff" }} /><i className="absolute -inset-y-1.5 left-1/2 w-0.5 bg-white" /></div>
        <p className="mt-2.5 text-center text-sm">limit</p>
        <div className="mt-4 grid grid-cols-2 gap-4" aria-live="polite">
          <Fact v={n(asks)} gold={full}>questions to the library</Fact>
          <Fact v={n(FILES)}>of them from your build</Fact>
        </div>
        <div className="mt-6 min-h-24" aria-live="polite">
          <p className={`text-xl leading-snug font-semibold ${full ? "text-[#fdb228]" : "text-white"}`}>{say[0]}</p>
          <p className="mt-1.5 leading-relaxed">{say[1]}</p>
        </div>
      </div>
    </div>
  );
}
