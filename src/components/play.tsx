"use client";

import { type ReactNode, useState } from "react";
import { ArrowDown, Check, RotateCcw, Undo2, X } from "lucide-react";
import type { Lang } from "@/data/guides/types";
import { Btn, GOLD, LILAC } from "./demos/kit";

/* What readers do instead of only reading: a quiz beside the heading, checklists, cards to turn over, and "yes or no?" lines. The texts of all answers but those of the quiz are in the page from the start. */

const EN = {
  quiz: "What do you already know?", of: "{a} of {n}", next: "Next question", result: "See my result", more: "Read why", right: "Right", wrong: "Not quite", again: "Once more",
  good: "Nothing to add. You could have written this page.", some: "Not bad. What was missing is in these chapters:", none: "Then you are in the right place. Start here:",
  tick: "{a} of {n} done", turn: "Turn over", score: "{a} of {n} right",
};
const SAY: Record<Lang, typeof EN> = {
  en: EN,
  hi: {
    quiz: "आपको पहले से कितना पता है?", of: "{n} में से {a}", next: "अगला सवाल", result: "मेरा नतीजा", more: "वजह पढ़ें", right: "सही", wrong: "यह सही नहीं", again: "फिर से खेलें",
    good: "सब सही! आपको तो सब पता है।", some: "अच्छा खेला। जो छूटा, वह इन हिस्सों में है:", none: "तो आप सही जगह आए हैं। यहां से शुरू करें:",
    tick: "{n} में से {a} पूरे", turn: "पलटें", score: "{n} में से {a} सही",
  },
  es: {
    quiz: "¿Qué sabes ya?", of: "{a} de {n}", next: "Siguiente pregunta", result: "Ver mi resultado", more: "Leer por qué", right: "Correcto", wrong: "No del todo", again: "Otra vez",
    good: "Todo correcto. Podrías haber escrito tú esta página.", some: "Nada mal. Lo que faltaba está aquí:", none: "Entonces estás en el sitio adecuado. Empieza por aquí:",
    tick: "{a} de {n} hechos", turn: "Dar la vuelta", score: "{a} de {n} correctas",
  },
  pt: {
    quiz: "O que você já sabe?", of: "{a} de {n}", next: "Próxima pergunta", result: "Ver meu resultado", more: "Ler o porquê", right: "Certo", wrong: "Não é bem isso", again: "De novo",
    good: "Tudo certo. Você poderia ter escrito esta página.", some: "Nada mal. O que faltou está aqui:", none: "Então você está no lugar certo. Comece por aqui:",
    tick: "{a} de {n} feitos", turn: "Virar", score: "{a} de {n} certas",
  },
  fr: {
    quiz: "Que savez-vous déjà ?", of: "{a} sur {n}", next: "Question suivante", result: "Voir mon résultat", more: "Lire pourquoi", right: "Exact", wrong: "Pas tout à fait", again: "Encore une fois",
    good: "Tout est juste. Vous auriez pu écrire cette page.", some: "Pas mal. Ce qui manquait est ici :", none: "Alors vous êtes au bon endroit. Commencez ici :",
    tick: "{a} sur {n}", turn: "Retourner", score: "{a} sur {n} justes",
  },
  de: {
    quiz: "Was weißt du schon?", of: "{a} von {n}", next: "Nächste Frage", result: "Mein Ergebnis", more: "Warum, steht hier", right: "Richtig", wrong: "Nicht ganz", again: "Noch einmal",
    good: "Alles richtig. Diese Seite hättest du schreiben können.", some: "Nicht schlecht. Was gefehlt hat, steht hier:", none: "Dann bist du hier richtig. Fang damit an:",
    tick: "{a} von {n} erledigt", turn: "Umdrehen", score: "{a} von {n} richtig",
  },
  ar: {
    quiz: "ماذا تعرف حتى الآن؟", of: "{a} من {n}", next: "السؤال التالي", result: "اعرض نتيجتي", more: "اقرأ السبب", right: "صحيح", wrong: "ليس تماماً", again: "مرة أخرى",
    good: "كل الإجابات صحيحة. كان بإمكانك كتابة هذه الصفحة.", some: "جيد. ما فاتك تجده هنا:", none: "إذن أنت في المكان المناسب. ابدأ من هنا:",
    tick: "أُنجز {a} من {n}", turn: "اقلب البطاقة", score: "{a} من {n} صحيحة",
  },
  id: {
    quiz: "Apa yang sudah Anda tahu?", of: "{a} dari {n}", next: "Pertanyaan berikutnya", result: "Lihat hasil saya", more: "Baca alasannya", right: "Benar", wrong: "Belum tepat", again: "Sekali lagi",
    good: "Semua benar. Anda bisa saja menulis halaman ini.", some: "Lumayan. Yang terlewat ada di sini:", none: "Berarti Anda di tempat yang tepat. Mulai dari sini:",
    tick: "{a} dari {n} selesai", turn: "Balik kartu", score: "{a} dari {n} benar",
  },
};
const say = (lang: Lang) => SAY[lang];
const fill = (t: string, a: number, n: number) => t.replace("{a}", String(a)).replace("{n}", String(n));

export type Asked = { q: string; options: string[]; right: number; why: string; to?: { id: string; title: string } };

/** Beside the heading: the picture of the page and the first question right under it. */
export function Quiz({ list, lang = "en", art }: { list: Asked[]; lang?: Lang; art: ReactNode }) {
  const w = say(lang), n = list.length, [at, setAt] = useState(0), [picked, setPicked] = useState<number[]>([]);
  const q = list[at], mine = picked[at], score = list.filter((o, i) => picked[i] === o.right).length, missed = list.filter((o, i) => picked[i] !== o.right && o.to);
  const link = "inline-flex items-center gap-1.5 py-2 text-[0.95rem] font-medium text-white underline decoration-white/35 decoration-2 underline-offset-[6px] hover:decoration-white";
  return (
    <section aria-label={w.quiz} className="overflow-hidden rounded-3xl bg-[radial-gradient(90%_110%_at_70%_15%,#34257f_0%,#171234_55%,#0c0a19_100%)] text-[1rem] leading-relaxed text-[#c3bfdd]">
      {/* After the first answer the picture makes room for the explanation. */}
      <div className={`grid transition-[grid-template-rows] duration-500 ${picked.length ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}><div className="min-h-0 overflow-hidden [&>*]:rounded-none">{art}</div></div>
      <div className="p-5 sm:p-7">
        <div className="flex items-center justify-between gap-4 text-sm"><p className="font-medium text-[#fdb228]">{w.quiz}</p>{q && <p className="tabular-nums">{fill(w.of, at + 1, n)}</p>}</div>
        <div aria-hidden className="mt-3 flex gap-1.5">{list.map((o, i) => <span key={o.q} className="h-1 grow rounded-full transition-colors duration-300" style={{ background: picked[i] === undefined ? (i === at ? "rgb(255 255 255 / 0.55)" : "rgb(255 255 255 / 0.14)") : picked[i] === o.right ? LILAC : GOLD }} />)}</div>
        {q ? (
          <div key={at} className="motion-safe:animate-[chapter_0.4s_ease-out]">
            <p className="mt-5 text-xl leading-snug font-semibold text-balance text-white">{q.q}</p>
            <div className="mt-4 grid gap-2">
              {q.options.map((o, i) => {
                const seen = mine !== undefined, good = seen && i === q.right, bad = seen && i === mine && !good;
                return (
                  <button key={o} type="button" disabled={seen} onClick={() => setPicked([...picked, i])} className={`flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-start leading-snug font-medium transition-[background-color,opacity] ${good ? "bg-[#cfa8ff] text-[#160d2b]" : bad ? "bg-[#fdb228]/15 text-[#ffd27d] motion-safe:animate-[shake_0.12s_linear_3]" : seen ? "bg-white/[0.06] text-white opacity-45" : "bg-white/10 text-white hover:bg-white/[0.18]"}`}>
                    {o}{good && <Check aria-hidden className="size-5 shrink-0" strokeWidth={2.4} />}{bad && <X aria-hidden className="size-5 shrink-0" strokeWidth={2.4} />}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite">
              {mine !== undefined && (
                <div className="motion-safe:animate-[chapter_0.4s_ease-out]">
                  <p className="mt-4"><strong className="font-semibold text-white">{mine === q.right ? w.right : w.wrong}.</strong> {q.why}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2"><Btn main onClick={() => setAt(at + 1)}>{at + 1 < n ? w.next : w.result}</Btn>{q.to && <a href={`#${q.to.id}`} className={link}>{w.more} <ArrowDown aria-hidden className="size-4" /></a>}</div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6 motion-safe:animate-[chapter_0.4s_ease-out]">
            <div className="flex items-center gap-5">
              <svg aria-hidden viewBox="0 0 80 80" className="size-20 shrink-0 -rotate-90"><circle cx="40" cy="40" r="33" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="9" /><circle cx="40" cy="40" r="33" fill="none" stroke={score === n ? GOLD : LILAC} strokeWidth="9" strokeLinecap="round" pathLength="100" strokeDasharray={`${score ? (score / n) * 100 : 0} 100`} opacity={score ? 1 : 0} /></svg>
              <div><p className="text-3xl font-semibold text-white tabular-nums">{fill(w.of, score, n)}</p><p className="mt-1 leading-snug">{score === n ? w.good : score ? w.some : w.none}</p></div>
            </div>
            {missed.length > 0 && <ul className="mt-5 grid gap-2">{missed.map((o) => <li key={o.q}><a href={`#${o.to!.id}`} className="flex items-center justify-between gap-4 rounded-2xl bg-white/10 px-4 py-3 leading-snug font-medium text-white transition-colors hover:bg-white/[0.18]">{o.to!.title}<ArrowDown aria-hidden className="size-4 shrink-0 text-[#fdb228]" /></a></li>)}</ul>}
            <Btn className="mt-5" onClick={() => { setAt(0); setPicked([]); }}><RotateCcw aria-hidden className="size-4" />{w.again}</Btn>
          </div>
        )}
      </div>
    </section>
  );
}

/** A list to tick off. */
export function Checklist({ list, lang = "en", className = "" }: { list: ReactNode[]; lang?: Lang; className?: string }) {
  const [on, setOn] = useState<boolean[]>(() => list.map(() => false)), done = on.filter(Boolean).length, w = say(lang);
  return (
    <div className={`rounded-3xl border border-line bg-ink-2 p-3 sm:p-5 ${className}`}>
      <ul>
        {list.map((t, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-4 rounded-2xl p-3 transition-colors hover:bg-veil has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent-2">
              <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((o, k) => (k === i ? !o : o)))} className="sr-only" />
              <span aria-hidden className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border-2 transition-colors duration-200 ${on[i] ? "border-accent bg-accent text-white" : "border-line"}`}>{on[i] && <Check className="size-4 motion-safe:animate-[pop_0.25s_ease-out]" strokeWidth={3} />}</span>
              <span className={`min-w-0 transition-opacity ${on[i] ? "opacity-55" : ""}`}>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center gap-4 border-t border-line px-3 pt-4 pb-1 text-[0.95rem]">
        <span aria-hidden className="h-2 grow overflow-hidden rounded-full bg-veil"><span className="block h-full rounded-full bg-accent-2 transition-[width] duration-500" style={{ width: `${(done / list.length) * 100}%` }} /></span>
        <span aria-live="polite" className="font-medium text-fg tabular-nums">{fill(w.tick, done, list.length)}</span>
      </div>
    </div>
  );
}

/** Cards with something on the back. */
export function Cards({ list, lang = "en", className = "" }: { list: { front: string; back: string }[]; lang?: Lang; className?: string }) {
  const [on, setOn] = useState<boolean[]>(() => list.map(() => false)), w = say(lang);
  const face = "col-start-1 row-start-1 flex flex-col justify-between gap-6 rounded-3xl p-5 [backface-visibility:hidden] sm:p-6";
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {list.map((c, i) => (
        <li key={c.front} className={`[perspective:1400px] ${i === list.length - 1 && i % 2 === 0 ? "sm:col-span-2" : ""}`}>
          <button type="button" aria-pressed={on[i]} onClick={() => setOn(on.map((o, k) => (k === i ? !o : o)))} className={`grid h-full min-h-44 w-full text-start transition-transform duration-500 [transform-style:preserve-3d] ${on[i] ? "[transform:rotateY(180deg)]" : "hover:[transform:rotateY(8deg)]"}`}>
            <span aria-hidden={on[i]} className={`${face} border border-line bg-ink-2`}><span className="text-lg leading-snug font-semibold text-balance text-fg">{c.front}</span><span className="flex items-center gap-2 text-sm font-medium text-accent-2"><Undo2 aria-hidden className="size-4" />{w.turn}</span></span>
            <span aria-hidden={!on[i]} className={`${face} bg-[radial-gradient(90%_130%_at_80%_10%,#4a2aa8_0%,#241257_60%,#170b38_100%)] text-white [transform:rotateY(180deg)]`}><span className="leading-relaxed">{c.back}</span><Check aria-hidden className="size-5 text-[#fdb228]" /></span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** One line after the other: yes or no? */
export function Guess({ title, list, yes, no, lang = "en", className = "" }: { title: string; list: { t: string; yes: boolean; why: string }[]; yes: string; no: string; lang?: Lang; className?: string }) {
  const [said, setSaid] = useState<(boolean | null)[]>(() => list.map(() => null)), w = say(lang), done = said.filter((s) => s !== null).length, good = list.filter((o, i) => said[i] === o.yes).length;
  return (
    <div className={`rounded-3xl border border-line bg-ink-2 p-5 sm:p-7 ${className}`}>
      <div className="flex items-baseline justify-between gap-5"><p className="text-xl leading-snug font-semibold text-fg">{title}</p><p aria-live="polite" className="shrink-0 text-[0.95rem] font-medium text-accent-2 tabular-nums">{done > 0 && fill(w.score, good, done)}</p></div>
      <ul className="mt-3 divide-y divide-line">
        {list.map((o, i) => {
          const s = said[i];
          return (
            <li key={o.t} className="py-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <p className="leading-snug font-medium text-fg">{o.t}</p>
                <div className="flex shrink-0 gap-2">
                  {[true, false].map((v) => (
                    <button key={String(v)} type="button" disabled={s !== null} onClick={() => setSaid(said.map((x, k) => (k === i ? v : x)))} className={`rounded-full border px-4 py-2 text-[0.92rem] leading-snug font-medium transition-colors ${s === null ? "border-line text-fg hover:border-accent-2" : v === o.yes ? "border-accent bg-accent text-white" : v === s ? "border-warm text-warm motion-safe:animate-[shake_0.12s_linear_3]" : "border-line opacity-40"}`}>{v ? yes : no}</button>
                  ))}
                </div>
              </div>
              <p hidden={s === null} className="mt-2.5 text-[0.98rem] leading-relaxed motion-safe:animate-[chapter_0.35s_ease-out]"><strong className={`font-semibold ${s === o.yes ? "text-accent-2" : "text-warm"}`}>{s === o.yes ? w.right : w.wrong}.</strong> {o.why}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
