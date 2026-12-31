"use client";

import { useState } from "react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Fact, GOLD, LILAC, Slide } from "./kit";

/* What happens when everybody must bring new people before they get something: after how many rounds nobody is left on earth. */

const EARTH = 8.2e9;
type Say = { each: string; round: string; now: string; all: string; none: string; left: string; right: string; end: (n: number) => string };
const SAY: Record<Lang, Say> = {
  en: { each: "Everybody has to bring", round: "Round", now: "new people needed in this round", all: "of them wait for nothing at the end", none: "more than there are people on earth", left: "One line for each round", right: "Everybody on earth", end: (n) => `In round ${n} it needs more people than there are on earth. It never gets that far: it stops much earlier, and the last round is always by far the biggest.` },
  hi: { each: "हर किसी को लाने होंगे", round: "राउंड", now: "नए लोग चाहिए इस राउंड में", all: "लोग आखिर में खाली हाथ रहते हैं", none: "धरती पर इतने लोग हैं ही नहीं", left: "हर राउंड की एक लाइन", right: "धरती के सारे लोग", end: (n) => `राउंड ${n} में धरती की पूरी आबादी से ज्यादा लोग चाहिए। असल में बात वहां तक पहुंचती ही नहीं: सिलसिला बहुत पहले रुक जाता है, और सबसे ज्यादा लोग हमेशा आखिरी राउंड में होते हैं।` },
  es: { each: "Cada persona tiene que traer", round: "Ronda", now: "personas nuevas hacen falta en esta ronda", all: "de ellas se quedan sin nada al final", none: "más que habitantes de la Tierra", left: "Una línea por ronda", right: "Toda la Tierra", end: (n) => `En la ronda ${n} hacen falta más personas de las que hay en la Tierra. Nunca llega tan lejos: se para mucho antes, y la última ronda siempre es, con diferencia, la más grande.` },
  pt: { each: "Cada pessoa precisa trazer", round: "Rodada", now: "pessoas novas são necessárias nesta rodada", all: "delas ficam sem nada no fim", none: "mais do que há de gente na Terra", left: "Uma linha por rodada", right: "A Terra inteira", end: (n) => `Na rodada ${n} são necessárias mais pessoas do que existem na Terra. Nunca chega tão longe: para muito antes, e a última rodada é sempre, de longe, a maior.` },
  fr: { each: "Chacun doit amener", round: "Tour", now: "nouvelles personnes nécessaires à ce tour", all: "d’entre elles n’ont rien à la fin", none: "plus que d’habitants sur Terre", left: "Une ligne par tour", right: "Toute la Terre", end: (n) => `Au tour ${n}, il faut plus de monde qu’il n’y en a sur Terre. On n’arrive jamais jusque-là : tout s’arrête bien avant, et le dernier tour est toujours, de loin, le plus grand.` },
  de: { each: "Jeder muss mitbringen", round: "Runde", now: "neue Leute braucht es in dieser Runde", all: "von ihnen gehen am Ende leer aus", none: "mehr, als es Menschen auf der Erde gibt", left: "Eine Zeile für jede Runde", right: "Alle Menschen der Erde", end: (n) => `In Runde ${n} braucht es mehr Leute, als auf der Erde leben. So weit kommt es nie: Vorher ist längst Schluss, und die letzte Runde ist immer mit Abstand die größte.` },
  ar: { each: "على كل شخص أن يُحضر", round: "الجولة", now: "شخصاً جديداً نحتاج في هذه الجولة", all: "منهم يخرجون بلا شيء في النهاية", none: "أكثر من سكان الأرض", left: "سطر لكل جولة", right: "كل سكان الأرض", end: (n) => `في الجولة ${n} نحتاج إلى أشخاص أكثر من سكان الأرض. لا يصل الأمر إلى هناك أبداً: يتوقف قبل ذلك بكثير، والجولة الأخيرة هي دائماً الأكبر بفارق كبير.` },
  id: { each: "Setiap orang harus membawa", round: "Putaran", now: "orang baru dibutuhkan di putaran ini", all: "dari mereka akhirnya tidak dapat apa-apa", none: "lebih dari jumlah manusia di bumi", left: "Satu baris untuk tiap putaran", right: "Semua orang di bumi", end: (n) => `Di putaran ${n} dibutuhkan lebih banyak orang daripada yang ada di bumi. Tidak pernah sampai sejauh itu: jauh sebelumnya sudah berhenti, dan putaran terakhir selalu yang paling besar.` },
};
const LOCALE: Record<Lang, string> = { en: "en", hi: "en-IN", es: "es", pt: "pt-BR", fr: "fr", de: "de", ar: "en", id: "id" };

export default function Chain({ lang }: DemoProps) {
  const t = SAY[lang], [each, setEach] = useState(5), [at, setAt] = useState(4), last = Math.ceil(Math.log(EARTH) / Math.log(each)), n = Math.min(at, last);
  const show = (v: number) => v.toLocaleString(LOCALE[lang], v >= 1e6 ? { notation: "compact", maximumFractionDigits: 1 } : undefined), need = each ** n, before = (each ** n - 1) / (each - 1), share = need / (need + before), over = need > EARTH;
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
      <div className="grid content-start gap-6">
        <Slide label={t.each} show={String(each)} value={each} min={2} max={10} set={(v) => { setEach(v); setAt(Math.min(at, Math.ceil(Math.log(EARTH) / Math.log(v)))); }} />
        <Slide label={t.round} show={`${n}`} value={n} min={1} max={last} set={setAt} />
        <div className="grid grid-cols-2 gap-5" aria-live="polite">
          <Fact gold={over} v={show(need)}>{over ? t.none : t.now}</Fact>
          <Fact gold v={share.toLocaleString(LOCALE[lang], { style: "percent", maximumFractionDigits: 0 })}>{t.all}</Fact>
        </div>
      </div>
      <div>
        <ol aria-hidden className="grid gap-1.5">
          {Array.from({ length: last }, (_, i) => { const v = each ** (i + 1), w = Math.min(100, (Math.log(v) / Math.log(EARTH)) * 100), on = i + 1 <= n; return <li key={i} className="flex justify-center"><button type="button" tabIndex={-1} onClick={() => setAt(i + 1)} className="rounded-md transition-[width,background-color,opacity] duration-500" style={{ width: `${w}%`, height: last > 20 ? 7 : last > 14 ? 11 : 17, background: v > EARTH ? GOLD : LILAC, opacity: on ? 0.45 + (0.55 * (i + 1)) / n : 0.14 }} /></li>; })}
        </ol>
        <div className="mt-3 flex justify-between gap-4 text-sm"><span>{t.left}</span><span>{t.right}</span></div>
        <p className="mt-5 leading-relaxed">{t.end(last)}</p>
      </div>
    </div>
  );
}
