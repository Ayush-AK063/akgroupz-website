"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { GOLD } from "./kit";

/** Endings with two parts, and places that give everybody a name of their own. The full list (publicsuffix.org) has thousands. */
const ENDS = "co.uk org.uk ac.uk co.in org.in net.in com.br com.au net.au co.jp co.kr co.id co.za com.mx com.ar com.tr com.sg com.my com.pk com.bd com.ng com.ph com.vn com.eg com.sa co.nz co.il github.io gitlab.io vercel.app netlify.app web.app firebaseapp.com pages.dev herokuapp.com blogspot.com".split(" ");
const LEND = /(^|\.)(sites\.google\.com|facebook\.com|instagram\.com|linktr\.ee|play\.google\.com|github\.com|youtube\.com|notion\.site|t\.me|medium\.com)$/;
const TRY = ["https://www.my-game.com/support", "https://help.my-game.com", "https://sites.google.com/view/my-game"];

function where(url: string): { list: string[]; host: string } | null {
  let host: string;
  try { host = new URL(/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`).hostname.toLowerCase(); } catch { return null; }
  const names = host.split("."), end = ENDS.find((e) => host.endsWith("." + e)), tail = end ? end.split(".").length : 1;
  if (names.length <= tail || names.some((n) => !n)) return null;
  const root = names.slice(-tail - 1).join("."), sub = names.at(-tail - 2);
  return { host, list: sub && sub !== "www" && sub !== "m" ? [`${sub}.${root}`, root] : [root] };
}

/** From the website in the store listing to the addresses a crawler tries. */
export default function Address() {
  const [url, setUrl] = useState(TRY[0]), way = where(url), lend = way && LEND.test(way.host);
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="min-w-0">
        <label className="block">
          <span className="font-medium text-white">The website in your store listing</span>
          <input type="text" inputMode="url" value={url} onChange={(e) => setUrl(e.target.value)} spellCheck={false} autoCapitalize="off" className="mt-2 block w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-3.5 text-white outline-none focus:border-[#cfa8ff]" />
        </label>
        <p className="mt-4 text-sm">Or try one of these:</p>
        <div className="mt-2 flex flex-wrap gap-2">{TRY.map((t) => <button key={t} type="button" aria-pressed={url === t} onClick={() => setUrl(t)} className="rounded-full bg-white/10 px-3.5 py-1.5 text-[0.9rem] font-medium text-white transition-colors hover:bg-white/20 aria-pressed:bg-white aria-pressed:text-[#100e1a]">{t.replace("https://", "")}</button>)}</div>
      </div>
      <div aria-live="polite" className="min-w-0">
        <p className="font-medium text-white">The crawler asks for</p>
        {way ? (
          <ol className="mt-2 space-y-2">
            {way.list.map((h, i) => (
              <li key={h}>
                {i > 0 && <p className="mb-2 flex items-center gap-2 ps-4 text-sm"><ArrowDown aria-hidden className="size-4" />if nothing is there</p>}
                <p className="rounded-2xl bg-white/[0.07] px-4 py-3.5 font-mono text-[0.95rem] break-all text-white"><span className="text-white/50">https://</span>{h}<span style={{ color: GOLD }}>/app-ads.txt</span></p>
              </li>
            ))}
          </ol>
        ) : <p className="mt-2 rounded-2xl bg-white/[0.07] px-4 py-3.5">Type an address like www.my-game.com.</p>}
        <p className="mt-4 leading-relaxed">{lend ? <span className="text-[#fdb228]">You can&apos;t put a file there, the address belongs to somebody else. You need a website with a name of its own.</span> : way && /^(www|m)\./.test(way.host) ? "The www is dropped. If your site lives under www, the short address has to lead there." : way && way.list.length > 1 ? "First the part in front, then the main address. Anything further in front is ignored." : "First with https, then with http."}</p>
      </div>
    </div>
  );
}
