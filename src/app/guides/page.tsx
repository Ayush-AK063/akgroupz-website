import { GuideList, listMeta } from "@/components/guide-page";

export const metadata = listMeta("en");

export default function Page() {
  return <GuideList lang="en" />;
}
