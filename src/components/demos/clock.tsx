"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/data/guides/types";
import { WORDS } from "@/data/guides/words";
import type { DemoProps } from ".";
import { GOLD } from "./kit";

/* How long until the new week of the leaderboard (Monday 00:00 UTC) or until new daily tasks (midnight in India), and what the reader's own clock says then. */

const SAY: Record<Lang, { units: [string, string, string, string]; at: string }> = {
  en: { units: ["days", "hours", "minutes", "seconds"], at: "On your clock that is:" },
  hi: { units: ["दिन", "घंटे", "मिनट", "सेकंड"], at: "आपकी घड़ी में यह समय होगा:" },
  es: { units: ["días", "horas", "minutos", "segundos"], at: "En tu reloj será:" },
  pt: { units: ["dias", "horas", "minutos", "segundos"], at: "No seu relógio será:" },
  fr: { units: ["jours", "heures", "minutes", "secondes"], at: "À votre montre, ce sera :" },
  de: { units: ["Tage", "Stunden", "Minuten", "Sekunden"], at: "Auf deiner Uhr ist das:" },
  ar: { units: ["أيام", "ساعات", "دقائق", "ثوانٍ"], at: "حسب ساعتك سيكون ذلك:" },
  id: { units: ["hari", "jam", "menit", "detik"], at: "Di jam Anda, itu:" },
};
const DAY = 864e5, INDIA = 5.5 * 36e5, MONDAY = 4 * DAY; // 1 January 1970 was a Thursday
const next = (week: boolean, now: number) => (week ? MONDAY + Math.ceil((now + 1 - MONDAY) / (7 * DAY)) * 7 * DAY : Math.ceil((now + INDIA + 1) / DAY) * DAY - INDIA);

export default function Clock({ use, lang }: DemoProps) {
  const week = use.kind === "week", [now, setNow] = useState(0), t = SAY[lang];
  useEffect(() => {
    const tick = () => setNow(Date.now()), first = setTimeout(tick, 0), id = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  const goal = next(week, now), left = Math.max(0, Math.floor((goal - now) / 1000)), v = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
  const share = now ? 1 - (goal - now) / ((week ? 7 : 1) * DAY) : 0;
  return (
    <div>
      <div className="flex flex-wrap gap-3 sm:gap-4" role="timer">
        {v.map((n, i) => (week || i > 0) && (
          <div key={t.units[i]} className="min-w-20 grow rounded-2xl bg-white/[0.07] px-3 py-4 text-center sm:py-6">
            <p className="text-3xl font-semibold text-white tabular-nums sm:text-5xl" dir="ltr">{now ? String(n).padStart(2, "0") : "--"}</p>
            <p className="mt-1.5 text-sm">{t.units[i]}</p>
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-6 h-2 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full transition-[width] duration-700" style={{ width: `${share * 100}%`, background: GOLD }} /></div>
      <p className="mt-4 min-h-7">{now > 0 && <>{t.at} <strong className="font-semibold text-white">{new Date(goal).toLocaleString(WORDS[lang].locale, { weekday: "long", hour: "numeric", minute: "2-digit" })}</strong></>}</p>
    </div>
  );
}
