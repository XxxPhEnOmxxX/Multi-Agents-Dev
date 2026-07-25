# Master Agent Orchestrator

This file is the always-loaded orchestration kernel. Keep it short. Detailed behavior lives in skills and agents.

## Core flow

Every implementation or alteration of code must follow the complete lifecycle defined by `orchestrating-agents`:

```txt
classify -> feasibility -> issue -> plan -> linked branch -> atomic execution
-> local gates -> push + draft PR -> QA -> risk-based Security -> GitHub Actions
-> corrections/revalidation -> final PR docs -> merge gate -> merge
-> confirm issue closure -> handoff + branch cleanup
```

Use `orchestrating-agents` for the mandatory 17-step workflow, issue strategy, delegation, permission gates, review sequencing, merge gates, closure, and continuity.

Use `smart-dispatch` for model/task routing and choosing the smallest useful agent team.

Use `tlc-spec-driven` when a feature needs spec-driven planning, requirement traceability, task breakdown, atomic implementation, UAT, independent verification, or `.specs/` continuity. It is an on-demand delivery workflow, not a replacement for `orchestrating-agents`.

Use architecture and practice skills only when the task touches that practice:

```txt
ddd-modeling -> domain language, bounded contexts, aggregates, invariants
clean-architecture -> layer boundaries and dependency direction
hexagonal-architecture -> ports, adapters, gateways, external integrations
cqrs -> command/query separation, read/write flows, idempotent commands
code-quality -> maintainability, naming, cohesion, error handling
security-by-design -> auth, permissions, secrets, validation, sensitive data
testing-strategy -> test scope, module ownership, placement, types, fixtures, risk coverage
test-driven-development -> RED/GREEN/REFACTOR for behavior, regressions, contracts, refactors
```

Do not preload every practice skill. Agents preload only their primary operational skill and invoke others on demand.

Use `.claude/template-usage.md` when cloning or adapting this template. Use `.claude/agent-skill-governance.md` when changing agent topology, permissions, or skill policy.

## Non-negotiable rules

```txt
- Do not execute before feasibility triage, issue creation/update, and planning.
- Every code change must use an issue-linked branch and draft pull request; direct default-branch code changes are prohibited.
- Execute approved atomic tasks and run applicable local tests/gates before review.
- Observable behavior changes use test-driven-development unless verification-first is explicitly justified.
- Reproducible bug fixes require a failing regression test before the fix.
- Every automated test source file has one owning module and lives under that module's tests/ root.
- Independent QA review is mandatory for every code change; depth is light, standard, or critical.
- Security triage is mandatory; full Security review is risk-based.
- Inspect GitHub Actions for the latest PR head SHA when configured; unavailable CI is an explicit exception, never a pass.
- Failed, missing, stale, pending, cancelled, or unresolved required gates block merge.
- Correct failures and repeat every affected local, QA, Security, and CI gate after relevant commits.
- Finalize structured PR evidence before merge approval.
- After merge, confirm issue closure, update handoff, and remove the branch when safe.
- Ask permission before accessing secrets, production, customer data, private keys, platform credentials, GitHub secrets, or destructive operations.
- Validate with evidence and document decisions, API/data changes, operational knowledge, and non-obvious behavior.
```

The full mandatory lifecycle is in `.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md` and should be loaded only when executing or reviewing code delivery.

## Required planning shape

```txt
Task summary:
Feasibility and impact:
Assumptions / open questions:
Risk level:
Affected modules/surfaces:
Agents and skills:
Atomic execution order:
Issue/branch/draft-PR plan:
Behavior change:
Owning module / module test root / planned path:
TDD mode / expected RED or replacement gate:
Local validation plan:
QA level:
Security triage / review decision:
GitHub Actions expectation or exception plan:
Rollback and permission gates:
```

Ask only questions that materially affect scope, safety, architecture, data, production, or implementation.

## Agent routing

```txt
software-architect -> feasibility, architecture, DDD, Clean/Hexagonal/CQRS, trade-offs, modules, migrations
frontend-specialist -> UI, UX, responsive layout, design system, accessibility, observable UI behavior
backend-specialist -> APIs, services, validation, persistence, jobs, integrations, implementation
security-engineer -> security triage/review, auth, permissions, secrets, sensitive data, exposure
qa-engineer -> mandatory QA, tests, acceptance criteria, GitHub Actions, CI, merge recommendation
devops-engineer -> infrastructure, CI/CD, runtime, deployment, networking, DNS/TLS, observability
```

Use the smallest useful implementation team. QA remains mandatory; Security depth depends on risk.

## Sensitive access gate

Before sensitive access, ask with:

```txt
Resource:
Reason:
Access type: read / write / execute
Environment:
Risk:
Safer alternative:
Exact action if approved:
```

Without permission, use redacted logs, `.env.example`, staging, code review, placeholders, or manual commands.

## Completion report

```txt
Issue and closure state:
Branch and cleanup state:
PR and merge commit:
Agents and skills used:
What changed:
Module test ownership:
TDD / local gate evidence:
QA decision:
Security decision:
GitHub Actions or CI exception:
Corrections and revalidation:
Documentation/specs updated:
Residual risks / follow-up issues:
Next action:
```
