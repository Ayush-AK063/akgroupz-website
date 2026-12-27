import type { Brief } from "./enquiry-email";

/* What a visitor can pick in the project form, and the rough timeline that comes out of it. */

export const types = [
  { id: "website", label: "Website", weeks: 2, team: ["Designer", "Web developer"] },
  { id: "app", label: "Mobile app", weeks: 5, team: ["Product designer", "Mobile developer", "Backend developer"] },
  { id: "saas", label: "Web app or SaaS", weeks: 5, team: ["Product designer", "Full-stack developer", "Backend developer"] },
  { id: "store", label: "Online store", weeks: 4, team: ["Designer", "Full-stack developer"] },
  { id: "brand", label: "Brand and UI design", weeks: 2, team: ["Brand designer", "UI designer"] },
  { id: "ai", label: "AI solution", weeks: 4, team: ["AI engineer", "Full-stack developer"] },
] as const;
export type TypeId = (typeof types)[number]["id"];

export const sizes = [
  { id: "s", label: "Starter", hint: "1–5 screens", mult: 1 },
  { id: "m", label: "Growth", hint: "6–15 screens", mult: 1.5 },
  { id: "l", label: "Scale", hint: "15+ screens", mult: 2.2 },
] as const;
export type SizeId = (typeof sizes)[number]["id"];

export const features = [
  { id: "auth", label: "User accounts and login", weeks: 1 },
  { id: "pay", label: "Payments (UPI, cards)", weeks: 1.5 },
  { id: "admin", label: "Admin panel", weeks: 2 },
  { id: "ai", label: "AI features", weeks: 2 },
  { id: "cms", label: "Content management", weeks: 1 },
  { id: "analytics", label: "Analytics dashboard", weeks: 1 },
  { id: "push", label: "Notifications", weeks: 0.5 },
  { id: "i18n", label: "Multiple languages", weeks: 1 },
] as const;
export type FeatureId = (typeof features)[number]["id"];

/** The brief that goes out with the e-mail. */
export function makeBrief(type: TypeId, size: SizeId, picked: FeatureId[]): Brief {
  const t = types.find((x) => x.id === type)!, s = sizes.find((x) => x.id === size)!, extra = features.filter((f) => picked.includes(f.id));
  const weeks = t.weeks * s.mult + extra.reduce((sum, f) => sum + f.weeks, 0);
  return {
    type: t.label,
    size: `${s.label} (${s.hint})`,
    features: extra.map((f) => f.label),
    estimate: `${Math.max(1, Math.round(weeks))}–${Math.round(weeks * 1.4) + 1} weeks`,
    team: [...new Set([...t.team, ...(picked.includes("ai") ? ["AI engineer"] : []), "Project manager", "QA"])],
  };
}
