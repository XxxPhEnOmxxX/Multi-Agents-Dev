# Tasks

## Goal

Break an approved spec/design into granular, sequential, independently verifiable behavior slices or explicit non-behavioral changes.

Skip this phase when the feature has three or fewer obvious implementation steps. In that case, Execute must still list inline atomic steps, TDD modes, and gates before writing code.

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

Avoid vague tasks like `implement auth`, `create dashboard`, or `write tests`. Split them until each task has a clear behavior, development method, done condition, and gate.

## Process

1. Read `spec.md` and `design.md`.
2. Discover project test/build/lint commands from project files or CI.
3. Generate a Test Coverage Matrix.
4. Generate Gate Check Commands.
5. Map each acceptance criterion and edge case to a behavior slice.
6. Classify each task as `required`, `regression-first`, `characterization-first`, `contract-first`, `verification-first`, or `exempt`.
7. Define the first test and expected RED, or the replacement gate and rationale.
8. Define dependencies.
9. Group tasks into ordered phases.
10. Validate granularity, dependencies, test co-location, and TDD applicability before approval.

## Test Coverage Matrix

Every task that creates or changes observable behavior must include its tests and implementation in the same task. Do not create separate `write tests later` tasks.

```markdown
## Test Coverage Matrix

| Behavior / code layer | Required test type | Coverage expectation | TDD mode | Location pattern | Run command |
| --- | --- | --- | --- | --- | --- |
| Domain / business logic | unit | ACs, invariants, transitions, and edge cases | required/regression-first | [project pattern] | [command] |
| Application / handler | unit/integration | outcomes, failures, authorization, side effects | required/regression-first | [project pattern] | [command] |
| API / UI behavior | integration/component/e2e | user-visible contract and error states | required | [project pattern] | [command] |
| Repository / adapter | integration/contract/unit | translation, key paths, failures, compatibility | contract-first | [project pattern] | [command] |
| Legacy refactor | characterization/unit/integration | approved behavior remains stable | characterization-first | [project pattern] | [command] |
| Config / schema / entity without behavior | none/build | explicit validation gate | verification-first/exempt | [project pattern] | [command] |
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

[Generated from project conventions, design testability seams, and spec.]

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
**Where:** `path/to/file`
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

### Test Co-location Validation

| Task | Code layer | Matrix requires | Task says | Status |
| --- | --- | --- | --- | --- |
| T1 | service | unit | unit | ok |

### TDD Applicability Validation

| Task | Change type | Selected mode | First evidence / replacement gate | Status |
| --- | --- | --- | --- | --- |
| T1 | observable behavior | required | focused failing test | ok |

Any failing row means the task plan must be fixed before execution.
