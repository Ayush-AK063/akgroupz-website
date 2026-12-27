import type { Metadata } from "next";
import { ARROW_PUZZLE, LegalPage } from "@/components/clinko/legal-page";
import { ARROW_TERMS } from "@/data/arrow-legal";

export const metadata: Metadata = {
  title: "Arrow Puzzle — Terms & Conditions",
  description: "The rules for playing Arrow Puzzle.",
};

export default function TermsPage() {
  return <LegalPage doc={ARROW_TERMS} app={ARROW_PUZZLE} />;
}
