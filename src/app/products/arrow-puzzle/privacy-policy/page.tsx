import type { Metadata } from "next";
import { ARROW_PUZZLE, LegalPage } from "@/components/clinko/legal-page";
import { ARROW_PRIVACY } from "@/data/arrow-legal";

export const metadata: Metadata = {
  title: "Arrow Puzzle — Privacy Policy",
  description: "What Arrow Puzzle keeps about you, why, and how to delete it.",
};

export default function PrivacyPolicyPage() {
  return <LegalPage doc={ARROW_PRIVACY} app={ARROW_PUZZLE} />;
}
