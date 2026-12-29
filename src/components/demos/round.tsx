"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Btn, GOLD, LILAC } from "./kit";

/* Five questions with twenty seconds each, like a round of the quiz in Clinko. Only numbers, so they are the same in all languages. They are ours, not questions from the app. */

const POOL: [string, string[], number][] = [
  ["7 × 8 = ?", ["54", "56", "63", "64"], 1], ["√144 = ?", ["11", "12", "14", "16"], 1], ["2, 4, 8, 16, ?", ["20", "24", "32", "64"], 2],
  ["15% × 200 = ?", ["15", "25", "30", "45"], 2], ["1000 − 387 = ?", ["613", "623", "713", "687"], 0], ["1, 1, 2, 3, 5, 8, ?", ["11", "12", "13", "16"], 2],
  ["3² + 4² = ?", ["14", "24", "25", "49"], 2], ["96 ÷ 4 = ?", ["22", "24", "26", "28"], 1], ["1, 4, 9, 16, ?", ["20", "24", "25", "36"], 2],
  ["½ + ¼ = ?", ["⅔", "¾", "⅙", "1"], 1], ["12 × 12 = ?", ["124", "142", "144", "148"], 2], ["81, 27, 9, ?", ["1", "3", "6", "7"], 1],
];
const TIME = 20, MANY = 5;
const SAY: Record<Lang, { start: string; next: string; end: string; late: string; score: string; again: string }> = {
  en: { start: "Start", next: "Next question", end: "See the result", late: "Time is up", score: "{a} of {n} right", again: "One more round" },
  hi: { start: "शुरू करें", next: "अगला सवाल", end: "नतीजा देखें", late: "समय खत्म", score: "{n} में से {a} सही", again: "एक राउंड और" },
  es: { start: "Empezar", next: "Siguiente pregunta", end: "Ver el resultado", late: "Se acabó el tiempo", score: "{a} de {n} correctas", again: "Otra ronda" },
  pt: { start: "Começar", next: "Próxima pergunta", end: "Ver o resultado", late: "O tempo acabou", score: "{a} de {n} certas", again: "Mais uma rodada" },
  fr: { start: "Commencer", next: "Question suivante", end: "Voir le résultat", late: "Temps écoulé", score: "{a} sur {n}", again: "Encore une partie" },
  de: { start: "Los geht's", next: "Nächste Frage", end: "Ergebnis zeigen", late: "Zeit vorbei", score: "{a} von {n} richtig", again: "Noch eine Runde" },
  ar: { start: "ابدأ", next: "السؤال التالي", end: "اعرض النتيجة", late: "انتهى الوقت", score: "الإجابات الصحيحة: {a} من {n}", again: "جولة أخرى" },
  id: { start: "Mulai", next: "Pertanyaan berikutnya", end: "Lihat hasil", late: "Waktu habis", score: "{a} dari {n} benar", again: "Satu ronde lagi" },
};

export default function Round({ lang }: DemoProps) {
  const t = SAY[lang], [set, setSet] = useState<number[]>([]), [at, setAt] = useState(0), [said, setSaid] = useState<number[]>([]), [left, setLeft] = useState(TIME);
  const q = POOL[set[at]], mine = said[at], open = Boolean(q) && mine === undefined;
  useEffect(() => {
    if (!open) return;
    const end = Date.now() + TIME * 1000;
    const id = setInterval(() => { const s = (end - Date.now()) / 1000; setLeft(Math.max(0, s)); if (s <= 0) setSaid((o) => [...o, -1]); }, 100);
    return () => clearInterval(id);
  }, [open, at]);
  const start = () => { setSet(POOL.map((_, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).slice(0, MANY).map((o) => o[1])); setAt(0); setSaid([]); setLeft(TIME); };
  const good = said.filter((s, i) => s === POOL[set[i]]?.[2]).length;
  if (!set.length) return <Btn main onClick={start}>{t.start}</Btn>;
  if (!q) return <div className="flex flex-wrap items-center justify-between gap-5"><p className="text-3xl font-semibold text-white">{t.score.replace("{a}", String(good)).replace("{n}", String(MANY))}</p><Btn main onClick={start}>{t.again}</Btn></div>;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-12">
      <div className="flex items-center justify-between gap-6">
        <p className="text-3xl font-semibold text-white sm:text-4xl" dir="ltr">{q[0]}</p>
        <div className="relative grid size-20 shrink-0 place-items-center">
          <svg aria-hidden viewBox="0 0 80 80" className="absolute inset-0 -rotate-90"><circle cx="40" cy="40" r="34" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="7" /><circle cx="40" cy="40" r="34" fill="none" stroke={left > 5 ? LILAC : GOLD} strokeWidth="7" strokeLinecap="round" pathLength="100" strokeDasharray={`${(left / TIME) * 100} 100`} /></svg>
          <span className="text-2xl font-semibold text-white tabular-nums">{Math.ceil(left)}</span>
        </div>
      </div>
      <div>
        <div className="grid grid-cols-2 gap-2.5" dir="ltr">
          {q[1].map((o, i) => {
            const ok = !open && i === q[2], bad = !open && i === mine && !ok;
            return <button key={o} type="button" disabled={!open} onClick={() => setSaid([...said, i])} className={`flex items-center justify-between rounded-2xl px-5 py-3.5 text-lg font-medium transition-colors ${ok ? "bg-[#cfa8ff] text-[#160d2b]" : bad ? "bg-[#fdb228]/15 text-[#ffd27d]" : open ? "bg-white/10 text-white hover:bg-white/20" : "bg-white/[0.05] text-white/60"}`}>{o}{ok && <Check aria-hidden className="size-5" />}{bad && <X aria-hidden className="size-5" />}</button>;
          })}
        </div>
        <div className="mt-4 flex min-h-11 items-center justify-between gap-4" aria-live="polite">
          <span className="tabular-nums">{at + 1} / {MANY}{mine === -1 && <strong className="ms-4 font-semibold text-[#fdb228]">{t.late}</strong>}</span>
          {!open && <Btn main onClick={() => { setAt(at + 1); setLeft(TIME); }}>{at + 1 < MANY ? t.next : t.end}</Btn>}
        </div>
      </div>
    </div>
  );
}
