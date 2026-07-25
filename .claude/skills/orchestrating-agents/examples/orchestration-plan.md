# Example: Mandatory Code-Change Orchestration Plan

Use this example as a compact shape. The detailed lifecycle remains in `../references/mandatory-code-change-workflow.md`.

## User request

```txt
Add a customer dashboard with backend API, frontend screen, tests, and deploy configuration.
```

## 1-2. Classification and feasibility triage

```txt
Request summary:
Add a customer dashboard spanning backend, frontend, automated tests, and deployment configuration.

Classification:
Code and executable-behavior change.

Technical feasibility:
Proceed after confirming existing auth, customer-data ownership, frontend conventions, test commands, and deploy model.

Affected surfaces:
- dashboard/application module;
- backend API/interface;
- frontend UI;
- customer-data authorization;
- deployment/CI configuration.

Risk:
Critical QA depth because customer data, auth, API, UI, and deployment are involved.

Security:
Full Security review required for authorization and customer-data exposure.

Sensitive access:
No secrets or production access approved. Use source, examples, local/staging configuration, and test data.
```

## 3. Issue strategy

Create or update an issue containing:

```txt
Goal:
Authorized users can view dashboard data through a documented API and accessible UI.

Scope:
- backend endpoint/use case;
- frontend loading/empty/error/populated states;
- module-owned automated tests;
- deploy/CI configuration only when justified.

Out of scope:
- production deployment;
- reading production secrets/data;
- unrelated architecture rewrite.

Acceptance criteria:
- authorized user receives expected dashboard data;
- unauthorized user cannot access protected data;
- UI renders all specified states;
- tests and gates pass;
- draft PR records QA, Security, Actions, rollback, and risks.

Atomic tasks:
T1 architecture/contracts
T2 backend behavior + tests
T3 frontend behavior + tests
T4 deploy/CI configuration + validation
T5 documentation/handoff
```

## 4. Agent and skill plan

```txt
software-architect:
Define module/data boundaries, API contract, testability, and migration/deploy trade-offs.

backend-specialist:
Implement API, authorization checks, persistence translation, and backend tests.

frontend-specialist:
Implement UI states, accessibility, API integration, and frontend tests.

devops-engineer:
Implement scoped deployment/CI configuration if required.

qa-engineer:
Mandatory critical QA on the consolidated draft PR and GitHub Actions evidence.

security-engineer:
Required review of authorization, sensitive data, API exposure, logging, and deployment configuration.

Skills:
orchestrating-agents, tlc-spec-driven, testing-strategy, test-driven-development,
qa-github-actions, securing-apps, and relevant architecture skills.
```

## 5. Branch plan

```txt
Base: main
Branch: agent/<issue-number>-customer-dashboard
Direct default-branch editing: prohibited
```

## 6-7. Atomic execution and local gates

Each task records behavior, files, owning module, test root/path, TDD mode, first evidence, and gate.

Example gates:

```txt
focused backend/frontend tests
module regression tests
integration/contract tests
authorization scenarios
lint
typecheck
build
configuration validation
safe local smoke checks
```

Unavailable commands are recorded as `not available`, not passed.

## 8. Draft PR

After coherent commits and local gates:

```txt
push branch
open draft PR
link issue with Closes #N only if complete
record current local evidence and known gaps
keep draft while review/CI is incomplete
```

## 9. Mandatory QA

```txt
Depth: critical
Review target: complete draft-PR diff
Checks:
- acceptance criteria;
- module test ownership/placement;
- TDD/replacement evidence;
- authorization and failure-path tests;
- local gates and regression risk;
- docs, rollback, and merge recommendation.
```

## 10. Security review

```txt
Required: yes
Scope:
- authentication/session assumptions;
- object/user authorization;
- customer-data minimization/exposure;
- API validation/errors;
- frontend token/data handling;
- logs/secrets;
- deployment configuration.
```

Critical/high findings block merge. Medium findings require remediation or authorized acceptance.

## 11. GitHub Actions

Inspect required checks for the latest PR head SHA.

If Actions is unavailable:

```txt
CI status: unavailable
Equivalent local evidence: [commands/results]
Residual risk: [text]
Follow-up CI issue: #N
```

Do not call unavailable CI passing.

## 12. Correction loop

```txt
finding/failure/comment/conflict
-> diagnose
-> fix task
-> executor correction
-> affected local gates
-> update draft PR
-> affected QA/Security review
-> Actions on latest head SHA
```

## 13-14. PR finalization and merge approval

Update the PR with current scope, files, agents/skills, TDD, tests, QA, Security, Actions, corrections, risks, rollback, docs, and follow-ups.

Mark ready only when all applicable gates are current and no blocker remains.

## 15-17. Merge, closure, handoff, cleanup

```txt
merge through repository policy
confirm merge reached intended base
confirm issue closed or remains open correctly
record merge commit and final gates
update .specs/STATE.md/handoff
create follow-up issues
remove merged branch when safe or report blocker
```

## Final report shape

```txt
Issue and closure state:
Branch and cleanup state:
PR and merge commit:
Agents and skills used:
Delivered scope:
Tests and local gates:
QA decision:
Security decision:
GitHub Actions or CI exception:
Corrections/revalidation:
Risks/follow-ups:
Documentation/handoff:
Next action:
```
