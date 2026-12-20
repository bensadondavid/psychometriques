# Commercial release review

20 December 2026 · Git `c949797` · [Prioritized roadmap](08-prioritized-roadmap.md)

**Recommendation — keep sales closed until four release checks pass.** The repository contains working foundations for identity, entitlement checks, saved attempts and payment confirmation. A rewrite would delay the most important work. The missing evidence concerns the actual product a student can buy, financial outcomes and the ability to deploy and recover safely.

| Release check | Required evidence |
|---|---|
| [ARC-01](01-architecture.md#arc-01) Content | Complete discovery and prepared training in both modes for Psychométriques, AMIRNET and YAELNET. The prior local-target inventory raised specific gaps. Verify the release target independently. |
| [TST-02](06-testing.md#tst-02) Payment | Signed test delivery reconciles paid access, retries, cancellation, expiry and refunds for every product offered. |
| [DEP-01](07-deployment-readiness.md#dep-01) Artifact | Clean build and isolated preview pass on the exact release revision. |
| [DEP-02](07-deployment-readiness.md#dep-02) Recovery | Target history matches, restore succeeds and a compatible rollback is documented. |

The four P0 items are release gates. They do not represent four proven production failures. Address the active-admin checks, seasonal checkout concurrency, account deletion policy, logging and recovery paths while preparing the rehearsal. Defer structural changes and additional caching until measurements justify them.

## Evidence and limitations

- Inspected repository instructions, README, release review, capacity and monitoring notes, both design proposals, application paths, tests, configuration, schema and migration inventory. Current code takes precedence over historical proposals. The pre-existing working-tree deletion was preserved.
- Local checks passed for lint, TypeScript without incremental writes and schema validation. Tests returned 69 passes, two external-bank skips and zero failures. No fresh build ran because output outside the permitted directory and possible external build behavior were excluded. [Verification detail](06-testing.md).
- No database connection, external mutation, payment, migration, deployment or load test was performed in this audit. Earlier aggregate database observations from the same day are labeled separately. Production identity, provider configuration, delivery and cost remain unverified.
- Measured local files and source-level counts are distinguished from conditional scenarios. Runtime checks and remediations are proposed future work. No application fixes were made.

## Finding register

31 findings in total. 4 P0 block safe sales, 19 P1 are important before launch, 7 P2 can follow launch and 1 P3 is optional.

| Report | P0 | P1 | P2 | P3 |
|---|---:|---:|---:|---:|
| [Architecture and maintainability](01-architecture.md) | 1 | 1 | 1 | 1 |
| [Defensive security controls](02-security-controls.md) | 0 | 7 | 0 | 0 |
| [Performance](03-performance.md) | 0 | 1 | 3 | 0 |
| [Infrastructure and operating costs](04-infrastructure-costs.md) | 0 | 1 | 2 | 0 |
| [Reliability and data consistency](05-reliability.md) | 0 | 5 | 1 | 0 |
| [Testing and local verification](06-testing.md) | 1 | 3 | 0 | 0 |
| [Deployment readiness](07-deployment-readiness.md) | 2 | 1 | 0 | 0 |

Effort estimates cover focused implementation or evidence collection. S means up to one person-day, M means roughly two to four, L means five or more. Estimates exclude provider delays and full editorial production. Findings overlap and should not be summed. High confidence indicates direct source or local evidence. Medium indicates a conditional outcome. Runtime verification refers to evidence still needed beyond source review and local helper tests.
