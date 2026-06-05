import { NextRequest, NextResponse } from "next/server";
import { ensureSchema, getSql, isDbConfigured, type SavedResultRow } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  // Optional gate: if RESULTS_PASSCODE is set, require ?code=... to view.
  const passcode = process.env.RESULTS_PASSCODE;
  if (passcode) {
    const code = req.nextUrl.searchParams.get("code");
    if (code !== passcode) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
  }

  if (!isDbConfigured()) {
    return NextResponse.json({ configured: false, results: [] });
  }

  try {
    await ensureSchema();
    const sql = getSql();
    const rows = (await sql`
      SELECT id, name, test_name, score, total, percent, duration_seconds, created_at
      FROM test_results
      ORDER BY created_at DESC
      LIMIT 200
    `) as SavedResultRow[];
    return NextResponse.json({ configured: true, results: rows });
  } catch (err) {
    console.error("Failed to load results:", err);
    return NextResponse.json({ configured: true, error: "db-error", results: [] }, { status: 500 });
  }
}
