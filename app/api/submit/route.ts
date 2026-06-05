import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, getSql, isDbConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface SubmitBody {
  name?: string;
  testName?: string;
  score?: number;
  total?: number;
  percent?: number;
  durationSeconds?: number;
  answers?: unknown;
}

export async function POST(req: NextRequest) {
  let body: SubmitBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name ?? "").toString().trim().slice(0, 120);
  const testName = ((body.testName ?? "").toString().trim() || "Full Practice Exam").slice(0, 160);
  const score = Number(body.score);
  const total = Number(body.total);
  const percent = Number(body.percent);
  const durationSeconds = body.durationSeconds != null ? Number(body.durationSeconds) : null;

  if (!name || !Number.isFinite(score) || !Number.isFinite(total)) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // If no database is configured yet, succeed gracefully so the student still
  // sees their score. (Useful before the Neon integration is added in Vercel.)
  if (!isDbConfigured()) {
    return NextResponse.json({ saved: false, reason: "no-database" });
  }

  try {
    await ensureSchema();
    const sql = getSql();
    const rows = await sql`
      INSERT INTO test_results (name, test_name, score, total, percent, duration_seconds, answers)
      VALUES (
        ${name},
        ${testName},
        ${score},
        ${total},
        ${percent},
        ${durationSeconds},
        ${JSON.stringify(body.answers ?? [])}::jsonb
      )
      RETURNING id
    `;
    return NextResponse.json({ saved: true, id: rows[0]?.id });
  } catch (err) {
    console.error("Failed to save result:", err);
    return NextResponse.json({ saved: false, error: "db-error" }, { status: 500 });
  }
}
