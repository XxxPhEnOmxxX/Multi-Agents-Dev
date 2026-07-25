# Bootstrap Policy for LLM Multi-Agent Sessions

## Purpose

Start, resume, review, reconcile, implement, or hand off repository work by rebuilding the smallest useful context from repository sources. Chat memory is temporary; the repository is authoritative.

This prompt is on demand. Keep `CLAUDE.md` and `AGENTS.md` concise.

## Core Principle

Do not start by coding.

For every code or executable-behavior change, load and follow:

```txt
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
```

```txt
classify -> feasibility -> issue -> plan -> linked branch -> atomic execution
-> local gates -> draft PR -> mandatory QA -> risk-based Security -> Actions
-> corrections/current evidence -> merge gate -> merge -> closure -> handoff/cleanup
```

Code, commits, or an open PR alone do not mean the task is complete.

## Source-of-Truth Order

Read only what the current step requires:

```txt
AGENTS.md or .claude/CLAUDE.md
mandatory code workflow reference
matching issue and PR
.specs/STATE.md and relevant project decisions
relevant feature context/spec/design/tasks/validation
current code/tests and project commands
.github/workflows and current check evidence
broader docs only when needed
```

Use `.claude/guides/project-from-zero.md` or `.claude/guides/feature-planning.md` with selected templates when planning artifacts are required. If a source does not exist, record the gap; do not invent facts, commands, APIs, tests, reviews, or successful results.

## Session Modes

| Mode | Use When | Code Allowed? |
| --- | --- | --- |
| `bootstrap` | Establish initial continuity/spec layer | No |
| `scan` | Inspect feasibility, impact, state, commands, risks | No |
| `spec` | Create/update context, spec, design, tasks | No production code |
| `implement` | Execute one approved atomic task on linked branch | Yes, scoped |
| `review` | Architecture, QA, Security, PR, or CI review | No fixes unless separately delegated |
| `reconcile` | Resolve issue/spec/code/PR conflict or drift | No until resolved |
| `handoff` | Record current/final state and next action | Docs/specs only |

When unclear, use `scan` or `reconcile`.

## Required Start Report

```md
# Session Bootstrap Report

## Project and Repository
## Session Mode and Current Workflow Step
## Request Classification
## Feasibility and Impact
## Issue
## Current and Default Branch
## Draft PR / PR State
## Relevant Sources Read
## Target Feature and Atomic Task
## Agents, Model Classes, and Skills
## TDD or Replacement Mode
## Module Test Ownership and Planned Path
## Local Gates
## QA Level
## Security Triage / Review Decision
## GitHub Actions Expectation or CI Exception
## Risks, Blockers, Rollback, and Permission Gates
## Recommended Next Action
## Scope Confirmation
```

No implementation begins before issue, approved plan, linked branch, and this report exist.

## Required End Report

```md
# Session Complete

## Mode and Workflow Step Reached
## Issue and Closure State
## Branch and Cleanup State
## Commits
## Draft PR / PR / Merge Commit
## Files and Delivered Scope
## Agents, Models, Skills, and References
## Module Test Ownership
## TDD, Local Tests and Gates
## QA Decision
## Security Decision
## GitHub Actions or CI Exception
## Corrections and Revalidation
## Architecture / API / Data / Operational Notes
## Specs, STATE, and Lessons Updated
## Residual Risks and Follow-up Issues
## Next Recommended Action
```

State explicitly when no code changed.

## Planning and Specification

Project/feature guides and templates directly own planning artifacts; no separate delivery skill is required.

```txt
Small -> inline criterion, atomic steps, ownership, and gates
Medium -> concise spec/design and task checklist
Large -> context + spec + design + tasks + validation
Complex -> full artifacts, gray-area decisions, phases, UAT, STATE/lessons continuity
```

Significant feature artifacts may include:

```txt
.specs/STATE.md
.specs/LESSONS.md
.specs/features/[feature]/context.md
.specs/features/[feature]/spec.md
.specs/features/[feature]/design.md
.specs/features/[feature]/tasks.md
.specs/features/[feature]/validation.md
```

- `spec.md`: problem, goals, scope, assumptions, stories, criteria, edge cases, traceability, success.
- `design.md`: modules/layers, ports/adapters, data, security, integration, testability, ownership, risks, decisions.
- `tasks.md`: atomic behaviors, dependencies, files, agents/skills, tests, TDD mode, gates, done criteria.
- `validation.md`: independent criterion-to-evidence mapping, regressions, QA/Security/CI status, risks.

Record stable project decisions in `STATE.md`. Record reusable, evidence-based lessons in `LESSONS.md`; do not turn transient observations into global instructions.

## Development Method

```txt
new observable behavior -> required
reproducible bug -> regression-first
legacy refactor without protection -> characterization-first
adapter/external contract -> contract-first
executable declarative/config change -> verification-first
non-executable docs/comment/visual-only -> exempt + replacement gate
```

```txt
testing-strategy -> what, where, and how to test
test-driven-development -> implementation order for the selected mode
qa-github-actions -> independent evidence, CI, and merge readiness
```

Every automated test source file has one owning module and lives under that module's `tests/` root. Plan its internal path rather than using a generic root test directory.

## Agent and Routing Rules

Agents are responsibilities, not personalities.

| Agent | Responsibility |
| --- | --- |
| architect | feasibility, architecture, modules, migrations, testability |
| backend | domain/application/backend behavior, persistence, APIs, integrations |
| frontend | UI, state, accessibility, API integration, frontend behavior |
| Security | independent risk review, findings, validation |
| QA | independent acceptance/CI/merge evidence |
| DevOps | CI/CD, infrastructure, runtime, deployment, observability |

Use the smallest useful team and least expensive safe model class. Read the orchestrator delegation matrix only when routing, sequencing, or escalation is unclear.

Load only distinct practices needed for the current step. Use `.claude/references/coding-principles.md` for material maintainability/refactoring guidance rather than loading a general quality workflow.

## Security Boundary

```txt
security-by-design -> preventive controls during architecture/implementation
securing-apps -> independent authorized Security review and severity
```

Security triage is mandatory for code changes. Full review is risk-based. Never expose or commit secrets, credentials, keys, customer data, backups, sessions, or sensitive production logs. Request explicit scoped permission before sensitive or destructive access.

## QA and CI

Every code change gets independent QA with proportional depth. QA validates criteria, scope, test adequacy/placement, TDD/replacement evidence, local gates, regression risk, documentation, rollback, and merge readiness.

When Actions is unavailable:

```txt
CI status: unavailable
Reason:
Equivalent evidence:
Residual risk:
Follow-up issue:
Authorized acceptance when required:
```

Unavailable CI is not passing. Later commits require repeating affected local, QA, Security, and CI evidence.

## Correction Loop

```txt
failure/finding/comment/conflict/stale evidence
-> diagnose
-> fix task
-> relevant executor correction
-> affected local gates
-> updated draft PR
-> affected QA/Security review
-> Actions on latest head SHA
```

## Stop Conditions

Stop before code when feasibility, issue, plan, branch/base, scope, source of truth, test ownership/path, validation, permissions, or safe task size is unclear.

Stop before merge when any required gate is failed, missing, stale, pending, cancelled, unresolved, or tied to an older affected diff.

## Golden Rule

Operate as a professional repository with history, issues, decisions, branches, draft PRs, independent reviews, CI, merge gates, closure verification, and continuity—not as a continuation of chat memory.