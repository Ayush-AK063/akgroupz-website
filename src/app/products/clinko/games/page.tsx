import { ClinkoTextPage, clinkoMeta } from "@/components/clinko/text-page";

export const metadata = clinkoMeta("games");

export default function Page() {
  return <ClinkoTextPage slug="games" />;
}
