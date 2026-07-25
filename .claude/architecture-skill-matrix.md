# Architecture Skill Matrix

Issue: #3
Related optimization: #5
Related delivery workflow: #12
Related TDD practice: #18

## Purpose

This repository keeps the number of agents stable and distributes architecture and engineering practices through skills.

Skills represent reusable engineering practices, not one-off tasks or project-specific domains. Agents keep their specialist roles and invoke extra skills only when the task requires them.

Use `.claude/agent-skill-governance.md` before changing agent count, tool permissions, skill preload policy, or template adaptation rules.

## Token Economy Rule

Each agent preloads only its primary operational skill through the `skills:` frontmatter.

Architecture, practice, and delivery workflow skills stay available on demand through the `Skill` tool instead of being preloaded into every subagent context.

This keeps subagent context smaller while preserving access to DDD, Clean Architecture, Hexagonal Architecture, CQRS, security, testing, TDD, infrastructure, code quality, and spec-driven delivery guidance when needed.

Project-specific skills can be added later for a product domain, vendor, platform, integration pattern, or team convention.

## Practice Skills

| Skill | Practice | Use When |
| --- | --- | --- |
| `ddd-modeling` | Domain-Driven Design | Discovering domain language, bounded contexts, aggregates, value objects, and invariants. |
| `clean-architecture` | Clean Architecture | Placing behavior in the correct layer and protecting dependency direction. |
| `hexagonal-architecture` | Hexagonal Architecture | Designing ports, adapters, gateways, repositories, and anti-corruption layers. |
| `cqrs` | CQRS | Separating commands from queries and designing read/write flows. |
| `code-quality` | Engineering quality | Improving maintainability, naming, cohesion, error handling, and type safety. |
| `security-by-design` | Secure engineering | Reviewing auth, authorization, secrets, logs, validation, and sensitive data boundaries. |
| `testing-strategy` | Testing strategy | Selecting test scope, test types, fixtures, doubles, and risk coverage. |
| `test-driven-development` | Test-Driven Development | Implementing observable behavior, bug fixes, contracts, and protected refactors through the appropriate TDD mode. |

## Delivery Workflow Skills

| Skill | Workflow | Use When |
| --- | --- | --- |
| `tlc-spec-driven` | Spec-driven feature delivery | Planning, designing, tasking, implementing, validating, pausing, or resuming features with traceable requirements and verification evidence. |

## Preloaded Skill by Agent

| Agent | Preloaded Skill |
| --- | --- |
| `software-architect` | `architecting-systems` |
| `backend-specialist` | `building-backend-apis` |
| `frontend-specialist` | `designing-frontend` |
| `security-engineer` | `securing-apps` |
| `qa-engineer` | `qa-github-actions` |
| `devops-engineer` | `managing-infrastructure` |

## Tool Permission Tier by Agent

| Agent | Tier | Tools |
| --- | --- | --- |
| `software-architect` | Review/planning | `Read`, `Glob`, `Grep`, `Bash`, `Skill` |
| `security-engineer` | Review/planning | `Read`, `Glob`, `Grep`, `Bash`, `Skill` |
| `qa-engineer` | Review/planning | `Read`, `Glob`, `Grep`, `Bash`, `Skill` |
| `backend-specialist` | Implementation | Read/search, shell, edit/write, skills |
| `frontend-specialist` | Implementation | Read/search, shell, edit/write, skills |
| `devops-engineer` | Implementation | Read/search, shell, edit/write, skills |

## On-Demand Practice Skills by Agent

| Agent | On-Demand Skills |
| --- | --- |
| `software-architect` | `ddd-modeling`, `clean-architecture`, `hexagonal-architecture`, `cqrs`, `security-by-design`, `testing-strategy`, `test-driven-development`, `tlc-spec-driven` |
| `backend-specialist` | `clean-architecture`, `hexagonal-architecture`, `cqrs`, `code-quality`, `testing-strategy`, `test-driven-development`, `security-by-design`, `tlc-spec-driven` |
| `frontend-specialist` | `code-quality`, `security-by-design`, `testing-strategy`, `test-driven-development`, `tlc-spec-driven` |
| `security-engineer` | `security-by-design`, `clean-architecture`, `hexagonal-architecture`, `code-quality`, `testing-strategy`, `test-driven-development`, `tlc-spec-driven` |
| `qa-engineer` | `testing-strategy`, `test-driven-development`, `cqrs`, `ddd-modeling`, `security-by-design`, `tlc-spec-driven` |
| `devops-engineer` | `security-by-design`, `code-quality`, `testing-strategy`, `test-driven-development`, `hexagonal-architecture`, `tlc-spec-driven` |

## Operating Rule

Use the smallest useful set of agents. Do not summon every agent or preload every practice/delivery skill just because a task mentions architecture or implementation.

Architecture-heavy work usually starts with `software-architect`. Implementation moves to `backend-specialist`, `frontend-specialist`, or `devops-engineer`; these executor agents perform TDD when the selected mode requires code changes. Validation and risk review use `qa-engineer` and `security-engineer` when justified, without making review agents the implementation authors by default.

Feature delivery that needs specs, task traceability, gates, UAT, or `.specs/` continuity invokes `tlc-spec-driven` on demand. Within its Execute phase, observable behavior invokes `test-driven-development`; `testing-strategy` remains responsible for selecting test scope and type.
