# Testing and local verification

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md) · [Roadmap](08-prioritized-roadmap.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

Windows, Node 22.23.2 and pnpm 12.29.0 using existing dependencies. Inspected scripts, test imports, Next, ESLint, Prisma and TypeScript configuration before execution. The Windows pnpm command shim ran the following checks.

| Check | Observed result |
|---|---|
| `pnpm test` | Exit 0. 71 tests discovered, 69 passed, 2 skipped, 0 failed |
| `pnpm lint` | Exit 0. No ESLint diagnostics |
| `pnpm exec tsc --noEmit --incremental false` | Exit 0. Disabled incremental metadata writes for this invocation |
| `pnpm exec prisma validate` | Exit 0. Local schema valid |
| `pnpm build` | Skipped. Next would replace ignored build artifacts outside the permitted directory. Conditional Sentry upload and build-time Google fonts also need isolation. See DEP-01 |

The 20 top-level test files exercise data contracts, selectors, rendering, consent and privacy helpers, offer calculations and mock interactions. Examples include `tests/unified-csv.test.mjs:98-278`, `tests/stripe-webhook.test.mjs:22-38`, `tests/program-trial.test.mjs:7-17` and `tests/sentry-privacy.test.mjs:1-24`. No coverage percentage was measured. Passing helpers establish only those assertions. Existing dependencies and generated types were reused. No clean install, browser, database integration, real provider, migration or load test ran.

## Findings

### TST-01

**P1 · Exercise identity and entitlement boundaries end to end**

The trial unit test covers time boundaries. Tracked integration and e2e directories contain placeholders. No running auth and database-backed permission matrix was found.

**Impact** — A regression could block eligible users or expose paid material despite passing unit tests.

**Recommended action** — Use isolated fixtures for logged out, unverified, verified, banned, admin, wrong program, trial, monthly and seasonal users. Check callback continuity, simultaneous trial starts, revocation, deletion, draft lessons, PDF, SVG and direct actions. Verify denial after warming caches.

**Evidence** — `package.json:6-12` · `tests/program-trial.test.mjs:7-17` · `lib/auth/has-program-access.ts:59-111` · `account/abonnement/actions.ts:36-67`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### TST-02

**P0 · Demonstrate payment-to-access integrity before sales**

Three webhook tests exercise mocked invoice preparation. They do not demonstrate signed delivery, transactional application or live entitlement decisions. The repository contains no current successful release rehearsal.

**Impact** — Taking money without verified fulfillment, expiry and reversal behavior blocks safe sales.

**Recommended action** — For each enabled product and currency rehearse a test purchase in an isolated environment. Confirm redirect alone grants nothing, invalid signatures fail, duplicate delivery grants once, asynchronous and out-of-order delivery converges, renewal and failure respect paid periods, and partial and full refunds reconcile. Include portal cancellation, expiry, failed persistence and retry. Keep unverified products closed.

**Evidence** — `tests/stripe-webhook.test.mjs:1-42` · `app/api/webhooks/stripe/route.ts:17-68` · `lib/billing/stripe-webhook.ts:260-275,393-490` · `docs/release-review.md:16`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### TST-03

**P1 · Test interrupted learning and timed journeys**

Selector and snapshot tests do not run the complete action, redirect, database and browser sequence.

**Impact** — An interruption, stale tab or expiry may lose the visible path to saved work or reveal feedback at the wrong time.

**Recommended action** — Run each exam from selection through auth, discovery, result before offer, preparation and review. Cover retries, cross-account denial, hints, second answers, exam timeout, early finish, refresh, mixed RTL content and keyboard navigation. Confirm scores use first attempts and exam explanations appear only after completion.

**Evidence** — `tests/discovery-snapshot.test.mjs:1-18` · `tests/training-selection.test.mjs:1-22` · `lib/training/attempt.ts:95-165,228-269` · `account/exercices/[attemptId]/page.tsx:50-55,90-126`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### TST-04

**P1 · Verify real imports and editorial changes on isolated data**

Two bank cases were skipped. Request-level tests do not demonstrate PostgreSQL rollback, import replay and publication transitions on the actual banks.

**Impact** — A structurally valid file can still break editorial readiness, series membership or correction history.

**Recommended action** — Run controlled bank tests and a disposable import twice. Check stable identifiers, provenance, unchanged replay, rollback, changed passages returning to draft and preserved historical snapshots. Require independent language and pedagogy approval.

**Evidence** — `tests/unified-real-banks.test.mjs:7-10,58-60` · `tests/unified-csv.test.mjs:98-117,182-228,278-290` · `lib/question-import/unified-database.ts:52-58,274-282,295-347`

Effort **M** · Confidence **High** · Runtime verification required **Yes**
