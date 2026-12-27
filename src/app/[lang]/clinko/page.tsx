import type { Metadata } from "next";
import { ClinkoIn, clinkoTextMeta } from "@/components/guide-page";
import { FOREIGN, type Foreign } from "@/data/guides";

type Props = { params: Promise<{ lang: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => FOREIGN.map((lang) => ({ lang }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => clinkoTextMeta((await params).lang as Foreign);

export default async function Page({ params }: Props) {
  return <ClinkoIn lang={(await params).lang as Foreign} />;
}
