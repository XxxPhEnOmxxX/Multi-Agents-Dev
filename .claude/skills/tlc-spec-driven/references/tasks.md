# Tasks

## Goal

Break an approved spec/design into granular, sequential, independently verifiable behavior slices or explicit non-behavioral changes.

Skip this phase when the feature has three or fewer obvious implementation steps. In that case, Execute must still list inline atomic steps, TDD modes, module test ownership, planned test paths, and gates before writing code.

## Task rule

A task should usually deliver one independently observable behavior or contract, such as:

- one domain rule or state transition;
- one use-case outcome or failure path;
- one API or UI behavior;
- one adapter or repository contract;
- one regression fix;
- one migration behavior;
- one cohesive verification-first configuration change.

A component, function, endpoint, migration, adapter, or file may be the implementation location, but it is not a sufficient task boundary by itself when multiple behaviors can be sliced independently.

Avoid vague tasks like `implement auth`, `create dashboard`, or `write tests`. Split them until each task has a clear behavior, development method, owning module, test location, done condition, and gate.

## Process

1. Read `spec.md` and `design.md`.
2. Discover project test/build/lint commands from project files or CI.
3. Generate a Test Coverage Matrix.
4. Generate Gate Check Commands.
5. Map each acceptance criterion and edge case to a behavior slice.
6. Identify the owning module and module test root for every automated test.
7. Define the internal test path only from the module's approved pattern or the current test-planning needs.
8. For cross-module behavior, record the owning or composition module and all modules exercised.
9. Classify each task as `required`, `regression-first`, `characterization-first`, `contract-first`, `verification-first`, or `exempt`.
10. Define the first test and expected RED, or the replacement gate and rationale.
11. Define dependencies.
12. Group tasks into ordered phases.
13. Validate granularity, dependencies, module test ownership, test placement, and TDD applicability before approval.

## Mandatory test placement

Automated test source files must live under the owning module's test root, normally:

```txt
src/modules/[module]/tests/
```

The task plan must not invent a universal internal tree below `tests/`. It records the exact internal path justified for this module and feature.

Do not use a generic root-level automated-test directory for tests with unresolved or cross-module ownership.

## Test Coverage Matrix

Every task that creates or changes observable behavior must include its tests and implementation in the same task. Do not create separate `write tests later` tasks.

```markdown
## Test Coverage Matrix

| Behavior / code layer | Owning module | Module test root | Planned internal path | Required test type | Coverage expectation | TDD mode | Run command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Domain / business logic | [module] | `[module-root]/[module]/tests/` | [planned path] | unit | ACs, invariants, transitions, and edge cases | required/regression-first | [command] |
| Application / handler | [module] | `[module-root]/[module]/tests/` | [planned path] | unit/integration | outcomes, failures, authorization, side effects | required/regression-first | [command] |
| API / UI behavior | [module] | `[module-root]/[module]/tests/` | [planned path] | integration/component/e2e | user-visible contract and error states | required | [command] |
| Repository / adapter | [module] | `[module-root]/[module]/tests/` | [planned path] | integration/contract/unit | translation, key paths, failures, compatibility | contract-first | [command] |
| Legacy refactor | [module] | `[module-root]/[module]/tests/` | [planned path] | characterization/unit/integration | approved behavior remains stable | characterization-first | [command] |
| Config / schema / entity without behavior | [owner or N/A] | [test root or N/A] | [path or N/A] | none/build | explicit validation gate | verification-first/exempt | [command] |
```

## Gate Check Commands

```markdown
## Gate Check Commands

| Gate Level | When to Use | Command |
| --- | --- | --- |
| Target | RED/GREEN cycle for one behavior | [focused test command] |
| Quick | unit or component task | [target + neighboring tests] |
| Full | integration/e2e or phase end | [unit + integration/e2e] |
| Build | phase end or verification-first task | [build + lint + typecheck + relevant tests] |
```

Do not invent commands. Discover them from the repository or ask the user when the command materially blocks safe implementation.

## Output: `.specs/features/[feature]/tasks.md`

```markdown
# [Feature] Tasks

**Spec:** `.specs/features/[feature]/spec.md`
**Design:** `.specs/features/[feature]/design.md`
**Status:** Draft | Approved | In Progress | Done

## Test Coverage Matrix

[Generated from project conventions, module test ownership, design testability seams, and spec.]

## Gate Check Commands

[Generated from project commands.]

## Execution Plan

### Phase 1: Foundation

T1 -> T2 -> T3

### Phase 2: Core Behavior

T4 -> T5 -> T6

## Task Breakdown

### T1: [Behavior-oriented title]

**Behavior:** [observable outcome or explicit non-behavioral change]
**What:** [exact deliverable]
**Where:** `path/to/production/file`
**Owning module:** [module]
**Module test root:** `[module-root]/[module]/tests/`
**Planned test path:** `[module test root]/[internally planned path]` | N/A
**Cross-module scope:** [modules exercised or none]
**Depends on:** None | T[N]
**Reuses:** [existing code/pattern]
**Requirement:** FEAT-01
**TDD mode:** required | regression-first | characterization-first | contract-first | verification-first | exempt
**First test / expected RED:** [test and why it should fail] | N/A
**Replacement gate / rationale:** [only for verification-first or exempt]

**Tools:**

- MCP: [tool or NONE]
- Skill: `test-driven-development` | [other skill] | NONE

**Done when:**

- [ ] [binary behavior criterion]
- [ ] Automated test files are inside the owning module's `tests/` root
- [ ] Planned internal test path matches the approved design or existing module pattern
- [ ] Valid RED/characterization/contract evidence or documented replacement gate
- [ ] GREEN and relevant regression gate pass
- [ ] Test count has no silent deletion or skip
- [ ] Requirement traceability updated

**Tests:** unit | component | integration | contract | e2e | none
**Gate:** target | quick | full | build
**Commit:** `feat(scope): description`
```

## Pre-approval validation

Before showing tasks as ready, produce these checks:

### Task Granularity Check

| Task | Observable behavior or explicit non-behavioral change | Status |
| --- | --- | --- |
| T1 | one behavior slice | ok |

### Diagram-Definition Cross-Check

| Task | Depends on | Diagram shows | Status |
| --- | --- | --- | --- |
| T2 | T1 | T1 -> T2 | match |

### Module Test Ownership Validation

| Task | Owning module | Module test root | Planned test path inside root? | Cross-module owner resolved? | Status |
| --- | --- | --- | --- | --- | --- |
| T1 | [module] | `[module-root]/[module]/tests/` | yes | yes/N/A | ok |

### TDD Applicability Validation

| Task | Change type | Selected mode | First evidence / replacement gate | Status |
| --- | --- | --- | --- | --- |
| T1 | observable behavior | required | focused failing test | ok |

Any failing row means the task plan must be fixed before execution.
