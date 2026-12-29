import { BlogList, blogMeta } from "@/components/blog";

export const metadata = blogMeta();

export default function Page() {
  return <BlogList />;
}
