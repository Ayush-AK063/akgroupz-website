"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, Loader2 } from "lucide-react";
import { Container } from "../container";
import { Title } from "./kit";

/* eslint-disable @next/next/no-img-element -- small pictures in their final size */

/** Five small things that really work, in place of pictures of them. Everything happens in the page: nothing is sent, nothing is stored. */
export function Demos() {
  return (
    <section id="demos" className="relative z-10 scroll-mt-16 bg-ink pt-20 md:pt-24">
      <Container>
        <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Title className="max-w-[12ch]">Go on, press something.</Title>
          <p className="max-w-sm leading-relaxed text-muted md:text-lg">Small working demos of what we build. Type your name, ask a question, take a payment.</p>
        </div>
        <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-6 md:gap-4 lg:grid-cols-12">
          <Card tone="violet" className="md:col-span-6 lg:col-span-7"><Website /></Card>
          <Card tone="cream" i={1} className="md:col-span-6 lg:col-span-5"><Assistant /></Card>
          <Card tone="rose" className="md:col-span-3 lg:col-span-4"><Checkout /></Card>
          <Card tone="night" i={1} className="md:col-span-3 lg:col-span-4"><Admin /></Card>
          <Card tone="amber" i={2} className="md:col-span-6 lg:col-span-4"><Speed /></Card>
        </div>
      </Container>
    </section>
  );
}

/** A card has colours of its own, the same in black and in white: it sets the colour names of the theme anew for everything in it. */
const tones = {
  violet: { background: "linear-gradient(150deg,#7a56ff,#4a22e6)", fg: "#fff", ink: "#3b16c9", muted: "rgb(255 255 255 / .8)", line: "rgb(255 255 255 / .28)", veil: "rgb(255 255 255 / .14)" },
  cream: { background: "#f4ecdf", fg: "#1c1420", ink: "#fff", muted: "#6b6070", line: "rgb(28 20 32 / .13)", veil: "#fffaf2" },
  rose: { background: "linear-gradient(150deg,#ff6f91,#ec3f7a)", fg: "#fff", ink: "#c21f58", muted: "rgb(255 255 255 / .9)", line: "rgb(255 255 255 / .34)", veil: "rgb(255 255 255 / .16)" },
  night: { background: "#17122e", fg: "#f5f2ff", ink: "#17122e", muted: "#a9a2c6", line: "rgb(255 255 255 / .12)", veil: "rgb(255 255 255 / .06)" },
  amber: { background: "linear-gradient(150deg,#ffc862,#ffa234)", fg: "#1f1203", ink: "#ffb547", muted: "rgb(31 18 3 / .74)", line: "rgb(31 18 3 / .16)", veil: "rgb(255 255 255 / .3)" },
};

function Card({ children, className, tone, i = 0 }: { children: ReactNode; className: string; tone: keyof typeof tones; i?: number }) {
  const { background, ...colors } = tones[tone];
  return (
    <div data-reveal style={{ "--i": i, background, ...Object.fromEntries(Object.entries(colors).map(([k, v]) => [`--color-${k}`, v])) } as React.CSSProperties} className={`flex min-w-0 flex-col overflow-hidden rounded-[32px] p-5 text-fg sm:p-7 ${className}`}>
      {children}
    </div>
  );
}

function Head({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-5">
      <h3 className="font-display text-[1.7rem] leading-[1.05] tracking-[-0.03em] sm:text-[2rem]">{title}</h3>
      <p className="mt-2 text-[0.95rem] text-muted">{note}</p>
    </div>
  );
}

const chip = (on: boolean) => `rounded-full border px-3.5 py-2 text-sm transition-colors ${on ? "border-fg bg-fg text-ink" : "border-line bg-veil hover:border-fg/40"}`;

/* ---------- a website with the visitor's own name on it ---------- */

const kinds = [
  { id: "Hotel", thing: "house", page: "#fbe9d9", text: "#2b1036", tint: "#e4572e", on: "#fff", line: "Wake up to the sea", cta: "Book a room", items: ["Rooms", "Table", "Beach"] },
  { id: "Café", thing: "mug", page: "#f3e6d0", text: "#2a1140", tint: "#6a3df0", on: "#fff", line: "Coffee worth getting up for", cta: "Order now", items: ["Cappuccino", "Croissant", "Cold brew"] },
  { id: "Home", thing: "lamp", page: "#ffe3d6", text: "#331008", tint: "#e8502a", on: "#fff", line: "Good light, good evening", cta: "Shop lamps", items: ["Lamps", "Vases", "Clocks"] },
  { id: "Music", thing: "headphones", page: "#1b1530", text: "#f5f0ff", tint: "#b9a5ff", on: "#1b1530", line: "Hear the whole room", cta: "Listen first", items: ["Headphones", "Speakers", "Vinyl"] },
];

function Website() {
  const [name, setName] = useState("");
  const [kind, setKind] = useState(kinds[0]);
  const k = kind, shown = name.trim() || "Your business";
  return (
    <>
      <Head title="Your website, in ten seconds" note="Pick a business and type its name." />
      <div className="flex flex-wrap gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={22} placeholder="Your business name" aria-label="Your business name" className="min-w-0 flex-[1_1_11rem] rounded-full border border-line bg-veil px-5 py-2.5 text-base outline-none placeholder:text-fg/70 focus:border-fg" />
        {kinds.map((x) => <button key={x.id} type="button" aria-pressed={x === k} onClick={() => setKind(x)} className={chip(x === k)}>{x.id}</button>)}
      </div>
      <div className="mt-5 flex flex-1 flex-col overflow-hidden rounded-[22px]">
        <div className="flex items-center gap-1.5 bg-white px-4 py-3">
          {["#ff6b5e", "#ffc24d", "#4fd08a"].map((c) => <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}
          <span className="mx-auto truncate rounded-md bg-[#f1eff4] px-6 py-0.5 text-xs text-[#5b5566]">{(name.toLowerCase().replace(/[^a-z0-9]/g, "") || "yourbusiness") + ".in"}</span>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-6 p-5 transition-colors duration-500 sm:p-7" style={{ background: k.page, color: k.text }}>
          <div className="flex items-center justify-between gap-4 font-semibold">
            <span className="truncate">{shown}</span>
            <span className="hidden gap-5 text-sm font-medium opacity-70 sm:flex"><span>About</span><span>Contact</span></span>
          </div>
          <div key={k.id} className="grid items-center gap-5 motion-safe:animate-[pop_.5s_cubic-bezier(.16,1,.3,1)] sm:grid-cols-2">
            <div>
              <p className="font-display text-[2rem] leading-[0.98] tracking-[-0.035em] text-balance sm:text-[2.5rem]">{k.line}</p>
              <p className="mt-3 text-sm opacity-75">{shown}, open every day.</p>
              <span className="mt-5 inline-block rounded-full px-5 py-2.5 text-sm font-medium" style={{ background: k.tint, color: k.on }}>{k.cta}</span>
            </div>
            <img src={`/home/thing-${k.thing}.webp`} alt="" loading="lazy" decoding="async" className="aspect-[1.5] w-full rounded-2xl object-cover sm:aspect-[1.1]" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-medium sm:gap-3 sm:text-sm">
            {k.items.map((t) => <span key={t} className="truncate rounded-xl px-1 py-3" style={{ background: `color-mix(in srgb, ${k.tint} 16%, transparent)` }}>{t}</span>)}
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- an assistant ---------- */

const answers = [
  ["How long does a website take?", "A starter website with up to five screens takes about 2 to 4 weeks from idea to launch. The form further down gives you a closer estimate."],
  ["Android or iPhone?", "Both. We build one app for Android and iOS together, so every update reaches all your customers at the same time."],
  ["What happens after launch?", "We stay. We monitor it, fix what comes up and add new features as your business grows."],
];

function Assistant() {
  const [asked, setAsked] = useState<number>();
  const [length, setLength] = useState(0);
  const text = asked === undefined ? "" : answers[asked][1], typing = length < text.length;
  useEffect(() => {
    if (asked === undefined) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, t = setInterval(() => setLength((n) => { if (calm || n >= text.length) { clearInterval(t); return text.length; } return n + 2; }), 32);
    return () => clearInterval(t);
  }, [asked, text]);
  return (
    <>
      <Head title="An assistant for your customers" note="Answers at any hour. This demo knows three questions." />
      <div aria-live="polite" className="flex min-h-[13rem] flex-1 flex-col justify-end gap-3 rounded-2xl border border-line bg-veil p-4 leading-relaxed">
        {asked === undefined ? (
          <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-fg/[0.07] px-4 py-2.5">Hello! What would you like to know about AKgroupz?</p>
        ) : (
          <>
            <p key={asked} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-[#5a3df0] px-4 py-2.5 text-white motion-safe:animate-[pop_.35s_ease-out]">{answers[asked][0]}</p>
            <p className="max-w-[92%] rounded-2xl rounded-bl-md bg-fg/[0.07] px-4 py-2.5">
              {text.slice(0, length)}
              {typing && <span className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-0.5 bg-fg motion-safe:animate-[caret_.8s_steps(1)_infinite]" />}
            </p>
          </>
        )}
      </div>
      <div className="mt-3 grid gap-2">
        {answers.map(([q], i) => (
          <button key={q} type="button" onClick={() => { setAsked(i); setLength(0); }} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-veil px-4 py-2.5 text-left text-sm transition-colors hover:border-fg/40">
            {q}
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-fg text-ink"><ArrowUp className="size-3.5" /></span>
          </button>
        ))}
      </div>
    </>
  );
}

/* ---------- a checkout ---------- */

function Checkout() {
  const [way, setWay] = useState("UPI");
  const [state, setState] = useState<"ready" | "paying" | "paid">("ready");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  function pay() {
    if (state === "paid") return setState("ready");
    setState("paying");
    timer.current = window.setTimeout(() => setState("paid"), 1100);
  }
  return (
    <>
      <Head title="A checkout that takes seconds" note="A demo: no money moves." />
      <div className="grid flex-1 place-items-center rounded-2xl border border-line bg-veil px-4 py-7 text-center">
        {state === "paid" ? (
          <div className="motion-safe:animate-[pop_.45s_cubic-bezier(.34,1.56,.64,1)]">
            <svg viewBox="0 0 48 48" className="mx-auto size-16" fill="none" aria-hidden>
              <circle cx="24" cy="24" r="22" fill="#fff" />
              <path d="m14 25 7 7 14-15" stroke="#ec3f7a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="40" className="motion-safe:animate-[tick_.5s_.15s_ease-out_backwards]" />
            </svg>
            <p className="mt-3 font-display text-xl">Paid with {way}</p>
          </div>
        ) : (
          <div>
            <img src="/home/thing-lamp.webp" alt="" loading="lazy" decoding="async" className="mx-auto mb-4 size-28 rounded-3xl object-cover" />
            <p className="text-sm text-muted">Table lamp, total</p>
            <p className="font-display text-[2.6rem] leading-tight tracking-[-0.03em]">₹2,490</p>
          </div>
        )}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {["UPI", "Card", "Wallet"].map((w) => <button key={w} type="button" aria-pressed={w === way} onClick={() => { setWay(w); if (state === "paid") setState("ready"); }} className={chip(w === way)}>{w}</button>)}
      </div>
      <button type="button" disabled={state === "paying"} onClick={pay} className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-fg font-medium text-ink transition-opacity hover:opacity-90">
        {state === "paying" ? <><Loader2 className="size-4 animate-spin" /> One moment</> : state === "paid" ? "Once more" : "Pay ₹2,490"}
      </button>
    </>
  );
}

/* ---------- an admin panel ---------- */

function Admin() {
  const [open, setOpen] = useState(true);
  const [orders, setOrders] = useState(42);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    let t = 0;
    const watch = new IntersectionObserver(([e]) => { clearInterval(t); if (e.isIntersecting) t = window.setInterval(() => setOrders((n) => (n >= 68 ? 42 : n + 1)), 1800); });
    watch.observe(box.current!);
    return () => { watch.disconnect(); clearInterval(t); };
  }, [open]);
  const days = [38, 52, 44, 61, 57, 70, orders];
  return (
    <>
      <Head title="Your business on one screen" note="An admin panel with demo numbers." />
      <div ref={box} className="flex flex-1 flex-col justify-between gap-5 rounded-2xl border border-line bg-veil p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted">Orders today</p>
            <p className="overflow-hidden font-display text-[2.6rem] leading-tight tracking-[-0.03em] tabular-nums"><span key={orders} className="inline-block motion-safe:animate-[line-up_.45s_cubic-bezier(.16,1,.3,1)]">{orders}</span></p>
          </div>
          <span className={`flex items-center gap-2 text-sm ${open ? "text-emerald-400" : "text-muted"}`}><span className="size-2 rounded-full bg-current" />{open ? "Live" : "Paused"}</span>
        </div>
        <div aria-hidden className="flex h-24 items-end gap-2">
          {days.map((d, i) => (
            <span key={i} className="relative h-full flex-1 overflow-hidden rounded-md bg-fg/[0.06]">
              <span className={`absolute inset-0 origin-bottom rounded-md transition-transform duration-700 ${i === 6 ? "bg-warm" : "bg-[#7b5cff]"} ${open ? "" : "opacity-40"}`} style={{ transform: `scaleY(${d / 75})` }} />
            </span>
          ))}
        </div>
      </div>
      <button type="button" role="switch" aria-checked={open} onClick={() => setOpen((o) => !o)} className="mt-3 flex h-12 items-center justify-between rounded-full border border-line bg-veil px-5 text-sm transition-colors hover:border-fg/40">
        Store is {open ? "open" : "closed"}
        <span className={`h-6 w-10 rounded-full p-0.5 transition-colors duration-300 ${open ? "bg-emerald-500" : "bg-fg/25"}`}>
          <span className={`block size-5 rounded-full bg-white transition-transform duration-300 ${open ? "translate-x-4" : ""}`} />
        </span>
      </button>
    </>
  );
}

/* ---------- how fast this very page was ---------- */

function Speed() {
  const [ms, setMs] = useState<number>();
  useEffect(() => {
    // the first picture on the screen can come before or after this script
    // opened in a tab behind: the first picture waits until someone looks, so the moment the page was ready counts
    const page = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined, waited = !!page && performance.getEntriesByType("visibility-state")[0]?.name === "hidden";
    const watch = new PerformanceObserver((l) => l.getEntriesByName("first-contentful-paint").forEach((e) => setMs(waited ? page!.domInteractive : e.startTime)));
    watch.observe({ type: "paint", buffered: true });
    return () => watch.disconnect();
  }, []);
  const share = ms ? Math.max(0.12, Math.min(1, 1 - ms / 8000)) : 0;
  return (
    <>
      <Head title="Speed you can measure" note="How long this page took to appear for you." />
      <div className="flex flex-1 items-center gap-5 rounded-2xl border border-line bg-veil p-4 lg:flex-col lg:justify-center lg:gap-4 lg:py-6">
        <div className="relative grid shrink-0 place-items-center">
          <svg viewBox="0 0 120 120" className="size-28 -rotate-90 lg:size-40" fill="none" strokeWidth="7" strokeLinecap="round" aria-hidden>
            <defs><linearGradient id="fast"><stop stopColor="#4a22e6" /><stop offset="1" stopColor="#1f1203" /></linearGradient></defs>
            <circle cx="60" cy="60" r="52" className="stroke-fg/10" />
            <circle cx="60" cy="60" r="52" stroke="url(#fast)" pathLength="1" strokeDasharray="1" className="transition-[stroke-dashoffset] duration-[1600ms] ease-out" style={{ strokeDashoffset: 1 - share }} />
          </svg>
          <p className="absolute text-center">
            <span className="font-display text-[1.8rem] leading-none tracking-[-0.03em] tabular-nums lg:text-[2.6rem]">{ms ? (ms / 1000).toFixed(1) : "–"}</span>
            <span className="block text-sm text-muted">seconds</span>
          </p>
        </div>
        <p className="text-sm leading-relaxed text-muted lg:text-center">Measured on your device just now. Visitors leave slow pages, so with us speed is part of the job.</p>
      </div>
    </>
  );
}
