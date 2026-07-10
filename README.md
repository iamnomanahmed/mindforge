# MindForge — landing page, dashboard, auth & data model

This slice adds the foundation everything else depends on: the Prisma schema,
Auth.js authentication with roles, and a dashboard now wired to real signed-in
data — on top of the landing page and dashboard UI shell.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Prisma + PostgreSQL ·
Auth.js v5 (credentials + Google) · Zod · React Hook Form

## Getting started

```bash
cp .env.example .env        # fill in DATABASE_URL at minimum
npm install                 # also runs `prisma generate` via postinstall
npx prisma db push          # creates tables from prisma/schema.prisma
npm run db:seed             # seeds the 14-skill catalog + one demo account per role
npm run dev
```

Demo accounts (password for all: `MindForge!1`):
- `student@mindforge.dev` — STUDENT
- `parent@mindforge.dev` — PARENT
- `teacher@mindforge.dev` — TEACHER
- `admin@mindforge.dev` — ADMIN

Visit `/signup` to create your own account, or `/login` with a demo account.
`/dashboard` is protected by middleware and redirects to `/login` if you're
not signed in.

Google sign-in is optional — leave `GOOGLE_CLIENT_ID`/`SECRET` blank and the
credentials form still works. Same for `GEMINI_API_KEY` — leave it blank and
the AI mentor falls back to hand-written prompts; add a key to get real
generated reflections and coach summaries instead.

## What's real vs. mock in this pass

**Real and wired up:**
- Full Prisma schema — every model from the spec (User, Profile, Skill,
  UserSkill, Challenge, ChallengeResult, Achievement, Habit, HabitLog,
  Reflection, MoodEntry, Mission, Decision, NPCRelationship, Conversation,
  Leaderboard, Notification, Subscription, Payment, AuditLog, Settings,
  ParentChildLink, ClassMembership) plus Auth.js's own Account/Session/
  VerificationToken tables.
- Signup (`actions/auth.ts`) creates a User, Profile, Settings, and a FREE
  Subscription in one transaction, and writes an AuditLog entry.
- Login via credentials (bcrypt-hashed passwords) or Google OAuth.
- Role-based middleware: `/dashboard/admin`, `/dashboard/teacher`, and
  `/dashboard/family` are gated to the matching role; everything under
  `/dashboard` requires a session.
- The dashboard reads the real signed-in user's profile (streak, coins,
  level) and skill levels from the database, falling back to sample data
  only when a brand-new account has no challenge history yet.
- Impulse Control is playable end-to-end: locked-button pause mechanic,
  `ChallengeResult` write, XP/coin/streak updates, and an AI-mentor-generated
  reflective question (falls back to a hand-written one without an API key).
- The AI mentor (`lib/ai/mentor.ts`) generates both the post-challenge
  reflective question and the dashboard's "AI coach summary" from real
  `ChallengeResult` history via Gemini, degrading gracefully without a key.

**Still mock / not built:** the other 11 game modules and their scoring
logic, parent/teacher/admin dashboards beyond route gating, notifications,
billing (Stripe), and tests/CI/CD/Docker.

## A note on this build environment

This was built and verified (`tsc --noEmit`, `next build`) in a sandboxed
container whose network allowlist doesn't include Prisma's binary host
(`binaries.prisma.sh`), so `prisma generate` couldn't download its query
engine here — the two remaining "implicit any" type errors on `tx` and
`userSkill` results are exactly what you'd expect from an ungenerated
Prisma Client, not a real bug. Running `npm install` on your own machine
(with normal internet access) generates the client automatically via the
`postinstall` hook, and those errors go away. Everything else — the schema
itself, middleware, auth config, and all UI code — compiled and built clean.

## Structure

```
prisma/
  schema.prisma        full data model
  seed.ts               skill catalog + demo accounts
lib/
  auth.ts               full Auth.js config (Node runtime): Prisma adapter, Google, Credentials
  auth.config.ts        edge-safe subset (pages, jwt/session callbacks) used by middleware
  db.ts                 Prisma client singleton
  validations/auth.ts   Zod schemas shared by forms + server actions
actions/auth.ts         signup server action
middleware.ts           protects /dashboard, gates role-only sub-routes
app/
  login/, signup/        auth pages
  api/auth/[...nextauth]/route.ts
  dashboard/page.tsx     now reads real session + profile data
components/
  auth/                  AuthShell, LoginForm, SignupForm, SignOutButton
  ui/                    Button, Card, Badge, Input, Label, TemperGauge
  landing/, dashboard/    (from the previous pass)
types/next-auth.d.ts     typed session.user.id / .role
```

## Design system: "the Foundry"

Instead of the default productivity-app look (cream background, rounded
gradient cards), MindForge leans into its own name: a night workshop where
you temper your reactions the way a smith tempers steel.

- **Palette** — near-black charcoal (`forge-900`) with an ember-orange
  accent (`ember-500`) for action and energy, and a cool "tempered steel"
  blue (`temper-blue`) for composure and mastery.
- **Type** — Bricolage Grotesque for display/headings, Inter for body copy,
  IBM Plex Mono for numbers, XP, and stats.
- **Signature element: the Temper Gauge** (`components/ui/temper-gauge.tsx`)
  — a semicircular dial using real metallurgical tempering colors (straw →
  gold → violet → blue) to represent composure/self-control. It appears in
  the hero and as the dashboard's live "Composure" stat.

## Suggested next slice

The AI mentor is now wired up (see below). Pick what's next:
1. **A second module type** (Delayed Gratification is the next-simplest) to
   prove the `Challenge.content` Json pattern generalizes.
2. **Parent or teacher dashboard** — the first role-specific view beyond
   route gating, reading `ParentChildLink` / `ClassMembership`.
3. **The decision journal** — a page listing a user's `ChallengeResult` +
   `Reflection` history with the AI comparing past vs. current decisions.

## The AI mentor

`lib/ai/mentor.ts` holds two functions, both calling Google's `gemini-2.5-flash`
via the official SDK, both with a safe fallback if `GEMINI_API_KEY` isn't set:

- **`generateReflectionPrompt`** — replaces the seed data's canned
  `reflectionPrompt` with a question generated from the specific scenario,
  the option chosen, its tone, and its consequence. Falls back to the
  hand-written prompt if there's no API key or the call fails, so the app
  never breaks without one. Called from `actions/challenges.ts` right after
  a challenge is submitted; the exchange is logged to the `Conversation`
  model. The Impulse Control player shows an "AI mentor" badge next to the
  prompt when it was actually generated (vs. the static fallback).
- **`generateCoachSummary`** — reads a user's last 8 `ChallengeResult` rows
  and asks the model to name one real pattern and what to focus on next.
  Rendered via a `Suspense`-wrapped async component
  (`components/dashboard/coach-summary.tsx`) so a slow API call streams in
  without blocking the rest of the dashboard.

Both prompts explicitly forbid grading choices as correct/incorrect or
diagnosing anything — matching the spec's "never simply state correct or
wrong" rule and the project's broader "not a medical app" stance.

To actually see AI-generated text instead of the fallback strings, add a key
to `.env`:
```bash
GEMINI_API_KEY="your-key-here"
```
No key means the app still runs — reflections use the seed data's canned
prompts, and the coach summary explains that adding a key would personalize it.


## Impulse Control — the first playable module

`app/dashboard/challenges/[slug]/page.tsx` loads a `Challenge` row by slug
and, for `IMPULSE_CONTROL` types, renders `ImpulseControlPlayer`:

- Response buttons are locked for `content.pauseSeconds` — the countdown
  itself is the exercise, not a loading state to skip past.
- Choosing a response calls the `submitImpulseControlAttempt` server action
  (`actions/challenges.ts`), which in one transaction: writes a
  `ChallengeResult`, applies XP to the relevant `UserSkill` (leveling logic
  in `lib/game/leveling.ts`), and updates `Profile` coins/xp/streak (streak
  logic in `lib/game/streak.ts`).
- The result shows the scenario's consequence and a reflective prompt (not
  "correct/incorrect" — matches the spec's "AI mentor never grades" rule).
  The written reflection is optionally saved to the `Reflection` model.
- The dashboard's new "Playable now" card (`ChallengeList`) links to every
  seeded challenge; `prisma/seed.ts` now seeds two Impulse Control scenarios
  ("The interruption", "Cut in line") alongside the skill catalog.

The reflection prompts and consequence text are hand-written per option for
now — swapping in the real AI mentor later means generating those instead of
reading them from `Challenge.content`, without changing the data flow above.

#   m i n d f o r g e  
 