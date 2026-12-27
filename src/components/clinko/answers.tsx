import Link from "next/link";
import { clinkoPath, FOREIGN } from "@/data/guides";
import { CLINKO_FAQ, CLINKO_PAGES } from "@/data/guides/clinko";
import { WORDS } from "@/data/guides/words";
import { Rich } from "../article";

/** What people ask before they install, in plain words, with the way to the longer pages. */
export function ClinkoAnswers() {
  return (
    <div className="mt-20 grid gap-12 border-t border-white/10 pt-16 sm:mt-24 sm:pt-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
      <div>
        <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">Clinko, in plain words</h2>
        <ul className="mt-7 space-y-3">
          {CLINKO_PAGES.map((p) => (
            <li key={p.slug}><Link href={`/products/clinko/${p.slug}`} prefetch={false} className="inline-block py-1 font-medium text-white underline decoration-amber-300/70 decoration-2 underline-offset-[6px] hover:decoration-amber-300">{p.heading}</Link></li>
          ))}
        </ul>
        <p className="mt-9 flex max-w-sm flex-wrap gap-x-4 gap-y-1 text-[0.95rem] text-white/60">
          <span className="py-1">What is Clinko in:</span>
          {FOREIGN.map((l) => <a key={l} href={clinkoPath(l)} hrefLang={l} lang={l} className="py-1 text-white/85 underline decoration-white/25 decoration-2 underline-offset-4 hover:decoration-amber-300">{WORDS[l].name}</a>)}
        </p>
      </div>
      <dl className="divide-y divide-white/10 border-y border-white/10 text-white/70 sm:mr-8 2xl:mr-0">
        {CLINKO_FAQ.map((f) => (
          <div key={f.q} className="py-6">
            <dt className="text-lg font-semibold text-white">{f.q}</dt>
            <dd className="mt-2 leading-relaxed"><Rich text={f.a} /></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
