# Project From Zero Guide

## Purpose

Use this on-demand guide when starting a software project from a raw idea. Open only the project templates required by the actual scope. Do not implement production code during project inception.

## Flow

```txt
idea
-> project brief and product vision
-> business rules
-> conceptual architecture
-> technical architecture
-> domain model
-> UI/UX flows
-> integrations and security model
-> feature roadmap
-> STATE/lessons continuity
-> feature planning
-> mandatory code workflow
```

## Relationship to Delivery

```txt
project guide + selected templates -> project decisions and artifacts
feature-planning guide + selected templates -> feature artifacts
orchestrating-agents -> issue, routing, branch, implementation, draft PR, reviews, CI, merge, closure
```

Planning guides do not replace the mandatory code lifecycle.

## Agent and Practice Routing

Use the smallest useful team and let the orchestrator choose model classes/escalation.

| Work | Usually Use |
| --- | --- |
| Product goal and scope | orchestrator; optional project-clone product role only when defined |
| Conceptual architecture and trade-offs | `software-architect` |
| Domain model/business rules | architect + `ddd-modeling` |
| Layers, dependency direction, ports/adapters | architect + `clean-hexagonal-architecture` |
| Commands/queries/read-write model | backend + `cqrs` |
| Backend/API planning | backend specialist |
| UI/UX flows | frontend specialist |
| Preventive security model | architect/relevant specialist + `security-by-design` |
| Independent Security review | security engineer when risk requires it |
| Test architecture, module ownership, and placement | architect/relevant executor + `testing-strategy`; QA independently reviews evidence |
| Runtime/deploy model | DevOps specialist |
| Feature spec/task breakdown | `feature-planning.md` + selected feature templates |

Read `.claude/references/coding-principles.md` only when a material project-wide maintainability convention needs documentation.

## Project Templates

| Template | Output | Use When |
| --- | --- | --- |
| `PROJECT-BRIEF.md` | `.specs/PROJECT-BRIEF.md` | Define problem, users, constraints, and success |
| `PRODUCT-VISION.md` | `.specs/PRODUCT-VISION.md` | Define MVP and future value |
| `BUSINESS-RULES.md` | `.specs/BUSINESS-RULES.md` | Capture rules, states, validation, permissions |
| `CONCEPTUAL-ARCHITECTURE.md` | `.specs/CONCEPTUAL-ARCHITECTURE.md` | Define modules, capabilities, ownership, external systems |
| `TECHNICAL-ARCHITECTURE.md` | `.specs/TECHNICAL-ARCHITECTURE.md` | Define stack, layers/boundaries, tests, runtime, quality gates |
| `DOMAIN-MODEL.md` | `.specs/DOMAIN-MODEL.md` | Define language, entities, values, aggregates, invariants |
| `UI-UX-FLOWS.md` | `.specs/UI-UX-FLOWS.md` | Define journeys, screens, states, permissions |
| `INTEGRATIONS.md` | `.specs/INTEGRATIONS.md` | Define ports/adapters, contracts, failures, ownership |
| `SECURITY-MODEL.md` | `.specs/SECURITY-MODEL.md` | Define auth, authorization, sensitive data, audit, threats |
| `FEATURE-ROADMAP.md` | `.specs/FEATURE-ROADMAP.md` | Prioritize foundation, MVP, integrations, future work |
| `STATE.md` | `.specs/STATE.md` | Preserve decisions and resumable handoff |

Use only needed templates. Small projects should not fill documents that add no decision value.

## Technical Architecture Gate

Before feature implementation, define:

```txt
module/capability boundaries and data ownership
layer and dependency rules
ports/adapters and external translation
public contracts and integration failure behavior
security/trust boundaries
runtime/deployment/observability/rollback model
project commands and CI expectations
module-local automated-test root
architecture decision recording
```

The module test root is normally:

```txt
[module-root]/[module]/tests/
```

Do not standardize a universal internal tree below `tests/` before real module behaviors and testing needs exist. Cross-module tests need an explicit initiating/composition owner, not a generic root directory.

## Roadmap and Feature Transition

Roadmap items should define value, dependencies, risk, and a clear candidate for feature planning. Do not treat a roadmap item as implementation-ready until `feature-planning.md` establishes the required outcomes, design, atomic tasks, tests, QA/Security/CI plan, and matching issue.

## STATE and Lessons

Use `STATE.md` for current project decisions, phase, completed/in-progress/next work, issue/PR/branch/commit references, gates, and blockers.

Record a reusable lesson only when it is grounded by real project evidence and likely to prevent repeated failure. Keep speculative advice out of global context.

## Completion Checklist

```txt
[ ] Problem, users, MVP, constraints, and success are clear
[ ] Business rules and key states are documented
[ ] Conceptual and technical architecture decisions exist
[ ] Modules, data ownership, layers, ports/adapters, and trust boundaries are clear
[ ] Module-owned tests/ roots and cross-module ownership rule are defined
[ ] Internal test subfolders were not standardized prematurely
[ ] Main UI/API/integration/runtime flows are understood
[ ] Security, QA/CI, rollback, and operational model are planned
[ ] Feature roadmap exists
[ ] STATE can guide a new session without chat memory
[ ] No production code was implemented during inception
```