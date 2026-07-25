# Multi-Agents Dev Template

A reusable, domain-neutral multi-agent development template for Claude Code, Codex, and other coding-agent workflows.

The template keeps always-loaded context small by separating recurring roles, on-demand practices, planning guides, fill-in templates, and detailed references.

## Core Structure

```txt
AGENTS.md -> thin Codex-compatible entrypoint
.claude/CLAUDE.md -> compact Claude orchestration kernel
.claude/agents/ -> recurring specialist roles
.claude/skills/ -> reusable operational and engineering workflows
.claude/guides/ -> project and feature planning spines
.claude/templates/ -> fill-in planning/specification artifacts
.claude/references/ -> shared guidance without automatic skill triggers
.claude/prompts/ -> session bootstrap and continuity policy
.github/ -> issue and PR workflow templates
```

Principles:

1. One primary preloaded skill per agent.
2. Extra practices are loaded only when required.
3. One authority per responsibility.
4. Guides/templates own specification artifacts; orchestration owns delivery state.
5. QA is independent and mandatory for code changes.
6. Security triage is mandatory; full review is risk-based.
7. Every code change is traceable from request through issue closure and handoff.

## Included Agents

| Agent | Responsibility | Tier |
| --- | --- | --- |
| `software-architect` | Feasibility, architecture, boundaries, DDD, Clean/Hexagonal/CQRS, migrations, testability | Review/planning |
| `backend-specialist` | APIs, services, validation, persistence, jobs, integrations, backend behavior and tests | Implementation |
| `frontend-specialist` | UI, UX, accessibility, state, design systems, observable frontend behavior | Implementation |
| `security-engineer` | Independent defensive Security review, threat modeling, findings, validation | Review/planning |
| `qa-engineer` | Independent QA, acceptance criteria, CI, evidence, merge/release recommendation | Review/planning |
| `devops-engineer` | Infrastructure, runtime, CI/CD, networking, observability, backups, production operations | Implementation |

## Included Skills

The catalog contains **13 skills**.

### Orchestration

| Skill | Purpose |
| --- | --- |
| `orchestrating-agents` | Mandatory code lifecycle, feasibility, issue/branch/PR state, agent/model routing, review sequencing, merge gates, closure, and handoff |

### Primary Operational Skills

| Skill | Preloaded by | Purpose |
| --- | --- | --- |
| `architecting-systems` | `software-architect` | Architecture questions, options, trade-offs, modules, migrations, runtime views |
| `building-backend-apis` | `backend-specialist` | Backend APIs, services, persistence, validation, integrations, jobs |
| `designing-frontend` | `frontend-specialist` | Product UI, UX, responsive behavior, interface states, accessibility |
| `securing-apps` | `security-engineer` | Independent defensive Security review and safe authorized validation |
| `qa-github-actions` | `qa-engineer` | Independent QA, acceptance evidence, GitHub Actions, CI diagnosis, merge readiness |
| `managing-infrastructure` | `devops-engineer` | Infrastructure, runtime, deployment, networking, secrets, backups, observability |

### On-Demand Practice Skills

| Skill | Purpose |
| --- | --- |
| `ddd-modeling` | Domain language, bounded contexts, aggregates, value objects, invariants |
| `clean-hexagonal-architecture` | Layer ownership, dependency direction, ports, adapters, gateways, integration boundaries |
| `cqrs` | Command/query separation, read/write flows, idempotency |
| `security-by-design` | Preventive security decisions during architecture and implementation |
| `testing-strategy` | Test scope, type, fixtures, doubles, module ownership, placement, risk coverage |
| `test-driven-development` | RED/GREEN/REFACTOR and explicit replacement modes for applicable implementation |

General coding/refactoring principles live in `.claude/references/coding-principles.md` rather than a standalone skill.

## Responsibility Flow

```txt
orchestrating-agents -> lifecycle, routing, gate state, merge, closure
project/feature guides + templates -> specification, design, tasks, validation artifacts
testing-strategy -> what and where to test
test-driven-development -> implementation order for applicable behavior
qa-github-actions -> independent QA and CI/merge recommendation
security-by-design -> preventive design/implementation checks
securing-apps -> independent risk-based Security review
```

## Mandatory Workflow for Code Changes

```txt
1. Receive and classify request
2. Perform initial feasibility triage
3. Locate or create issue
4. Plan impact, execution, tests, agents, models, and skills
5. Create issue-linked branch
6. Execute atomic tasks
7. Run local tests and gates
8. Push and open draft PR
9. Execute mandatory QA review
10. Execute Security review according to risk
11. Run or inspect GitHub Actions
12. Correct failures and repeat affected gates
13. Finalize structured PR documentation
14. Approve merge
15. Merge
16. Confirm issue closure
17. Update handoff and remove branch
```

The complete entry/exit criteria, correction loops, gate freshness, CI exceptions, and merge rules live in:

```txt
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
```

## Planning and `.specs/`

Use:

```txt
.claude/guides/project-from-zero.md
.claude/guides/feature-planning.md
.claude/templates/project/
.claude/templates/feature/
```

Feature planning may create:

```txt
.specs/STATE.md
.specs/LESSONS.md
.specs/features/[feature]/context.md
.specs/features/[feature]/spec.md
.specs/features/[feature]/design.md
.specs/features/[feature]/tasks.md
.specs/features/[feature]/validation.md
```

Load only the guide phase and templates needed for the current scope.

## Permission Model

| Tier | Agents | Default behavior |
| --- | --- | --- |
| Review/planning | `software-architect`, `security-engineer`, `qa-engineer` | Inspect, test, review, and recommend without editing by default |
| Implementation | `backend-specialist`, `frontend-specialist`, `devops-engineer` | Apply scoped changes after issue, plan, and delegation |

Skill consolidation does not broaden permissions or add preloads.

## Adapting the Template

1. Copy `.claude/` into the target repository.
2. Copy `AGENTS.md` when Codex-compatible workflows are needed.
3. Adapt `.github/ISSUE_TEMPLATE/task.md` and `.github/PULL_REQUEST_TEMPLATE.md`.
4. Keep the six base agents unless a distinct recurring role is proven.
5. Keep entrypoints concise.
6. Add project-specific skills only after the real domain, vendor, or platform is known.
7. Update `.claude/context-audit.md` when context topology changes.
8. Use `.claude/agent-skill-governance.md` before adding agents, skills, preloads, or permissions.

See `.claude/template-usage.md` for the complete adaptation guide.

## Maintenance Checklist

```txt
[ ] Generic across multiple project types
[ ] No unnecessary always-loaded context
[ ] Exactly one primary preload per agent
[ ] No overlapping skill responsibility
[ ] No deleted/renamed skill references
[ ] No broader permissions than required
[ ] Mandatory code lifecycle preserved
[ ] QA/Security/testing responsibilities remain distinct
[ ] Project-specific detail stays in project clones
[ ] Validation, rollback, and follow-up evidence documented
```