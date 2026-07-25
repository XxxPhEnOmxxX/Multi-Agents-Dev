# RED, GREEN, REFACTOR and Evidence

## Goal

Complete one observable behavior at a time with evidence that the test can fail, the minimum implementation can pass, and refactoring preserves behavior.

## Before RED

State:

```txt
Behavior / acceptance criterion:
TDD mode:
Test level:
Files expected to change:
Target test command:
Expected RED reason:
```

The test should observe a public behavior or stable contract. Avoid assertions against private methods, incidental call order, or implementation details unless those details are the approved contract.

## RED

1. Write the smallest test that represents one behavior or defect.
2. Run only the narrowest command that proves the test executes.
3. Confirm the failure is meaningful.

A valid RED:

- reaches the intended test;
- fails for the expected missing or incorrect behavior;
- is not caused by a broken fixture, syntax error, import error, unavailable environment, or unrelated failing test;
- would pass when the specified behavior is correctly implemented.

Record:

```txt
Test:
Command:
Expected failure:
Observed failure:
Valid RED: yes/no
```

If RED is invalid, fix the test setup without adding production behavior and run it again.

## GREEN

1. Implement the minimum production change required by the current test.
2. Do not generalize for unrequested future cases.
3. Run the target test.
4. Run the smallest relevant regression suite when the target test passes.

Record:

```txt
Minimum implementation:
Target command:
Target result:
Relevant suite:
Suite result:
```

If another acceptance criterion is still missing, start a new RED cycle instead of expanding the current implementation speculatively.

## REFACTOR

Refactor only after GREEN.

Safe refactoring may improve:

- naming;
- duplication;
- cohesion;
- dependency direction;
- test setup clarity;
- ports, adapters, or value objects;
- error handling without changing the approved outcome.

After each meaningful refactor, rerun the relevant suite. Run architecture, lint, typecheck, and build gates when the project defines them.

Record:

```txt
Refactoring performed:
Behavior changed: no
Commands:
Results:
```

## Bug-Fix Cycle

For `regression-first`:

```txt
reproduce defect in a focused test
-> confirm failing regression
-> implement the smallest fix
-> confirm regression passes
-> run neighboring regression suite
-> refactor only while green
```

The test should describe the user-visible or contract-visible defect, not merely reproduce the old implementation structure.

## Characterization Cycle

For `characterization-first`, a new test may initially pass because it records existing approved behavior.

1. Identify the behavior that must remain stable.
2. Write characterization coverage.
3. Confirm it passes against current code.
4. When practical, use a safe scratch mutation to show the test can fail.
5. Refactor in small steps while the suite remains green.
6. New behavior introduced during the refactor starts a normal RED cycle.

## Contract-First Cycle

For `contract-first`:

1. Define the port or external contract from the approved design.
2. Write a contract test or fixture-based compatibility test.
3. Confirm the missing/incompatible adapter fails.
4. Implement the adapter or mapper minimally.
5. Run contract tests plus relevant application tests.

Do not require live production systems for the normal test suite. Use sanitized fixtures, local test servers, or controlled test environments when appropriate.

## Evidence Integrity

Git history alone does not prove test-first order. Preserve compact evidence in the task report, `.specs` artifacts, issue, or PR:

- test path;
- command;
- expected RED reason;
- observed RED result;
- GREEN result;
- refactoring and final gates.

Do not paste excessive logs. Include the first meaningful failure and the final command result.

## Completion Gate

A TDD task is complete only when:

- the selected mode is justified;
- RED or characterization evidence is valid;
- the target behavior is GREEN;
- relevant regression gates pass;
- no test was weakened, deleted, or silently skipped;
- refactoring preserved behavior;
- remaining risk is stated.
