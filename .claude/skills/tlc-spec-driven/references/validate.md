# Validate / Verify

## Goal

Verify that the implementation satisfies the spec, used an appropriate development method, has meaningful tests or replacement gates, and remains inside scope.

Validation is part of Execute. It is not optional after the final task.

## Verification levels

1. **Per-task verification:** implementer checks each task and records TDD or replacement-gate evidence before commit.
2. **Feature-level validation:** independent verifier checks the complete feature after the final task.
3. **Interactive UAT:** only for user-facing behavior where human judgment matters.

## Independent verifier contract

The verifier must be fresh relative to the author of the implementation.

The verifier receives:

- `spec.md` as source of truth;
- `design.md` testability decisions when it exists;
- `tasks.md` if it exists;
- commit range or feature branch diff;
- test files and TDD/replacement-gate evidence in scope;
- this validation checklist.

The verifier does **not** fix code. It reports gaps and creates fix-task recommendations.

## Process

1. Confirm all tasks are complete or identify partial/blocking items.
2. Run the build-level gate command from `tasks.md` or discovered project commands.
3. Re-derive acceptance criteria coverage from the spec.
4. Review each task's TDD applicability classification.
5. For TDD modes, confirm initial evidence is valid: RED failed for the intended reason, characterization protected approved behavior, or the contract test exposed incompatibility.
6. For verification-first or exempt tasks, confirm the rationale and replacement gate are adequate.
7. Apply evidence-or-zero: no `file:line` assertion or explicit replacement gate means not covered.
8. Confirm asserted values match spec-defined expected outcomes.
9. Check edge cases and meaningful failure paths.
10. Run a discrimination sensor in scratch state when safe and useful.
11. Check coding principles, architecture boundaries, and scope boundaries.
12. Write `validation.md`.
13. Distill lessons if the validation found grounded failures.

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
| Architecture-friendly seams and doubles | pass/fail |

## Fix Plans

[Only if gaps exist.]

## Summary

**Overall:** Ready | Issues | Not Ready
**Spec check:** [N/N]
**Development method check:** [N/N]
**Gate:** [passed/failed]
**Sensor:** [N/N killed]
```

## Chat summary

Return a compact result:

```txt
Validation: [feature] — PASS/FAIL
Spec-anchored check:
TDD / replacement-gate check:
Gate:
Sensor:
Report:
Ranked gaps:
```
