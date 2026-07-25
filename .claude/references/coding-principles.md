# Shared Coding Principles

## Purpose

Provide a small, stack-neutral quality reference for implementation and review without creating a standalone skill or a competing automatic trigger.

Read this reference when planning or reviewing a refactor, when the repository lacks clear local conventions, or when maintainability risk is material. Project-local standards take precedence.

## Principles

- Read nearby code before changing style or structure.
- Prefer clear domain-oriented names over comments that explain unclear code.
- Keep functions and modules cohesive and small enough to reason about.
- Make invalid states difficult to represent through types, schemas, invariants, and validation.
- Prefer explicit failures over silent fallback or swallowed errors.
- Remove meaningful duplication only after the repeated concept is understood.
- Avoid premature abstractions, generic services, and speculative extension points.
- Preserve stable behavior and contracts during refactoring.
- Keep changes inside the approved task scope.
- Avoid broad formatting churn and unrelated cleanup.
- Match existing repository conventions unless a documented decision changes them.

Layer/vendor isolation is owned by `clean-hexagonal-architecture`; test integrity (never weaken, delete, or skip a test to force a pass) is owned by `test-driven-development`. Consult those skills directly rather than restating their rules here.

## Implementation Workflow

1. Identify the smallest quality problem that affects the approved task.
2. Confirm the correct behavior and applicable tests or replacement gate.
3. Check whether an existing project abstraction or pattern already solves it.
4. Apply the smallest correction that improves clarity or safety.
5. Run the focused gate and relevant regression checks.
6. Record any broader cleanup as follow-up work instead of expanding scope.

## Review Checklist

```txt
[ ] Names express domain or operational intent
[ ] Responsibilities are cohesive
[ ] Error paths are explicit and safe
[ ] Types/schemas prevent invalid inputs where practical
[ ] No hidden coupling to raw external payloads
[ ] No unnecessary global state or cross-module dependency
[ ] No speculative abstraction or unrelated refactor
[ ] Behavior and contracts remain protected by evidence
[ ] Code follows local architecture and style
```

## Expected Output

```txt
Quality concern:
Why it matters:
Smallest correction:
Behavior/contract preserved:
Verification performed:
Deferred cleanup:
```