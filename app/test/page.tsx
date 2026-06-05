import Quiz from "@/components/Quiz";
import { QUESTIONS } from "@/lib/questions";

export default function FullTestPage() {
  return (
    <Quiz
      questions={QUESTIONS}
      testName="Full Practice Exam"
      title="IM2A Full Practice Exam"
      subtitle="All units — California Integrated Math 2, Semester A."
    />
  );
}
