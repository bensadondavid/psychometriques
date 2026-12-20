# Architecture and maintainability

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md) · [Roadmap](08-prioritized-roadmap.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

The App Router has one root layout, 43 tracked pages and 12 route handlers. Marketing, authentication and account route groups share the shell. Server pages read Prisma directly or through domain services. Server actions handle forms, while HTTP handlers cover auth, billing, imports and protected files. The main client boundaries are the shell, analytics, auth forms, editor, timer and answer controls (`app/layout.tsx:1-46`, `account/layout.tsx:10-24`, `components/training/answer-form.tsx:1-20`). Keep scoring, ownership and commercial decisions on the server.

The 47 Prisma models support identity, a reusable bank, attempts, progress and commerce. A question can belong to multiple ordered series through a join, and historical attempts retain their own evidence (`prisma/schema.prisma:682-756,775-896`). Preserve separate discovery and training histories. The model count alone gives no reason to migrate.

## Findings

### ARC-01

**P0 · Prove a usable catalog for all three exams**

Imports preserve source sections as drafts. Prepared starts require exactly 20 questions and intact passage groups. Discovery additionally excludes figures. The earlier December 20 local-target snapshot found no published YAELNET discovery and zero usable prepared series across the three exams. The 384 AMIRNET drafts held 3–5 items each and 65 YAELNET drafts held 22 each. Psychométriques had none prepared. This audit did not reconnect or establish release-target identity.

**Impact** — Selling access before confirming the actual catalog risks a missing first experience or unusable paid preparation. Personalized chapter practice is a separate path.

**Recommended action** — Obtain a fresh target-specific editorial inventory. Curate separate playable series using existing question links, preserving source sections. Check published parents, review dates, options, figures and passage groups. Demonstrate discovery, results, lessons and both prepared modes per exam. Escalate any change to the 20-item rule to the owner.

**Evidence** — `README.md:5-12` · `lib/discovery/attempt.ts:13-35` · `lib/question-import/unified-database.ts:295-339` · `account/admin/series/actions.ts:26-49` · `lib/training/catalog.ts:185-248`

Effort **L** · Confidence **High on code, medium on target** · Runtime verification required **Yes**

### ARC-02

**P1 · Completed practice is hard to revisit**

The exercise index lists only ten recent in-progress attempts. Completed readers show corrections by direct link. History and error directories contain placeholders. The separate Tests page displays an empty state even though the exercise reader supports exam mode.

**Impact** — Students leaving a result can lose the visible path back to mistakes. Older interrupted sessions can fall off the resume list.

**Recommended action** — Expose a paginated owner-scoped history using existing readers and a clear path to timed practice. Verify return after logout and re-login including attempts older than ten. A separate test engine is unnecessary for this check.

**Evidence** — `account/exercices/page.tsx:44-58,99-109` · `account/exercices/[attemptId]/page.tsx:30-50,140-152,335-355` · `account/tests/page.tsx:35-43`

Effort **M** · Confidence **High** · Runtime verification required **Yes**

### ARC-03

**P2 · Eligibility logic is repeated across editorial and reader paths**

Question count, option shape, publication and passage rules are encoded in several places. Figure support differs intentionally by reader.

**Impact** — Edits can produce content that passes publication but fails student startup.

**Recommended action** — Add shared contract fixtures first. Extract only identical pure predicates while retaining transaction checks and distinct discovery rules.

**Evidence** — `account/admin/decouvertes/actions.ts:87-116,193-205` · `lib/discovery/attempt.ts:29-35` · `account/admin/series/actions.ts:26-59` · `lib/training/catalog.ts:38-102,210-240`

Effort **M** · Confidence **High** · Runtime verification required **No**

### ARC-04

**P3 · Planning and AI foundations outpace visible use**

The dashboard writes manual goals. Administration reads versioned plans. Context helpers exist without an observed paid inference path. The November proposal predates current training code.

**Impact** — Maintainers may build on the wrong planning model or assume empty models can be removed.

**Recommended action** — Document which system owns the dashboard and defer consolidation until the multi-exam planning decision. Preserve history and avoid pre-launch schema cleanup.

**Evidence** — `prisma/schema.prisma:193-222,900-1025` · `account/home/actions.ts:22-92` · `account/admin/eleves/page.tsx:131-142` · `lib/training/ai-context.ts:31-59`

Effort **S** · Confidence **High** · Runtime verification required **No**
