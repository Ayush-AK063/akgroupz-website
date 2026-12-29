"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Lang } from "@/data/guides/types";
import type { DemoProps } from ".";
import { Btn, Choice, Fact, GOLD, LILAC } from "./kit";

/* Tic tac toe to practise. On easy the other side taps anywhere, on medium it wins and blocks, on hard it makes no mistake. */

type Level = "easy" | "medium" | "hard";
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]], EMPTY: number[] = Array(9).fill(0);
const SAY: Record<Lang, { level: string; easy: string; medium: string; hard: string; turn: string; won: string; lost: string; draw: string; again: string; w: string; d: string; l: string }> = {
  en: { level: "Level", easy: "Easy", medium: "Medium", hard: "Hard", turn: "Your move.", won: "Three in a row. You win.", lost: "This one goes to the other side.", draw: "A draw.", again: "New board", w: "won", d: "drawn", l: "lost" },
  hi: { level: "लेवल", easy: "आसान", medium: "मीडियम", hard: "मुश्किल", turn: "आपकी चाल।", won: "तीन एक लाइन में। आप जीते।", lost: "इस बार सामने वाला जीता।", draw: "ड्रॉ।", again: "नया बोर्ड", w: "जीते", d: "ड्रॉ", l: "हारे" },
  es: { level: "Nivel", easy: "Fácil", medium: "Medio", hard: "Difícil", turn: "Te toca.", won: "Tres en raya. Ganas tú.", lost: "Esta es para el rival.", draw: "Empate.", again: "Nuevo tablero", w: "ganadas", d: "empates", l: "perdidas" },
  pt: { level: "Nível", easy: "Fácil", medium: "Médio", hard: "Difícil", turn: "Sua vez.", won: "Três em linha. Você venceu.", lost: "Essa foi do adversário.", draw: "Empate.", again: "Novo tabuleiro", w: "vitórias", d: "empates", l: "derrotas" },
  fr: { level: "Niveau", easy: "Facile", medium: "Moyen", hard: "Difficile", turn: "À vous.", won: "Trois alignés. Vous gagnez.", lost: "Celle-ci est pour l’adversaire.", draw: "Match nul.", again: "Nouvelle grille", w: "gagnées", d: "nulles", l: "perdues" },
  de: { level: "Stufe", easy: "Leicht", medium: "Mittel", hard: "Schwer", turn: "Du bist dran.", won: "Drei in einer Reihe. Gewonnen.", lost: "Diese Runde geht an die Gegenseite.", draw: "Unentschieden.", again: "Neues Feld", w: "gewonnen", d: "unentschieden", l: "verloren" },
  ar: { level: "المستوى", easy: "سهل", medium: "متوسط", hard: "صعب", turn: "دورك.", won: "ثلاثة في صف. فزت.", lost: "هذه الجولة للخصم.", draw: "تعادل.", again: "لوحة جديدة", w: "فوز", d: "تعادل", l: "خسارة" },
  id: { level: "Tingkat", easy: "Mudah", medium: "Sedang", hard: "Sulit", turn: "Giliran Anda.", won: "Tiga sebaris. Anda menang.", lost: "Kali ini lawan yang menang.", draw: "Seri.", again: "Papan baru", w: "menang", d: "seri", l: "kalah" },
};
const line = (b: number[]) => LINES.find(([x, y, z]) => b[x] && b[x] === b[y] && b[x] === b[z]);
const free = (b: number[]) => b.flatMap((v, i) => (v ? [] : [i]));
const put = (b: number[], i: number, v: number) => b.map((o, k) => (k === i ? v : o));
const any = (l: number[]) => l[Math.floor(Math.random() * l.length)];
/** The worth of a board for the other side (2) when `who` moves next. */
const worth = (b: number[], who: number): number => {
  if (line(b)) return who === 1 ? 10 : -10;
  const l = free(b);
  if (!l.length) return 0;
  const all = l.map((i) => worth(put(b, i, who), 3 - who) * 0.9);
  return who === 2 ? Math.max(...all) : Math.min(...all);
};
const answer = (b: number[], level: Level) => {
  const l = free(b);
  if (level === "easy") return any(l);
  const must = l.find((i) => line(put(b, i, 2))) ?? l.find((i) => line(put(b, i, 1)));
  if (level === "medium") return must ?? any(l);
  const all = l.map((i) => worth(put(b, i, 2), 1)), best = Math.max(...all);
  return any(l.filter((_, k) => all[k] === best));
};

export default function TicTacToe({ lang }: DemoProps) {
  const t = SAY[lang], [level, setLevel] = useState<Level>("medium"), [b, setB] = useState(EMPTY), [sum, setSum] = useState([0, 0, 0]);
  const row = line(b), over = Boolean(row) || !free(b).length, won = row && b[row[0]] === 1;
  const tap = (i: number) => {
    if (b[i] || over) return;
    let n = put(b, i, 1);
    if (!line(n) && free(n).length) n = put(n, answer(n, level), 2);
    setB(n);
    const end = line(n);
    if (end || !free(n).length) setSum(sum.map((v, k) => v + Number(k === (!end ? 1 : n[end[0]] === 1 ? 0 : 2))));
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[20rem_1fr] lg:items-center lg:gap-14">
      <div className="mx-auto grid w-full max-w-80 grid-cols-3 gap-2.5" dir="ltr">
        {b.map((v, i) => (
          <button key={i} type="button" aria-label={`${i + 1}${v ? ` ${"XO"[v - 1]}` : ""}`} disabled={Boolean(v) || over} onClick={() => tap(i)} className={`grid aspect-square place-items-center rounded-2xl transition-colors ${row?.includes(i) ? "bg-white/25" : "bg-white/[0.08] enabled:hover:bg-white/15"}`}>
            {v > 0 && <svg aria-hidden viewBox="0 0 40 40" className="w-3/5 motion-safe:animate-[pop_0.25s_ease-out]" fill="none" strokeWidth="6" strokeLinecap="round" stroke={v === 1 ? GOLD : LILAC}>{v === 1 ? <path d="M9 9l22 22m0-22L9 31" /> : <circle cx="20" cy="20" r="12" />}</svg>}
          </button>
        ))}
      </div>
      <div>
        <Choice label={t.level} now={level} set={(l) => { setLevel(l); setB(EMPTY); }} list={[["easy", t.easy], ["medium", t.medium], ["hard", t.hard]]} />
        <p className="mt-6 min-h-8 text-xl font-semibold text-white" aria-live="polite">{!over ? t.turn : won ? t.won : row ? t.lost : t.draw}</p>
        <div className="mt-5 grid max-w-96 grid-cols-3 gap-4"><Fact v={sum[0]}>{t.w}</Fact><Fact v={sum[1]}>{t.d}</Fact><Fact v={sum[2]}>{t.l}</Fact></div>
        <Btn className="mt-6" main={over} onClick={() => setB(EMPTY)}><RotateCcw aria-hidden className="size-4" />{t.again}</Btn>
      </div>
    </div>
  );
}
