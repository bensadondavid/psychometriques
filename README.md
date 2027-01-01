# Psychométriques

French-language exam preparation for students in Israel. Psychométriques is the primary exam. AMIRNET and YAELNET are also in the launch scope. Oulpan is a separate product.

## Student journey

The public homepage at `/` is separate from authenticated training. Its four worked examples, follow-up checks, answer-specific explanations, recommendations, and three fixed five-question samples run in browser memory only. The guided explanation uses predefined responses, with no AI service call. These are demonstrations, not saved assessments. Never include private attempt data in the sample files.

The hero links to the method section. Desktop presents three study decisions together. Mobile lets the visitor switch between them. The homepage follows Léa over three days. Monday illustrates a percentage increase from 24 to 30 chess club members. Tuesday’s two calculations show the same denominator mistake. Wednesday replaces ten minutes of general review with a targeted exercise while preserving fifty minutes for probability. Visitors can reveal a worked example of a decrease. The example uses fixed results and never changes a student record. The footer opens the guided correction.

The interactive example keeps each subject’s state when switching via the tabs, mobile selector, arrows, or swipe. Answering displays the solution and any choice-specific feedback. The visitor explicitly opens a follow-up question to see a study recommendation. The five-question series remains available at the end of the example.

## Public preparation pages

The menu opens `/methode`, `/psychometriques`, `/amirnet`, `/yaelnet`, `/tarifs` and `/faq`. The original homepage hero still targets its own `#methode` section. Legacy `/langues` opens the language choices at `/examens#langues`. The public pages share navigation, the footer and five-question samples. The separate saved discovery flow is still available from the exam directory.

On `/methode`, visitors choose an exam, a priority, a duration and one or more weekdays. The simulator replaces its form in place and preserves choices when editing. The example assessment, lesson comparison and initial five-question sample reflect the selected exam. The adjusted session illustrates a fixed scenario within the selected time budget. The section on optional confidence feedback describes the intended learning flow. The public page does not collect confidence, store answers or recalculate a real study plan.

The week, scores, guided responses and exercise timers are browser-only demonstrations. They never update learner progress. Exam facts link to NITE and were reviewed on December 31, 2026. The ratios example on /methode is a standalone public excerpt. Full lesson access checks are unchanged.

The /psychometriques page groups writing with verbal reasoning. The programme shows a single question total from the Psychométriques catalogue. The annotated triangle exercise and five-question sample run locally. The copy describes the intended launch experience in the present tense. Verify the availability of training series, mock exams, diagnosis and daily follow-up before public release.

The /amirnet notebook contrasts possibility and certainty. The programme counts AMIRNET questions by category from the public snapshot. Each of the 64 reading passages has five questions. Recheck that grouping when updating the catalogue. The exemption threshold applies to English language classes at Tel Aviv and Bar-Ilan Universities, not every degree requirement. The shared AMIRNET sample has two sentence completions, two restatements and a short original reading passage. Its recap gives practice suggestions, never an estimated test score. NITE format and score guidance reviewed on January 1, 2027. As with /psychometriques, the page describes the launch experience.

The /yaelnet page distinguishes the paper YAEL from the computerized YAELNET. The Hebrew notebook highlights prepositions and the writing section illustrates a change in register. The shared Hebrew sample includes two original demonstration items (restatement and short reading passage). Only the dialog scrolls when reading in Hebrew. On January 1, 2027 the published catalogue included 1,630 questions, 130 passages of four questions each and 25 lessons including five on writing. Recheck the passage grouping and lesson counts when updating the snapshot. The admission and exemption examples are specific to Bar-Ilan University.

Pricing reads only published offers. Without a published offer, show free samples, never demonstration prices. Offer selection preserves the existing sign-up parameters. The proposed 24-hour trial requires a separate account and billing change. No trial is started by a sample.

`components/marketing/vitrine/catalogue.json` is a public snapshot of published competency titles by program, domain and chapter with counts of published primary questions. Refresh it when the published catalogue changes. It contains no questions or private records.

The homepage derives its public figures from that snapshot at build time. The question headline uses a lower bound in thousands. The exact skill count appears as “notions à maîtriser” on the homepage. No live database query is required.

## Account journey

The public samples do not create accounts, unlock offers or change the following account rules.

1. Choose an exam at `/examens`. Its public page explains the discovery series. Sign in or register before answering.
2. Complete one saved discovery attempt per exam at `/account/decouverte/[slug]`. The result and explanations come before the subscription offer.
3. Activate an eligible 72-hour trial or purchase access. A new account alone does not unlock preparation. Trial activation requires a verified email address and checks previous trials, access and payments.
4. Train by exam, subject and topic. The release criteria include learning mode with immediate feedback, timed mode with feedback at the end, resuming an interrupted series and reviewing errors.

**Launch status is unverified.** Code in Git does not establish which content is published, which migrations ran or which providers are live. See the [release review](docs/release-review.md) for evidence and outstanding checks.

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
| Public pages and authentication | `app/page.tsx`, `components/marketing/accueil`, `app/(marketing)`, `app/(auth)`, `lib/auth` |
| Account and editorial tools | `app/(app)/account` and its `admin` directory |
| Discovery and saved answers | [Attempt logic](lib/discovery/attempt.ts), [snapshot format](lib/discovery/snapshot.ts) |
| Content | `content/lessons`, `lib/question-import`, `scripts`. Import validation, editorial review and publication are separate steps. |
| Database | [Schema](prisma/schema.prisma), `prisma/migrations`, [development profiler](lib/database/query-profiler.ts) |
| Payments | `lib/billing`, `app/api/checkout/stripe`, `app/api/webhooks/stripe`. A redirect must never grant access. |

## Documentation policy

Keep current product rules and setup here. Record dated findings in `docs/`. Files in `docs/proposals/` describe design options and may predate the implementation. Check the code before using them. The [December capacity review](docs/audit-consommation-2026-12-01.md) is a static assessment.

The [previous README at 9f2216a](https://github.com/bensadondavid/psychometriques/blob/9f2216a0d43aabb4de7d4156984ceb748a40bb5f/README.md) preserves the detailed French decision history, import procedures, lesson notes and earlier roadmaps. Consult it for context. Old prices, counts and deployment notes require fresh verification.

## Versioned quantitative lesson releases (V4.5)

The Markdown files in content/lessons are the source of truth. V4.5 files include stable section IDs, diagram image references, and a validated structured metadata block for the situation map, recurring structures, skill references and verification questions. The shared student renderer reads the published revision in Neon, preserving the existing authorization/cache behavior. Static SVGs, recap PDFs, and the common study guide use protected lesson routes; videos can be added later, and no empty player is displayed to pupils.

The versioned import is available from Administration > Lessons for the five manifest entries, or via the following CLI. The default command validates only; the write modes require an exact target database host:

    pnpm lesson:sync:v45
    pnpm lesson:sync:v45 --apply-draft --expect-host=<database-host>
    pnpm lesson:sync:v45 --publish --expect-host=<database-host>

An individual slug may be appended. Import drafts first; review the actual student view before publishing (regular students cannot read drafts). The importer validates the exact previous content hash, status/version and lesson identity, preserves the lesson IDs, checks the existing chapter and all published competencies, creates or updates the matching competency anchors and uses a compare-and-swap transaction. The older import skips V4.5 sources. Do not manually edit a second copy in Neon.

The release manifest records the original base Git commit, exact content hashes, previous titles, state and links. To roll back, first unpublish only the affected lesson, recover its exact old Markdown from that commit, review the old links and PDF, restore through a guarded revision update (without deleting the lesson), then publish only after checking the previous rendering. Do not use a whole database restore for a single lesson edit, or downgrade a content version. The previous PDFs remain available for the previous renderer. The five revised documents include 31 primary competencies and 104 verification questions (with 104 independent variants).
