# Example: Mandatory Code-Change Orchestration Plan

Use this example as a compact shape. The detailed lifecycle remains in `../references/mandatory-code-change-workflow.md`.

## User Request

```txt
Add a customer dashboard with backend API, frontend screen, tests, and deploy configuration.
```

## Classification and Feasibility

```txt
Classification: code and executable-behavior change
Feasibility: proceed after inspecting auth, customer-data ownership, UI conventions, test commands, and deploy model
Affected surfaces: dashboard module, API, UI, authorization, deployment/CI
QA depth: critical
Security: full independent review required
Sensitive access: no production/secrets approved; use local/staging/test data
```

## Issue and Atomic Plan

```txt
Goal: authorized users view dashboard data through a documented API and accessible UI
Out of scope: production deploy, production secrets/data, unrelated architecture rewrite

T1 -> architecture/contracts and testability
T2 -> backend behavior + module-owned tests
T3 -> frontend states/interactions + module-owned tests
T4 -> scoped deployment/CI configuration + validation
T5 -> documentation, validation evidence, and handoff
```

The issue records feasibility, acceptance criteria, affected modules, atomic tasks, development modes, test roots/paths, local gates, QA, Security, CI, rollback, and continuity.

## Agent, Model, and Practice Plan

```txt
software-architect / complex reasoning:
modules, data ownership, API contract, Clean/Hexagonal boundaries, testability, migration/deploy trade-offs

backend-specialist / standard implementation:
API, authorization, persistence translation, backend tests

frontend-specialist / standard implementation:
UI states, accessibility, API integration, frontend tests

devops-engineer / standard implementation when required:
deployment/CI configuration and operational validation

qa-engineer / independent critical review:
criteria, tests, gates, Actions, regression risk, merge recommendation

security-engineer / independent full review:
authorization, sensitive data, exposure, logging, deployment configuration
```

Distinct on-demand practices may include:

```txt
clean-hexagonal-architecture
testing-strategy
test-driven-development
security-by-design during implementation
qa-github-actions for independent QA
securing-apps for independent Security review
```

Use the orchestrator delegation matrix to select the smallest team and least expensive safe model class.

## Branch and Execution

```txt
Base: main
Branch: agent/<issue-number>-customer-dashboard
Direct default-branch editing: prohibited
```

Each task records behavior, files, owning module, test root/path, TDD or replacement mode, first evidence, and focused/regression gates.

Possible gates:

```txt
focused backend/frontend tests
owning-module regression tests
integration/contract tests
authorization scenarios
lint, typecheck, build
configuration validation
safe local smoke checks
```

Unavailable commands are `not available`, not passed.

## Draft PR and Reviews

After coherent commits and local gates:

```txt
push branch
open draft PR
link issue (Closes only for complete delivery)
record current evidence and gaps
keep draft while QA/Security/CI/corrections are incomplete
```

### Mandatory QA

```txt
Depth: critical
Target: complete draft-PR diff and current head SHA
Review: criteria, module test placement, TDD/replacement evidence,
authorization/failure paths, local gates, regression risk, docs, rollback, merge readiness
```

### Security Review

```txt
Required: yes
Review: auth/session assumptions, ownership/authorization, customer-data exposure,
API validation/errors, frontend token/data handling, logs/secrets, deployment configuration
```

Critical/high findings block merge. Medium findings require remediation or authorized acceptance.

### GitHub Actions

Inspect required checks for the latest head SHA. When unavailable:

```txt
CI status: unavailable
Equivalent evidence: [local commands/results]
Residual risk: [text]
Follow-up CI issue: #N
```

Do not call unavailable CI passing.

## Correction Loop

```txt
finding/failure/comment/conflict/stale evidence
-> diagnose
-> scoped fix task
-> relevant executor correction
-> affected local gates
-> updated draft PR
-> affected QA/Security review
-> Actions on latest head SHA
```

## PR Finalization and Merge

Finalize current scope, files, agents/models/practices, development evidence, test ownership, local gates, QA, Security, Actions/exception, corrections, risks, rollback, documentation, and follow-ups.

Mark ready and merge only when every applicable gate is current and no blocker remains.

## Closure and Handoff

```txt
confirm merge reached intended base
confirm issue closure state
record merge commit and final evidence
update STATE/handoff and grounded lessons
create follow-up issues
remove merged branch when safe or report blocker
```

## Final Report

```txt
Issue and closure:
Branch and cleanup:
PR and merge commit:
Agents/models/practices:
Delivered scope:
Tests and local gates:
QA decision:
Security decision:
Actions or CI exception:
Corrections/revalidation:
Risks/follow-ups:
Documentation/STATE/lessons:
Next action:
```