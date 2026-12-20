# Infrastructure and operating costs

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md) · [Roadmap](08-prioritized-roadmap.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

No provider dashboards, pricing plans, invoices, production traffic or external APIs were queried. The following units are derived from source. Database operations, SQL statements, network round trips and billed compute are distinct. File byte counts are in report 03.

| Journey | Function and transfer drivers | Database and provider drivers | Evidence |
|---|---|---|---|
| Browse an exam | Two dynamic presentations if both are visited | Two full series requests on this path | `app/(marketing)/examens/[slug]/page.tsx:9-32`, `app/(marketing)/examens/[slug]/decouverte/page.tsx:12-22` |
| Register and recover | Auth requests, session refresh and redirects | Verification on signup or sign-in as applicable, recovery and deletion email, optional Google and Turnstile | `lib/auth/auth.ts:14-25,58-91,98-116`, `lib/mail/emails/verification-email.ts:30-38` |
| Complete discovery | One start and 20 answer submissions plus reader renders | One attempt, 20 JSON snapshots, 20 answer rows and completion update | `lib/discovery/attempt.ts:63-84,124-145` |
| Trial and lesson | Catalog, eligibility, render and optional private download | Trial transaction, access and cache revision checks. Each complete PDF response carries one file | `account/abonnement/actions.ts:29-58`, `account/lecons/[slug]/fiche-pdf/route.ts:34-64` |
| Buy and renew | Checkout, portal, incoming events and retries | Customer/session lookup, price, invoice, line items, payment and charge reads, entitlement transaction | `app/api/checkout/stripe/route.ts:78-185`, `lib/billing/stripe-webhook.ts:115-180,260-271` |
| Practice | Start, answers, hints, redirects, finish and later review | Shared snapshots, answers, help rows, result and per-competency writes | `lib/training/catalog.ts:137-175,241-267`, `lib/training/attempt.ts:147-169,215-220,267-349` |
| Admin | Imports, file validation and student history | Long transactions, aggregate reads and optional outcome logs | `lib/question-import/unified-database.ts:52-58,295-347`, `account/admin/eleves/page.tsx:87-202`, `app/api/admin/question-import/route.ts:111-123` |

**Illustrative sizing.** At 1,000 students completing one discovery each, expect 41,000 new attempt-related rows and 21,000 start/answer submissions before retries. One completed 20-question learning series per student with one answer per question and no optional hints adds about 62,000 rows (1 attempt + 20 links + 20 answers + 20 correction records + 1 result per student), excluding shared snapshots and progress. A thousand full downloads at the local mean PDF size carry approximately 109 MB of file bodies. These are scenarios, not forecasts. No paid AI call was identified in the inspected training path.

For a later authorized representative preview, record cold and warm samples separately. Normalize Vercel invocations, CPU time, elapsed time and egress, Neon compute time, active connections, storage and transfer, mail submissions, provider reads and accepted telemetry by completed journey and active student. Include failed journeys and retries in the numerator. Apply actual plan allowances and marginal rates once per billing period. Separate fixed subscription spend and payment fees from infrastructure. No monetary estimate is defensible yet.

## Findings

### CST-01

**P1 · Establish a unit-cost and connection baseline**

The adapter uses the pooled connection. Development profiling counts operations inside instrumented scopes. Neither cross-instance connection demand nor production compute is captured by those counters.

**Impact** — Repeated dynamic renders and warm or cold function concurrency can change Neon utilization and Vercel cost per completion.

**Recommended action** — Measure the journeys above on an isolated preview and compare with passive launch counters. Record peak connections, idle periods, transfer and retries. Agree budget alerts and investigate region distance before changing pooling or infrastructure.

**Evidence** — `lib/database/prisma.ts:15-30,48-59` · `lib/database/query-profiler.ts:19-30,67-94` · `docs/release-review.md:19-23`

Effort **S** · Confidence **High** · Runtime verification required **Yes**

### CST-02

**P2 · Track snapshot storage separately from answer growth**

Discovery copies content per attempt. Training inserts missing shared content before creating the attempt and preserves legacy JSON. Earlier local-target observations recorded 144 shared rows and no training attempts. The source of those rows is unknown.

**Impact** — Unique edits, embedded figures, abandoned starts and indexes can dominate storage relative to the row estimates.

**Recommended action** — Track table and index bytes per completion, snapshot reuse and unreferenced age. Agree retention and prove historical recovery before considering any cleanup.

**Evidence** — `lib/discovery/attempt.ts:66-81` · `lib/training/catalog.ts:112-175,247-264` · `prisma/schema.prisma:823-847`

Effort **S** · Confidence **High on mechanism, medium on current volume** · Runtime verification required **Yes**

### CST-03

**P2 · Budget mail, analytics and operational event volume**

Consent-dependent pageviews follow pathname changes and selected actions have manual events. Browser autocapture and replay are disabled. Sentry performance tracing is disabled. Mail is requested from several lifecycle hooks.

**Impact** — A repeated failure can drive incident volume, while pageviews alone do not measure completed journeys. Repeated verification requests can increase email use.

**Recommended action** — Compare accepted events, errors and email submissions per signup and completion. Budget retries, set destination alerts and use aggregate completion counts without exporting answers. Verify rejection and consent withdrawal produce no analytics traffic.

**Evidence** — `lib/auth/auth.ts:58-91` · `instrumentation.ts:21-55` · `instrumentation-client.ts:5-22` · `components/analytics/analytics-consent.tsx:29-61` · `lib/analytics/posthog-client.ts:32-55` · `app/(auth)/sign-in/page.tsx:102-124`

Effort **S** · Confidence **High** · Runtime verification required **Yes**
