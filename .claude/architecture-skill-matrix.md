# Architecture and Skill Matrix

Issue: #3  
Related optimizations: #5, #24  
Related workflow: #21  
Related TDD practice: #18

## Purpose

Keep the agent count stable, preload exactly one primary operational skill per agent, and expose a small set of non-overlapping practices on demand.

Skills represent reusable responsibilities. Shared advice that does not need an automatic trigger belongs in references.

## Catalog Summary

```txt
13 skills total
1 orchestration skill
6 primary operational skills
6 on-demand practice skills
```

## Orchestration

| Skill | Responsibility |
| --- | --- |
| `orchestrating-agents` | Feasibility, issue/branch/PR lifecycle, agent and model routing, permission gates, QA/Security/CI sequencing, merge, closure, and handoff |

## Primary Skill by Agent

| Agent | Preloaded Skill |
| --- | --- |
| `software-architect` | `architecting-systems` |
| `backend-specialist` | `building-backend-apis` |
| `frontend-specialist` | `designing-frontend` |
| `security-engineer` | `securing-apps` |
| `qa-engineer` | `qa-github-actions` |
| `devops-engineer` | `managing-infrastructure` |

## On-Demand Practice Skills

| Skill | Use When |
| --- | --- |
| `ddd-modeling` | Domain language, bounded contexts, aggregates, value objects, invariants, domain events |
| `clean-hexagonal-architecture` | Layer ownership, dependency direction, ports, adapters, gateways, external translation, testability boundaries |
| `cqrs` | Commands, queries, read/write models, idempotency, retryable operations |
| `security-by-design` | Preventing security defects during architecture or implementation; not final independent review |
| `testing-strategy` | Choosing test scope, level, fixtures, doubles, module ownership, placement, and risk coverage |
| `test-driven-development` | Driving applicable implementation through RED/GREEN/REFACTOR or an explicit replacement mode |

## Non-Skill Shared References

| Reference | Use When |
| --- | --- |
| `.claude/references/coding-principles.md` | Maintainability or refactoring guidance is materially needed and local project standards are insufficient |
| `.claude/skills/orchestrating-agents/references/delegation-matrix.md` | Agent count, model class, sequencing, or escalation is unclear |
| `.claude/skills/testing-strategy/references/module-test-ownership.md` | Planning test location, cross-module ownership, or legacy migration |

## Responsibility Boundaries

```txt
orchestrating-agents -> delivery lifecycle and routing
project/feature guides + templates -> planning and .specs artifacts
architecting-systems -> architecture options and trade-offs
clean-hexagonal-architecture -> structural layer and boundary decisions
testing-strategy -> what/where to test
test-driven-development -> when tests and production code are written
qa-github-actions -> independent QA, CI, and merge recommendation
security-by-design -> preventive security guidance
securing-apps -> independent defensive Security review
```

## On-Demand Skills by Agent

| Agent | On-Demand Skills |
| --- | --- |
| `software-architect` | `ddd-modeling`, `clean-hexagonal-architecture`, `cqrs`, `security-by-design`, `testing-strategy`, `test-driven-development` |
| `backend-specialist` | `clean-hexagonal-architecture`, `cqrs`, `testing-strategy`, `test-driven-development`, `security-by-design` |
| `frontend-specialist` | `security-by-design`, `testing-strategy`, `test-driven-development` |
| `security-engineer` | `security-by-design`, `clean-hexagonal-architecture`, `testing-strategy`, `test-driven-development` |
| `qa-engineer` | `testing-strategy`, `test-driven-development`, `cqrs`, `ddd-modeling`, `security-by-design` |
| `devops-engineer` | `security-by-design`, `testing-strategy`, `test-driven-development`, `clean-hexagonal-architecture` |

## Tool Permission Tiers

| Agent | Tier | Tools |
| --- | --- | --- |
| `software-architect` | Review/planning | `Read`, `Glob`, `Grep`, `Bash`, `Skill` |
| `security-engineer` | Review/planning | `Read`, `Glob`, `Grep`, `Bash`, `Skill` |
| `qa-engineer` | Review/planning | `Read`, `Glob`, `Grep`, `Bash`, `Skill` |
| `backend-specialist` | Implementation | Read/search, shell, edit/write, skills |
| `frontend-specialist` | Implementation | Read/search, shell, edit/write, skills |
| `devops-engineer` | Implementation | Read/search, shell, edit/write, skills |

## Operating Rule

Use the smallest useful team and least expensive model class that can work safely. QA remains mandatory for code changes, but QA is not the default implementation author. Security triage is mandatory; full Security review depends on risk. Load guides, templates, skills, and references only when their distinct responsibility is needed.