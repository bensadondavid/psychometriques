# Performance

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md) · [Roadmap](08-prioritized-roadmap.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

Static observations only. No browser trace, query plan, production latency, cold start, cache hit rate or Web Vitals measurement was taken.

The published lesson cache uses publication checks and a revision read before a one-hour cache keyed by identity and update time or a digest of list revisions (`lib/content/published-lesson-cache.ts:15-45,57-73`). Keep draft and entitlement checks dynamic. Test edits, withdrawal and parent course changes on a warm cache. Display prices use five minutes of reuse, with a live monthly price read at checkout (`lib/billing/stripe-prices.ts:7-32`, `app/api/checkout/stripe/route.ts:78-86`). Maintain private, uncached delivery for protected downloads and results.

Local file inventory on the review date, measured as logical bytes. An existing ignored build has unknown provenance. Its chunks may differ from this revision and are neither compressed transfer nor a single route's cost.

| Local files | Count | Bytes | Largest file |
|---|---:|---:|---:|
| Existing .next/static JavaScript | 35 | 2,023,589 | 436,067 |
| Lesson PDFs | 86 | 9,411,669 | 126,198 |
| public directory | 1 | 38,518 | 38,518 |

Existing function trace manifests listed 86 PDFs for the dynamic download handler, one each for the two dedicated handlers, and 12 SVGs for the diagram handler. Check actual packaging on a fresh preview. Marketing uses Next Image (`components/marketing/marketing-header.tsx:47,95`). Training embeds encoded SVG in the page (`account/exercices/[attemptId]/page.tsx:272-279`).

## Findings

### PER-01

**P1 · Repeated full discovery reads on the critical path**

Both marketing pages fetch answer text, correctness and explanations server-side. The reader fetches the live series beside saved snapshots on each render. The answer action also reloads the attempt.

**Impact** — Each transition can transfer and parse far more data than the visible question. This is a server workload observation, not evidence of solutions sent to the browser.

**Recommended action** — Measure bytes and p95 per start, answer and resume. Use a minimal readiness projection and rely on validated saved snapshots when available. If public caching is justified, invalidate on series, program, question, option or passage edits and withdrawals.

**Evidence** — `lib/discovery/attempt.ts:13-35,89-106,124-135` · `app/(marketing)/examens/[slug]/page.tsx:31-32` · `app/(marketing)/examens/[slug]/decouverte/page.tsx:21-22` · `account/decouverte/[slug]/page.tsx:22-26` · `account/decouverte/[slug]/actions.ts:18-24`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### PER-02

**P2 · Repeated authorization and attempt reads within a render**

Session and preparation booleans are request-memoized. The exercise page re-fetches program lists, then starts separate catalog and recommendation checks. The reader checks ownership before fetching all snapshots.

**Impact** — Sequential dependency stages and repeated rights reads amplify latency at database distance.

**Recommended action** — Profile first. Share the authorized list inside one server render and select summary fields plus the current item when beneficial. Recheck rights on each mutation. Never share student results across requests.

**Evidence** — `account/layout.tsx:15-18` · `lib/auth/require-preparation-access.ts:10-19` · `account/exercices/page.tsx:20-29,59-60` · `lib/auth/has-program-access.ts:7-47,59-103` · `lib/training/attempt.ts:8-51`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### PER-03

**P2 · Measure the global browser entry cost**

Three Google font families, the consent component with a session hook and static analytics imports are global. Error monitoring is also imported at startup. The timer is a small isolated client component.

**Impact** — Even anonymous visitors may incur SDK loading or session work. Current per-route transfer and parse time are unknown.

**Recommended action** — Inspect a clean mobile waterfall and bundle by route. Compare consent states, font subsets, LCP, INP and CLS. Defer optional SDK loading only if material and preserve consent ordering and early error handling.

**Evidence** — `app/layout.tsx:2-23,42-45` · `components/analytics/analytics-consent.tsx:13-30` · `lib/analytics/posthog-client.ts:1-4` · `instrumentation-client.ts:1-10` · `components/training/exam-timer.tsx:1-22`

Effort **S** · Confidence **Medium** · Runtime verification required **Yes**

### PER-04

**P2 · Bound administrative query work as history grows**

Search uses case-insensitive substring matching, counts and offsets. Student search is limited to ten results, but opening a profile runs successive history aggregates including per-question lateral counts.

**Impact** — Heavy support activity may increase query time even with short result lists.

**Recommended action** — Measure query plans and p95 against realistic isolated history. Consider cursor pagination, targeted indexes or projections only for confirmed bottlenecks. Preserve exact historical totals.

**Evidence** — `account/admin/catalogue/page.tsx:47-49,86-94,115-122` · `account/admin/eleves/page.tsx:54-63,81-123,144-202`

Effort **M** · Confidence **High** · Runtime verification required **Yes**
