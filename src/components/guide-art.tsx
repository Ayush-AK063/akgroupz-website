/* eslint-disable @next/next/no-img-element -- every picture here is already made in the size it is shown in */
import type { ReactNode } from "react";
import { PICS } from "./pics";

/* The picture beside the heading of a guide. No words in it, so one picture serves all languages. */

const VIOLET = "bg-[radial-gradient(90%_110%_at_70%_15%,#5b25bd_0%,#26105a_55%,#130829_100%)]", NIGHT = "bg-[radial-gradient(90%_110%_at_70%_15%,#34257f_0%,#171234_55%,#0c0a19_100%)]", BLUE = "bg-[radial-gradient(90%_110%_at_70%_15%,#1c57cf_0%,#0c2360_55%,#071130_100%)]";

/** One 3D picture, placed in percent of the panel. */
const Thing = ({ name, at, float = 0 }: { name: string; at: string; float?: number }) => (
  <img src={`/pics/${name}.webp`} alt="" width={PICS[name][0]} height={PICS[name][1]} loading="lazy" decoding="async" className={`absolute h-auto animate-float drop-shadow-[0_24px_28px_rgb(0_0_0/0.45)] ${at}`} style={{ animationDelay: `${-float}s` }} />
);

const Small = ({ name }: { name: string }) => <img src={`/pics/${name}.webp`} alt="" width={PICS[name][0]} height={PICS[name][1]} className="max-h-full min-h-0 w-auto max-w-full object-contain" />;
const Drawing = ({ level = 2 }: { level?: 2 | 49 | 100 }) => <img src={`/arrow-puzzle/levels/level-${level}.svg`} alt="" width={level === 2 ? 382 : 652} height={level === 2 ? 262 : level === 49 ? 682 : 802} loading="lazy" className={`absolute inset-0 m-auto ${level === 2 ? "w-[82%]" : "h-[90%] w-auto"}`} />;
/** The three places of the leaderboard, as in the app. Wider than its box, so that it reaches both sides of a flat panel. */
const Podium = () => <img src="/pics/podium.webp" alt="" width={1000} height={468} loading="lazy" decoding="async" className="absolute top-1/2 left-1/2 w-[150%] max-w-none -translate-1/2" />;
/** A star with five points around 0 0. */
const star = (r: number) => `M${Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5, d = i % 2 ? r * 0.5 : r; return `${(Math.sin(a) * d).toFixed(1)} ${(-Math.cos(a) * d).toFixed(1)}`; }).join("L")}Z`;

const row = (y: number, bad: boolean, w: number) => (
  <g key={y}>
    <rect x="150" y={y} width="340" height="46" rx="14" fill="#fff" opacity=".07" />
    <circle cx="178" cy={y + 23} r="12" fill={bad ? "#fdb228" : "#cfa8ff"} />
    <path d={bad ? `M173 ${y + 18}l10 10m0-10l-10 10` : `M172.5 ${y + 23.5}l4 4 7.5-8.5`} fill="none" stroke="#14102b" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="206" y={y + 17} width={w} height="12" rx="6" fill="#fff" opacity=".34" />
  </g>
);

const ART: Record<string, { back: string; art: ReactNode }> = {
  "no-investment": { back: VIOLET, art: <><Thing name="coin" at="left-[14%] top-[19%] w-[46%]" /><Thing name="diamond" at="right-[13%] top-[36%] w-[34%]" float={2.4} /></> },
  play: { back: VIOLET, art: <><Thing name="tictactoe" at="left-[6%] top-[33%] w-[33%]" float={1.5} /><Thing name="dice" at="right-[6%] top-[36%] w-[33%]" float={3.5} /><Thing name="wheel" at="left-[29%] top-[11%] w-[42%]" /></> },
  legit: { back: NIGHT, art: <svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full">{[[82, 0, 210], [140, 0, 160], [198, 1, 236], [256, 0, 188], [314, 1, 142], [372, 0, 222]].map(([y, bad, w]) => row(y - 9, Boolean(bad), w))}</svg> },
  "quiz-legit": { back: NIGHT, art: <><Thing name="quiz" at="left-[21%] top-[15%] w-[46%]" /><svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full"><circle cx="478" cy="128" r="50" fill="#cfa8ff" /><path d="m455 129 16 17 30-34" fill="none" stroke="#14102b" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" /><circle cx="478" cy="330" r="50" fill="#fdb228" /><path d="m459 311 38 38m0-38-38 38" fill="none" stroke="#14102b" strokeWidth="10" strokeLinecap="round" /></svg></> },
  withdraw: { back: VIOLET, art: <><Thing name="hourglass" at="left-[30%] top-[10%] w-[40%]" /><Thing name="coin" at="left-[9%] top-[52%] w-[21%]" float={2} /><Thing name="gift" at="right-[7%] top-[48%] w-[25%]" float={4} /></> },
  promise: { back: NIGHT, art: <><svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full">{Array.from({ length: 24 }, (_, i) => <rect key={i} x={84 + (i % 8) * 60} y={250 + Math.floor(i / 8) * 60} width="50" height="50" rx="13" fill={i < 19 ? "#fdb228" : "#fff"} opacity={i < 19 ? 0.95 - (18 - i) * 0.035 : 0.09} />)}</svg><Thing name="hourglass" at="left-[13%] top-[7%] w-[33%]" /><Thing name="coin" at="right-[17%] top-[13%] w-[24%]" float={3} /></> },
  surveys: { back: VIOLET, art: <><svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full">{Array.from({ length: 70 }, (_, i) => { const x = i % 10, y = Math.floor(i / 10), you = i === 44, on = (i * 29 + 7) % 70 < 9; return <circle key={i} cx={104 + x * 48} cy={96 + y * 48} r={you ? 19 : on ? 17 : 11} fill={you ? "#fdb228" : "#cfa8ff"} opacity={you || on ? 1 : 0.2} />; })}</svg></> },
  "no-invites": { back: NIGHT, art: <><svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full">{[1, 3, 9].map((n, r) => Array.from({ length: n }, (_, i) => { const x = (640 / n) * (i + 0.5), y = 92 + r * 146, up = (640 / (n / 3)) * (Math.floor(i / 3) + 0.5); return <g key={`${r}-${i}`}>{r > 0 && <path d={`M${x} ${y}L${up} ${y - 146}`} stroke="#cfa8ff" strokeWidth="4" opacity=".28" strokeDasharray={r === 2 ? "4 12" : undefined} strokeLinecap="round" />}</g>; }))}{[1, 3, 9].map((n, r) => Array.from({ length: n }, (_, i) => <circle key={`${r}-${i}`} cx={(640 / n) * (i + 0.5)} cy={92 + r * 146} r={[44, 34, 21][r]} fill={r ? "#171234" : "#fdb228"} stroke={r ? "#cfa8ff" : "#fdb228"} strokeWidth="4" strokeDasharray={r === 2 ? "5 8" : undefined} opacity={r === 2 ? 0.6 : 1} />))}<path d="m300 93 15 16 28-32" fill="none" stroke="#14102b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg></> },
  kinds: { back: NIGHT, art: <><svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full">{[74, 52, 30].map((r, i) => <circle key={r} cx="438" cy="196" r={r * 1.9} fill="none" stroke="#fdb228" strokeWidth="5" opacity={0.18 + i * 0.22} />)}<path d="M418 190c0-26 38-26 38 0v86l44 10c20 5 30 20 27 42l-10 62H410l-44-76c-10-20 14-36 30-20l22 22Z" fill="#cfa8ff" /><rect x="86" y="118" width="196" height="244" rx="30" fill="#fff" opacity=".08" /><rect x="87.5" y="119.5" width="193" height="241" rx="28.5" fill="none" stroke="#cfa8ff" strokeWidth="3" opacity=".6" /><circle cx="184" cy="222" r="50" fill="#fdb228" /><path d="m169 196 42 26-42 26Z" fill="#14102b" /><rect x="116" y="306" width="136" height="12" rx="6" fill="#fff" opacity=".18" /><rect x="116" y="306" width="84" height="12" rx="6" fill="#fdb228" /></svg></> },
  codes: { back: VIOLET, art: <><Thing name="scratch" at="left-[27%] top-[7%] w-[46%]" /><svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full"><rect x="110" y="352" width="420" height="72" rx="20" fill="#130829" opacity=".85" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={136 + i * 30 + Math.floor(i / 4) * 12} y={374} width="20" height="28" rx="5" fill={i > 7 ? "#fdb228" : "#fff"} opacity={i > 7 ? 1 : 0.35} />)}</svg></> },
  spin: { back: VIOLET, art: <Thing name="wheel" at="left-[24%] top-[13%] w-[52%]" /> },
  arrows: { back: "bg-[#0a1b48]", art: <Drawing /> },
  games: { back: NIGHT, art: <div className="absolute inset-0 m-auto grid h-[86%] w-[70%] grid-cols-3 place-items-center gap-[5%]">{["wheel", "scratch", "quiz", "latent", "tictactoe", "balloon", "dice", "flip", "future"].map((n) => <Small key={n} name={n} />)}</div> },
  "how-it-works": { back: VIOLET, art: <><Thing name="chest" at="left-[21%] top-[33%] w-[58%]" /><Thing name="coin" at="left-[12%] top-[10%] w-[21%]" float={2} /><Thing name="diamond" at="right-[12%] top-[9%] w-[20%]" float={4} /></> },
  "is-clinko-real": { back: VIOLET, art: <Thing name="clinko" at="left-[27%] top-[17%] w-[46%] rounded-[22%]" /> },
  start: { back: VIOLET, art: <><Thing name="clinko" at="left-[31%] top-[20%] w-[38%] rounded-[22%]" /><Thing name="coin" at="left-[9%] top-[12%] w-[18%]" float={2} /><Thing name="diamond" at="right-[9%] top-[52%] w-[18%]" float={4} /></> },
  "spin-win": { back: VIOLET, art: <><Thing name="wheel" at="left-[25%] top-[9%] w-[50%]" /><Thing name="diamond" at="right-[6%] top-[54%] w-[22%]" float={3} /></> },
  scratch: { back: VIOLET, art: <><Thing name="scratch" at="left-[27%] top-[9%] w-[46%]" /><Thing name="diamond" at="left-[7%] top-[52%] w-[20%]" float={3} /></> },
  quiz: { back: NIGHT, art: <Thing name="quiz" at="left-[25%] top-[13%] w-[50%]" /> },
  tictactoe: { back: NIGHT, art: <Thing name="tictactoe" at="left-[25%] top-[12%] w-[50%]" /> },
  latent: { back: NIGHT, art: <Thing name="latent" at="left-[24%] top-[11%] w-[52%]" /> },
  luck: { back: VIOLET, art: <><Thing name="flip" at="left-[6%] top-[38%] w-[32%]" float={1.5} /><Thing name="balloon" at="right-[7%] top-[34%] w-[31%]" float={3.5} /><Thing name="dice" at="left-[31%] top-[9%] w-[40%]" /></> },
  future: { back: NIGHT, art: <Thing name="future" at="left-[26%] top-[11%] w-[48%]" /> },
  leaderboard: { back: "bg-[#0b0320]", art: <Podium /> },
  bonus: { back: VIOLET, art: <><Thing name="calendar" at="left-[17%] top-[15%] w-[46%]" /><Thing name="hourglass" at="right-[13%] top-[40%] w-[28%]" float={3} /></> },
  tasks: { back: NIGHT, art: <Thing name="tasks" at="left-[26%] top-[14%] w-[48%]" /> },
  diamonds: { back: NIGHT, art: <><Thing name="diamond" at="left-[29%] top-[15%] w-[44%]" /><Thing name="diamond" at="left-[9%] top-[52%] w-[17%]" float={2} /><Thing name="diamond" at="right-[9%] top-[16%] w-[15%]" float={4} /></> },
  invite: { back: VIOLET, art: <><Thing name="friends" at="left-[24%] top-[14%] w-[48%]" /><Thing name="coin" at="right-[9%] top-[11%] w-[19%]" float={3} /></> },
  redeem: { back: VIOLET, art: <><Thing name="gift" at="left-[28%] top-[14%] w-[46%]" /><Thing name="coin" at="left-[8%] top-[50%] w-[20%]" float={3} /></> },
  rules: { back: NIGHT, art: <svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full">{[[82, 1, 236], [140, 0, 188], [198, 0, 142], [256, 1, 210], [314, 0, 236], [372, 1, 160]].map(([y, bad, w]) => row(y - 9, Boolean(bad), w))}</svg> },
  "a-start": { back: BLUE, art: <Thing name="arrow" at="left-[25%] top-[12%] w-[50%]" /> },
  "a-stars": { back: BLUE, art: <svg aria-hidden viewBox="0 0 640 480" className="absolute inset-0 size-full">{[[160, 270, 74, -14], [320, 220, 104, 0], [480, 270, 74, 14]].map(([x, y, r, turn]) => <path key={x} transform={`translate(${x} ${y}) rotate(${turn})`} d={star(r)} fill="#fdb228" stroke="#ffd98a" strokeWidth="6" strokeLinejoin="round" />)}</svg> },
  "a-shop": { back: BLUE, art: <><Thing name="arrow" at="left-[31%] top-[17%] w-[40%]" /><Thing name="arrow" at="left-[8%] top-[48%] w-[20%] hue-rotate-[120deg]" float={2} /><Thing name="arrow" at="right-[8%] top-[13%] w-[18%] hue-rotate-[250deg]" float={4} /></> },
  "a-lands": { back: BLUE, art: <div className="absolute inset-0 m-auto flex h-[72%] w-[84%] gap-[4%]">{["land-1", "land-5", "land-10"].map((n) => <span key={n} className="min-w-0 grow basis-0 overflow-hidden rounded-2xl">{<img src={`/pics/${n}.webp`} alt="" width={480} height={611} loading="lazy" className="size-full object-cover" />}</span>)}</div> },
  "a-levels": { back: "bg-[#0a1b48]", art: <Drawing level={100} /> },
  "a-hard": { back: "bg-[#0a1b48]", art: <Drawing level={49} /> },
  "how-to-play": { back: "bg-[radial-gradient(90%_110%_at_70%_15%,#1c57cf_0%,#0c2360_55%,#071130_100%)]", art: <Thing name="arrow" at="left-[25%] top-[12%] w-[50%]" /> },
};

/** `wide`: the same picture on a flatter panel, above a quiz or in a card. */
export function GuideArt({ name, wide }: { name: string; wide?: boolean }) {
  const a = ART[name];
  if (!a) return null;
  return wide ? <div aria-hidden className={`grid aspect-[2/1] w-full place-items-center overflow-hidden ${a.back}`}><div className="relative aspect-[4/3] h-full">{a.art}</div></div> : <div aria-hidden className={`relative aspect-[4/3] w-full overflow-hidden rounded-3xl ${a.back}`}>{a.art}</div>;
}
