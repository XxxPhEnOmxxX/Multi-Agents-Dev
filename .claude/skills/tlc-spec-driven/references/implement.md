# Execute / Implement

## Goal

Implement one task at a time with surgical changes, the selected development method, module-owned automated tests, verification, and traceable commits.

## Mandatory delivery boundary

This phase operates inside steps 6 and 7 of the mandatory code-change workflow:

```txt
issue + approved plan + linked branch
-> atomic execution
-> local tests and gates
-> return to orchestrating-agents for push + draft PR, QA, Security, CI, merge, closure, and handoff
```

Read `orchestrating-agents/references/mandatory-code-change-workflow.md` when executing a code change. SDD does not replace issue, branch, draft PR, independent review, GitHub Actions, merge-gate, closure, or cleanup requirements.

Do not start Execute unless the issue, feasibility triage, impact plan, agents/skills plan, and linked branch exist.

## Before coding

Read `coding-principles.md` completely. Read `testing-strategy` when test ownership or placement is unclear. Read `test-driven-development` when the task changes observable behavior, fixes a bug, protects a refactor, or implements a contract.

Then state:

```txt
Issue:
Branch:
Assumptions:
Behavior / criterion:
Owning module:
Module test root:
Planned test path:
Cross-module scope:
Files to touch:
Success criteria:
TDD mode:
First test and expected RED:
Replacement gate and rationale:
Target gate command:
QA level planned:
Security triage / review required:
```

Do not write production code before these are explicit.

For an automated test, `Planned test path` must be inside the owning module's `tests/` root. The internal path must come from the approved feature/test plan or an existing approved module pattern.

## Sub-agent decision

If a formal `tasks.md` exists, count all tasks and pack phases into batches of about seven tasks each, without splitting phases. If that creates more than one batch, offer sub-agents before execution.

If there is no `tasks.md`, list inline atomic behavior steps first:

```txt
1. [behavior] -> owner: [module] -> test path: [module]/tests/[planned path] -> mode: [TDD mode] -> test/gate: [command] -> files: [files] -> commit: [message]
2. [behavior] -> owner: [module] -> test path: [module]/tests/[planned path] -> mode: [TDD mode] -> test/gate: [command] -> files: [files] -> commit: [message]
```

If the inline list reveals more than five steps or complex dependencies, stop and create `tasks.md`.

## Per-task cycle

For each task:

1. Pick the next unblocked task.
2. Verify dependencies and issue scope.
3. Confirm the requirement, observable behavior, layer ownership, owning module, test root, planned test path, and selected mode.
4. Block execution if an applicable automated test has no explicit owning module or its path falls outside that module's `tests/` root.
5. For cross-module tests, confirm the planned owning or composition module and the modules exercised.
6. Invoke `testing-strategy` if the narrowest useful test level, internal test path, or ownership is unclear.
7. Invoke `test-driven-development` for `required`, `regression-first`, `characterization-first`, or `contract-first`.
8. Execute the selected cycle and record its first evidence before expanding implementation.
9. Implement only the minimum production code required for the current behavior.
10. Refactor only while the relevant suite is green.
11. For `verification-first` or `exempt`, run the stated before/after or replacement gate and preserve the rationale.
12. Run the task gate and relevant regression checks.
13. Confirm test count did not shrink and no test was silently skipped.
14. Run a post-gate adequacy review.
15. Commit only the task files.
16. Update task status and requirement traceability.
17. Record evidence needed by the future draft PR and independent QA review.

## Module test placement

Automated test source files belong to the corresponding module:

```txt
[module-root]/[module]/tests/[internally planned path]
```

Do not create a generic root-level automated-test directory as a shortcut. Root-level runner configuration, setup, reports, or generated artifacts may exist when the toolchain requires them, but test source files remain module-owned.

Do not invent `unit/`, `integration/`, `contract/`, or other internal folders during execution unless they were approved in planning or already form the module's accepted pattern.

## TDD cycle summary

For observable behavior:

```txt
RED -> write the smallest behavior test inside the owning module and confirm it fails for the intended reason
GREEN -> implement the minimum code and pass the target test
REFACTOR -> improve structure while the relevant suite remains green
```

For `characterization-first`, record current approved behavior before structural changes. New behavior introduced during the refactor starts a normal RED cycle.

For `contract-first`, prove the port, adapter, mapper, repository, or protocol boundary without requiring live production systems in the normal suite.

## Test integrity constraints

Never:

- write production behavior before a valid RED when the selected mode requires RED;
- place module-owned automated test source files outside the owning module's `tests/` root;
- invent a generic root test folder to avoid resolving ownership;
- invent a module test subfolder without an approved plan or existing convention;
- weaken assertions to pass;
- delete tests to reduce failures;
- skip or mark tests pending to bypass failure;
- replace behavior assertions with implementation-detail assertions solely to make testing easier;
- rewrite the spec-defined outcome silently;
- change unrelated files while implementing a task;
- push code directly to the default branch;
- treat local success as final approval without draft PR, QA, Security triage, and CI handling.

If a test appears wrong against the approved spec or contract, stop and reconcile before changing it.

## Local gate requirement

Before returning control to the orchestrator for draft PR creation, run all applicable discovered local gates:

```txt
focused task test or replacement gate
owning-module/regression tests
integration/contract tests
architecture checks
lint
typecheck
build
migration/configuration validation
safe smoke checks
```

A missing gate is `not available`, not passed. Record equivalent evidence, residual risk, and the expected CI/follow-up action.

Known required local failures block promotion to a reviewable draft, unless the draft exists explicitly to diagnose a remote-only problem and is marked blocked.

## Post-gate adequacy review

Produce evidence for task completion:

```markdown
## Implementing T[N]: [Title]

**Issue:** [number]
**Branch:** [name]
**Dependencies:** [ok/blocked]
**Behavior / criterion:** [text]
**Owning module:** [module]
**Module test root:** `[module-root]/[module]/tests/`
**Planned test path:** `[module test root]/[internally planned path]` | N/A
**Cross-module scope:** [modules or none]
**TDD mode:** required | regression-first | characterization-first | contract-first | verification-first | exempt
**Tests:** [unit/component/integration/contract/e2e/none]
**Gate:** [target/quick/full/build]

### Pre-Implementation

- **Assumptions:** [text]
- **Files to touch:** [files]
- **Success criteria:** [criteria]
- **Expected RED or replacement gate:** [text]
- **Placement check:** [inside owning module root / N/A]

### RED / Initial Evidence

- **Test or gate:** [path/command]
- **Expected result:** [failure/current characterization/validation result]
- **Observed result:** [result]
- **Evidence valid:** yes/no

### GREEN

- **Minimum implementation:** [summary]
- **Target command:** [command]
- **Result:** [passed/failed]

### REFACTOR

- **Changes:** [summary or none]
- **Behavior changed:** no
- **Relevant suite:** [command]
- **Result:** [passed/failed]

### Final Local Verification

- **Commands:** [gate commands]
- **Results:** [passed/failed/not available]
- **Test count:** [N]
- **Skipped tests:** [none/list]
- **Residual risk:** [text]

### Coverage Evidence

| Criterion / AC / edge case | `file:line` + assertion | Spec-defined outcome | Covered? |
| --- | --- | --- | --- |
| [criterion] | `path:line` | [outcome] | yes/no/gap |

### Reverse Mapping

| Assertion | Maps to | Keep? |
| --- | --- | --- |
| `path:line` | FEAT-01 | yes |

**Status:** Complete | Blocked | Partial
```

## Commit rule

Use one atomic commit per task after the selected cycle and local verification pass.

Format:

```txt
<type>(<scope>): <imperative description>
```

Examples:

```txt
feat(auth): add login command handler
fix(bookings): prevent duplicate slot reservation
```

## Correction re-entry

When QA, Security, review comments, merge conflicts, or GitHub Actions identify a gap, the orchestrator creates or updates a fix task and re-enters this per-task cycle.

After the correction:

- rerun affected local gates;
- update the draft PR;
- repeat affected QA and Security review;
- inspect Actions for the latest head SHA;
- do not reuse stale evidence.

## Last task rule

After the last task in a feature or deliverable group:

1. Run the complete applicable local gate set.
2. Run independent SDD validation.
3. Return control to `orchestrating-agents` for push, draft PR, mandatory QA, Security triage/review, GitHub Actions, corrections, PR finalization, merge approval, merge, issue closure confirmation, handoff, and branch cleanup.

Execute is not complete when it merely produces code. It is complete only when its local evidence is ready for the remaining mandatory delivery lifecycle.
