import type { Metadata } from "next";
import { BlogPost, postMeta } from "@/components/blog";
import { POSTS } from "@/data/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => postMeta((await params).slug);

export default async function Page({ params }: Props) {
  return <BlogPost slug={(await params).slug} />;
}
