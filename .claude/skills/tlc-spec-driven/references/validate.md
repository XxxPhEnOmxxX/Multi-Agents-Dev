# Validate / Verify

## Goal

Verify that implementation satisfies the spec, used an appropriate development method, keeps automated tests inside owning modules, has meaningful tests or replacement gates, and remains inside scope.

Validation is part of Execute. It is not optional after the final task.

## Mandatory delivery boundary

SDD validation prepares and can contribute to the mandatory QA evidence, but it does not by itself complete the full delivery lifecycle.

After local feature validation, `orchestrating-agents` still owns:

```txt
push + draft PR
-> mandatory QA on consolidated diff
-> Security triage/review
-> GitHub Actions on latest head SHA
-> correction loops
-> final PR documentation
-> merge approval and merge
-> issue closure confirmation
-> handoff and branch cleanup
```

SDD validation may satisfy the mandatory QA review only when it is performed independently on the complete draft-PR diff by the assigned QA/reviewer and includes the required QA and CI readiness evidence. Otherwise route to `qa-github-actions` for final QA.

## Verification levels

1. **Per-task verification:** implementer checks each task and records module ownership, placement, TDD, or replacement-gate evidence before commit.
2. **Feature-level validation:** independent verifier checks the complete feature after the final task.
3. **Draft-PR QA:** mandatory independent review of the consolidated PR diff and current evidence.
4. **Interactive UAT:** only for user-facing behavior where human judgment matters.

## Independent verifier contract

The verifier must be fresh relative to the author of implementation.

The verifier receives:

- `spec.md` as source of truth;
- `design.md` module ownership and testability decisions when it exists;
- `tasks.md` if it exists;
- issue scope and acceptance criteria;
- commit range, branch diff, or draft PR diff;
- test files and TDD/replacement-gate evidence;
- local gate results;
- this validation checklist.

The verifier does not silently fix code. It reports gaps and creates fix-task recommendations. Corrections return to the executor and invalidate every affected review or gate until repeated.

## Process

1. Confirm the issue, branch, and validated diff range.
2. Confirm all tasks are complete or identify partial/blocking items.
3. Run the build-level gate command from `tasks.md` or discovered project commands.
4. Re-derive acceptance criteria coverage from the spec and issue.
5. Confirm every automated test has an explicit owning module.
6. Confirm every automated test source file is inside that module's `tests/` root.
7. Confirm internal test paths follow the approved feature plan or an existing module pattern.
8. Confirm cross-module tests have a documented owning/composition module and list modules exercised.
9. Reject generic root-level automated-test source placement used to avoid ownership.
10. Review each task's TDD applicability classification.
11. For TDD modes, confirm valid RED, characterization, or contract-first evidence.
12. For verification-first or exempt tasks, confirm rationale and replacement gate.
13. Apply evidence-or-zero: no assertion or explicit replacement gate means not covered.
14. Confirm asserted values match spec-defined expected outcomes.
15. Check edge cases and meaningful failure paths.
16. Run a discrimination sensor in scratch state when safe and useful.
17. Check coding principles, architecture boundaries, module boundaries, and scope boundaries.
18. Review local gates, unavailable gates, residual risk, rollback, and documentation.
19. Produce a QA readiness result: pass, pass with non-blocking notes, blocked, or needs investigation.
20. Write `validation.md`.
21. Distill lessons if grounded failures were found.
22. Route gaps into correction tasks and repeat affected validation after new commits.

## Module test ownership review

The verifier checks:

```txt
- Does each automated test identify one owning module?
- Is its source path inside that module's tests/ root?
- Was the internal path planned or inherited from an approved module convention?
- Do cross-module tests have an explicit owning or composition module?
- Are root-level files limited to runner configuration, setup, reports, or generated artifacts?
- Was a generic root test directory introduced as a shortcut?
```

A placement failure blocks readiness even when tests pass.

## TDD evidence review

The verifier checks:

```txt
- Was the mode appropriate for the change type?
- Did RED fail because behavior was missing or wrong rather than setup being broken?
- Was production code limited to the current behavior before GREEN?
- Did refactoring preserve the relevant suite?
- Were tests weakened, deleted, broadly mocked, or skipped?
- Do tests observe stable behavior/contracts instead of private implementation details?
- Do doubles respect domain, application, and port/adapter boundaries?
```

Compact command/result evidence is sufficient when it proves the cycle. Do not invent or infer successful results.

## Local gate and CI readiness review

Check discovered project gates:

```txt
focused tests
module/regression tests
integration/contract tests
architecture
lint
typecheck
build
migration/configuration validation
safe smoke checks
```

A missing gate is `not available`, not pass.

For draft-PR QA, also record:

```txt
Expected GitHub Actions:
Current PR head SHA:
Checks to inspect:
CI exception needed:
Equivalent local evidence:
Residual risk:
Follow-up CI issue:
```

Final CI status is inspected after the draft PR exists. Do not approve merge from local evidence alone when required GitHub Actions are configured.

## Discrimination sensor

Use a scratch state only:

- temp worktree;
- temp copy;
- stash/apply/restore;
- another safe throwaway method.

Inject 1-3 behavior-level faults for normal features, such as:

- flip a condition;
- change a return value;
- remove a required side effect;
- introduce an off-by-one bug;
- change a status or state transition.

Run relevant tests. A good suite should fail. Restore scratch state afterward.

If a mutant survives, create a fix task. Do not use destructive or production-connected mutations.

## Gate freshness

Validation evidence must identify its diff range or PR head SHA.

Later commits require the orchestrator and verifier to determine which evidence became stale. Repeat every affected local, QA, Security, and CI gate. When uncertain, repeat the review against the latest diff.

## Validation report

Write `.specs/features/[feature]/validation.md`:

```markdown
# [Feature] Validation

**Date:** YYYY-MM-DD
**Issue:** #N
**Spec:** `.specs/features/[feature]/spec.md`
**Branch / draft PR:** [reference]
**Diff range / head SHA:** [range]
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

## Local Gate Check

| Gate | Command | Result | Notes |
| --- | --- | --- | --- |
| focused/module/integration/lint/typecheck/build | [command] | pass/fail/not available | [notes] |

- **Test count before:** [N]
- **Test count after:** [N]
- **Skipped tests:** [list or none]
- **Residual risk:** [text]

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

## QA and CI Readiness

- **QA depth:** light / standard / critical
- **QA decision:** pass / pass with non-blocking notes / blocked / needs investigation
- **Reviewed diff/head SHA:** [value]
- **Expected GitHub Actions:** [checks]
- **CI exception required:** yes/no
- **Security triage/review handoff:** [result]
- **Merge recommendation:** ready for draft-PR gates / blocked

## Fix Plans

[Only if gaps exist.]

## Summary

**Overall:** Ready for draft-PR gates | Issues | Not Ready
**Spec check:** [N/N]
**Module ownership check:** [N/N]
**Development method check:** [N/N]
**Local gates:** [passed/failed/unavailable]
**Sensor:** [N/N killed]
```

## Correction loop

A validation gap creates or updates a fix task:

```txt
gap
-> root-cause diagnosis
-> executor correction
-> affected local gates
-> updated branch/draft PR
-> repeated affected QA/Security review
-> GitHub Actions on latest head SHA
```

Do not mark a gap resolved from a planned fix. Require current evidence.

## Chat summary

Return:

```txt
Validation: [feature] — PASS/FAIL
Issue / diff / head SHA:
Spec-anchored check:
Module test ownership check:
TDD / replacement-gate check:
Local gates:
QA readiness:
Security handoff:
GitHub Actions expectation / CI exception:
Sensor:
Report:
Ranked gaps and fix tasks:
Next mandatory workflow step:
```
