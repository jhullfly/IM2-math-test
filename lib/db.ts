import { neon } from "@neondatabase/serverless";

// The Neon / Vercel Postgres integration injects one of these env vars.
// DATABASE_URL is the conventional name; POSTGRES_URL is what Vercel's
// native integration uses. We accept either.
function getConnectionString(): string | undefined {
  return (
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.DATABASE_URL_UNPOOLED ||
    process.env.POSTGRES_URL_NON_POOLING
  );
}

export function isDbConfigured(): boolean {
  return Boolean(getConnectionString());
}

export function getSql() {
  const connectionString = getConnectionString();
  if (!connectionString) {
    throw new Error(
      "No database connection string found. Set DATABASE_URL (or add the Neon integration in Vercel)."
    );
  }
  return neon(connectionString);
}

let initialized = false;

/** Create the results table if it does not already exist (runs once per cold start). */
export async function ensureSchema() {
  if (initialized) return;
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS test_results (
      id          BIGSERIAL PRIMARY KEY,
      name        TEXT        NOT NULL,
      score       INTEGER     NOT NULL,
      total       INTEGER     NOT NULL,
      percent     INTEGER     NOT NULL,
      duration_seconds INTEGER,
      answers     JSONB       NOT NULL,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  initialized = true;
}

export interface SavedResultRow {
  id: number;
  name: string;
  score: number;
  total: number;
  percent: number;
  duration_seconds: number | null;
  answers: unknown;
  created_at: string;
}
