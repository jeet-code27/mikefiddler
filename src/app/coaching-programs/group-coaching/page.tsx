import type { Metadata } from "next";
import { ProgramPage } from "@/components/ProgramPage";
import { programPages } from "@/content/programs";

const d = programPages["group-coaching"];

export const metadata: Metadata = {
  title: d.seoTitle,
  description: d.seoDescription,
  alternates: { canonical: "/coaching-programs/group-coaching" },
};

export default function GroupCoachingPage() {
  return <ProgramPage d={d} />;
}
