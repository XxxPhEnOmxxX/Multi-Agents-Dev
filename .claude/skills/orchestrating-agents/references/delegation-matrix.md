# Agent and Model Delegation Matrix

Use this reference to choose the smallest useful implementation/planning team and the least expensive model class that can complete the work safely.

Do not spawn every agent or use the strongest model by habit.

For every code change:

- executor/planning agents are selected according to scope;
- `qa-engineer` performs mandatory independent QA with light, standard, or critical depth;
- Security triage is recorded;
- `security-engineer` performs full review when risk requires it.

## Model Class Routing

Use model names supported by the local environment. Map them by capability rather than hard-coding a vendor-specific name.

### Complex reasoning

Use for:

- architecture and module-boundary decisions;
- ambiguous requirements or competing approaches;
- data ownership, migrations, compatibility, and rollback planning;
- auth/security-sensitive design;
- incident root-cause analysis with competing hypotheses;
- high-impact infrastructure or production work;
- multi-workstream decomposition.

Typical agents: `software-architect`, `security-engineer`, and `devops-engineer` when operational risk exists.

### Standard implementation

Use for:

- backend/frontend behavior;
- APIs, persistence, integrations, jobs, and workflows;
- scoped refactors with established requirements;
- reproducible bug fixes;
- tests requiring project understanding.

Typical agents: relevant executor, with mandatory independent QA after the draft PR.

### Fast mechanical

Use only when the plan and expected output are already clear:

- boilerplate and repetitive templates;
- formatting or copy-only work;
- simple configuration scaffolding;
- applying an already-approved mechanical change;
- low-reasoning test scaffolding implemented by the owning executor.

Do not use a fast model for security, architecture, production, destructive, or ambiguous decisions.

## Default Agent Routing

| Task area | Primary agent | Required/conditional review |
|---|---|---|
| Architecture, module boundaries, system design | `software-architect` | QA mandatory; Security/DevOps when affected |
| UI, UX, responsive frontend, observable UI | `frontend-specialist` | QA mandatory; Security when data/auth/exposure affected |
| API, services, business rules, persistence | `backend-specialist` | QA mandatory; Security when risk surface affected; architect when structural |
| Auth, permissions, secrets, sensitive data | relevant executor + `security-engineer` | QA and full Security review mandatory |
| Infrastructure, proxy, deploy, automation, runtime | `devops-engineer` | QA mandatory; Security when exposure/secrets/production affected |
| Tests, GitHub Actions, release readiness | `qa-engineer` reviews; relevant executor fixes | Security according to affected risk surface |

QA is a review responsibility, not automatically the author of tests or production code.

## Risk-Based Escalation

```txt
Auth/permissions/session/tokens -> security-engineer required
Database migration -> backend + QA; architect if structural; security if sensitive
Production deploy -> DevOps + QA; security when public/sensitive/privileged
Public API/webhook/CORS/headers -> relevant executor + Security + QA
Frontend with sensitive/customer data -> frontend + Security + QA
Secrets/dependencies/infrastructure credentials -> relevant executor + Security + QA
Major refactor -> architect + executor + QA
Low-risk internal code change -> relevant executor + QA light; Security triage may conclude no full review
```

## Agent Count

### One implementation/planning agent

Use when the task is isolated, low risk, owned by one area, and has no architecture or sensitive-access decision. Mandatory QA still occurs independently after the draft PR.

### Two to three active agents

Use when one specialist plans and another implements, frontend/backend boundaries interact, Security or DevOps risk exists, or acceptance criteria need early QA input.

### Broad team

Use only when architecture, backend, frontend, Security, QA, and infrastructure are all materially affected and the work cannot be safely sliced into smaller issues/PRs.

## Planning Agent Selection

Use `software-architect` when architecture, modules, data ownership, multiple approaches, migrations, compatibility, testability seams, or cross-module ownership are unclear.

Use `devops-engineer` when CI/CD, infrastructure, runtime, proxy, TLS, production, volumes, backups, deployment, or rollback are involved.

Use `security-engineer` when auth, authorization, secrets, sensitive data, public APIs, webhooks, CORS, headers, uploads, queries, dependencies, logging, deployment, infrastructure, or production are involved.

For all other code changes, still record Security triage and explain why full review is not required.

Use `qa-engineer`:

- during planning when acceptance criteria, test design, CI, or release risk is complex;
- after the draft PR for mandatory independent QA;
- after corrections when affected evidence became stale.

## Sequential vs Parallel

Use sequential delegation when one output defines the next step, agents would edit the same files, the task is small, sensitive access requires approval, or architecture/source of truth is unclear.

Use parallel delegation when agents investigate independent areas, workstreams split cleanly, QA and Security independently review the same draft PR, or root cause has competing hypotheses.

GitHub Actions may run concurrently after the draft PR opens, but merge waits for current evidence from every applicable gate.

## Correction Ownership

```txt
QA/Security/review/CI finding
-> reviewer identifies the gap
-> orchestrator creates or updates a fix task
-> relevant executor implements the correction
-> affected local gates rerun
-> affected QA/Security review repeated
-> GitHub Actions inspected on latest head SHA
```

Review/planning agents do not silently fix code unless explicitly reassigned through a scoped task.

## Cost and Scope Check

Before delegating, confirm:

```txt
Can one executor/planner handle this?
Is architecture work actually required?
Is full Security review justified by a real risk surface?
Can existing CI and focused tests provide the evidence?
Can detail stay in a reference instead of an always-loaded file?
Can the request be split into a smaller issue or PR?
What condition would require escalation?
```

## Output

```txt
Task complexity:
Risk level:
Agents selected:
Model class per agent:
Why this is sufficient:
Mandatory QA depth:
Security review decision:
What would trigger escalation:
```

## Anti-Patterns

Avoid involving every implementation agent for small work, using powerful models for mechanical edits, treating mandatory QA as permission for QA to author all code, skipping Security triage, running deep Security review without a risk surface, delegating before issue/plan/branch exist, treating unavailable CI as passing, reusing stale evidence, or merging with unresolved gates.