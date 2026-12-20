<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project instructions

## Source of truth and collaboration

- Read README.md before changing the product model, routes, database, authentication, imports or payments.
- Keep README.md synchronized with decisions. Mark proposals and unknowns clearly; do not present them as approved features.
- The project owner acts as architect. Implement decisions already made, give a reasoned technical opinion, and surface product choices that genuinely remain open.
- Inspect the working tree before editing and preserve unrelated or unfinished changes.
- Write new technical documentation and comments in English. Explain intent and constraints. Document generated Prisma changes in the schema.
- Check Sentry coverage for changed critical paths. Report swallowed failures once without including answers, emails, forms, tokens or AI content. Keep the monitoring guide current.
- Use pnpm and the existing project scripts. Do not add another package manager lockfile.

## Product

- The site prepares Psychométriques, AMIRNET and YAELNET. Psychométriques is central, and all three must have a complete usable path at launch.
- Oulpan is a separate project. Do not add it to this site's new navigation, content model or commercial offers.
- Follow README.md for the student journey. Require authentication before answering. Keep one saved discovery per exam and show results before offers.
- Organize training by exam, subject and theme. Start with prepared series; free composition of a series is deferred.
- Provide learning mode with immediate explanations and exam mode with a timer and explanations at the end. Preserve interrupted attempts and make errors reviewable.
- Check program entitlements for lessons, including active trials and paid rights. Preserve active administrator access to drafts. Do not invent lesson content.
- Confirm publication and editorial status in the intended database. Never infer readiness from an import or from historical counts.
- Stripe Checkout and webhook routes exist. Verify configuration, published offers and test delivery before assuming payments are enabled.

## Content and data

- Keep stable identifiers for imported questions and preserve source provenance.
- Reuse questions across prepared series through relations; do not duplicate questions to order them in a series.
- Keep content publication explicit and exclude unreviewed questions and lessons from public flows.
- Make CSV imports validate before writing, report actionable row errors, run transactionally and remain idempotent.
- Do not equate structural CSV validation with editorial, language or pedagogical review.
- Apply RTL direction to Hebrew content blocks, not the whole French interface.
- Date and cite official exam information that can change.
- Never rewrite or delete a migration that may have been applied. Before a schema change, verify the target database and migration state. Follow the Prisma migration and client generation workflow for schema changes.

## Architecture

- Preserve the current stack and independent discovery and training series unless a change is explicitly agreed.
- Keep authentication and authorization checks server-side at every protected read and mutation. Technical roles and paid access remain separate concepts.
- Do not grant access from a payment redirect. Verify provider confirmations and make webhooks idempotent.
- Follow the installed Next.js documentation and preserve one root layout. Prefer server reads and restrict client code to interactive boundaries.

## Verification

- Check changes in proportion to their impact. For implementation, run relevant tests, TypeScript, ESLint, Prisma checks and build checks.
- Distinguish local code validation from database state, deployment and actual provider delivery.
- Do not mark a phase complete while errors caused by that phase remain.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
