---
name: Agent Task
description: Use this template for tasks handled by the mandatory agent orchestration workflow.
title: "[Task]: "
labels: ["agent-task"]
assignees: []
---

## 1. Goal

## 2. Context and source of truth

Repository/system, user need, defect, previous decision, relevant specs/docs:

## 3. Request classification

- [ ] Code or executable-behavior change
- [ ] Analysis/discovery only
- [ ] Documentation/comment-only with no executable impact
- [ ] Other:

Task type:

Affected modules/surfaces:

## 4. Feasibility and impact

**Technical feasibility:**

**Recommendation:** proceed / revise / split / block

| Impact area | Assessment |
| --- | --- |
| Architecture / module boundaries | |
| API / contract compatibility | |
| Data / migration | |
| Security / privacy | |
| Runtime / deployment / operations | |
| Build / CI / dependencies | |
| Backward compatibility | |

Assumptions, unknowns, and discovery needs:

## 5. Scope

## 6. Out of scope

## 7. Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2

## 8. Planning artifacts

- [ ] Inline planning is sufficient
- [ ] Project guide/templates are required
- [ ] Feature guide/templates are required

Relevant artifacts:

```txt
.specs/STATE.md:
.specs/features/[feature]/context.md:
.specs/features/[feature]/spec.md:
.specs/features/[feature]/design.md:
.specs/features/[feature]/tasks.md:
.specs/features/[feature]/validation.md:
```

## 9. Atomic execution plan

| Task | Behavior or explicit change | Owning module/surface | Depends on | Done condition |
| --- | --- | --- | --- | --- |
| T1 | | | | |

## 10. Development method

- [ ] `required` — new observable behavior
- [ ] `regression-first` — reproducible bug
- [ ] `characterization-first` — legacy/refactor without adequate protection
- [ ] `contract-first` — adapter/repository/mapper/protocol/external contract
- [ ] `verification-first` — executable/configuration change without useful RED
- [ ] `exempt` — non-executable documentation/comment/visual-only work

First test and expected RED, or replacement gate and rationale:

## 11. Test ownership and placement

For each planned automated test:

```txt
Behavior/criterion:
Owning module:
Module test root:
Planned internal path:
Test level/boundary:
Fixtures/doubles:
Cross-module scope:
Run command:
```

- [ ] No automated test applies; replacement gate and risk are documented

## 12. Agent, model, skill, and reference plan

Agents/model classes:

```txt
software-architect:
frontend-specialist:
backend-specialist:
security-engineer:
qa-engineer (mandatory independent review for code):
devops-engineer:
```

Distinct skills/practices to invoke:

```txt
orchestrating-agents:
ddd-modeling:
clean-hexagonal-architecture:
cqrs:
security-by-design:
testing-strategy:
test-driven-development:
qa-github-actions:
securing-apps:
other:
```

References/guides/templates to read:

```txt
orchestrator delegation matrix:
project/feature guide and templates:
coding-principles reference:
other:
```

Execution order:

1.
2.

## 13. Branch and draft PR plan

**Base:**

**Branch:** `agent/<issue-number>-<short-description>`

**Draft PR timing:** after coherent local gates

**Closure keyword:** `Closes #` / `Refs #`

## 14. Local tests and gates

| Gate | Command | Required? | Expected evidence |
| --- | --- | --- | --- |
| Focused test / replacement gate | | | |
| Module / regression | | | |
| Integration / contract | | | |
| Architecture/boundary | | | |
| Lint | | | |
| Typecheck | | | |
| Build | | | |
| Migration/config/smoke | | | |

Unavailable gates are `not available`, never passed.

## 15. QA plan

QA review is mandatory for code changes.

- [ ] Light
- [ ] Standard
- [ ] Critical
- [ ] Not a code change

QA verifies criteria, scope, test adequacy/placement, TDD/replacement evidence, local gates, regression risk, documentation, rollback, CI, and merge readiness.

## 16. Security triage

**Risk:** none / low / medium / high / critical

Affected surfaces:

- [ ] Auth/session/tokens
- [ ] Authorization/permissions/ownership
- [ ] Public API/webhook/CORS/headers/redirects
- [ ] Sensitive/personal/payment data
- [ ] Upload/input/query/command execution
- [ ] Secrets/logging/audit/dependencies
- [ ] Infrastructure/deployment/production
- [ ] None identified

**Preventive `security-by-design` needed:** yes / no

**Independent `securing-apps` review required:** yes / no

Reason:

## 17. Sensitive access

- [ ] None needed
- [ ] Explicit scoped approval may be needed

Resource, action, environment, risk, and safer alternative:

## 18. GitHub Actions / CI plan

- [ ] Workflows/checks configured and identified
- [ ] CI unavailable; equivalent local evidence and residual risk planned
- [ ] Follow-up CI issue required

Expected checks or exception:

## 19. Correction and revalidation

After a failure, finding, review comment, conflict, or relevant later commit:

- [ ] diagnose root cause
- [ ] create/update fix task
- [ ] relevant executor corrects
- [ ] rerun affected local gates
- [ ] repeat affected QA
- [ ] repeat affected Security review
- [ ] inspect Actions on latest head SHA
- [ ] resolve review threads/conflicts

## 20. Risks and rollback

## 21. Documentation, STATE, lessons, and handoff

Required updates:

After merge:

- [ ] confirm issue closure
- [ ] record merge commit/final gates
- [ ] create follow-up issues
- [ ] update STATE/handoff and grounded lessons
- [ ] remove branch when safe or report blocker

## Continuity notes

Add enough detail to resume without chat memory.