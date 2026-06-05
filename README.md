# IM2A Math Test

A self-grading practice exam for **California Integrated Math 2, Semester A (IM2A)**, built
with Next.js. A student enters their name and can take either the **full practice exam** (~68
questions) or a focused **single-section practice test** (~10 questions per unit). Each test is
multiple choice + short numeric answers, auto-graded with an instant score, per-unit breakdown,
and full explanations. Every attempt is saved to a database for review.

## Units covered

1. Transformations & Triangle Congruence
2. Similarity & Dilations
3. Right Triangle Trigonometry
4. Quadratic Functions & Graphing
5. Solving Quadratics, Factoring & Polynomials
6. Probability
7. Statistics & Modeling with Data

## Tech

- **Next.js 14** (App Router) + **TypeScript** + **Tailwind CSS**
- **KaTeX** for rendering math notation
- **Neon Postgres** (serverless) for saving results — added as a Vercel integration

The test runs fine **without** a database (scores still show); saving just no-ops until the
database is connected.

---

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

To test database saving locally, copy `.env.example` to `.env.local` and paste a Neon
connection string into `DATABASE_URL`.

---

## Deploy on Vercel (free) + connect the database

> Use a **new, personal** Vercel account (not a work/org account).

### 1. Push to GitHub
This repo lives at `https://github.com/jhullfly/IM2-math-test` (already pushed if you're
reading this there).

### 2. Import into Vercel
1. Go to <https://vercel.com> and sign up / log in with your **personal** GitHub account.
2. **Add New… → Project**, select the `IM2-math-test` repo, and click **Deploy**.
   (No settings to change — Next.js is auto-detected.)

### 3. Add the free Neon Postgres database
1. In the project, open the **Storage** tab → **Create Database** → **Neon (Postgres)**.
2. Accept the free plan and create it. Vercel automatically injects the connection
   environment variables (`DATABASE_URL` / `POSTGRES_URL`) into the project.
3. Go to **Deployments** and **Redeploy** the latest deployment so it picks up the new
   env vars.

That's it — the results table is created automatically on the first submission.

### 4. (Optional) protect the results page
By default anyone with the link can view `/results`. To require a passcode:
1. In Vercel: **Settings → Environment Variables**, add `RESULTS_PASSCODE` = some secret.
2. Redeploy. Then view results at `/results?code=YOUR_SECRET`.

---

## Routes

- `/` — home: choose the full exam or a single-section practice test
- `/test` — the full practice exam (all units)
- `/practice/[section]` — a practice test for one section (e.g. `/practice/probability`)
- `/results` — table of all recorded attempts (parent view)
- `/api/submit` — POST endpoint that saves an attempt
- `/api/results` — GET endpoint that lists attempts

Each attempt is saved with the name of the test taken (full exam or a specific section), so the
results dashboard shows exactly what was practiced.

## Editing questions

All questions live in [`lib/questions.ts`](lib/questions.ts). Each entry is either a
multiple-choice (`type: "mc"`) or numeric (`type: "numeric"`) question. Math is written in
LaTeX between `$…$`. Numeric answers support tolerances and alternate accepted forms (e.g.
fractions). Edit the file, commit, and Vercel redeploys automatically.
