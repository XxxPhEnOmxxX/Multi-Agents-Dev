# Execute / Implement

## Goal

Implement one task at a time with surgical changes, the selected development method, verification, and traceable commits.

## Before coding

Read `coding-principles.md` completely. Read `test-driven-development` when the task changes observable behavior, fixes a bug, protects a refactor, or implements a contract.

Then state:

```txt
Assumptions:
Behavior / criterion:
Files to touch:
Success criteria:
TDD mode:
First test and expected RED:
Replacement gate and rationale:
Target gate command:
```

Do not write production code before these are explicit.

## Sub-agent decision

If a formal `tasks.md` exists, count all tasks and pack phases into batches of about seven tasks each, without splitting phases. If that creates more than one batch, offer sub-agents before execution.

If there is no `tasks.md`, list inline atomic behavior steps first:

```txt
1. [behavior] -> mode: [TDD mode] -> test/gate: [command] -> files: [files] -> commit: [message]
2. [behavior] -> mode: [TDD mode] -> test/gate: [command] -> files: [files] -> commit: [message]
```

If the inline list reveals more than five steps or complex dependencies, stop and create `tasks.md`.

## Per-task cycle

For each task:

1. Pick the next unblocked task.
2. Verify dependencies.
3. Confirm the requirement, observable behavior, layer ownership, and selected mode.
4. Invoke `testing-strategy` if the narrowest useful test level is unclear.
5. Invoke `test-driven-development` for `required`, `regression-first`, `characterization-first`, or `contract-first`.
6. Execute the selected cycle and record its first evidence before expanding implementation.
7. Implement only the minimum production code required for the current behavior.
8. Refactor only while the relevant suite is green.
9. For `verification-first` or `exempt`, run the stated before/after or replacement gate and preserve the rationale.
10. Run the task gate and relevant regression checks.
11. Confirm test count did not shrink and no test was silently skipped.
12. Run a post-gate adequacy review.
13. Commit only the task files.
14. Update task status and requirement traceability.

## TDD cycle summary

For observable behavior:

```txt
RED -> write the smallest behavior test and confirm it fails for the intended reason
GREEN -> implement the minimum code and pass the target test
REFACTOR -> improve structure while the relevant suite remains green
```

For `characterization-first`, record current approved behavior before structural changes. New behavior introduced during the refactor starts a normal RED cycle.

For `contract-first`, prove the port, adapter, mapper, repository, or protocol boundary without requiring live production systems in the normal suite.

## Test integrity constraints

Never:

- write production behavior before a valid RED when the selected mode requires RED;
- weaken assertions to pass;
- delete tests to reduce failures;
- skip or mark tests pending to bypass failure;
- replace behavior assertions with implementation-detail assertions solely to make testing easier;
- rewrite the spec-defined outcome silently;
- change unrelated files while implementing a task.

If a test appears wrong against the approved spec or contract, stop and reconcile before changing it.

## Post-gate adequacy review

Produce evidence for task completion:

```markdown
## Implementing T[N]: [Title]

**Dependencies:** [ok/blocked]
**Behavior / criterion:** [text]
**TDD mode:** required | regression-first | characterization-first | contract-first | verification-first | exempt
**Tests:** [unit/component/integration/contract/e2e/none]
**Gate:** [target/quick/full/build]

### Pre-Implementation

- **Assumptions:** [text]
- **Files to touch:** [files]
- **Success criteria:** [criteria]
- **Expected RED or replacement gate:** [text]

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

### Final Verification

- **Command:** [gate command]
- **Result:** [passed/failed]
- **Test count:** [N]
- **Skipped tests:** [none/list]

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

Use one atomic commit per task after the selected cycle and verification pass.

Format:

```txt
<type>(<scope>): <imperative description>
```

Examples:

```txt
feat(auth): add login command handler
fix(bookings): prevent duplicate slot reservation
```

## Last task rule

After the last task in a feature or deliverable priority group, run independent validation. Execute is not complete until validation passes or gaps are routed into fix tasks.
