# Deployment readiness

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md) · [Roadmap](08-prioritized-roadmap.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

### Configuration inventory

Names only. Presence, validity and environment isolation are unverified. The inventory follows `README.md:16-32`, `prisma.config.ts:6-13`, `lib/database/prisma.ts:26-30`, `lib/auth/auth.ts:11-40,98-102`, `lib/mail/resend.ts:3`, `lib/mail/emails/verification-email.ts:30-38`, `lib/billing/stripe-catalog.ts:43-53`, `instrumentation.ts:7-23`, `sentry.server.config.ts:5-8` and `next.config.ts:7-12`.

| Purpose | Variable names | Deployment check |
|---|---|---|
| PostgreSQL | DATABASE_URL, DATABASE_POOLER_URL | Direct CLI and pooled app targets must identify the intended branch and database |
| Identity | BETTER_AUTH_URL, BETTER_AUTH_SECRET | Per-environment origin and secret |
| Google | GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET | Provider is configured in code. Match callback domains |
| Email | RESEND_API_KEY, RESEND_MAIL | Sender and isolated delivery |
| Bot protection | TURNSTILE_SECRET_KEY, NEXT_PUBLIC_TURNSTILE_SITE_KEY | Configure as a pair and verify expected host |
| Payments | STRIPE_CHECKOUT_ENABLED, STRIPE_CHECKOUT_BASE_URL, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET | Separate modes, origins, catalogs and webhook endpoints |
| Analytics | NEXT_PUBLIC_POSTHOG_HOST, NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN | Development checks both at startup. Verify consent and separate projects |
| Monitoring | NEXT_PUBLIC_SENTRY_DSN, SENTRY_DSN | Client and optional server override |
| Optional source maps | SENTRY_ORG, SENTRY_PROJECT, SENTRY_AUTH_TOKEN | Restrict upload to approved CI |
| Bank tests only | QUESTION_BANK_ROOT | Controlled external fixtures |

Framework-managed NODE_ENV and NEXT_RUNTIME influence behavior. Check browser-exposed configuration at build time. Keep secrets out of browser bundles, reports and build logs. The repository ignores environment files and tracks a pnpm lock and generated client (`.gitignore:1-45`, `prisma/schema.prisma:1-10`, `lib/database/prisma/internal/class.ts:20`).

### Recovery sequence for a future authorized release

1. Name the incident owner and agree maximum data loss and recovery time. Record the last known good artifact, migration set and compatible configuration revision. Verify backup scope and an isolated restore against counts, grants, attempt continuity and payment-event uniqueness.
2. Before promotion, reconcile migration history, validate a clean build and smoke-test the preview. Keep test traffic and data separate. Check auth callbacks, file packaging, email, consent and sanitized alerts.
3. On a payment inconsistency, pause new sales while preserving signed event reception and existing paid access. Reconcile provider state against local payments and rights before reopening. Avoid duplicating charges.
4. Roll back the application only to a schema-compatible artifact. Prefer forward database correction after review. Restore into isolation first and reconcile post-backup answers and financial events before any cutover. Preserve applied migration history.

## Findings

### DEP-01

**P0 · Produce a clean candidate and prove environment separation**

A clean candidate was not built under this audit. Sentry upload is conditional, fonts are sourced through Google, and local generated files pre-exist. Host settings and preview separation are unknown.

**Impact** — An unverified artifact or shared provider configuration could interrupt launch or mix preview actions with real customers.

**Recommended action** — In authorized isolated CI use pinned tools, frozen dependencies and a clean client generation check. Compare generated output with tracked files. Build the exact release revision, verify separate origins and providers, and smoke-test preview including auth, private downloads and both checkout gates. Record the artifact and rollback target.

**Evidence** — `README.md:16-32` · `package.json:5-12` · `next.config.ts:4-13` · `app/layout.tsx:2-23` · `lib/billing/stripe-catalog.ts:43-53` · `docs/release-review.md:17`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### DEP-02

**P0 · Verify migration compatibility and recoverability**

Git contains 22 migration SQL files. Local validation does not establish the target history, absence of drift, restore capability or compatibility of a prior artifact. Earlier aggregate counts do not settle these checks.

**Impact** — Schema mismatch or a failed recovery can interrupt learning and payment fulfillment or lose saved answers.

**Recommended action** — Match the intended target, compare ordered migration names and checksums, investigate pending or failed entries and verify drift separately. Rehearse the recovery sequence above on an isolated restore. Obtain separate approval for any migration or cutover.

**Evidence** — `prisma.config.ts:6-13` · `prisma/schema.prisma:1-10` · `prisma/migrations/20261206180000_season_purchase/migration.sql:3-26` · `docs/release-review.md:17`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### DEP-03

**P1 · Verify hosting limits for administrative imports**

Application streaming permits up to 8,000,000 bytes. Prisma imports allow 120 seconds in transaction plus acquisition wait. Per-section reads and writes scale with the input. Actual deployment limits are unverified.

**Impact** — Hosting may reject valid batches or time out before the administrator sees a result.

**Recommended action** — Compare actual plan body and duration settings with representative inputs. Rehearse small and largest approved batches on isolated data. Define safe batch boundaries and replay guidance before relying on hosted imports.

**Evidence** — `lib/question-import/unified-request.ts:1-15` · `lib/question-import/unified-database.ts:52-58,295-347` · `lib/question-import/import-to-database.ts:398` · `next.config.ts:1-5`

Effort **S** · Confidence **High on source, unknown hosting limits** · Runtime verification required **Yes**
