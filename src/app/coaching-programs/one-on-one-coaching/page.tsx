import type { Metadata } from "next";
import { ProgramPage } from "@/components/ProgramPage";
import { programPages } from "@/content/programs";

const d = programPages["one-on-one-coaching"];

export const metadata: Metadata = {
  title: d.seoTitle,
  description: d.seoDescription,
  alternates: { canonical: "/coaching-programs/one-on-one-coaching" },
};

export default function OneOnOneCoachingPage() {
  return <ProgramPage d={d} />;
}
