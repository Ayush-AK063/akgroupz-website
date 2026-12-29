"use client";

import { useState } from "react";
import type { DemoProps } from ".";
import { Fact, Slide } from "./kit";

const SIGNS = 36, TRIES = 1e6, YEAR = 31557600; // letters and digits; a million tries every second
const T = {
  en: { long: "Length of the code", signs: (n: number) => `${n} characters`, ways: (n: number) => `possible codes: a 1 with ${n} zeros`, wait: "to try them all at a million tries per second", years: (n: string) => `${n} years`, big: (n: number) => `a 1 with ${n} zeros`, days: (n: number) => `${n} days`, age: "For comparison: the universe is about 14 billion years old, a 14 with nine zeros." },
  hi: { long: "कोड की लंबाई", signs: (n: number) => `${n} अक्षर`, ways: (n: number) => `मुमकिन कोड: 1 के आगे ${n} शून्य`, wait: "सब आज़माने में, हर सेकंड दस लाख कोशिश पर भी", years: (n: string) => `${n} साल`, big: (n: number) => `1 के आगे ${n} शून्य`, days: (n: number) => `${n} दिन`, age: "तुलना के लिए: ब्रह्मांड की उम्र करीब 14 अरब साल है, यानी 14 के आगे नौ शून्य।" },
  es: { long: "Longitud del código", signs: (n: number) => `${n} caracteres`, ways: (n: number) => `códigos posibles: un 1 con ${n} ceros`, wait: "para probarlos todos, a un millón por segundo", years: (n: string) => `${n} años`, big: (n: number) => `un 1 con ${n} ceros de`, days: (n: number) => `${n} días`, age: "Para comparar: el universo tiene unos 14.000 millones de años, un 14 con nueve ceros." },
  pt: { long: "Tamanho do código", signs: (n: number) => `${n} caracteres`, ways: (n: number) => `códigos possíveis: um 1 com ${n} zeros`, wait: "para testar todos, a um milhão por segundo", years: (n: string) => `${n} anos`, big: (n: number) => `um 1 com ${n} zeros de`, days: (n: number) => `${n} dias`, age: "Para comparar: o universo tem cerca de 14 bilhões de anos, um 14 com nove zeros." },
  fr: { long: "Longueur du code", signs: (n: number) => `${n} caractères`, ways: (n: number) => `codes possibles : un 1 suivi de ${n} zéros`, wait: "pour tous les essayer, à un million par seconde", years: (n: string) => `${n} ans`, big: (n: number) => `un 1 et ${n} zéros`, days: (n: number) => (n === 1 ? "1 jour" : `${n} jours`), age: "Pour comparer : l’univers a environ 14 milliards d’années, un 14 suivi de neuf zéros." },
  de: { long: "Länge des Codes", signs: (n: number) => `${n} Zeichen`, ways: (n: number) => `mögliche Codes: eine 1 mit ${n} Nullen`, wait: "um alle zu probieren, bei einer Million pro Sekunde", years: (n: string) => `${n} Jahre`, big: (n: number) => `eine 1 mit ${n} Nullen`, days: (n: number) => (n === 1 ? "1 Tag" : `${n} Tage`), age: "Zum Vergleich: Das Universum ist etwa 14 Milliarden Jahre alt, eine 14 mit neun Nullen." },
  ar: { long: "طول الرمز", signs: (n: number) => `${n} خانة`, ways: (n: number) => `عدد الرموز الممكنة: 1 وأمامه ${n} صفراً`, wait: "لتجريبها كلها بسرعة مليون محاولة في الثانية", years: (n: string) => `${n} سنة`, big: (n: number) => `1 وأمامه ${n} صفراً`, days: (n: number) => `${n} يوماً`, age: "للمقارنة: عمر الكون نحو 14 مليار سنة، أي 14 وأمامها تسعة أصفار." },
  id: { long: "Panjang kode", signs: (n: number) => `${n} karakter`, ways: (n: number) => `kemungkinan kode: angka 1 dengan ${n} nol`, wait: "untuk mencoba semuanya, satu juta per detik", years: (n: string) => `${n} tahun`, big: (n: number) => `1 dengan ${n} nol`, days: (n: number) => `${n} hari`, age: "Sebagai perbandingan: usia alam semesta sekitar 14 miliar tahun, angka 14 dengan sembilan nol." },
};
const LETTERS = "K7QX4MZ2R9TBW5HC8NPD";

/** Why nobody can guess a code: every extra character makes 36 times as many. */
export default function Codes({ lang }: DemoProps) {
  const t = T[lang], [n, setN] = useState(16), power = n * Math.log10(SIGNS), years = 10 ** power / TRIES / YEAR;
  return (
    <div>
      <p aria-hidden dir="ltr" className="flex flex-wrap gap-1.5 sm:gap-2">{LETTERS.slice(0, n).split("").map((l, i) => <span key={i} className="grid h-11 w-8 place-items-center rounded-lg bg-white/10 font-mono text-lg font-semibold text-white sm:h-14 sm:w-10 sm:text-xl">{l}</span>)}</p>
      <div className="mt-6 grid gap-7 md:grid-cols-2 md:gap-12">
        <Slide label={t.long} show={t.signs(n)} value={n} min={8} max={20} set={setN} />
        <div className="grid grid-cols-2 gap-5" aria-live="polite">
          <Fact v={`\u206636 × 36 × … (${n})\u2069`}>{t.ways(Math.floor(power))}</Fact>
          <Fact gold v={years < 1 ? t.days(Math.max(1, Math.round(years * 365))) : years < 1e6 ? t.years(Math.round(years).toLocaleString(lang === "hi" ? "en-IN" : lang === "ar" ? "en" : lang)) : t.years(t.big(Math.floor(Math.log10(years))))}>{t.wait}</Fact>
        </div>
      </div>
      <p className="mt-5 text-sm">{t.age}</p>
    </div>
  );
}
