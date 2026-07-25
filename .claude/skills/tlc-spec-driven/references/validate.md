# Validate / Verify

## Goal

Verify that the implementation satisfies the spec, used an appropriate development method, keeps automated tests inside their owning modules, has meaningful tests or replacement gates, and remains inside scope.

Validation is part of Execute. It is not optional after the final task.

## Verification levels

1. **Per-task verification:** implementer checks each task and records module ownership, test placement, TDD, or replacement-gate evidence before commit.
2. **Feature-level validation:** independent verifier checks the complete feature after the final task.
3. **Interactive UAT:** only for user-facing behavior where human judgment matters.

## Independent verifier contract

The verifier must be fresh relative to the author of the implementation.

The verifier receives:

- `spec.md` as source of truth;
- `design.md` module ownership and testability decisions when it exists;
- `tasks.md` if it exists;
- commit range or feature branch diff;
- test files and TDD/replacement-gate evidence in scope;
- this validation checklist.

The verifier does **not** fix code. It reports gaps and creates fix-task recommendations.

## Process

1. Confirm all tasks are complete or identify partial/blocking items.
2. Run the build-level gate command from `tasks.md` or discovered project commands.
3. Re-derive acceptance criteria coverage from the spec.
4. Confirm every automated test has an explicit owning module.
5. Confirm every automated test source file is inside that module's `tests/` root.
6. Confirm internal test paths follow the approved feature plan or an existing approved module pattern.
7. Confirm cross-module tests have a documented owning or composition module and list the modules exercised.
8. Reject generic root-level automated-test source placement used to avoid resolving ownership.
9. Review each task's TDD applicability classification.
10. For TDD modes, confirm initial evidence is valid: RED failed for the intended reason, characterization protected approved behavior, or the contract test exposed incompatibility.
11. For verification-first or exempt tasks, confirm the rationale and replacement gate are adequate.
12. Apply evidence-or-zero: no `file:line` assertion or explicit replacement gate means not covered.
13. Confirm asserted values match spec-defined expected outcomes.
14. Check edge cases and meaningful failure paths.
15. Run a discrimination sensor in scratch state when safe and useful.
16. Check coding principles, architecture boundaries, module boundaries, and scope boundaries.
17. Write `validation.md`.
18. Distill lessons if the validation found grounded failures.

## Module test ownership review

The independent verifier checks:

```txt
- Does each automated test identify one owning module?
- Is the test source path inside that module's tests/ root?
- Was the internal path planned for this module or inherited from an approved module convention?
- Do cross-module tests have an explicit owning or composition module?
- Are root-level files limited to runner configuration, setup, reports, or generated artifacts when needed?
- Was a generic root test directory introduced as a shortcut?
```

A placement failure blocks readiness even when the tests pass.

## TDD evidence review

The independent verifier checks:

```txt
- Was the mode appropriate for the change type?
- Did RED fail because behavior was missing or wrong rather than because setup was broken?
- Was production code limited to the current behavior before GREEN?
- Did refactoring preserve the relevant suite?
- Were tests weakened, deleted, broadly mocked, or skipped?
- Do tests observe stable behavior or contracts instead of private implementation details?
- Do test doubles respect domain, application, and port/adapter boundaries?
```

The verifier does not need full logs. Compact command/result evidence is sufficient when it proves the cycle.

## Discrimination sensor

The goal is to prove tests can detect meaningful regressions.

Use a scratch state only:

- temp worktree;
- temp copy;
- stash/apply/restore;
- other safe throwaway method.

Inject 1-3 behavior-level faults for normal features:

- flip a condition;
- change a return value;
- remove a required side effect;
- introduce an off-by-one bug;
- change a status or state transition.

Run the relevant tests. A good test suite should fail. Restore the scratch state afterward.

If the mutant survives, create a fix task to strengthen behavior coverage.

Do not use destructive or production-connected mutations.

## Validation report

Write `.specs/features/[feature]/validation.md`:

```markdown
# [Feature] Validation

**Date:** YYYY-MM-DD
**Spec:** `.specs/features/[feature]/spec.md`
**Diff range:** [branch or commit range]
**Verifier:** independent verifier

## Task Completion

| Task | Status | Notes |
| --- | --- | --- |
| T1 | done | - |

## Module Test Ownership

| Test / task | Owning module | Module test root | Actual path | Internal path approved? | Cross-module scope | Result |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | [module] | `[module-root]/[module]/tests/` | `path` | yes/no | [modules or none] | pass/gap |

## Development Method Evidence

| Task | Selected mode | Initial evidence | GREEN / replacement gate | Refactor/final gate | Result |
| --- | --- | --- | --- | --- | --- |
| T1 | required | valid RED | pass | pass | pass/gap |

## Spec-Anchored Acceptance Criteria

| Criterion | Spec-defined outcome | `file:line` + assertion or replacement gate | Result |
| --- | --- | --- | --- |
| WHEN X THEN Y | [outcome] | `path:line` | pass/gap |

## Edge Cases

| Edge case | Evidence | Result |
| --- | --- | --- |
| [case] | [file:line] | pass/gap |

## Gate Check

- **Command:** [command]
- **Result:** [passed/failed]
- **Test count before:** [N]
- **Test count after:** [N]
- **Skipped tests:** [list or none]

## Discrimination Sensor

| Mutation | Location | Killed? | Notes |
| --- | --- | --- | --- |
| [mutation] | `path:line` | yes/no | [notes] |

## Code Quality

| Principle | Status |
| --- | --- |
| Minimum code for each behavior | pass/fail |
| Surgical changes | pass/fail |
| No scope creep | pass/fail |
| Tests map to spec | pass/fail |
| Tests live inside owning modules | pass/fail |
| Architecture-friendly seams and doubles | pass/fail |

## Fix Plans

[Only if gaps exist.]

## Summary

**Overall:** Ready | Issues | Not Ready
**Spec check:** [N/N]
**Module ownership check:** [N/N]
**Development method check:** [N/N]
**Gate:** [passed/failed]
**Sensor:** [N/N killed]
```

## Chat summary

Return a compact result:

```txt
Validation: [feature] — PASS/FAIL
Spec-anchored check:
Module test ownership check:
TDD / replacement-gate check:
Gate:
Sensor:
Report:
Ranked gaps:
```
