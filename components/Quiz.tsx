"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { isCorrect, type Question } from "@/lib/questions";
import MathText from "@/components/MathText";

type Phase = "start" | "test" | "done";
type Answers = Record<string, string>;

interface QuizProps {
  questions: Question[];
  /** Saved with the result so the dashboard shows which test was taken. */
  testName: string;
  title: string;
  subtitle: string;
}

interface GradedResult {
  score: number;
  total: number;
  percent: number;
  byQuestion: { id: string; correct: boolean }[];
  byUnit: Record<string, { correct: number; total: number }>;
}

export default function Quiz({ questions, testName, title, subtitle }: QuizProps) {
  const total = questions.length;
  const [phase, setPhase] = useState<Phase>("start");
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<GradedResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<string | null>(null);
  const startedAt = useRef<number>(0);

  const units = useMemo(() => {
    const order: string[] = [];
    const map: Record<string, Question[]> = {};
    for (const q of questions) {
      if (!map[q.unit]) {
        map[q.unit] = [];
        order.push(q.unit);
      }
      map[q.unit].push(q);
    }
    return order.map((u) => ({ unit: u, questions: map[u] }));
  }, [questions]);

  const answeredCount = Object.values(answers).filter((v) => v !== "" && v != null).length;

  function start() {
    if (name.trim().length === 0) return;
    startedAt.current = Date.now();
    setPhase("test");
  }

  function setAnswer(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  async function submit() {
    const byQuestion = questions.map((q) => ({
      id: q.id,
      correct: isCorrect(q, answers[q.id]),
    }));
    const score = byQuestion.filter((r) => r.correct).length;
    const percent = Math.round((score / total) * 100);

    const byUnit: GradedResult["byUnit"] = {};
    for (const q of questions) {
      byUnit[q.unit] ??= { correct: 0, total: 0 };
      byUnit[q.unit].total += 1;
      if (isCorrect(q, answers[q.id])) byUnit[q.unit].correct += 1;
    }

    const graded: GradedResult = { score, total, percent, byQuestion, byUnit };
    setResult(graded);
    setPhase("done");
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Persist to the database (best-effort — score still shows if this fails).
    setSaving(true);
    setSaveMsg(null);
    try {
      const durationSeconds = Math.round((Date.now() - startedAt.current) / 1000);
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          testName,
          score,
          total,
          percent,
          durationSeconds,
          answers: questions.map((q) => ({
            id: q.id,
            unit: q.unit,
            response: answers[q.id] ?? "",
            correct: isCorrect(q, answers[q.id]),
          })),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setSaveMsg(data.saved ? "Results saved." : "Results computed (database not configured yet).");
      } else {
        setSaveMsg("Could not save results to the database, but your score is shown below.");
      }
    } catch {
      setSaveMsg("Could not reach the server to save results, but your score is shown below.");
    } finally {
      setSaving(false);
    }
  }

  // ---------------------------------------------------------------- START
  if (phase === "start") {
    return (
      <Shell>
        <Link href="/" className="mb-4 inline-block text-sm font-medium text-brand-600 hover:underline">
          ← All tests
        </Link>
        <div className="rounded-2xl bg-white p-8 shadow-xl ring-1 ring-slate-100">
          <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
          <p className="mt-2 text-slate-600">{subtitle}</p>
          <ul className="mt-5 space-y-1.5 text-sm text-slate-600">
            <li>
              • {total} question{total === 1 ? "" : "s"}
              {units.length > 1 ? ` across ${units.length} units` : ""}
            </li>
            <li>• Multiple choice and short numeric answers</li>
            <li>• Auto-graded with explanations at the end</li>
            <li>• No time limit — take your time and show your best work</li>
          </ul>

          <label className="mt-7 block text-sm font-medium text-slate-700">Your name</label>
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && start()}
            placeholder="e.g. Alex"
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
          <button
            onClick={start}
            disabled={name.trim().length === 0}
            className="mt-5 w-full rounded-lg bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Start
          </button>
        </div>
      </Shell>
    );
  }

  // ---------------------------------------------------------------- DONE
  if (phase === "done" && result) {
    return (
      <Shell>
        <ResultsView
          name={name}
          testName={testName}
          result={result}
          answers={answers}
          units={units}
          saving={saving}
          saveMsg={saveMsg}
        />
      </Shell>
    );
  }

  // ---------------------------------------------------------------- TEST
  let counter = 0;
  return (
    <Shell>
      <div className="sticky top-0 z-10 -mx-4 mb-6 border-b border-slate-200 bg-white/85 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-800">
            {name} · <span className="font-normal text-slate-500">{testName}</span>
          </span>
          <span className="text-slate-500">
            {answeredCount} / {total} answered
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-brand-500 transition-all"
            style={{ width: `${(answeredCount / total) * 100}%` }}
          />
        </div>
      </div>

      {units.map(({ unit, questions: unitQuestions }) => (
        <section key={unit} className="mb-8">
          {units.length > 1 && (
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-brand-600">{unit}</h2>
          )}
          <div className="space-y-4">
            {unitQuestions.map((q) => {
              counter += 1;
              return (
                <QuestionCard
                  key={q.id}
                  number={counter}
                  question={q}
                  value={answers[q.id] ?? ""}
                  onChange={(v) => setAnswer(q.id, v)}
                />
              );
            })}
          </div>
        </section>
      ))}

      <div className="sticky bottom-0 -mx-4 border-t border-slate-200 bg-white/90 px-4 py-4 backdrop-blur">
        {answeredCount < total && (
          <p className="mb-2 text-center text-sm text-amber-600">
            {total - answeredCount} question(s) still blank — you can still submit.
          </p>
        )}
        <button
          onClick={submit}
          className="w-full rounded-lg bg-brand-600 px-4 py-3 font-semibold text-white transition hover:bg-brand-700"
        >
          Submit test
        </button>
      </div>
    </Shell>
  );
}

function QuestionCard({
  number,
  question,
  value,
  onChange,
}: {
  number: number;
  question: Question;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <div className="flex gap-3">
        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">
          {number}
        </span>
        <div className="flex-1">
          <p className="text-slate-900">
            <MathText text={question.prompt} />
          </p>

          {question.type === "mc" && question.choices && (
            <div className="mt-3 space-y-2">
              {question.choices.map((choice, i) => {
                const selected = value === String(i);
                return (
                  <label
                    key={i}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 transition ${
                      selected
                        ? "border-brand-500 bg-brand-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      checked={selected}
                      onChange={() => onChange(String(i))}
                      className="h-4 w-4 accent-brand-600"
                    />
                    <MathText text={choice} className="text-slate-800" />
                  </label>
                );
              })}
            </div>
          )}

          {question.type === "numeric" && (
            <div className="mt-3 flex items-center gap-2">
              <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                inputMode="text"
                placeholder="Your answer"
                className="w-44 rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              />
              {question.hint && <span className="text-sm text-slate-400">({question.hint})</span>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultsView({
  name,
  testName,
  result,
  answers,
  units,
  saving,
  saveMsg,
}: {
  name: string;
  testName: string;
  result: GradedResult;
  answers: Answers;
  units: { unit: string; questions: Question[] }[];
  saving: boolean;
  saveMsg: string | null;
}) {
  const correctMap = useMemo(() => {
    const m: Record<string, boolean> = {};
    for (const r of result.byQuestion) m[r.id] = r.correct;
    return m;
  }, [result]);

  let counter = 0;
  return (
    <div>
      <div className="rounded-2xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-100">
        <p className="text-sm font-medium uppercase tracking-wider text-slate-500">
          {name}&rsquo;s Results · {testName}
        </p>
        <p className="mt-3 text-6xl font-extrabold text-brand-600">{result.percent}%</p>
        <p className="mt-1 text-lg text-slate-700">
          {result.score} of {result.total} correct
        </p>
        <p className="mt-3 text-sm text-slate-400">{saving ? "Saving results…" : saveMsg}</p>
      </div>

      {units.length > 1 && (
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-600">
            Score by unit
          </h3>
          <div className="space-y-2.5">
            {Object.entries(result.byUnit).map(([unit, s]) => {
              const pct = Math.round((s.correct / s.total) * 100);
              return (
                <div key={unit}>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-700">{unit}</span>
                    <span className="font-medium text-slate-600">
                      {s.correct}/{s.total}
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${
                        pct >= 70 ? "bg-emerald-500" : pct >= 40 ? "bg-amber-500" : "bg-rose-500"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <h3 className="mb-3 mt-8 text-sm font-bold uppercase tracking-wider text-slate-600">
        Review every question
      </h3>
      {units.map(({ unit, questions }) => (
        <section key={unit} className="mb-6">
          {units.length > 1 && (
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-brand-600">{unit}</h4>
          )}
          <div className="space-y-3">
            {questions.map((q) => {
              counter += 1;
              const correct = correctMap[q.id];
              const userResp = answers[q.id] ?? "";
              const userDisplay =
                q.type === "mc"
                  ? userResp === ""
                    ? "(blank)"
                    : q.choices?.[Number(userResp)] ?? "(invalid)"
                  : userResp === ""
                    ? "(blank)"
                    : userResp;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border-l-4 bg-white p-5 shadow-sm ring-1 ring-slate-100 ${
                    correct ? "border-emerald-500" : "border-rose-500"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className={correct ? "text-emerald-600" : "text-rose-600"}>
                      {correct ? "✓" : "✗"}
                    </span>
                    <div className="flex-1">
                      <p className="text-slate-900">
                        <span className="mr-1 font-semibold">{counter}.</span>
                        <MathText text={q.prompt} />
                      </p>
                      <p className="mt-2 text-sm">
                        <span className="text-slate-500">Your answer: </span>
                        <span className={correct ? "text-emerald-700" : "text-rose-700"}>
                          <MathText text={String(userDisplay)} />
                        </span>
                      </p>
                      {!correct && (
                        <p className="mt-1 text-sm">
                          <span className="text-slate-500">Correct answer: </span>
                          <span className="font-medium text-emerald-700">
                            <MathText text={correctAnswerText(q)} />
                          </span>
                        </p>
                      )}
                      <p className="mt-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                        <MathText text={q.explanation} />
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <div className="mb-10 mt-2 flex gap-3">
        <button
          onClick={() => window.location.reload()}
          className="flex-1 rounded-lg border border-brand-600 px-4 py-3 font-semibold text-brand-700 transition hover:bg-brand-50"
        >
          Retake this test
        </button>
        <Link
          href="/"
          className="flex-1 rounded-lg bg-brand-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-brand-700"
        >
          All tests
        </Link>
      </div>
    </div>
  );
}

function correctAnswerText(q: Question): string {
  if (q.type === "mc" && q.choices) return q.choices[q.answer];
  return String(q.answer);
}

function Shell({ children }: { children: React.ReactNode }) {
  return <main className="mx-auto min-h-screen w-full max-w-2xl px-4 py-8">{children}</main>;
}
