import Link from "next/link";
import { QUESTIONS, SECTIONS, TOTAL_QUESTIONS, getQuestionsByUnit } from "@/lib/questions";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-10">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-slate-900">IM2A Math Test</h1>
        <p className="mt-2 text-slate-600">
          California Integrated Math 2 &mdash; Semester A. Take the full practice exam, or drill a
          single section.
        </p>
      </header>

      {/* Full exam */}
      <Link
        href="/test"
        className="mt-8 block rounded-2xl bg-brand-600 p-6 text-white shadow-lg ring-1 ring-brand-700 transition hover:bg-brand-700"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Full Practice Exam</h2>
            <p className="mt-1 text-sm text-brand-50">
              All {SECTIONS.length} units &middot; {TOTAL_QUESTIONS} questions
            </p>
          </div>
          <span className="text-2xl">→</span>
        </div>
      </Link>

      {/* Section practice tests */}
      <h2 className="mb-3 mt-10 text-sm font-bold uppercase tracking-wider text-slate-500">
        Practice by section
      </h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {SECTIONS.map((s, i) => {
          const count = getQuestionsByUnit(s.unit).length;
          return (
            <Link
              key={s.slug}
              href={`/practice/${s.slug}`}
              className="group flex flex-col rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md hover:ring-brand-200"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                  {i + 1}
                </span>
                <span className="text-xs font-medium text-slate-400">{count} questions</span>
              </div>
              <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-brand-700">
                {s.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">{s.blurb}</p>
            </Link>
          );
        })}
      </div>

      <p className="mt-10 text-center text-sm text-slate-400">
        Parent view:{" "}
        <Link href="/results" className="font-medium text-brand-600 hover:underline">
          see all results
        </Link>
      </p>
    </main>
  );
}
