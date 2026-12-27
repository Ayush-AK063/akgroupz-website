import type { Metadata } from "next";
import { GuidePage, guideMeta } from "@/components/guide-page";
import { GUIDES } from "@/data/guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.filter((g) => g.lang === "en").map((g) => ({ slug: g.slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => guideMeta("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <GuidePage lang="en" slug={(await params).slug} />;
}
