"use client";

import { useRef, useState } from "react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Btn, calm, GOLD, LILAC } from "./kit";

/** An invented wheel: eight fields of the same size with very different chances. */
const FIELDS = [
  { stars: 1, chance: 38 }, { stars: 50, chance: 1 }, { stars: 2, chance: 26 }, { stars: 15, chance: 3 },
  { stars: 5, chance: 16 }, { stars: 25, chance: 2 }, { stars: 8, chance: 9 }, { stars: 10, chance: 5 },
];
const BACK = ["#5b2fc0", "#fdb228", "#4a2699", "#7a4be0", "#5b2fc0", "#8f5ff2", "#4a2699", "#6a3bd0"], R = 150;
const draw = () => { let r = Math.random() * 100; return Math.max(0, FIELDS.findIndex((f) => (r -= f.chance) < 0)); };
const at = (deg: number, r: number) => `${(Math.sin((deg * Math.PI) / 180) * r).toFixed(2)} ${(-Math.cos((deg * Math.PI) / 180) * r).toFixed(2)}`;

const SAY: Record<Lang, { wheel: string; star: [string, string]; once: string; many: string; head: [string, string, string, string]; foot: string }> = {
  en: { wheel: "A wheel with eight fields of the same size", star: ["{n} star", "{n} stars"], once: "Spin once", many: "Spin {n} times", head: ["Field", "What came up", "Drawn", "Real chance"], foot: "{n} spins so far. The thin line marks the real chance. This wheel is an invented example, not the one in our app." },
  hi: { wheel: "आठ बराबर खानों वाला व्हील", star: ["{n} स्टार", "{n} स्टार"], once: "एक बार घुमाएं", many: "{n} बार घुमाएं", head: ["खाना", "क्या आया", "निकला", "असली चांस"], foot: "अब तक {n} स्पिन। पतली लाइन असली चांस दिखाती है। यह व्हील समझाने के लिए बनाया है, यह हमारे ऐप वाला नहीं है।" },
  es: { wheel: "Una ruleta con ocho casillas del mismo tamaño", star: ["{n} estrella", "{n} estrellas"], once: "Girar una vez", many: "Girar {n} veces", head: ["Casilla", "Qué salió", "Salió", "Probabilidad real"], foot: "{n} giros hasta ahora. La línea fina marca la probabilidad real. Esta ruleta es un ejemplo inventado, no la de nuestra app." },
  pt: { wheel: "Uma roleta com oito casas do mesmo tamanho", star: ["{n} estrela", "{n} estrelas"], once: "Girar uma vez", many: "Girar {n} vezes", head: ["Casa", "O que saiu", "Saiu", "Chance real"], foot: "{n} giros até agora. A linha fina marca a chance real. Esta roleta é um exemplo inventado, não a do nosso app." },
  fr: { wheel: "Une roue avec huit cases de même taille", star: ["{n} étoile", "{n} étoiles"], once: "Tourner une fois", many: "Tourner {n} fois", head: ["Case", "Ce qui est sorti", "Sorti", "Chance réelle"], foot: "{n} tours pour l’instant. Le trait fin marque la chance réelle. Cette roue est un exemple inventé, pas celle de notre appli." },
  de: { wheel: "Ein Rad mit acht gleich großen Feldern", star: ["{n} Stern", "{n} Sterne"], once: "Einmal drehen", many: "{n}-mal drehen", head: ["Feld", "Was kam", "Gezogen", "Echte Chance"], foot: "{n} Drehungen bisher. Die dünne Linie zeigt die echte Chance. Dieses Rad ist ein erfundenes Beispiel, nicht das aus unserer App." },
  ar: { wheel: "عجلة بثمانية أقسام متساوية", star: ["النجوم: {n}", "النجوم: {n}"], once: "أدر مرة واحدة", many: "أدر {n} مرة", head: ["القسم", "ما ظهر", "النسبة", "الاحتمال الحقيقي"], foot: "عدد الدورات حتى الآن: {n}. الخط الرفيع يبيّن الاحتمال الحقيقي. هذه العجلة مثال من عندنا وليست عجلة التطبيق." },
  id: { wheel: "Roda dengan delapan bidang berukuran sama", star: ["{n} bintang", "{n} bintang"], once: "Putar sekali", many: "Putar {n} kali", head: ["Bidang", "Yang keluar", "Keluar", "Peluang asli"], foot: "Sudah {n} putaran. Garis tipis menandai peluang aslinya. Roda ini contoh buatan, bukan yang ada di aplikasi kami." },
};
const num = (n: number, lang: Lang) => n.toLocaleString(lang === "hi" ? "en-IN" : lang === "ar" ? "en" : lang);

export default function Wheel({ lang }: DemoProps) {
  const t = SAY[lang];
  const [turn, setTurn] = useState(0), [hits, setHits] = useState<number[]>(Array(8).fill(0)), [last, setLast] = useState<number | null>(null), [busy, setBusy] = useState(false), timer = useRef(0);
  const total = hits.reduce((a, b) => a + b, 0), sorted = FIELDS.map((f, i) => ({ ...f, i })).sort((a, b) => a.stars - b.stars);
  const spin = () => {
    const i = draw(), quick = calm(); // the result is known here, before anything moves
    setBusy(true); setLast(null);
    setTurn((t) => t - (t % 360) + 360 * 5 + (360 - i * 45) + (Math.random() - 0.5) * 34);
    timer.current = window.setTimeout(() => { setHits((h) => h.map((n, k) => n + Number(k === i))); setLast(i); setBusy(false); }, quick ? 0 : 3100);
  };
  const many = () => { const h = [...hits]; for (let n = 0; n < 1000; n++) h[draw()]++; setHits(h); setLast(null); };
  return (
    <div className="grid gap-9 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-12">
      <div className="mx-auto w-full max-w-[20rem]">
        <svg viewBox="-165 -172 330 337" role="img" aria-label={t.wheel} className="w-full">
          <g style={{ transform: `rotate(${turn}deg)`, transition: busy ? "transform 3s cubic-bezier(.12,.75,.12,1)" : undefined }}>
            {FIELDS.map((f, i) => <g key={i}><path d={`M0 0L${at(i * 45 - 22.5, R)}A${R} ${R} 0 0 1 ${at(i * 45 + 22.5, R)}Z`} fill={BACK[i]} stroke="#0c0a19" strokeWidth="2" /><text transform={`rotate(${i * 45}) translate(0 -104)`} textAnchor="middle" fontSize="28" fontWeight="600" fill={i === 1 ? "#100e1a" : "#fff"}>{f.stars}</text></g>)}
          </g>
          <circle r="22" fill="#0c0a19" stroke="#fff" strokeOpacity=".2" strokeWidth="2" />
          <path d="M-13-170H13L0-138Z" fill="#fff" />
        </svg>
        <p className="mt-3 min-h-7 text-center font-medium text-white" aria-live="polite">{last !== null ? t.star[Number(FIELDS[last].stars > 1)].replace("{n}", String(FIELDS[last].stars)) : ""}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <Btn main onClick={spin} disabled={busy}>{t.once}</Btn>
          <Btn onClick={many} disabled={busy}>{t.many.replace("{n}", num(1000, lang))}</Btn>
        </div>
      </div>
      <div>
        <table className="w-full text-[0.95rem] tabular-nums">
          <thead><tr className="text-start text-sm">{t.head.map((h, i) => <th key={h} className={`pb-2 font-medium ${i < 2 ? "text-start" : "text-end"}`}>{h}</th>)}</tr></thead>
          <tbody>
            {sorted.map((f) => {
              const got = total ? (hits[f.i] / total) * 100 : 0;
              return (
                <tr key={f.stars} className="border-t border-white/10">
                  <td className="py-2 font-medium text-white">{f.stars}</td>
                  <td className="w-1/2 pe-3"><span className="relative block h-3 rounded-[4px] bg-white/[0.07]"><i className="absolute inset-y-0 start-0 rounded-[4px] transition-[width] duration-500" style={{ width: `${Math.min(100, got * 2)}%`, background: LILAC }} /><i className="absolute -inset-y-1 w-0.5" style={{ insetInlineStart: `${f.chance * 2}%`, background: GOLD }} /></span></td>
                  <td className="py-2 text-end">{total ? `${got.toFixed(got < 10 ? 1 : 0)}%` : "–"}</td>
                  <td className="py-2 text-end text-white">{f.chance}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-4 text-sm leading-relaxed" aria-live="polite">{t.foot.replace("{n}", num(total, lang))}</p>
      </div>
    </div>
  );
}
