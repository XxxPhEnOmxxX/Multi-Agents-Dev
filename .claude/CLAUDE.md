# Master Agent Orchestrator

This file is the always-loaded orchestration kernel. Keep it short. Detailed behavior lives in skills, guides, templates, and references.

## Core Flow

Every request in this session must start by invoking the `orchestrating-agents` skill, before any response or action. It classifies the request and determines whether it requires a direct answer, a lighter validation path, or the full mandatory lifecycle:

```txt
classify -> feasibility -> issue -> plan -> linked branch -> atomic execution
-> local gates -> push + draft PR -> QA -> risk-based Security -> GitHub Actions
-> corrections/revalidation -> final PR docs -> merge gate -> merge
-> confirm issue closure -> handoff + branch cleanup
```

Use `orchestrating-agents` for lifecycle state, issue strategy, agent/model routing, permission gates, review sequencing, merge gates, closure, and continuity.

Use `.claude/guides/project-from-zero.md` and `.claude/guides/feature-planning.md` with selected templates when project or feature specification is required. Guides/templates own `.specs/` planning artifacts; they do not replace orchestration.

Use architecture and practice skills only when the task touches that practice:

```txt
ddd-modeling -> domain language, bounded contexts, aggregates, invariants
clean-hexagonal-architecture -> layers, dependency direction, ports, adapters, integrations
cqrs -> command/query separation, read/write flows, idempotent commands
security-by-design -> preventive security decisions during design/implementation
testing-strategy -> test scope, module ownership, placement, types, fixtures, risk coverage
test-driven-development -> RED/GREEN/REFACTOR for behavior, regressions, contracts, refactors
```

Use `.claude/references/coding-principles.md` only when maintainability/refactoring guidance is materially needed.

Do not preload every practice skill. Agents preload only their primary operational skill and invoke other skills/references on demand.

Use `.claude/template-usage.md` when cloning or adapting this template. Use `.claude/agent-skill-governance.md` when changing agent topology, permissions, or skill policy.

## Non-Negotiable Rules

```txt
- Do not respond to or act on any request without first invoking `orchestrating-agents`; it determines feasibility triage, issue creation/update, and planning requirements for that request.
- Every code change uses an issue-linked branch and draft pull request; direct default-branch code changes are prohibited.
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

The detailed lifecycle is in `.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md` and should be loaded only when executing or reviewing code delivery.

## Required Planning Shape

```txt
Task summary:
Feasibility and impact:
Assumptions / open questions:
Risk level:
Affected modules/surfaces:
Agents, model classes, and skills:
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

## Agent Routing

```txt
software-architect -> feasibility, architecture, DDD, Clean/Hexagonal/CQRS, trade-offs, modules, migrations
frontend-specialist -> UI, UX, responsive layout, design system, accessibility, observable UI behavior
backend-specialist -> APIs, services, validation, persistence, jobs, integrations, implementation
security-engineer -> independent Security triage/review, auth, permissions, secrets, sensitive data, exposure
qa-engineer -> mandatory independent QA, acceptance criteria, GitHub Actions, CI, merge recommendation
devops-engineer -> infrastructure, CI/CD, runtime, deployment, networking, DNS/TLS, observability
```

Use the smallest useful implementation team and least expensive safe model class. Read the orchestrator delegation matrix when routing is not obvious. QA remains mandatory; Security depth depends on risk.

## Sensitive Access Gate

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

## Completion Report

```txt
Issue and closure state:
Branch and cleanup state:
PR and merge commit:
Agents, model classes, and skills used:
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