# Mandatory Code Change Workflow

## Purpose

Define the non-bypassable delivery lifecycle for every implementation or alteration of code performed through this multi-agent template.

This reference is the detailed source of truth. Keep only concise pointers in `.claude/CLAUDE.md` and `AGENTS.md`.

## Applicability

The full workflow is mandatory when a change creates, modifies, deletes, regenerates, or replaces code or executable behavior, including:

- application and library source code;
- automated test source code;
- scripts, CLIs, jobs, workers, and generators;
- database migrations and executable seed logic;
- GitHub Actions and other CI/CD workflow code;
- infrastructure-as-code and deployment automation;
- configuration that changes runtime, build, test, security, or deployment behavior;
- dependency or lockfile changes that can alter executable behavior;
- generated code committed as part of a deliverable.

Analysis-only, discussion-only, and documentation/comment-only work that does not alter code or executable behavior may use a shorter documented workflow. It still requires appropriate validation and must not be disguised as a documentation change when executable behavior is affected.

The classification step itself (`orchestrating-agents`, Classification section) is never skipped, even for requests that end up outside this Applicability list — only the full 17-step lifecycle below is conditional on the outcome of that classification.

No code-change task may bypass issue, branch, pull request, QA, security triage, validation, or merge gates because it appears small or urgent. Emergency work may use an expedited plan, but it follows the same lifecycle.

## Mandatory lifecycle

```txt
1. Receive and classify request
2. Perform initial feasibility triage
3. Locate or create issue
4. Plan impact, execution, tests, agents, and skills
5. Create branch linked to issue
6. Execute atomic tasks
7. Run local tests and gates
8. Push and open draft PR
9. Execute QA review
10. Execute Security review according to risk
11. Run or inspect GitHub Actions
12. Correct failures and repeat affected gates
13. Finalize PR documentation
14. Approve merge
15. Merge
16. Confirm issue closure
17. Update handoff and remove branch
```

Steps may overlap operationally after the draft PR exists—for example, GitHub Actions can start automatically while review is in progress—but no step may be omitted and the merge gate must use evidence from the latest PR head SHA.

---

## Step 1 — Receive and classify the request

Record:

```txt
Request summary:
Target repository:
Task type:
Code or executable behavior affected:
Affected modules or surfaces:
Initial risk level:
Production impact:
Sensitive access possibility:
```

Classify the request as:

- ready for feasibility triage;
- needs discovery;
- needs material clarification;
- blocked by safety, authorization, repository access, or missing source of truth;
- not a code change.

Do not begin implementation during classification.

## Step 2 — Perform initial feasibility triage

Inspect the smallest useful repository context and determine:

```txt
Technical feasibility:
Likely impact:
Architecture impact:
API/contract impact:
Data or migration impact:
Security impact:
Operational/deployment impact:
Compatibility impact:
Main risks:
Recommendation: proceed / revise / split / block
```

This is an initial triage, not permission to code. Material unknowns must become issue questions, discovery tasks, or explicit assumptions.

## Step 3 — Locate or create the issue

Search the remote repository for an issue that clearly represents the requested work.

- Reuse an issue only when goal, scope, and acceptance criteria materially match.
- Update the existing issue when new impact or constraints are discovered.
- Otherwise create a new issue before implementation.
- Complex work may use a parent issue plus child issues or a task checklist.

The issue must include feasibility, impact, scope, out of scope, acceptance criteria, method, agents, skills, tests, local gates, QA level, security triage, CI plan, rollback, risks, and continuity notes.

## Step 4 — Plan impact, execution, tests, agents, and skills

Before creating production changes, define:

```txt
Issue:
Goal and acceptance criteria:
Affected modules/surfaces:
Files or areas likely affected:
Atomic task sequence:
Dependencies:
Agents required:
Skills required:
Development method / TDD mode:
Test ownership and planned paths:
Local gates:
QA level: light / standard / critical
Security triage: none / low / medium / high / critical
Security review required: yes / no + reason
GitHub Actions expected:
Rollback or mitigation:
Permission gates:
Expected PR outcome:
```

Use the smallest useful agent team. QA review is mandatory for every code change. Security triage is mandatory for every code change; a full Security review is required when the risk surface justifies it.

## Step 5 — Create a branch linked to the issue

Create the branch only after the issue and execution plan exist.

Preferred pattern:

```txt
agent/<issue-number>-<short-description>
```

Before editing, confirm:

- the default/base branch is correct and current;
- the branch is linked to the issue in planning and later in the PR;
- the working tree or remote change set contains no unrelated work;
- the task is small enough for one reviewable branch, or has been split.

Direct code changes on the default branch are prohibited by this workflow.

## Step 6 — Execute in atomic tasks

Implement one approved task at a time.

Each atomic task must have:

```txt
Behavior or explicit change:
Owning module/surface:
Files:
Development method:
First test or replacement gate:
Target command:
Done condition:
Commit intent:
```

Observable behavior uses the selected TDD mode. Verification-first changes use an explicit replacement gate. Tests and the behavior they validate stay in the same atomic task.

Do not mix unrelated tasks, speculative refactors, or unapproved scope into the branch.

## Step 7 — Run local tests and gates

Before opening the draft PR, run the applicable local gates discovered from repository configuration and CI, such as:

- focused task test;
- owning-module tests;
- relevant integration or contract tests;
- architecture checks;
- lint;
- typecheck;
- build;
- migration or configuration validation;
- safe smoke checks.

Record command, result, evidence, skipped/unavailable gates, and remaining risk.

A missing command is not a pass. Mark it `not available`, explain why, and define an equivalent or follow-up action.

Do not push a branch presented as reviewable while known required local gates are failing, unless the draft PR is explicitly opened to diagnose a remote-only failure and is clearly marked blocked.

## Step 8 — Push and open a draft PR

Push the linked branch and open a **draft pull request** before final QA, Security, and CI decisions.

The draft PR must:

- link the issue;
- use `Closes #N` only when the PR fully completes the issue;
- use `Refs #N` for partial delivery;
- summarize scope, method, files, tests, local gates, risks, and rollback;
- remain draft while required gates or reviews are incomplete;
- provide the consolidated diff for independent review.

Opening the draft PR may automatically start GitHub Actions. That does not make later QA or Security review optional.

## Step 9 — Execute mandatory QA review

Every code change requires an independent QA review using `qa-github-actions` or the project's approved QA workflow.

Select depth:

- **Light:** low-risk internal or narrowly scoped code change.
- **Standard:** feature, bug fix, API/UI behavior, data flow, integration, or normal refactor.
- **Critical:** auth, authorization, sensitive data, migration, deployment, infrastructure, public API, or other high-impact change.

QA must review the complete branch/PR diff and verify:

- acceptance criteria;
- test adequacy and placement;
- TDD or replacement-gate evidence;
- local gates;
- regression risk;
- scope discipline;
- documentation and rollback;
- merge recommendation.

Allowed decisions:

```txt
pass
pass with non-blocking notes
blocked
needs investigation
```

QA evidence becomes stale when later commits affect reviewed behavior, tests, gates, or risk. Re-run the affected QA review before merge.

## Step 10 — Execute Security review according to risk

Security triage is mandatory for every code change and records:

```txt
Security impact:
Risk level:
Affected security surfaces:
Full Security review required: yes/no
Reason:
```

Invoke `security-engineer` / `securing-apps` when the change touches, among other things:

- authentication, sessions, tokens, or credentials;
- authorization, ownership, roles, or permissions;
- public APIs, webhooks, callbacks, CORS, headers, or redirects;
- sensitive or personal data;
- uploads, downloads, templates, database queries, or command execution;
- secrets, logging, audit, dependencies, infrastructure, containers, deployment, or production access.

Blocking policy:

- critical and high findings block merge;
- medium findings require remediation or explicit documented risk acceptance by an authorized owner;
- low and informational findings may become follow-up issues when the reviewer marks them non-blocking.

Security evidence becomes stale when corrective or later commits touch the reviewed security surface.

## Step 11 — Run or inspect GitHub Actions

For the latest PR head SHA:

- inspect required checks and workflow runs;
- verify test, lint, typecheck, build, security, and deployment-validation jobs that apply;
- diagnose failures using the first meaningful error;
- distinguish code, test, workflow, dependency, environment, and infrastructure failures;
- never report unavailable or absent Actions as passing.

When GitHub Actions is configured, required checks must pass before merge.

When GitHub Actions is not configured or cannot run, record a temporary CI exception containing:

```txt
CI status: unavailable
Reason:
Equivalent local commands and evidence:
Residual risk:
Follow-up issue for CI:
Authorized acceptance, when required:
```

For an operational project, missing CI should create or link a follow-up issue. The exception is not the same as a passing check.

## Step 12 — Correct failures and repeat affected gates

Any failure or blocking finding creates a correction loop:

```txt
failure/finding
-> diagnose root cause
-> create or update fix task
-> implement correction
-> run affected local gates
-> update draft PR
-> repeat affected QA/Security review
-> inspect Actions for latest head SHA
```

Correction triggers include:

- local test, lint, typecheck, build, or architecture failure;
- QA gap;
- Security finding;
- review comment or requested change;
- merge conflict;
- failed or cancelled CI;
- stale evidence after new commits;
- scope or documentation mismatch.

Do not treat a rerun without diagnosis as a correction. Do not close review threads until the requested change or justified resolution is present in the PR.

## Step 13 — Finalize structured PR documentation

After corrections and before merge approval, update the PR with evidence from the latest head SHA:

```txt
Linked issue:
Summary and rationale:
Scope / out of scope:
Files and modules changed:
Agents and skills used:
Development method / TDD evidence:
Module test ownership:
Local tests and gates:
QA result:
Security triage and review result:
GitHub Actions status or explicit CI exception:
Corrections and revalidation:
Risks and rollback:
Documentation updated:
Follow-up work:
```

Do not leave placeholder sections or outdated evidence in a merge-ready PR.

## Step 14 — Approve merge

A PR may be marked ready and approved for merge only when all applicable conditions are true:

```txt
[ ] Issue is linked and scope matches
[ ] Acceptance criteria are satisfied
[ ] Branch targets the correct base and has no unresolved conflict
[ ] Atomic implementation is complete
[ ] Required local gates pass
[ ] QA is pass or accepted pass-with-non-blocking-notes
[ ] Security triage is recorded
[ ] Required Security review passes or accepted risks are documented
[ ] Required GitHub Actions pass for the latest head SHA
[ ] Any CI exception is explicit and authorized
[ ] No blocking review thread or finding remains
[ ] PR documentation is complete and current
[ ] Rollback/mitigation is documented
[ ] Follow-up issues exist for deferred work
```

A failed, missing, stale, pending, cancelled, or unresolved required gate blocks merge.

## Step 15 — Merge

Use the repository-approved merge method only after the merge gate passes.

Confirm:

- the expected PR head SHA has not changed since final validation;
- branch protection and required checks are satisfied;
- the merge will close the intended issue only when the PR fully delivers it;
- merge commit/title/message remain traceable.

Do not bypass protections or force merge to hide an unresolved gate.

## Step 16 — Confirm issue closure

After merge:

- confirm the PR is merged into the intended base branch;
- confirm an issue referenced with `Closes #N` closed automatically;
- keep parent or partial-delivery issues open when the PR used `Refs #N`;
- update or close issues manually only when the final state is accurate;
- create follow-up issues for deferred, accepted, or newly discovered work.

Issue closure is a verification step, not an assumption.

## Step 17 — Update handoff and remove branch

Record final continuity:

```txt
Issue:
Merged PR:
Merge commit:
Delivered scope:
Agents and skills:
Tests and local gates:
QA decision:
Security decision:
GitHub Actions / CI exception:
Documentation and specs updated:
Residual risks:
Follow-up issues:
Next recommended action:
```

Update `.specs/STATE.md` or the project's handoff record when it exists.

After confirming the merge and preserving necessary continuity:

- remove the remote feature branch when repository policy allows;
- remove local/worktree branches when safe;
- never delete an unmerged branch that contains unique work;
- report when branch cleanup could not be completed.

---

## Gate freshness rule

Every review and check must correspond to the current PR head SHA and current scope.

A later commit invalidates only the evidence it can affect, but the orchestrator must explicitly determine and repeat the affected gates. When uncertain, repeat QA and the relevant CI/security checks.

## Responsibility boundaries

```txt
orchestrating-agents
-> owns the 17-step lifecycle, issue/branch/PR state, gate sequencing, and completion

guides/feature-planning.md, guides/project-from-zero.md
-> own upfront spec, design, and task breakdown for planning-scale work; they do not replace this lifecycle

testing-strategy
-> owns test scope, type, module ownership, and placement

test-driven-development
-> owns implementation order and RED/GREEN/REFACTOR evidence

qa-github-actions
-> owns independent QA decision, CI inspection, and merge recommendation

securing-apps / security-engineer
-> owns risk-based defensive Security review and findings

executor agents
-> own scoped tests, implementation, corrections, and local gate execution
```

No role may self-approve its own implementation as the only QA evidence when independent review is required.

## Completion status

Use one of:

```txt
Complete — merged, issue state confirmed, handoff updated, branch cleaned or cleanup status reported
Blocked — required gate cannot pass or required authorization/context is missing
Partial — PR or issue intentionally remains open with explicit next tasks
Not planned — request was rejected or closed without implementation and reason is documented
```
