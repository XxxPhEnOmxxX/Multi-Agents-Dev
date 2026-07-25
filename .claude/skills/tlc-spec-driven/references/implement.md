# Execute / Implement

## Goal

Implement one task at a time with surgical changes, the selected development method, module-owned automated tests, verification, and traceable commits.

## Before coding

Read `coding-principles.md` completely. Read `testing-strategy` when test ownership or placement is unclear. Read `test-driven-development` when the task changes observable behavior, fixes a bug, protects a refactor, or implements a contract.

Then state:

```txt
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
2. Verify dependencies.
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
- change unrelated files while implementing a task.

If a test appears wrong against the approved spec or contract, stop and reconcile before changing it.

## Post-gate adequacy review

Produce evidence for task completion:

```markdown
## Implementing T[N]: [Title]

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
