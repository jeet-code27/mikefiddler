import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { termsAndConditions } from "@/content/legal";

export const metadata: Metadata = {
  title: termsAndConditions.seoTitle,
  description: termsAndConditions.seoDescription,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage doc={termsAndConditions} />;
}
