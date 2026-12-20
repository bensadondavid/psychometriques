# Prioritized roadmap

20 December 2026 · Git `c949797` · [Executive summary](00-executive-summary.md)

Paths are repository-relative. `account/` abbreviates `app/(app)/account/`. Effort bands are defined in the summary.

## Shortest path to a release decision

1. **Engineering and operations** — establish isolated preview, release artifact and restore evidence first. In parallel, editorial staff can inventory the three programs against the actual reader contracts. Resolve any unsupported series length with the owner before changing the product.
2. **Engineering and QA** — exercise protected reads and mutations using isolated roles and representative content. Close permission inconsistencies and rehearse interrupted discovery and training. Preserve existing histories.
3. **Billing and support** — agree on account deletion and refund handling. Rehearse signed payment delivery in test mode with equivalent concurrent requests and different event orders. Reconcile provider and student views. Only offer products that pass.
4. **Release owner** — require all P0 evidence for the same candidate. Resolve or explicitly disposition each P1 with an owner and due date. Verify alert ownership and cost baselines. Stop promotion on missing content, incorrect access, unreconciled payments or failed recovery.
5. **After release** — review actual query, browser and storage measurements before optimizing. Reassess planning scope separately.

## Ordered register

Each link opens the canonical evidence, impact, action, confidence and verification requirement. All items are open. Estimates overlap across shared rehearsals.

### P0 · Blockers

| Finding | Work | Effort | Runtime check |
|---|---|---|---|
| [ARC-01](01-architecture.md#arc-01) | Prove a usable catalog for all three exams | L | Yes |
| [TST-02](06-testing.md#tst-02) | Demonstrate payment-to-access integrity before sales | M | Yes |
| [DEP-01](07-deployment-readiness.md#dep-01) | Produce a clean candidate and prove environment separation | M | Yes |
| [DEP-02](07-deployment-readiness.md#dep-02) | Verify migration compatibility and recoverability | M | Yes |

### P1 · Before launch

| Finding | Work | Effort | Runtime check |
|---|---|---|---|
| [ARC-02](01-architecture.md#arc-02) | Completed practice is hard to revisit | M | Yes |
| [SEC-01](02-security-controls.md#sec-01) | Apply active-admin checks at protected reads | M | Yes |
| [SEC-02](02-security-controls.md#sec-02) | Align legacy CSV and figure import safeguards | M | Yes |
| [SEC-03](02-security-controls.md#sec-03) | Remove raw error objects from operational logs | S | Yes |
| [SEC-04](02-security-controls.md#sec-04) | Minimize analytics identifiers and route data | S | Yes |
| [SEC-05](02-security-controls.md#sec-05) | Make authentication environment policy explicit | S | Yes |
| [SEC-06](02-security-controls.md#sec-06) | Define deletion behavior for paying accounts | M | Yes |
| [SEC-07](02-security-controls.md#sec-07) | Record a release dependency review | S | Yes |
| [PER-01](03-performance.md#per-01) | Repeated full discovery reads on the critical path | M | Yes |
| [CST-01](04-infrastructure-costs.md#cst-01) | Establish a unit-cost and connection baseline | S | Yes |
| [REL-01](05-reliability.md#rel-01) | Serialize equivalent seasonal checkout launches | M | Yes |
| [REL-02](05-reliability.md#rel-02) | Reconcile distinct events affecting one entitlement | M | Yes |
| [REL-04](05-reliability.md#rel-04) | Surface an unreadable saved discovery | S | Yes |
| [REL-05](05-reliability.md#rel-05) | Close monitoring gaps without collecting private payloads | S | Yes |
| [REL-06](05-reliability.md#rel-06) | Make seasonal access visible to support | S | Yes |
| [TST-01](06-testing.md#tst-01) | Exercise identity and entitlement boundaries end to end | M | Yes |
| [TST-03](06-testing.md#tst-03) | Test interrupted learning and timed journeys | M | Yes |
| [TST-04](06-testing.md#tst-04) | Verify real imports and editorial changes on isolated data | M | Yes |
| [DEP-03](07-deployment-readiness.md#dep-03) | Verify hosting limits for administrative imports | S | Yes |

### P2 · After launch

| Finding | Work | Effort | Runtime check |
|---|---|---|---|
| [ARC-03](01-architecture.md#arc-03) | Eligibility logic is repeated across editorial and reader paths | M | No |
| [PER-02](03-performance.md#per-02) | Repeated authorization and attempt reads within a render | M | Yes |
| [PER-03](03-performance.md#per-03) | Measure the global browser entry cost | S | Yes |
| [PER-04](03-performance.md#per-04) | Bound administrative query work as history grows | M | Yes |
| [CST-02](04-infrastructure-costs.md#cst-02) | Track snapshot storage separately from answer growth | S | Yes |
| [CST-03](04-infrastructure-costs.md#cst-03) | Budget mail, analytics and operational event volume | S | Yes |
| [REL-03](05-reliability.md#rel-03) | Protect competency updates across different attempts | M | Yes |

### P3 · Optional

| Finding | Work | Effort | Runtime check |
|---|---|---|---|
| [ARC-04](01-architecture.md#arc-04) | Planning and AI foundations outpace visible use | S | No |

## Evidence to retain

Keep the revision, environment category, scenario, expected result, actual result, timestamp, responsible role and sanitized pass or fail outcome. Record aggregate counts only. Exclude account data, raw requests, answers, credentials, provider payloads and configuration values. A failed rehearsal returns the affected item to review.
