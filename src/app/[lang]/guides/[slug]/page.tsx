import type { Metadata } from "next";
import { GuidePage, guideMeta } from "@/components/guide-page";
import { type Foreign, GUIDES } from "@/data/guides";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.filter((g) => g.lang !== "en").map((g) => ({ lang: g.lang, slug: g.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return guideMeta(lang as Foreign, slug);
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  return <GuidePage lang={lang as Foreign} slug={slug} />;
}
