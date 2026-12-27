import type { Metadata } from "next";
import { GuideList, listMeta } from "@/components/guide-page";
import { FOREIGN, type Foreign } from "@/data/guides";

/* /es/guides, /ar/guides …: every language but English, which lives at /guides. Any other first part of an address is a 404. */
type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => FOREIGN.map((lang) => ({ lang }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => listMeta((await params).lang as Foreign);

export default async function Page({ params }: Props) {
  return <GuideList lang={(await params).lang as Foreign} />;
}
