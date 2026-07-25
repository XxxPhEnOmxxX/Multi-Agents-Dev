---
name: test-driven-development
description: Use when implementing observable behavior, fixing a reproducible bug, changing an external contract, or protecting a refactor through RED, GREEN, and REFACTOR. Apply after test scope, module ownership, and placement are chosen; use verification-first or an explicit exemption for changes without a useful behavior-level test.
---

# Test-Driven Development

## Purpose

Drive one approved behavior slice from the smallest useful failing test to minimum implementation and safe refactoring.

This skill controls **implementation order**. It does not replace:

- `testing-strategy`, which chooses what/where/how to test;
- project/feature guides and templates, which define requirements, design, tasks, and validation artifacts;
- `orchestrating-agents`, which owns issue, branch, PR, review, CI, merge, closure, and handoff;
- architecture skills, which define domain, layer, and boundary ownership;
- `qa-github-actions`, which independently assesses evidence and merge readiness.

## Use When

- New domain, application, API, UI, security, integration, script, policy, or workflow behavior.
- Reproducible bug requiring regression protection.
- Legacy refactor without adequate characterization.
- Adapter, repository, mapper, protocol, or external contract.

## Replacement Modes

Do not force RED/GREEN/REFACTOR for documentation, comment-only work, visual-only styling, validated generated artifacts, simple declarative configuration, or disposable spikes. Record why TDD adds no useful signal and which gate replaces it.

## Workflow

1. Read the approved criterion, task, or reproduced defect.
2. Use `testing-strategy` if level, ownership, placement, fixtures, or doubles are unclear.
3. Confirm the test path is inside the owning module's `tests/` root.
4. Select the mode: required, regression-first, characterization-first, contract-first, verification-first, or exempt.
5. For TDD modes, execute one behavior at a time:
   - **RED:** smallest test fails because behavior is missing/wrong.
   - **GREEN:** minimum production change makes it pass.
   - **REFACTOR:** improve structure while the relevant suite remains green.
6. Run the focused test, neighboring regression suite, and required local gates.
7. Record evidence before committing the atomic task.

## Non-Negotiable Rules

- RED must fail for the intended behavioral reason, not broken setup, syntax, imports, or environment.
- Implement only enough code for the current GREEN.
- Refactor only while the relevant suite is green.
- Never weaken assertions, delete tests, broadly mock behavior, or skip tests to force a pass.
- Do not mock domain behavior; replace external dependencies behind ports with focused doubles.
- Keep tests and the behavior they drive in the same atomic task.
- Test source files remain under the explicit owning module's `tests/` root.
- Internal test folders follow the approved module/feature plan; this skill does not invent a global tree.
- Cross-module tests require an explicit owning or composition module before RED.
- If test, spec, or contract disagree, stop and reconcile the source of truth.
- Later corrective commits require repeating affected evidence and gates.

## Role Boundaries

- Executor agents write failing tests and production code.
- `software-architect` reviews testability and boundaries.
- `qa-engineer` independently reviews adequacy, placement, integrity, and evidence.
- `security-engineer` independently reviews security-sensitive scenarios when risk requires it.

## Expected Output

```txt
Mode and behavior:
Owning module / test root / path:
Test level:
RED command, expected and observed failure:
GREEN minimum implementation and result:
REFACTOR and regression result:
Final local gates:
Remaining risk:
```