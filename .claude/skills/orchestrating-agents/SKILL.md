---
name: orchestrating-agents
description: Mandatory first step for every request in this session, before any response or action — classifies scope and routes to a direct answer, a lighter validation path, or the full issue-first code delivery lifecycle (feasibility and impact planning, safe permission gates, atomic execution, draft pull requests, QA, risk-based Security review, GitHub Actions, correction loops, merge gates, issue closure, and handoff). Use for every request received in the session, not only development tasks.
---

# Orchestrating Agents

Use this skill as the mandatory first step for every request received in the session — before responding, answering, or taking any action — to classify the request and decide whether it needs a direct answer, a lighter validation path, or the full delivery lifecycle below.

The orchestrator owns lifecycle state and must preserve context in GitHub issues, classify the development method, require permission before sensitive access, choose the smallest useful team, and block merge until current evidence satisfies every applicable gate.

## Classification

Every request in the session — including questions, research, and read-only investigation — starts here. Classify into exactly one path before responding or acting:

```txt
(a) Direct answer -> no code or executable behavior affected; answer or explain directly. No issue/branch/PR required.
(b) Lighter validation path -> analysis-only, discussion-only, or documentation/comment-only work with no executable-behavior change (see the Applicability section of `references/mandatory-code-change-workflow.md`). Use appropriate validation; issue/branch/PR remain optional.
(c) Full mandatory lifecycle -> the request creates, modifies, deletes, regenerates, or replaces code or executable behavior. Follow the complete 17-step lifecycle below with no exceptions for size or urgency.
```

Classification itself is never skipped, even when the outcome is (a) or (b).

## Core rule

Do not respond to or act on any request without first classifying it (see Classification above).

Every implementation or alteration of code must additionally follow the complete mandatory lifecycle in `references/mandatory-code-change-workflow.md`.

```txt
1. receive/classify
2. feasibility triage
3. locate/create issue
4. plan impact/execution/tests/agents/skills
5. linked branch
6. atomic execution
7. local tests/gates
8. push + draft PR
9. mandatory QA
10. risk-based Security review
11. GitHub Actions
12. corrections + repeated gates
13. final PR documentation
14. merge approval
15. merge
16. confirm issue closure
17. handoff + branch cleanup
```

The workflow applies to application code, tests, scripts, migrations, CI/CD workflow code, infrastructure-as-code, generators, dependency changes, and configuration that changes executable behavior. Small or urgent code changes do not bypass it.

## Task intake and feasibility

For every request, identify:

```txt
Request summary:
Target repository/project:
Task type:
Code or executable behavior affected:
Affected modules/surfaces:
Initial feasibility:
Impact areas:
Risk level:
Sensitive access needed:
Production impact:
Issue strategy:
Open questions:
```

Ask only questions that materially affect scope, safety, architecture, data, production, or the observable outcome. Do not code during intake or feasibility triage.

## Mandatory GitHub issue rule

Every code-change task must be represented by a GitHub issue before implementation.

Use an existing issue only if it clearly matches the requested goal and scope. Otherwise create one.

The issue must contain:

```txt
Goal and context:
Feasibility and impact:
Scope / out of scope:
Acceptance criteria:
Affected modules/surfaces:
Atomic task plan:
Agents and skills:
Development method / TDD mode:
First test or replacement gate:
Module test ownership and paths:
Local validation plan:
QA level:
Security triage and review decision:
GitHub Actions plan or expected exception:
Sensitive access needs:
Risks and rollback:
Continuity notes:
```

For complex work, use a parent issue with child issues or an explicit task breakdown.

## Planning before delegation

Before creating the branch or writing code, produce:

```txt
Issue:
What will be done and why:
Affected modules/surfaces:
Atomic execution order:
Agents needed:
Skills needed:
Files/areas likely affected:
Observable behavior:
TDD mode and expected RED or replacement gate:
Test ownership and planned paths:
Local gates:
QA level:
Security triage / full review required:
GitHub Actions expectation:
Risks and rollback:
Permission gates:
Expected draft PR outcome:
```

Use `software-architect` when architecture, modules, data ownership, migrations, testability seams, or major trade-offs are involved.

Use `devops-engineer` when CI/CD, infrastructure, runtime, deployment, DNS/TLS, observability, backups, or production operations are involved.

Security triage is always required. Use `security-engineer` before or after implementation as appropriate when the task touches auth, authorization, secrets, sensitive data, public APIs, webhooks, uploads, database queries, dependencies, logging, deployment, infrastructure, or production access.

QA review is mandatory for every code change. Select light, standard, or critical depth according to risk.

## Development method routing

Classify before an executor writes production code:

```txt
new observable behavior -> test-driven-development: required
bug fix -> regression-first
legacy refactor without coverage -> characterization-first
adapter or external contract -> contract-first
declarative/configuration change with executable impact -> verification-first
documentation/comment-only with no executable impact -> exempt with replacement gate
```

Use `testing-strategy` when test scope, level, ownership, or placement is unclear. Use `test-driven-development` for implementation order after scope is known.

Executor agents own failing tests, implementation, corrections, and local gates. `qa-engineer` independently reviews evidence and merge readiness.

## Branch and atomic execution rules

Create the branch only after the issue and plan exist. Prefer:

```txt
agent/<issue-number>-<short-description>
```

Direct code changes on the default branch are prohibited.

Implement one approved atomic task at a time. Keep tests and the behavior they validate in the same task. Do not mix unrelated changes or speculative refactors.

Before opening a draft PR, run applicable local tests, lint, typecheck, build, architecture, migration, configuration, and safe smoke gates. Missing gates are `not available`, not passed.

## Draft PR, review, and CI rules

Push and open a draft PR after the branch has a coherent change set and local evidence.

The draft PR is the review surface. It must link the issue and remain draft while required QA, Security, CI, corrections, or documentation are incomplete.

Every code-change PR requires:

- independent QA review;
- recorded Security triage and full review when risk requires it;
- inspection of GitHub Actions for the latest head SHA when configured;
- explicit CI exception, equivalent local evidence, residual risk, and a follow-up issue when Actions are unavailable;
- correction and revalidation loops for failed or stale gates.

A later commit can invalidate previous evidence. Repeat every gate affected by the new diff and use only evidence applicable to the latest PR head SHA.

## Merge gate

Merge is prohibited while any applicable gate is failed, missing, stale, pending, cancelled, unresolved, or based on an older relevant diff.

Before approval, confirm:

```txt
[ ] linked issue and matching scope
[ ] acceptance criteria satisfied
[ ] correct base branch and no unresolved conflict
[ ] required local gates pass
[ ] QA pass or accepted non-blocking notes
[ ] Security triage recorded
[ ] required Security review passes or risk acceptance is documented
[ ] required GitHub Actions pass on latest head SHA
[ ] explicit authorized CI exception when Actions are unavailable
[ ] no blocking review threads/findings
[ ] current structured PR documentation
[ ] rollback and follow-up issues documented
```

Critical and high Security findings block merge. Medium findings require remediation or explicit authorized risk acceptance. Low/informational findings may be deferred only when marked non-blocking and tracked.

Do not bypass branch protection or force merge to hide an unresolved gate.

## Issue closure, handoff, and cleanup

Use `Closes #N` only when the PR fully delivers the issue. Use `Refs #N` for partial work.

After merge:

1. Confirm the PR reached the intended base branch.
2. Confirm the issue actually closed or remains open appropriately.
3. Create follow-up issues for deferred or accepted work.
4. Update `.specs/STATE.md` or the project handoff record when present.
5. Record merge commit, QA, Security, CI, risks, and next action.
6. Remove the merged feature branch when safe, or report why cleanup could not be completed.

Issue closure and branch cleanup are verified completion steps, not assumptions.

## Sensitive access permission gate

Before reading, modifying, exposing, or using sensitive resources, ask for explicit permission.

Sensitive resources include:

```txt
.env files
private keys
API tokens and passwords
production credentials and databases
customer/personal/payment data
production logs that may contain secrets
SSH and certificate private keys
automation platform and cloud credentials
GitHub/deploy secrets
destructive production operations
```

The request must specify resource, reason, exact access, read/write/execute level, environment, risk, safer alternative, and exact action if approved.

If permission is absent, use safer alternatives such as sanitized data, placeholders, staging, code review, or documented manual commands.

## Responsibility map

```txt
software-architect -> feasibility, architecture, modules, trade-offs, testability, migrations
frontend-specialist -> UI/UX, state, accessibility, observable frontend behavior
backend-specialist -> APIs, services, domain/application behavior, persistence, integrations
security-engineer -> security triage/review, auth, permissions, secrets, exposure, findings
qa-engineer -> mandatory independent QA, acceptance criteria, CI, merge recommendation
 devops-engineer -> infrastructure, CI/CD, runtime, deployment, networking, observability
```

Use the smallest useful team. QA remains mandatory, but review depth is proportional to risk. Do not involve every agent by default.

## Completion report

A code-change task is complete only when the orchestrator can report:

```txt
Issue and closure state:
Branch and cleanup state:
PR and merge commit:
Agents used:
Skills used:
Delivered scope:
Development method / TDD evidence:
Module test ownership:
Local tests and gates:
QA decision:
Security decision:
GitHub Actions or CI exception:
Corrections and revalidation:
Documentation/specs updated:
Residual risks and follow-up issues:
Next action:
```

## References

- Mandatory lifecycle: `references/mandatory-code-change-workflow.md`
- Delegation matrix: `references/delegation-matrix.md`
- Sensitive access policy: `references/sensitive-access-policy.md`
- Orchestration plan example: `examples/orchestration-plan.md`
