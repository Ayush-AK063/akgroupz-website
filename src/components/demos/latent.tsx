"use client";

import { useState } from "react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Btn, Fact, GOLD, LILAC } from "./kit";

/* Guess a number from 0 to 10, like in Clinko Got Latent. The coloured fields show which numbers a guess would be close to. */

const SAY: Record<Lang, { pick: string; exact: string; near: string; close: string; far: string; again: string; reach: string; tries: string; hits: string }> = {
  en: { pick: "Tap a number.", exact: "Exactly right!", near: "Off by one. Very close.", close: "Close enough.", far: "Too far away.", again: "New number", reach: "numbers your guess covers", tries: "guesses", hits: "close or right" },
  hi: { pick: "एक नंबर पर टैप करें।", exact: "बिल्कुल सही!", near: "सिर्फ 1 का फर्क। बहुत पास।", close: "पास ही था।", far: "बहुत दूर।", again: "नया नंबर", reach: "नंबर आपके अंदाज़े के दायरे में", tries: "अंदाज़े", hits: "पास या सही" },
  es: { pick: "Toca un número.", exact: "¡Exacto!", near: "Por uno. Muy cerca.", close: "Bastante cerca.", far: "Demasiado lejos.", again: "Número nuevo", reach: "números que cubre tu elección", tries: "intentos", hits: "cerca o exactos" },
  pt: { pick: "Toque em um número.", exact: "Na mosca!", near: "Errou por um. Muito perto.", close: "Perto o bastante.", far: "Longe demais.", again: "Novo número", reach: "números que seu palpite cobre", tries: "palpites", hits: "perto ou exatos" },
  fr: { pick: "Touchez un nombre.", exact: "Exactement !", near: "À un près. Tout proche.", close: "Assez proche.", far: "Trop loin.", again: "Nouveau nombre", reach: "nombres couverts par votre choix", tries: "essais", hits: "proches ou exacts" },
  de: { pick: "Tippe auf eine Zahl.", exact: "Genau richtig!", near: "Um eins daneben. Ganz nah.", close: "Nah genug.", far: "Zu weit weg.", again: "Neue Zahl", reach: "Zahlen deckt dein Tipp ab", tries: "Versuche", hits: "nah oder richtig" },
  ar: { pick: "اضغط على رقم.", exact: "صحيح تماماً!", near: "فرق واحد فقط. قريب جداً.", close: "قريب بما يكفي.", far: "بعيد جداً.", again: "رقم جديد", reach: "عدد الأرقام التي يغطيها اختيارك", tries: "محاولات", hits: "قريبة أو صحيحة" },
  id: { pick: "Ketuk sebuah angka.", exact: "Tepat sekali!", near: "Selisih satu. Sangat dekat.", close: "Cukup dekat.", far: "Terlalu jauh.", again: "Angka baru", reach: "angka yang tercakup tebakan Anda", tries: "tebakan", hits: "dekat atau tepat" },
};
const NUMBERS = Array.from({ length: 11 }, (_, i) => i);

export default function Latent({ lang }: DemoProps) {
  const t = SAY[lang], [mine, setMine] = useState<number | null>(null), [secret, setSecret] = useState(0), [sum, setSum] = useState([0, 0]);
  const off = mine === null ? 0 : Math.abs(mine - secret);
  const tap = (n: number) => { const s = Math.floor(Math.random() * 11); setMine(n); setSecret(s); setSum([sum[0] + 1, sum[1] + Number(Math.abs(n - s) <= 5)]); };
  return (
    <div>
      <div className="grid grid-cols-6 gap-2 sm:grid-cols-11 sm:gap-2.5" dir="ltr">
        {NUMBERS.map((n) => {
          const d = mine === null ? -1 : Math.abs(n - mine), hit = mine !== null && n === secret;
          return <button key={n} type="button" disabled={mine !== null} onClick={() => tap(n)} className={`relative grid h-14 place-items-center rounded-2xl text-xl font-semibold tabular-nums transition-colors duration-300 sm:h-16 ${d < 0 ? "bg-white/10 text-white hover:bg-white/20" : d === 0 ? "text-[#160d2b]" : d <= 1 ? "bg-[#cfa8ff]/45 text-white" : d <= 5 ? "bg-[#cfa8ff]/20 text-white" : "bg-white/[0.04] text-white/45"}`} style={{ background: d === 0 ? LILAC : undefined, boxShadow: hit ? `0 0 0 3px ${GOLD}` : undefined }}>{n}{hit && <span aria-hidden className="absolute -top-2 size-4 rounded-full bg-[#fdb228] motion-safe:animate-[pop_0.25s_ease-out]" />}</button>;
        })}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
        <p className="min-h-8 text-xl font-semibold text-white" aria-live="polite">{mine === null ? t.pick : off === 0 ? t.exact : off === 1 ? t.near : off <= 5 ? t.close : t.far}</p>
        {mine !== null && <Btn main onClick={() => setMine(null)}>{t.again}</Btn>}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-4"><Fact gold v={mine === null ? "–" : NUMBERS.filter((n) => Math.abs(n - mine) <= 5).length}>{t.reach}</Fact><Fact v={sum[0]}>{t.tries}</Fact><Fact v={sum[1]}>{t.hits}</Fact></div>
    </div>
  );
}
