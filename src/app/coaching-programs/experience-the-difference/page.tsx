import type { Metadata } from "next";
import { ProgramPage } from "@/components/ProgramPage";
import { programPages } from "@/content/programs";

const d = programPages["experience-the-difference"];

export const metadata: Metadata = {
  title: d.seoTitle,
  description: d.seoDescription,
  alternates: { canonical: "/coaching-programs/experience-the-difference" },
};

export default function ExperienceTheDifferencePage() {
  return <ProgramPage d={d} />;
}
