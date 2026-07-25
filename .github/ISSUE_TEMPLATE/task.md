---
name: Agent Task
description: Use this template for any task handled by the agent orchestration workflow.
title: "[Task]: "
labels: ["agent-task"]
assignees: []
---

## 1. Goal

What should be accomplished?

## 2. Context

What repository, system, user need, previous decision, defect, or dependency matters?

## 3. Request classification

- [ ] Code or executable-behavior change
- [ ] Analysis/discovery only
- [ ] Documentation/comment-only with no executable impact
- [ ] Other:

Task type:

Affected modules or surfaces:

## 4. Feasibility and impact triage

**Technical feasibility:**

**Recommendation:** proceed / revise / split / block

| Impact area | Assessment |
| --- | --- |
| Architecture / module boundaries | |
| API / contract compatibility | |
| Data / database / migration | |
| Security / privacy | |
| Runtime / deployment / operations | |
| Build / CI / dependencies | |
| Backward compatibility | |

Main assumptions or unknowns:

## 5. Scope

What is included?

## 6. Out of scope

What must not be changed?

## 7. Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## 8. Atomic execution plan

| Task | Behavior or explicit change | Owning module/surface | Depends on | Done condition |
| --- | --- | --- | --- | --- |
| T1 | | | | |

## 9. Development method

Does this task create or change observable behavior?

- [ ] Yes
- [ ] No

Select the planned mode:

- [ ] `required` — new observable behavior
- [ ] `regression-first` — reproducible bug fix
- [ ] `characterization-first` — legacy/refactor without adequate coverage
- [ ] `contract-first` — adapter, repository, mapper, protocol, or external contract
- [ ] `verification-first` — executable/configuration change with no useful behavior-level RED
- [ ] `exempt` — documentation/comment-only or other justified non-code work

First test and expected RED, or replacement gate and rationale:

## 10. Test ownership and placement

For every planned automated test:

```txt
Owning module:
Module test root:
Planned internal path:
Test type/boundary:
Cross-module scope:
Run command:
```

- [ ] No automated test is applicable; replacement gate is documented

## 11. Agent and skill plan

Recommended agents:

- [ ] software-architect
- [ ] frontend-specialist
- [ ] backend-specialist
- [ ] security-engineer
- [ ] qa-engineer — mandatory review for code changes
- [ ] devops-engineer

Skills to invoke:

```txt
orchestrating-agents:
tlc-spec-driven:
testing-strategy:
test-driven-development:
qa-github-actions:
securing-apps:
other:
```

Execution order:

1.
2.
3.

## 12. Branch and draft PR plan

**Base branch:**

**Planned branch:** `agent/<issue-number>-<short-description>`

**PR strategy:** draft PR after coherent local gates

**Closure keyword:** `Closes #` / `Refs #`

## 13. Local tests and gates

| Gate | Command | Required? | Expected evidence |
| --- | --- | --- | --- |
| Focused test / replacement gate | | | |
| Module / regression tests | | | |
| Integration / contract | | | |
| Architecture | | | |
| Lint | | | |
| Typecheck | | | |
| Build | | | |
| Migration/config/smoke | | | |

Unavailable gates must be marked `not available`, not passed.

## 14. QA plan

QA review is mandatory for every code change.

- [ ] Light
- [ ] Standard
- [ ] Critical
- [ ] Not a code change

QA must verify:

- [ ] acceptance criteria
- [ ] test adequacy and module placement
- [ ] TDD or replacement-gate evidence
- [ ] local gates and regression risk
- [ ] scope, documentation, rollback, and merge recommendation

## 15. Security triage

Security triage is mandatory for every code change.

**Risk:** none / low / medium / high / critical

**Affected security surfaces:**

- [ ] Auth/session/tokens
- [ ] Authorization/permissions/ownership
- [ ] Public API/webhook/CORS/headers/redirects
- [ ] Sensitive or personal data
- [ ] Upload/download/input/query/command execution
- [ ] Secrets/logging/audit/dependencies
- [ ] Infrastructure/deployment/production
- [ ] None identified

**Full Security review required:** yes / no

**Reason:**

## 16. Sensitive access needs

Does this task require secrets, production, customer data, private keys, platform credentials, GitHub secrets, or destructive operations?

- [ ] No sensitive access needed
- [ ] Sensitive access may be needed and requires explicit approval

Details and safer alternative:

## 17. GitHub Actions plan

- [ ] Actions/workflows are configured and required checks are identified
- [ ] Actions are unavailable; equivalent local gates and residual risk are documented
- [ ] Follow-up issue is required to configure CI

Expected workflows/checks:

Temporary CI exception plan, if applicable:

## 18. Correction and revalidation plan

When a gate fails or a later commit affects reviewed scope:

- [ ] diagnose root cause
- [ ] create/update fix task
- [ ] rerun affected local gates
- [ ] repeat affected QA review
- [ ] repeat affected Security review
- [ ] inspect Actions for the latest PR head SHA
- [ ] resolve review threads and merge conflicts

## 19. Risks and rollback

Technical, security, data, deployment, testing, or operational risks:

Rollback or mitigation:

## 20. Documentation and handoff plan

What README, specs, ADRs, runbooks, API/data notes, or `.specs/STATE.md` updates are required?

After merge:

- [ ] confirm issue closure state
- [ ] record merge commit and final gates
- [ ] create follow-up issues
- [ ] update handoff/state
- [ ] remove branch when safe or report cleanup blocker

## Continuity notes

Add enough detail so the task can be resumed in another session without relying on chat memory.
