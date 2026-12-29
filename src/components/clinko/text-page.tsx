import { ClinkoCard, More, Questions, Reading, type Step, Story } from "@/components/article";
import { GuideArt } from "@/components/guide-art";
import { CLINKO_PAGES } from "@/data/guides/clinko";
import { articleData, clinkoApp, JsonLd, pageMeta, trail } from "@/lib/seo";

const get = (slug: string) => CLINKO_PAGES.find((p) => p.slug === slug)!;
const pathOf = (slug: string) => `/products/clinko/${slug}`;

export const clinkoMeta = (slug: string) => {
  const p = get(slug);
  return pageMeta({ title: p.title, description: p.description, path: pathOf(slug), image: "clinko", article: p });
};

/** /products/clinko/games, how-it-works and is-clinko-real */
export function ClinkoTextPage({ slug }: { slug: string }) {
  const p = get(slug), path = pathOf(slug), steps: Step[] = [["Clinko", "/products/clinko"], [p.name, path]];
  return (
    <>
      <JsonLd data={[clinkoApp, articleData({ title: p.heading, description: p.description, path, lang: "en", published: p.published, updated: p.updated, about: [{ "@id": clinkoApp["@id"] }], image: "clinko" }), trail(steps)]} />
      <Reading trail={steps} heading={p.heading} short={p.short} dates={p} art={<GuideArt name={slug} />} after={<More wide title="More about Clinko" items={CLINKO_PAGES.filter((o) => o.slug !== slug).map((o) => ({ name: o.heading, text: o.short, path: pathOf(o.slug) }))} />}>
        <Story blocks={p.blocks} />
        <ClinkoCard from={`clinko-${slug}`} />
        <Questions list={p.faq} wide />
      </Reading>
    </>
  );
}
