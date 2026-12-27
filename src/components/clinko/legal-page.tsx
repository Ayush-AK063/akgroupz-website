import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui";
import type { LegalDocument } from "@/data/clinko-legal";

type App = { name: string; href: string; background: string; glow: string };
const CLINKO: App = { name: "Clinko", href: "/products/clinko", background: "#07040f", glow: "168 85 247" };
export const ARROW_PUZZLE: App = { name: "Arrow Puzzle", href: "/products/arrow-puzzle", background: "#040a20", glow: "12 125 255" };

export function LegalPage({ doc, app = CLINKO }: { doc: LegalDocument; app?: App }) {
  return (
    <div className="themed relative min-h-svh overflow-hidden bg-[var(--app)] pt-32 pb-20 sm:pt-40 sm:pb-28 light:bg-ink" style={{ "--app": app.background } as React.CSSProperties}>
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1000px] -translate-x-1/2 rounded-full" style={{ background: `radial-gradient(closest-side, rgb(${app.glow} / 0.18), transparent)` }} />
      <Container className="relative">
        <div className="mx-auto max-w-3xl">
          <Link href={app.href} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
            <ArrowLeft className="size-4" /> Back to {app.name}
          </Link>
          <div className="mt-8">
            <Eyebrow>{app.name}</Eyebrow>
          </div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">{doc.title}</h1>
          <p className="mt-3 text-sm text-muted">Last updated: {doc.lastUpdated}</p>
          <div className="mt-8 space-y-4 text-[15px] leading-relaxed text-fg/75">
            {doc.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {doc.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-xl font-semibold text-fg">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-fg/75">
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="whitespace-pre-line">{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
