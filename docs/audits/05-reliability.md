# Reliability and data consistency

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md) · [Roadmap](08-prioritized-roadmap.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

Discovery keeps one attached attempt per student and program, freezes the questions, and commits the last answer and completion together. Duplicate answers cannot replace the original (`prisma/schema.prisma:721-756`, `lib/discovery/attempt.ts:63-84,124-149`). Training uses user-scoped start keys, attempt locks, ordered answers and transactional results. The server rejects late exam answers and restricts hints to learning mode. The client timer displays the deadline. Completion is an explicit action (`lib/training/catalog.ts:241-273`, `lib/training/attempt.ts:95-165,179-220,228-267`, `components/training/exam-timer.tsx:6-22`, `account/exercices/[attemptId]/page.tsx:90-126,377-386`).

Unified import validates before writing, serializes the storage transaction, retains provenance and returns changed records to draft. Lessons use optimistic concurrency (`lib/question-import/unified-api.ts:40-105`, `lib/question-import/unified-database.ts:52-58,134-165,274-282,295-347`, `account/admin/lecons/actions.ts:70-92`). Historical snapshots must remain readable through content edits. An unchanged import, mid-batch rollback, conflicting editor saves and retries still require an isolated database.

Stripe checks existing events, takes an event lock and records processed status in the rights transaction. Processing failures produce a retryable response. The secondary failure-record update can itself fail silently (`app/api/webhooks/stripe/route.ts:54-68`, `lib/billing/stripe-webhook.ts:265-271,531-564`). Reconcile provider delivery against successful local outcomes, including events absent from the failure table.

## Findings

### REL-01

**P1 · Serialize equivalent seasonal checkout launches**

Reuse searches for a recent pending row with an assigned provider session. Each new request generates a separate purchase identity before the external call. Provider idempotency is scoped to that identity.

**Impact** — Concurrent starts or an interruption before session attachment can leave multiple open sessions. Double charging was not observed.

**Recommended action** — Reserve one logical pending purchase atomically for equivalent terms. Reuse its provider operation identity across retries and reconcile interrupted attachment. Confirm simultaneous starts yield one payable session in test mode.

**Evidence** — `app/api/checkout/season/route.ts:43-93` · `prisma/migrations/20261206180000_season_purchase/migration.sql:24-26`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### REL-02

**P1 · Reconcile distinct events affecting one entitlement**

Provider state is prepared before the transaction. Locks identify the event, while different events can affect the same subscription or purchase. An early refund without a local match may be ignored. Fresh charge reads and the seasonal refund guard already mitigate some delivery orders.

**Impact** — Overlapping events can apply stale state or require reconciliation. A duplicate-event test alone cannot prove convergence.

**Recommended action** — Test paid, refund, renewal and cancellation permutations including overlaps. Compare final rights and net amounts with provider state. Serialize or revalidate by business object where needed and give unmatched events a reconciliation path.

**Evidence** — `app/api/webhooks/stripe/route.ts:54-61` · `lib/billing/stripe-webhook.ts:200-216,260-271,312-328,393-442,447-490`

Effort **M** · Confidence **Medium** · Runtime verification required **Yes**

### REL-03

**P2 · Protect competency updates across different attempts**

Completion locks one attempt. Progress reads prior totals and writes absolute derived totals for a user and competency shared across attempts.

**Impact** — Two different simultaneous completions can lose increments or recent question history even though both results survive.

**Recommended action** — Test two attempts sharing a competency. Use atomic counters and ordered progress locking or rebuild derived progress from saved evidence. Compare totals to the answer history.

**Evidence** — `lib/training/attempt.ts:228-234,316-347` · `prisma/schema.prisma:644-659`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### REL-04

**P1 · Surface an unreadable saved discovery**

A failed snapshot parse returns the same absence signal as a missing attempt. A start still detects the existing record. The route redirects without explaining this distinction.

**Impact** — A student with incompatible historical content could repeatedly return to start without a recovery path.

**Recommended action** — Represent unreadable state explicitly, capture one sanitized incident, preserve existing answers and provide a support recovery path. Test a malformed historical fixture and a valid older snapshot.

**Evidence** — `lib/discovery/attempt.ts:42-46,99-106,118-121` · `account/decouverte/[slug]/page.tsx:22-35` · `account/decouverte/[slug]/actions.ts:12-24`

Effort **S** · Confidence **High** · Runtime verification required **Yes**

### REL-05

**P1 · Close monitoring gaps without collecting private payloads**

Some handled browser errors show feedback without explicit capture. Unified storage failures are logged locally. The scrubber drops tags and replaces exception messages, so fixed operation names embedded there may disappear.

**Impact** — The team may not distinguish provider failures from expected validation or identify the affected operation promptly.

**Recommended action** — Verify preview delivery with synthetic browser, server, import and payment failures. Allowlist a fixed operation classification, report unexpected failures once and exclude ordinary denials. Verify the resulting payload and alert ownership.

**Evidence** — `app/(auth)/sign-in/page.tsx:90-127` · `app/(auth)/sign-up/page.tsx:59-95` · `lib/question-import/unified-api.ts:102-112` · `lib/monitoring/sentry-privacy.ts:4-23` · `instrumentation.ts:43-49`

Effort **S** · Confidence **High** · Runtime verification required **Yes**

### REL-06

**P1 · Make seasonal access visible to support**

The student profile loads subscription access and a trial alongside payment aggregates. Actual authorization also accepts paid seasonal purchases, which are absent from the displayed access list.

**Impact** — Support may incorrectly conclude that an eligible seasonal customer lacks access.

**Recommended action** — Show entitlement source and effective dates from the same policy as the student view. Compare active, refunded and expired seasonal cases before selling that product.

**Evidence** — `account/admin/eleves/page.tsx:144-151,202-210,237-238` · `lib/auth/has-program-access.ts:73-97`

Effort **S** · Confidence **High** · Runtime verification required **Yes**
