import { notFound } from "next/navigation";
import Quiz from "@/components/Quiz";
import { SECTIONS, getQuestionsByUnit, getSectionBySlug } from "@/lib/questions";

export function generateStaticParams() {
  return SECTIONS.map((s) => ({ section: s.slug }));
}

export default function SectionPracticePage({ params }: { params: { section: string } }) {
  const section = getSectionBySlug(params.section);
  if (!section) notFound();

  const questions = getQuestionsByUnit(section.unit);
  return (
    <Quiz
      questions={questions}
      testName={`${section.title} (practice)`}
      title={section.title}
      subtitle="Section practice — IM2A"
    />
  );
}
