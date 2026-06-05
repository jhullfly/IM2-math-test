"use client";

import { useEffect, useState } from "react";

interface Row {
  id: number;
  name: string;
  test_name: string;
  score: number;
  total: number;
  percent: number;
  duration_seconds: number | null;
  created_at: string;
}

export default function ResultsPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "unconfigured" | "error">("loading");

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("code");
    const url = code ? `/api/results?code=${encodeURIComponent(code)}` : "/api/results";
    fetch(url)
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) {
          setState("error");
          return;
        }
        if (data.configured === false) {
          setState("unconfigured");
          return;
        }
        setRows(data.results ?? []);
        setState("ready");
      })
      .catch(() => setState("error"));
  }, []);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Test Results</h1>
      <p className="mt-1 text-sm text-slate-500">All recorded attempts, most recent first.</p>

      {state === "loading" && <p className="mt-8 text-slate-500">Loading…</p>}
      {state === "error" && (
        <p className="mt-8 text-rose-600">
          Couldn&rsquo;t load results. If a passcode is set, add <code>?code=YOUR_CODE</code> to the URL.
        </p>
      )}
      {state === "unconfigured" && (
        <div className="mt-8 rounded-xl bg-amber-50 p-5 text-amber-800 ring-1 ring-amber-200">
          The database isn&rsquo;t connected yet. Add the Neon integration in Vercel, then results
          will appear here automatically.
        </div>
      )}
      {state === "ready" && rows.length === 0 && (
        <p className="mt-8 text-slate-500">No attempts yet.</p>
      )}
      {state === "ready" && rows.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-100">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Test</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">%</th>
                <th className="px-4 py-3 font-medium">Time</th>
                <th className="px-4 py-3 font-medium">When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.id} className="text-slate-700">
                  <td className="px-4 py-3 font-medium text-slate-900">{r.name}</td>
                  <td className="px-4 py-3 text-slate-500">{r.test_name}</td>
                  <td className="px-4 py-3">
                    {r.score}/{r.total}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        r.percent >= 70
                          ? "text-emerald-600"
                          : r.percent >= 40
                            ? "text-amber-600"
                            : "text-rose-600"
                      }
                    >
                      {r.percent}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {r.duration_seconds != null ? formatDuration(r.duration_seconds) : "—"}
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    {new Date(r.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  return `${m}m ${s}s`;
}
