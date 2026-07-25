# Bootstrap Policy for LLM Multi-Agent Sessions

## Purpose

Define the standard policy for starting, resuming, reviewing, reconciling, implementing, or handing off work in a multi-agent development repository.

The repository is the source of truth. Chat memory is temporary.

This prompt is on demand. Keep `.claude/CLAUDE.md` and `AGENTS.md` concise.

---

## Core Principle

Do not start by coding.

Every session first rebuilds the smallest useful repository context, identifies the exact work unit and workflow state, verifies branch/issue/PR status, and only then acts.

For every implementation or alteration of code, load and follow:

```txt
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
```

Compact lifecycle:

```txt
classify -> feasibility -> issue -> plan -> linked branch -> atomic execution
-> local gates -> push + draft PR -> mandatory QA -> risk-based Security
-> GitHub Actions -> corrections/revalidation -> final PR docs -> merge gate
-> merge -> confirm issue closure -> handoff + branch cleanup
```

No code-change session is complete merely because code, commits, or a PR exist.

---

## Source of Truth Order

Read only what the session needs, in this order when present:

```txt
AGENTS.md
.claude/CLAUDE.md
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
README.md
.specs/STATE.md
.specs/PROJECT-SCAN.md
.specs/FEATURE-ROADMAP.md
.specs/NEXT-SESSIONS.md
.specs/PROMPT-NEXT-IMPLEMENTATION.md
.github/ISSUE_TEMPLATE/task.md
.github/PULL_REQUEST_TEMPLATE.md
.github/workflows/
package/project manifests
.env.example
docs/adr/
```

For a specific feature, read only the needed files:

```txt
.specs/features/[feature]/context.md
.specs/features/[feature]/spec.md
.specs/features/[feature]/design.md
.specs/features/[feature]/tasks.md
.specs/features/[feature]/validation.md
```

If a file does not exist, record the gap. Do not invent project facts, commands, APIs, tests, reviews, or successful results.

---

## Session Modes

Declare one mode before acting:

| Mode | Use When | Code Changes Allowed? |
| --- | --- | --- |
| `bootstrap` | Establishing first continuity/spec layer | No |
| `scan` | Understanding repository, feasibility, impact, commands, and risks | No |
| `spec` | Creating or updating approved specs/design/tasks | No production code |
| `implement` | Executing one approved atomic task on an issue-linked branch | Yes, scoped |
| `review` | QA, Security, architecture, PR, or CI review | No fixes unless separately delegated |
| `reconcile` | Aligning issue/spec/code/PR after conflicts or drift | No until source of truth is resolved |
| `handoff` | Recording current/final state, closure, and next steps | Docs/specs only |

When unclear, use `scan` or `reconcile` first.

---

## Required Start Report

Before implementation, produce:

```md
# Session Bootstrap Report

## Project and Repository
## Session Mode
## Request Classification
## Feasibility and Impact
## Issue
## Current Branch and Default Branch
## Git/Remote Status Summary
## Draft PR / PR State
## Current Workflow Step
## Relevant Specs and Files Read
## Target Feature and Atomic Task
## Agents and Skills Needed
## TDD or Replacement Mode
## Module Test Ownership and Planned Path
## Local Gates
## QA Level
## Security Triage / Review Decision
## GitHub Actions Expectation or CI Exception
## Risks, Blockers, and Permission Gates
## Recommended Next Action
## Scope Confirmation
```

No implementation happens before this report, the issue, approved plan, and issue-linked branch exist.

---

## Required End Report

Every session ends with:

```md
# Session Complete

## Mode and Workflow Step Reached
## Issue and Closure State
## Branch and Cleanup State
## Commit(s)
## Draft PR / PR / Merge Commit
## Files Changed
## Delivered Scope
## What Did Not Change
## Agents and Skills Used
## Module Test Ownership
## TDD, Local Tests and Gates
## QA Decision
## Security Decision
## GitHub Actions or CI Exception
## Corrections and Revalidation
## Architecture / API / Data / Operational Notes
## Specs and STATE Updated
## Residual Risks and Follow-up Issues
## Next Recommended Action
```

When no code changed, state it explicitly.

---

## Mandatory Code-Change Rules

For code or executable-behavior changes:

1. Classify the request and affected surfaces.
2. Perform feasibility and impact triage.
3. Locate or create a matching GitHub issue.
4. Plan scope, atomic tasks, agents, skills, tests, gates, QA, Security, CI, and rollback.
5. Create an issue-linked branch; never edit code directly on the default branch.
6. Execute approved atomic tasks only.
7. Run applicable local tests and gates.
8. Push and open a draft PR before final review decisions.
9. Run independent QA for every code change.
10. Record Security triage and run full Security review when risk requires it.
11. Inspect GitHub Actions for the latest PR head SHA when configured.
12. Diagnose failures, correct them, and repeat all affected gates.
13. Finalize structured PR documentation using current evidence.
14. Approve merge only when every applicable gate is current and passing/accepted.
15. Merge through repository policy; never bypass protection to hide a failure.
16. Confirm the intended issue closure state after merge.
17. Update handoff and remove the merged branch when safe.

Small or urgent code changes do not bypass these steps. Review depth and planning size may be proportional to risk.

A failed, missing, stale, pending, cancelled, unavailable-without-exception, or unresolved required gate blocks merge.

Later commits require explicit determination and repetition of affected local, QA, Security, and CI gates.

---

## Issue, Branch, and PR Rules

Every code change has:

```txt
matching remote issue
approved feasibility/impact and execution plan
issue-linked branch
atomic commits/tasks
draft PR with consolidated diff
current QA/Security/CI evidence
merge gate
post-merge closure and cleanup verification
```

Use `Closes #N` only for complete delivery. Use `Refs #N` for partial work.

Keep PRs small and reviewable. Do not mix unrelated changes, unreviewed sensitive files, or spec bootstrap with functional implementation.

---

## Development Method Rules

Classify before coding:

```txt
new observable behavior -> required
reproducible bug -> regression-first
legacy refactor without protection -> characterization-first
adapter/external contract -> contract-first
executable declarative/config change -> verification-first
documentation/comment-only with no executable impact -> exempt + replacement gate
```

Use:

```txt
testing-strategy -> scope, type, module ownership, placement, fixtures, doubles
test-driven-development -> RED/GREEN/REFACTOR implementation order
tlc-spec-driven -> spec, design, atomic tasks, execution detail, feature validation
```

Every automated test source file has one owning module and lives under that module's `tests/` root. Plan its internal path; do not use a generic root tests folder to avoid ownership.

---

## Agent and Skill Rules

Agents are responsibilities, not personalities.

| Agent | Responsibility |
| --- | --- |
| `software-architect` | feasibility, architecture, modules, dependency rules, migrations, testability |
| `backend-specialist` | domain/application/backend implementation, persistence, APIs, integrations |
| `frontend-specialist` | UI, state, accessibility, API integration, frontend behavior |
| `security-engineer` | Security triage/review, auth, permissions, secrets, exposure, findings |
| `qa-engineer` | mandatory QA, acceptance criteria, tests, CI, merge recommendation |
| `devops-engineer` | CI/CD, infrastructure, runtime, deployment, observability |

Use the smallest useful implementation team. QA review is mandatory for code changes. Full Security review is risk-based.

Load only the skills needed for the current step. Do not preload all skills or create a new agent for a one-off process detail.

---

## Context Rules

Load context in this priority:

1. current workflow step and issue;
2. relevant spec/design/tasks;
3. touched code and tests;
4. architecture decisions and module conventions;
5. PR diff/review/CI evidence;
6. broader docs only when needed.

Do not broadly scan or load entire skill/agent/reference directories without reason.

---

## Specification Rules

Significant features should have:

```txt
.specs/features/[feature]/context.md      when ambiguity/external context exists
.specs/features/[feature]/spec.md
.specs/features/[feature]/design.md
.specs/features/[feature]/tasks.md
.specs/features/[feature]/validation.md   when evidence must persist
```

`spec.md` defines problem, goals, out of scope, assumptions, questions, stories, acceptance criteria, edge cases, traceability, and success.

`design.md` defines architecture, modules/layers, ports/adapters, data, security, integration, testability, test ownership, QA/Security/CI plan, risks, and decisions.

`tasks.md` defines atomic behavior slices, dependencies, files, agents/skills, tests, module paths, TDD mode, gates, done criteria, and commit intent.

---

## Architecture Rules

When no stronger local rule exists, prefer:

- modular architecture and explicit boundaries;
- domain isolated from frameworks;
- application layer for use cases;
- infrastructure behind adapters and external systems behind ports;
- interface layer without business rules;
- module-owned automated tests;
- documented architecture decisions;
- modular monolith before unjustified distribution.

Do not add microservices, queues, caches, object storage, workers, or distributed infrastructure without approved need.

---

## QA and GitHub Actions Rules

Every code change gets independent QA with light, standard, or critical depth.

QA validates acceptance criteria, test adequacy/placement, TDD or replacement evidence, local gates, regression risk, scope, documentation, rollback, and merge recommendation.

When GitHub Actions exists, inspect required checks for the latest PR head SHA.

When Actions is unavailable, record:

```txt
CI status: unavailable
Reason:
Equivalent local commands/evidence:
Residual risk:
Follow-up CI issue:
Authorized acceptance when required:
```

Unavailable CI is never a pass.

---

## Security Rules

Security triage is mandatory for every code change.

Run full defensive review when changes touch auth, authorization, tokens, public APIs, webhooks, CORS, headers, redirects, sensitive data, uploads, input/query/command execution, secrets, logs, dependencies, infrastructure, deployment, or production.

Never expose, copy, commit, or summarize secrets, credentials, keys, customer data, backups, session dumps, or sensitive production logs.

Before sensitive access, stop and request explicit scoped permission with a safer alternative.

Critical/high Security findings block merge. Medium findings require remediation or authorized risk acceptance. Low/informational findings may be tracked when explicitly non-blocking.

---

## Validation and Correction Rules

Discover commands from project manifests, README, specs, Makefile/justfile, and `.github/workflows/`.

Typical gates include focused/module/integration tests, architecture checks, lint, typecheck, build, migration/config validation, and safe smoke checks.

Do not invent command results. Mark missing gates `not available`.

For failures, record command/check, first meaningful error, classification, likely cause, correction, and retest plan.

Correction loop:

```txt
failure/finding/comment/conflict/stale evidence
-> diagnose
-> fix task
-> correction
-> affected local gates
-> updated draft PR
-> affected QA/Security review
-> Actions on latest head SHA
```

---

## Handoff and Cleanup Rules

Update `.specs/STATE.md` when present.

Final continuity includes issue, PR, merge commit, delivered scope, decisions, gates, QA, Security, CI, risks, follow-ups, and next action.

After merge, confirm issue closure and remove the branch when safe. Never delete an unmerged branch with unique work. Report cleanup blockers.

---

## Stop Conditions

Stop before changing code when:

- feasibility or target task is unclear;
- no matching issue or approved plan exists;
- branch/base or repository state is unclear;
- unrelated changes would be mixed;
- spec conflicts with code or contract;
- test ownership/path or required validation cannot be identified;
- sensitive access or production effect lacks permission;
- work is larger than one safe reviewable unit.

Stop before merge when any required gate is failed, missing, stale, pending, cancelled, unresolved, or tied to an older affected diff.

Produce a discovery, reconciliation, fix-task, or blocked report instead of bypassing the gate.

---

## Golden Rule

Work as if assuming a professional repository with history, issues, specs, decisions, branches, draft PRs, independent reviews, CI, merge gates, closure verification, and continuity—not as if merely continuing a chat.
