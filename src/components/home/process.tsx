import { Container } from "../container";
import { Title } from "./kit";

/* The same idea as the film, told with 8 × 8 tiles: loose pieces, an outline, the finished thing, and what it does afterwards. */
const steps = [
  { title: "Discover", when: "A first call", body: "We talk about your business, your customers and what should change. You get a clear scope, timeline and plan before any code.", map: ["........", ".a....c.", "...b....", "......a.", ".c......", "....d...", ".b....c.", "........"] },
  { title: "Design", when: "Something to click", body: "Prototypes you can click, tested early, until it feels right on the phone and on the desk.", map: ["oooooooo", "o......o", "oooooooo", "o..o...o", "o..o...o", "o..ooooo", "o..o...o", "oooooooo"] },
  { title: "Engineer", when: "A demo every week", body: "Secure systems built to grow. Every change is tried on a staging copy first, with a way back.", map: ["dddddddd", "dddddddd", "eeeeeeee", "aaebbbbb", "aaebbbbb", "aaeeeeee", "aaeccecc", "aaeccecc"] },
  { title: "Run and improve", when: "Long after launch", body: "We watch over it, support your team and keep adding what your business needs next.", map: [".......d", ".......d", ".....c.d", ".....c.d", "...b.c.d", "...b.c.d", ".a.b.c.d", ".a.b.c.d"] },
];
const colors: Record<string, string> = { a: "#8038ff", b: "#d84cfd", c: "#fe7356", d: "#fdb228", e: "color-mix(in srgb, var(--color-fg) 88%, transparent)" };

function Tiles({ map, step }: { map: string[]; step: number }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden className="tiles h-auto w-full max-w-[17rem] lg:max-w-none">
      {map.flatMap((row, y) => [...row].map((c, x) => {
        const n = y * 8 + x, wild = (k: number) => ((n * k) % 23) / 23 - 0.5;
        return c === "." ? (
          <circle key={n} cx={x * 10 + 5} cy={y * 10 + 5} r="0.7" className="fill-fg/20" />
        ) : (
          <rect key={n} x={x * 10 + 0.7} y={y * 10 + 0.7} width="8.6" height="8.6" rx="2" fill={c === "o" ? "none" : colors[c]} stroke={c === "o" ? "var(--color-fg)" : "none"} strokeWidth="0.9"
            style={{ "--x": `${Math.round(wild(7) * 90)}px`, "--y": `${Math.round(wild(13) * 90)}px`, "--r": `${Math.round(wild(5) * 260)}deg`, transitionDelay: `${(step === 3 ? (7 - y) * 60 + x * 40 : (x + y) * 34) + 120}ms` } as React.CSSProperties} />
        );
      }))}
    </svg>
  );
}

export function Process() {
  return (
    <section id="approach" className="relative z-10 scroll-mt-16 bg-ink py-20 md:py-24">
      <Container>
        <div data-reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Title className="max-w-[13ch]">From loose pieces to a running business.</Title>
          <p className="max-w-sm leading-relaxed text-muted md:text-lg">The same people from start to end, and always something you can see and click.</p>
        </div>
        <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-14 md:mt-20 lg:grid-cols-4 lg:gap-x-10">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal="still" className="grid grid-cols-[6.5rem_1fr] gap-x-6 border-t border-line pt-6 sm:block">
              <Tiles map={s.map} step={i} />
              <div className="sm:mt-7">
                <p className="text-sm text-muted">{s.when}</p>
                <h3 className="mt-1 font-display text-[1.75rem] leading-tight tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-muted sm:mt-3">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
