# Defensive security controls

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md) · [Roadmap](08-prioritized-roadmap.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

This review covers the repository's control design. No account, endpoint, credential, provider or deployed permission was exercised. Findings describe gaps in explicit safeguards. They do not establish successful unauthorized access.

- Better Auth uses Prisma, email, Google linking with matching emails and passkeys. Seven-day sessions have a daily update interval. Password reset requests session revocation. Email sign-in permits unverified users, whereas the trial requires verification (`lib/auth/auth.ts:29-48,67-77,98-130`, `account/abonnement/actions.ts:36-58`). The transactional trial checks prior trial, covered access, payment history and published programs. The user key and duplicate handling constrain double activation (`prisma/schema.prisma:399-409`, `account/abonnement/actions.ts:62-67`).
- Program authorization checks current bans, admin status, publication and dated paid, seasonal and trial rights. Failed lookups deny access (`lib/auth/has-program-access.ts:7-54,59-112`). Discovery requires a session and checks owner, next question and option. Training checks ownership, mode and deadline. Public projections strip solution fields (`lib/discovery/attempt.ts:39-65,124-145`, `lib/training/attempt.ts:8-25,95-148`, `lib/discovery/snapshot.ts:25-33`, `lib/training/snapshot.ts:61-70`).
- Checkout checks origin, account and existing rights. The portal resolves the session owner's customer. Webhooks bound the raw body and verify its signature. The server re-reads provider objects and maps historical prices before recording rights. Browser returns do not issue grants (`app/api/checkout/stripe/route.ts:25-84,169-189`, `app/api/billing/portal/route.ts:14-35`, `app/api/webhooks/stripe/route.ts:13-68`, `lib/billing/stripe-webhook.ts:65-90,124-180,281-320,393-444`).
- Lesson file routes use known lesson sources, membership, content checks and private responses. The SVG route limits names and verifies the content reference. Imported figures have size and active-content checks and render as images (`account/lecons/[slug]/fiche-pdf/route.ts:22-64`, `account/lecons/[slug]/schema/[filename]/route.ts:15-53`, `lib/question-import/svg-contract.ts:18-70`, `account/exercices/[attemptId]/page.tsx:272-279`).

## Findings

### SEC-01

**P1 · Apply active-admin checks at protected reads**

Several pages query editorial data relying on the parent layout. Student records and lesson pages perform their own guard. The layout alone does not demonstrate an authorization check at every read as required by project policy.

**Impact** — Privileged queries may run before a parent redirect. Unauthorized response disclosure was not demonstrated.

**Recommended action** — Reuse the active-admin guard before privileged queries or in the data service. Verify denied requests perform no privileged read for absent, student, demoted and suspended sessions.

**Evidence** — `account/admin/layout.tsx:10-16` · `account/admin/catalogue/page.tsx:41-68` · `account/admin/catalogue/questions/[id]/page.tsx:24-35` · `account/admin/series/page.tsx:22-33` · `account/admin/decouvertes/page.tsx:22-34` · `lib/auth/is-active-admin.ts:5-11`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### SEC-02

**P1 · Align legacy CSV and figure import safeguards**

The shared HTTP helper checks role only. Unified import adds the ban check, verifies origin and bounds streaming input. Older handlers parse JSON before application size validation and lack the same explicit origin check.

**Impact** — Suspension enforcement depends on session behavior and large authenticated requests consume memory before rejection.

**Recommended action** — Adopt the same active-admin, origin and bounded-body policy for each retained import. Confirm existing clients and run negative and boundary tests with synthetic files.

**Evidence** — `lib/auth/require-admin.ts:11-30` · `app/api/admin/question-import/route.ts:55-85` · `app/api/admin/question-import/figures/route.ts:62-81` · `app/api/admin/question-import/unified/route.ts:14-21` · `lib/question-import/unified-api.ts:24-46`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### SEC-03

**P1 · Remove raw error objects from operational logs**

The access and catalog catch blocks send errors to Sentry and also print the original exception. The Sentry scrubber applies only to the former.

**Impact** — Provider or database diagnostics could enter host logs outside the intended privacy controls. No actual leak was measured.

**Recommended action** — Use a fixed operation and safe classification for host logs. Keep one sanitized incident per failure. Inspect synthetic preview failures in both destinations.

**Evidence** — `lib/auth/has-program-access.ts:50-54,107-111` · `account/admin/catalogue/actions.ts:197-200,232-234` · `lib/monitoring/sentry-privacy.ts:4-25`

Effort **S** · Confidence **High** · Runtime verification required **Yes**

### SEC-04

**P1 · Minimize analytics identifiers and route data**

Consent gates capture and replay is disabled. URL cleanup retains path segments and identification uses an internal account identifier. Dynamic routes include attempt and editorial identifiers.

**Impact** — Consented analytics can retain linkable activity beyond aggregate funnel needs.

**Recommended action** — Agree the minimum identity and retention policy. Prefer route templates and scoped pseudonymous identity if needed. Inspect synthetic event properties before consent, after acceptance, after withdrawal and across account changes.

**Evidence** — `lib/analytics/posthog-client.ts:8-15,32-55,75-82` · `components/analytics/analytics-consent.tsx:29-61`

Effort **S** · Confidence **High** · Runtime verification required **Yes**

### SEC-05

**P1 · Make authentication environment policy explicit**

The development origin is always trusted. Turnstile activates only when both keys exist. Sign-in before verification is intentional in the current flow.

**Impact** — Environment drift can silently change bot protection or leave unintended origins trusted. Email traffic and support load can rise.

**Recommended action** — Scope trusted origins per environment. Validate paired settings and verify signup, reset, verification resend, session revocation, passkeys and Google linking in isolated preview. Preserve verified-email trial gating.

**Evidence** — `lib/auth/auth.ts:11-26,38-48,67-76,105-116` · `docs/release-review.md:14`

Effort **S** · Confidence **High** · Runtime verification required **Yes**

### SEC-06

**P1 · Define deletion behavior for paying accounts**

Verified account deletion is enabled. Local billing relations mix cascades and restrictions. No subscription coordination hook appears in this deletion configuration.

**Impact** — A deletion could fail or leave an external recurring agreement without a usable local account. Exact database behavior remains untested.

**Recommended action** — Agree cancellation, refund, retention and support handling before accepting recurring payments. Exercise active, expired and refunded cases in isolation. Confirm later events remain reconcilable and no unintended renewal survives.

**Evidence** — `lib/auth/auth.ts:80-92` · `components/account/settings/AccountParametersPage.tsx:320-331` · `prisma/schema.prisma:1031-1048,1070-1072,1093-1098`

Effort **M** · Confidence **Medium** · Runtime verification required **Yes**

### SEC-07

**P1 · Record a release dependency review**

The project pins pnpm, tracks a lockfile and limits dependency build permissions with overrides. No tracked CI advisory check was found. Installed packages were reused and no external advisory lookup ran.

**Impact** — Release owners lack current evidence of dependency review. This is no assertion of a vulnerable package.

**Recommended action** — Run a frozen clean install and approved advisory and license review in isolated CI. Triage production reachability, verify required native build behavior and document exceptions. Do not broadly enable lifecycle scripts.

**Evidence** — `package.json:4-12,20-66` · `pnpm-workspace.yaml:1-20` · `pnpm-lock.yaml:1-25`

Effort **S** · Confidence **High** · Runtime verification required **Yes**
