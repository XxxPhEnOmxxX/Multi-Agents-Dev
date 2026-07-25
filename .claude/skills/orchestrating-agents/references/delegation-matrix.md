# Agent Delegation Matrix

Use this matrix to choose the smallest useful implementation and planning team while preserving mandatory review gates.

Do not spawn every agent by default.

For every code change:

- one or more executor/planning agents are selected according to scope;
- `qa-engineer` performs mandatory independent QA with light, standard, or critical depth;
- Security triage is recorded;
- `security-engineer` performs full review when risk requires it.

## Default routing

| Task area | Primary agent | Required/conditional review |
|---|---|---|
| Architecture, module boundaries, system design | software-architect | qa-engineer mandatory; security/devops when affected |
| UI, UX, responsive frontend, observable UI | frontend-specialist | qa-engineer mandatory; security when data/auth/exposure affected |
| API, services, business rules, persistence | backend-specialist | qa-engineer mandatory; security when risk surface affected; architect when structural |
| Auth, permissions, secrets, sensitive data | backend/frontend/devops executor as scoped + security-engineer | qa-engineer mandatory; Security review mandatory |
| Infrastructure, proxy, deploy, automation, runtime | devops-engineer | qa-engineer mandatory; security when exposure/secrets/production affected |
| Tests, GitHub Actions, release readiness | qa-engineer reviews; executor fixes | security according to affected risk surface |

QA is a review responsibility, not automatically the author of tests or production code.

## Risk-based escalation

```txt
Auth/permissions/session/tokens -> security-engineer required
Database migration -> backend-specialist + qa-engineer; architect if structural; security if sensitive
Production deploy -> devops-engineer + qa-engineer; security when public/sensitive/privileged
Public API/webhook/CORS/headers -> backend/frontend + security-engineer + qa-engineer
Frontend with sensitive/customer data -> frontend-specialist + security-engineer + qa-engineer
Secrets/dependencies/infrastructure credentials -> relevant executor + security-engineer + qa-engineer
Major refactor -> software-architect + executor + qa-engineer
Low-risk internal code change -> relevant executor + qa-engineer light; Security triage may conclude no full review
```

## Planning agent selection

Use `software-architect` to plan when:

- architecture changes;
- modules/services need to split;
- data ownership is unclear;
- multiple viable approaches exist;
- migration or compatibility path matters;
- testability seams or cross-module ownership are unclear.

Use `devops-engineer` to plan when:

- infrastructure, CI/CD, runtime, proxy, TLS, production, volumes, backups, or deployment are involved;
- operational safety or rollback matters.

Use `security-engineer` to plan/review when:

- auth, authorization, secrets, sensitive data, public APIs, webhooks, CORS, headers, uploads, queries, dependencies, logging, deployment, or production are involved.

For all other code changes, still record Security triage and explain why full review is not required.

Use `qa-engineer`:

- during planning when acceptance criteria, test strategy, CI, or release risk is complex;
- after the draft PR for mandatory independent code-change QA in every case;
- after corrections when affected QA evidence became stale.

## Sequential vs parallel

Use sequential delegation when:

- one agent's output defines the next step;
- agents would edit the same files;
- task is small;
- production/sensitive access requires approval;
- architecture or source of truth is unclear.

Use parallel delegation when:

- agents investigate independent areas;
- frontend/backend/infrastructure work splits cleanly;
- QA and Security can independently review the same draft PR;
- root cause has competing hypotheses.

GitHub Actions may run concurrently after the draft PR opens, but merge waits for the latest-head-SHA evidence and every applicable gate.

## Correction ownership

```txt
QA/Security/review/CI finding
-> diagnosing reviewer identifies gap
-> orchestrator creates/updates fix task
-> relevant executor implements correction
-> affected local gates rerun
-> affected QA/Security review repeated
-> GitHub Actions inspected on latest head SHA
```

Review/planning agents do not silently fix code unless explicitly reassigned through a new scoped task.

## Anti-patterns

Avoid:

- involving every implementation agent for a small change;
- treating mandatory QA as permission for QA to author all tests/code;
- skipping Security triage because the change looks small;
- running deep Security review without a risk surface or authorized scope;
- delegating implementation before feasibility, issue, plan, and linked branch exist;
- opening a merge-ready PR before local gates and draft review;
- treating unavailable CI as passing;
- reusing stale QA, Security, or CI evidence after relevant commits;
- merging with unresolved findings, review threads, conflicts, or gates;
- making architecture decisions without explicit trade-offs.
