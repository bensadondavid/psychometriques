# Psychométriques

French-language exam preparation for students in Israel. Psychométriques is the primary exam. AMIRNET and YAELNET are also in the launch scope. Oulpan is a separate product.

## Current student journey at 5753fef

1. Choose an exam at `/examens`. Its public page explains the discovery series. Sign in or register before answering.
2. Complete one saved discovery attempt per exam at `/account/decouverte/[slug]`. The result and explanations come before the subscription offer.
3. Activate an eligible 72-hour trial or purchase access. A new account alone does not unlock preparation. Trial activation requires a verified email address and checks previous trials, access and payments.
4. Train by exam, subject and topic. The release criteria include learning mode with immediate feedback, timed mode with feedback at the end, resuming an interrupted series and reviewing errors.

**Launch status is unverified.** Code in Git does not establish which content is published, which migrations ran or which providers are live. See the [release review](docs/release-review.md) for evidence and outstanding checks.

## Study planning and feedback

Product decisions confirmed on 22 December 2026. These are target behaviors. See the implementation notes below before assuming they are available.

- Students can build their own schedule or choose the recommended guided mode. Guided planning uses successes and mistakes to organize future sessions. The choice of a rules-based, AI-assisted or hybrid planner remains open.
- After an incorrect answer, show the correction first. Let the student request further explanation in a chat about that question. Preserve delayed correction in timed mode.
- Lead the dashboard with a start action for the next session. Then show the weekly plan, priority difficulties, progress by skill, mistakes to review, exam countdown and study history.

### Guided planning horizon (approved)

Show the strategy through the exam date, including milestones and practice exams. Schedule the next seven days in detail and update upcoming sessions as new results arrive. The planning horizon is independent of the choice of algorithm or AI provider.

### Approved onboarding target · 22 December 2026

1. Offer an optional public demo of five hand-picked, progressively harder questions per exam. Aim for 3–5 minutes. Show an immediate worked solution after each answer. Serve static content without a database call, timer, account, AI chat or persisted answers or scores. Allow direct registration.
2. After registration, collect the exam goal and availability. Save placement progress and allow resuming. Start with 40 questions for Psychométriques (20 quantitative and 20 verbal, estimated 40–50 minutes) and 24 each for AMIRNET and YAELNET (20–30 minutes). Preserve complete passage groups. Validate timings and coverage with students.
3. Offer an optional confidence choice for each response (sure, hesitant, guessing). Keep missing confidence distinct from guessing. Use it as supporting evidence.
4. Show corrections, provisional strengths, priorities, unassessed areas and an immediately actionable plan. Keep placement separate from training history. Do not claim an official score or infer writing performance from multiple-choice items. Refine priorities during training.
5. Show the overall strategy and detailed first week before trial activation. Let the student choose guided or manual planning. Start the 72-hour trial only on explicit activation.

**Open decision** — Allow deferring placement with a warning about reduced personalization, a generic starting plan and a way to take the test later. Only the demo skip is confirmed.

### Delivery order

Audit the content inventory and existing reports, identify redundant code and data models, agree on the target learning architecture and review cleanup before implementation. Then deliver the demo, placement, report and plan, dashboard, contextual chat and release checks. Preserve existing student histories.

### Implementation notes at 5753fef

The [dashboard actions](app/%28app%29/account/home/actions.ts) manage a manual goal and calendar. [Exercise recommendations](lib/training/personalized.ts) use training progress to suggest one next activity. The [selector](lib/training/selection.ts) assembles questions within a chapter. These are separate flows. Discovery results are stored separately from training evidence.

The [schema](prisma/schema.prisma) includes per-program revision preferences, versioned plans and planned sessions. The dashboard still uses one StudyGoal per user and StudySession entries. WITH_CONSTRAINTS does not by itself implement manual scheduling. The [AI context builder](lib/training/ai-context.ts) requires a completed attempt. It does not provide interactive chat after an individual correction.

## Run locally

Use Node.js 22.23.2 and pnpm 12.29.0 for the baseline. Keep the lockfile and `pnpm-workspace.yaml` together. Review new build permissions before approving them.

1. Run `pnpm install --frozen-lockfile`.
2. Create an untracked `.env` with development credentials. The relevant settings are listed below. Use an isolated database with the intended migrations and test content. Check the target before applying any migration or running a content sync.
3. Run `pnpm exec prisma validate` and `pnpm exec prisma migrate status`. Generate the client with `pnpm exec prisma generate` after schema changes. Its output is in `lib/database/prisma`.
4. Run `pnpm dev` and open [localhost:3000](http://localhost:3000).

| Area | Settings |
| --- | --- |
| PostgreSQL | `DATABASE_URL` for Prisma CLI, `DATABASE_POOLER_URL` for the app |
| Better Auth | `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, Google sign-in uses `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` |
| Transactional email | `RESEND_API_KEY`, `RESEND_MAIL` |
| Turnstile | `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` together |
| Stripe | Keep `STRIPE_CHECKOUT_ENABLED=false` until testing. Checkout also needs `STRIPE_CHECKOUT_BASE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and published offers. Use test credentials locally. |
| Telemetry | [Sentry configuration](docs/observabilite-sentry.md), `NEXT_PUBLIC_POSTHOG_HOST`, `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` |

Never commit credentials. Only public values belong in browser settings.

## Verify a change

```sh
pnpm test
pnpm lint
pnpm exec tsc --noEmit
pnpm exec prisma validate
pnpm build
```

Set `QUESTION_BANK_ROOT` to the external CSV bank directory to include the two real-bank tests. Check skipped tests before reporting coverage. Use `pnpm start` after a successful build to check production behavior locally.

## Code and content

| Concern | Start here |
| --- | --- |
| Public pages and authentication | `app/(marketing)`, `app/(auth)`, `lib/auth` |
| Account and editorial tools | `app/(app)/account` and its `admin` directory |
| Discovery and saved answers | [Attempt logic](lib/discovery/attempt.ts), [snapshot format](lib/discovery/snapshot.ts) |
| Content | `content/lessons`, `lib/question-import`, `scripts`. Import validation, editorial review and publication are separate steps. |
| Database | [Schema](prisma/schema.prisma), `prisma/migrations`, [development profiler](lib/database/query-profiler.ts) |
| Payments | `lib/billing`, `app/api/checkout/stripe`, `app/api/webhooks/stripe`. A redirect must never grant access. |

## Documentation policy

Keep current product rules and setup here. Record dated findings in `docs/`. Files in `docs/proposals/` describe design options and may predate the implementation. Check the code before using them. The [December capacity review](docs/audit-consommation-2026-12-01.md) is a static assessment.

The [previous README at 9f2216a](https://github.com/bensadondavid/psychometriques/blob/9f2216a0d43aabb4de7d4156984ceb748a40bb5f/README.md) preserves the detailed French decision history, import procedures, lesson notes and earlier roadmaps. Consult it for context. Old prices, counts and deployment notes require fresh verification.
