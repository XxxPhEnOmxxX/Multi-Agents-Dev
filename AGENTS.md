# AGENTS.md

## Purpose

This file is a thin Codex-compatible adapter for this multi-agent development template.

Claude Code uses `.claude/CLAUDE.md` as its orchestration kernel. Codex-compatible agents should use this file as the repository entrypoint, then read only the files required for the current task.

Do not duplicate the full `.claude/` system here.

---

## Mandatory Code Workflow

Every implementation or alteration of code follows:

```txt
classify -> feasibility -> issue -> plan -> issue-linked branch -> atomic execution
-> local tests/gates -> push + draft PR -> mandatory QA -> risk-based Security
-> GitHub Actions -> corrections/revalidation -> final PR docs -> merge gate
-> merge -> confirm issue closure -> handoff + branch cleanup
```

Detailed rules live in:

```txt
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
```

Rules:

- Do not implement before feasibility triage, issue creation/update, and planning.
- Do not alter code directly on the default branch.
- Use one issue-linked branch and draft PR per task or tightly related task group.
- Let `orchestrating-agents` choose the smallest safe team and model class.
- Execute scoped atomic tasks and classify the development method before coding.
- Use `test-driven-development` for applicable RED/GREEN/REFACTOR work and record the selected mode.
- Every automated test source file has an owning module and lives under that module's `tests/` root; define its internal path during planning.
- Run applicable local tests, lint, typecheck, build, architecture, and configuration gates before final review.
- Independent QA review is mandatory for every code change; use light, standard, or critical depth.
- Record Security triage for every code change and invoke full Security review when risk requires it.
- Inspect GitHub Actions for the latest PR head SHA when configured. Missing CI is an explicit exception with equivalent local evidence and a follow-up issue, not a pass.
- Correct failures and repeat every gate affected by later commits.
- Do not merge with failed, missing, stale, pending, cancelled, or unresolved required gates.
- Finalize structured PR evidence before merge approval.
- After merge, confirm issue closure, update handoff, and remove the branch when safe.
- Do not access secrets, production data, private keys, customer data, or real credentials without explicit approval.
- Do not run destructive commands without explicit approval.

---

## Read Order

Read the smallest useful set of files.

```txt
.claude/CLAUDE.md -> Claude orchestration and skill routing when needed
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md -> code delivery/review
.claude/prompts/bootstrap.md -> starting, resuming, reconciling, or handing off
README.md -> human-level repository overview
```

When `.specs/` exists and project state matters, read only the relevant state and feature artifacts:

```txt
.specs/STATE.md
.specs/PROJECT-SCAN.md
.specs/FEATURE-ROADMAP.md
.specs/features/[feature]/context.md
.specs/features/[feature]/spec.md
.specs/features/[feature]/design.md
.specs/features/[feature]/tasks.md
.specs/features/[feature]/validation.md
```

For project inception or feature planning, use the matching guide spine and selected templates:

```txt
.claude/guides/project-from-zero.md
.claude/guides/feature-planning.md
.claude/templates/project/[needed-template].md
.claude/templates/feature/[needed-template].md
```

Do not load entire guide, template, agent, skill, or reference directories by default.

---

## Context Economy

```txt
small non-code task -> relevant file + replacement gate
code change -> mandatory workflow reference + issue/spec/task + touched files
feature planning -> feature guide + selected templates
observable behavior -> testing-strategy as needed + test-driven-development
architecture boundary -> clean-hexagonal-architecture only when needed
maintainability/refactor -> .claude/references/coding-principles.md when needed
QA/CI -> qa-github-actions
security-sensitive design -> security-by-design during implementation
independent Security review -> securing-apps
new project -> project-from-zero guide + selected project templates
```

Avoid broad repository scans unless the task requires them.

---

## Multi-Agent Responsibility Map

| Role | Use For |
| --- | --- |
| `software-architect` | feasibility, architecture, boundaries, DDD, Clean/Hexagonal/CQRS, migrations, testability |
| `backend-specialist` | backend APIs, services, domain/application code, persistence, integrations, TDD implementation |
| `frontend-specialist` | UI, UX flows, frontend state, accessibility, API integration, behavioral UI tests |
| `security-engineer` | independent Security triage/review, auth, permissions, secrets, privacy, threat modeling, findings |
| `qa-engineer` | mandatory independent QA, acceptance criteria, CI, validation evidence, merge recommendation |
| `devops-engineer` | CI/CD, runtime, infrastructure, deploy, observability, backups, automation gates |

Use the smallest useful implementation team and least expensive safe model class. QA review remains mandatory. Security review depth is risk-based.

---

## Completion Report

End each code-change task with:

```md
# Session Complete

## Issue and Closure State
## Branch and Cleanup State
## PR and Merge Commit
## Files Changed
## Delivered Scope
## Agents, Models and Skills
## Module Test Ownership
## TDD, Local Tests and Gates
## QA Decision
## Security Decision
## GitHub Actions or CI Exception
## Corrections and Revalidation
## Documentation and Handoff
## Risks and Follow-up Issues
## Next Action
```