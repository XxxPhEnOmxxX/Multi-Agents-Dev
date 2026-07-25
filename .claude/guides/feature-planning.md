# Feature Planning Guide

## Purpose

Plan one feature before implementation using only the artifacts justified by its scope.

This guide is on demand. Do not implement production code while using it and do not import it into `CLAUDE.md`.

## Relationship to Delivery

```txt
feature guide + selected templates -> context, spec, design, tasks, validation plan
orchestrating-agents -> issue, agent/model routing, branch, execution, draft PR, reviews, CI, merge, closure
specialist/practice skills -> distinct architecture, implementation, testing, Security, or QA concerns
```

The guide owns planning artifacts directly; no intermediate feature-delivery skill is required.

## Auto-Size the Planning

| Scope | Required Planning |
| --- | --- |
| Small | Inline criterion, assumptions, atomic steps, ownership, test/gate plan |
| Medium | Concise spec and design plus task checklist |
| Large | `context.md` as needed, full `spec.md`, `design.md`, `tasks.md`, and planned `validation.md` |
| Complex | Full artifacts, explicit gray-area decisions, approach comparison, phases, UAT, STATE/lessons continuity |

Specification is always required, but it may be inline for genuinely small work. Design/tasks become separate files only when they improve clarity, testability, or continuity.

## Flow

```txt
feature idea
-> inspect nearby code/docs
-> clarify gray areas and assumptions
-> define spec and expected outcomes
-> design modules/boundaries/data/security/testability
-> define atomic tasks, test ownership, modes, and gates
-> create/update implementation issue
-> hand control to mandatory code workflow
-> independent validation recorded after implementation
-> STATE/lessons handoff when useful
```

## Planning Questions

Ask only concrete questions that materially affect:

- feature boundary and user/system outcome;
- business rules, state transitions, and failure behavior;
- inputs, permissions, ownership, concurrency, retries, and data lifecycle;
- API/UI/integration contracts;
- architecture, modules, data ownership, migration, or rollback;
- testability, module test ownership, and validation;
- security, deployment, or operational impact.

Capture undecided gray areas as explicit assumptions. Record out-of-scope ideas separately rather than expanding the feature.

## Templates

| Template | Output | Use When |
| --- | --- | --- |
| `.claude/templates/feature/context.md` | `.specs/features/[feature]/context.md` | Ambiguity, legacy behavior, external context, or deferred decisions matter |
| `.claude/templates/feature/spec.md` | `.specs/features/[feature]/spec.md` | Define problem, scope, stories, criteria, edge cases, traceability, success |
| `.claude/templates/feature/design.md` | `.specs/features/[feature]/design.md` | Define modules/layers, ports/adapters, data, security, testability, risks, decisions |
| `.claude/templates/feature/tasks.md` | `.specs/features/[feature]/tasks.md` | More than a few steps, dependencies, multiple modules/agents, or continuity is needed |
| `.claude/templates/feature/validation.md` | `.specs/features/[feature]/validation.md` | Independent criterion-to-evidence mapping, UAT, QA/Security/CI, and risks must persist |

Use only the templates needed for the current feature.

## Agent and Practice Routing

Use the smallest useful team. The orchestrator delegation matrix selects model classes and escalation.

| Concern | Usually Use |
| --- | --- |
| Domain language/invariants | architect + `ddd-modeling` |
| Layers, dependencies, ports/adapters | architect or backend + `clean-hexagonal-architecture` |
| Commands/queries/idempotency | backend + `cqrs` |
| API/backend plan | backend specialist |
| UI/UX flow | frontend specialist |
| Preventive auth/permissions/data controls | relevant planner/executor + `security-by-design` |
| Test design/ownership/placement | relevant executor/planner + `testing-strategy` |
| Observable implementation mode | executor + `test-driven-development` |
| Independent Security review | security engineer / `securing-apps` when risk requires |
| Independent QA/CI | QA engineer / `qa-github-actions` |
| Deploy/runtime impact | DevOps specialist |

Read `.claude/references/coding-principles.md` only when material maintainability/refactoring guidance is needed.

## Specification Gate

Before design/tasks, confirm:

```txt
problem and users/actors
measurable goals
explicit out of scope
assumptions and open questions
prioritized behavior/user stories
WHEN/THEN/SHALL acceptance criteria
edge and failure cases
requirement IDs or equivalent traceability for larger work
spec-defined expected outcomes
```

For medium/large/complex features, sweep applicable validation, failure, idempotency, authorization, concurrency, data lifecycle, observability, external dependency, and state-transition dimensions. Mark non-applicable dimensions with a reason rather than inventing requirements.

## Design Gate

Confirm:

```txt
owning modules and data ownership
layer and port/adapter boundaries
existing code/patterns to reuse
API/UI/integration contracts
migrations and compatibility
security/trust boundaries
error and state behavior
testability seams
one owning module and test root for each automated test
internal test paths planned per module
cross-module test owner/composition module
QA/Security/CI and rollback plan
important trade-offs and decisions
```

Use `clean-hexagonal-architecture` only when structural placement/boundaries are material.

## Task Gate

Each task delivers one observable behavior/contract or one cohesive non-behavioral change. Avoid vague tasks such as “implement auth”, “create dashboard”, or “write tests”.

Record:

```txt
title and behavior
requirement/criterion
owning module and planned test path
cross-module scope
dependencies and files/areas
agent and practices
development/TDD mode
first failing test or replacement gate
focused and regression commands
done criteria and commit intent
```

Tests and the behavior they protect stay in the same atomic task.

## Implementation Issue

Create/update the remote issue before code. Include feature references, feasibility/impact, scope, acceptance criteria, atomic plan, agents/model classes/skills, tests, module ownership, QA, Security, CI, risks, rollback, and continuity.

## Implementation Session Prompt

```md
Implement only [feature] [task] under the mandatory code workflow.

Read:
- entrypoint and workflow reference
- matching issue
- relevant STATE/decisions
- feature spec/design/tasks
- touched code/tests and project commands

Do not expand scope, access secrets, edit the default branch, or skip issue/branch/draft-PR/QA/Security/CI/merge gates.
Update task/STATE evidence and handoff when applicable.
```

## Validation and Lessons

After implementation, independent QA maps criteria to current evidence and records gaps in `validation.md` when needed. Security and CI evidence remain separate applicable gates.

Record a lesson only when it is grounded, reusable, and likely to prevent a repeated failure. Keep feature-local observations in the feature artifacts; promote stable project conventions to `STATE.md` or `LESSONS.md`.

## Checklist Before Implementation

```txt
[ ] Problem, goals, scope, assumptions, and outcomes are clear
[ ] Business/state/error behavior is defined
[ ] Architecture/data/API/UI/integration impact is understood
[ ] Permissions and security impact are classified
[ ] Tasks are atomic and dependencies explicit
[ ] Automated test ownership and internal paths are planned
[ ] TDD/replacement modes and gates are known
[ ] QA, Security, CI, rollback, and handoff are planned
[ ] Issue can guide another session without chat memory
```

If a material item is unclear, reconcile it before implementation.