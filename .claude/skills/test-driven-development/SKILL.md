---
name: test-driven-development
description: Use when implementing observable behavior, fixing a bug, changing an external contract, or refactoring code that needs protection through RED, GREEN, and REFACTOR. Apply after test scope, module ownership, and module-local test placement are chosen; use verification-first or an explicit exemption for non-behavioral changes such as documentation, visual-only work, generated artifacts, and simple declarative configuration.
---

# Test-Driven Development

## Purpose

Drive implementation from specified behavior through the smallest useful failing test, minimum production code, and safe refactoring.

This skill controls **implementation order**. It does not replace:

- `testing-strategy`, which selects test scope, test type, fixtures, risk coverage, module ownership, and test placement;
- `tlc-spec-driven`, which owns feature specification, design, tasks, gates, and independent validation;
- architecture skills, which define layer boundaries, ports, adapters, and domain ownership.

## Use When

Use this skill for:

- new domain, application, API, UI, security, or integration behavior;
- bug fixes that require regression protection;
- refactoring when current behavior is not adequately protected;
- adapter or external-system contracts;
- scripts, policies, generators, and infrastructure logic with observable behavior.

## Do Not Use When

Do not force RED -> GREEN -> REFACTOR for:

- documentation or comment-only changes;
- visual-only styling with no interaction or state behavior;
- generated artifacts that are validated through their generator or contract;
- simple declarative configuration with no logic;
- temporary exploration or spikes that will not be merged as production code.

These changes still require an explicit validation gate.

## Workflow

1. Read the acceptance criterion, requirement, or reproduced defect.
2. Use `testing-strategy` when the narrowest useful test level, owning module, or module-local test path is unclear.
3. Confirm the test source path is inside the owning module's `tests/` root.
4. Classify the task using `references/applicability.md`.
5. For TDD modes, execute one observable behavior at a time using `references/cycle-and-evidence.md`.
6. Design test seams and doubles according to `references/test-doubles-and-architecture.md`.
7. Run the target test, then the smallest relevant regression suite and required project gates.
8. Record evidence before the task is marked complete.

## Non-Negotiable Rules

- A valid RED fails because the behavior is missing or wrong, not because setup, syntax, imports, or the test environment are broken.
- Implement only enough production code to reach GREEN for the current behavior.
- Refactor only while the relevant suite is GREEN.
- Never weaken assertions, delete tests, add broad mocks, or skip tests to force a pass.
- Do not mock domain behavior. Replace external dependencies behind ports with focused fakes, stubs, or spies.
- Keep tests and the behavior they drive in the same atomic task.
- Automated test source files must live under the explicit owning module's `tests/` root.
- The internal organization below the module test root must follow the approved test plan or an existing approved module pattern; this skill does not invent global subfolders.
- Cross-module tests require an explicit owning or composition module before RED begins.
- Do not create a generic root-level automated-test directory to avoid deciding ownership.
- If the test conflicts with the approved specification or existing contract, stop and reconcile the source of truth before changing either.
- An exemption must state why TDD is not useful and which verification gate replaces it.

## Role Boundaries

- Executor agents write the failing test and production code.
- `software-architect` reviews testability seams, module ownership, and architecture boundaries.
- `qa-engineer` independently verifies test adequacy, location, and evidence; it does not become the implementation author by default.
- `security-engineer` reviews security-sensitive scenarios and regression protection.

## Expected Output

```txt
TDD mode:
Behavior / criterion:
Owning module:
Module test root:
Planned test path:
Test level:

RED:
- Test:
- Command:
- Expected failure:
- Observed failure:
- Valid RED: yes/no

GREEN:
- Minimum implementation:
- Command:
- Result:

REFACTOR:
- Refactoring:
- Relevant suite:
- Result:

Final gates:
Remaining risk:
```
