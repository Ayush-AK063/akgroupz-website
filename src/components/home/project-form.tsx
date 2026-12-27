"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, ChevronDown, Loader2 } from "lucide-react";
import { site } from "@/data/site";
import { topics } from "@/lib/enquiry-email";
import { features, makeBrief, sizes, types, type FeatureId, type SizeId, type TypeId } from "@/lib/project";

const PROJECT = topics[0];
const field = "mt-2 w-full rounded-xl border border-line bg-veil px-4 py-3 text-base text-fg outline-none transition-colors placeholder:text-fg/40 hover:border-fg/30 focus:border-accent";

/** What the project is, a rough timeline for it, and the message: one form, sent to our inbox by /api/contact. */
export function ProjectForm() {
  const [topic, setTopic] = useState(PROJECT);
  const [type, setType] = useState<TypeId>();
  const [size, setSize] = useState<SizeId>("s");
  const [picked, setPicked] = useState<FeatureId[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const project = topic === PROJECT, brief = project && type ? makeBrief(type, size, picked) : undefined;

  // a service clicked further up is already picked when the visitor gets here
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const id = (e.target as Element).closest?.<HTMLElement>("a[data-type]")?.dataset.type;
      if (!id) return;
      setTopic(PROJECT);
      setType(id as TypeId);
      setStatus("idle");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget, f = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, brief, page: window.location.pathname, ...Object.fromEntries(["name", "email", "company", "message", "website"].map((k) => [k, f.get(k)])) }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? "Something went wrong.");
      form.reset();
      setType(undefined);
      setPicked([]);
      setSize("s");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error && err.name === "Error" ? err.message : "We couldn't reach the server.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 rounded-[28px] border border-line bg-ink-2 p-5 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-12">
      <div className="flex flex-col gap-7">
        <label className="block text-sm text-muted">
          What is it about?
          <span className="relative block">
            <select value={topic} onChange={(e) => { setTopic(e.target.value); setStatus("idle"); }} className={`${field} cursor-pointer appearance-none pr-11 [&>option]:bg-ink-2`}>
              {topics.map((t) => <option key={t}>{t}</option>)}
            </select>
            <ChevronDown aria-hidden className="pointer-events-none absolute top-6 right-4 size-4" />
          </span>
        </label>
        {project ? (
          <>
            <Group title="What do you need?">
              {types.map((t) => <Choice key={t.id} kind="radio" name="type" on={type === t.id} pick={() => setType(t.id)}>{t.label}</Choice>)}
            </Group>
            <Group title="How big is it?" row>
              {sizes.map((s) => (
                <Choice key={s.id} kind="radio" name="size" on={size === s.id} pick={() => setSize(s.id)}>
                  {s.label} <span className="block text-xs opacity-65 sm:inline sm:text-sm">{s.hint}</span>
                </Choice>
              ))}
            </Group>
            <Group title="Anything on top?">
              {features.map((f) => <Choice key={f.id} kind="checkbox" name="extra" on={picked.includes(f.id)} pick={() => setPicked((p) => (p.includes(f.id) ? p.filter((x) => x !== f.id) : [...p, f.id]))}>{f.label}</Choice>)}
            </Group>
          </>
        ) : (
          <p className="max-w-sm leading-relaxed text-muted">Tell us who you are and what you have in mind. Every message is read by our own team.</p>
        )}
      </div>

      <div className="flex flex-col">
        {project && (
          <div aria-live="polite" className="mb-6 min-h-[5.75rem] border-b border-line pb-6">
            <p className="text-sm text-muted">Rough timeline</p>
            <p className={`mt-1 font-display text-[2.1rem] leading-tight tracking-[-0.03em] ${brief ? "text-fg" : "text-fg/35"}`}>{brief?.estimate ?? "Pick what you need"}</p>
            <p className="mt-2 text-sm text-muted">{brief ? "From idea to launch. We confirm it after a short call." : "The estimate shows up here."}</p>
          </div>
        )}
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" label="Your name" autoComplete="name" required />
          <Field name="email" label="Email" type="email" autoComplete="email" required />
          <Field name="company" label="Company (optional)" autoComplete="organization" className="sm:col-span-2" />
          <label className="block text-sm text-muted sm:col-span-2">
            Your message
            <textarea name="message" required rows={4} maxLength={5000} placeholder={project ? "What is it for, and when do you need it?" : "What would you like to talk about?"} className={`${field} field-sizing-content max-h-80 min-h-32 resize-none`} />
          </label>
        </div>
        {/* hidden from people, irresistible to bots */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px opacity-0" />
        <button type="submit" disabled={status === "sending"} className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-fg px-6 py-4 font-medium text-ink transition-colors hover:opacity-85 disabled:opacity-60">
          {status === "sending" ? <>Sending <Loader2 className="size-4 animate-spin" /></> : <>Send to AKgroupz <ArrowRight className="size-4" /></>}
        </button>
        <div role="status" className="mt-4 min-h-6 text-sm">
          {status === "sent" ? (
            <p className="flex items-start gap-2 text-emerald-300 light:text-emerald-700"><Check className="mt-0.5 size-4 shrink-0" /> Your message is with us. We reply within two working days.</p>
          ) : status === "error" ? (
            <p className="text-rose-300 light:text-rose-700">{error} You can also write to <a href={`mailto:${site.email}`} className="underline underline-offset-2">{site.email}</a>.</p>
          ) : (
            <p className="text-muted">We reply within two working days.</p>
          )}
        </div>
      </div>
    </form>
  );
}

function Group({ title, row, children }: { title: string; row?: boolean; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="text-sm text-muted">{title}</legend>
      <div className={`mt-3 gap-2 ${row ? "grid grid-cols-3 sm:flex" : "flex flex-wrap"}`}>{children}</div>
    </fieldset>
  );
}

function Choice({ kind, name, on, pick, children }: { kind: "radio" | "checkbox"; name: string; on: boolean; pick: () => void; children: ReactNode }) {
  return (
    <label className="cursor-pointer">
      <input type={kind} name={name} checked={on} onChange={pick} className="peer sr-only" />
      <span className="block rounded-xl border border-line px-3.5 py-2.5 text-sm text-fg/85 transition-colors select-none hover:border-fg/40 peer-checked:border-fg peer-checked:bg-fg peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">{children}</span>
    </label>
  );
}

function Field({ label, className = "", ...input }: { label: string; className?: string; name: string; type?: string; autoComplete?: string; required?: boolean }) {
  return (
    <label className={`block text-sm text-muted ${className}`}>
      {label}
      <input {...input} className={field} />
    </label>
  );
}
