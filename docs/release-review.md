# Release review · 20 December 2026

Baseline [9f2216a](https://github.com/bensadondavid/psychometriques/commit/9f2216a0d43aabb4de7d4156984ceb748a40bb5f). This is a source review and a local test run. No production data or provider delivery was verified.

## Evidence

The reconstructed source tree matched Git tree `59979a3a232e9cfba81fd2f2a00bada048b3814f`. Node 22.23.2 ran the test files with tsx and a local dependency resolver using an existing installation. 69 passed and 2 skipped because QUESTION_BANK_ROOT was unset. Repeat from a clean install before release.

## Check before opening access

| Area | Observed behavior | Acceptance check |
| --- | --- | --- |
| Content | [Discovery eligibility](../lib/discovery/attempt.ts) requires a published program and series, 20 published questions from the program, published linked passages, no figures and four options with one correct answer each. | For each exam, verify editorial sign-off and complete the series on a fresh account. A single figure can make the whole series unavailable. |
| Account | [Email sign-in](../lib/auth/auth.ts) allows unverified accounts. Trial activation checks email verification. Turnstile depends on both keys. | Test registration, verification, resend, password reset and return to the selected exam. Confirm the intended protection is enabled in preview and production. |
| Access | [Program access](../lib/auth/has-program-access.ts) considers bans, role, publication, trial dates and paid rights. | With isolated fixtures check student, admin, suspended and expired accounts across lessons, downloads, actions and results. Verify revocation before release. |
| Billing | The [webhook](../app/api/webhooks/stripe/route.ts) checks the payload size and signature. Checkout has a feature flag. | In Stripe test mode verify cancellation, duplicate delivery, payment confirmation, refund and entitlement expiry. Confirm the success page alone grants nothing. |
| Operations | The repository includes migrations and generated Prisma files. | Verify target, backup and restore procedure, migration status, clean build and preview smoke tests. Check sanitized error reporting and rollback before promoting. |

## Performance and cost

- Both public exam pages load the full series including explanations and answer metadata on the server. The account reader also requests the series and saved attempt together. Measure query count, bytes and p95 time before reducing the public read to eligibility and title. When an attempt exists, check whether its snapshot is sufficient. Preserve publication checks on creation.
- Account layout checks preparation access. Several child pages call getAccessiblePrograms again. Measure duplicate reads with the development profiler before adding request-scoped reuse. Keep personal data out of shared caches.
- Compare cold and warm visits, one complete 20-answer session and a resumed session. Record mobile LCP, INP and CLS, Vercel requests, CPU time and transfer, Neon compute time and transfer. Normalize per completed discovery and per active student. No cost forecast is supported yet.

## Product and usability hypotheses

- The public exam page leads to a second presentation, then authentication, then another start action. Test direct sign-up and sign-in choices on the exam page with the exam preserved. Keep account creation before answers and avoid creating attempts on page load.
- Test a concrete headline about preparation in French for the three exams. On mobile, check mixed Hebrew and French text, keyboard selection, focus after submission and resuming after interruption.
- Track exam selection, authentication completion, first answer, completed discovery, trial activation and first training session with consent. Exclude raw answers and personal data. Investigate the largest loss before changing scope or investing in personalization.
