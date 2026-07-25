---
name: testing-strategy
description: Use this skill when designing test scope, test types, fixtures, risk coverage, module ownership, and test placement for domain rules, use cases, commands, queries, adapters, mappers, security checks, and regressions. Use `test-driven-development` separately when implementation must follow RED, GREEN, and REFACTOR.
---

# Testing Strategy

## Purpose

Prove behavior with the narrowest useful test and increase coverage where risk is highest.

This skill decides **what and where to test**. Use `test-driven-development` to control **when tests and production code are written** during implementation.

## Mandatory Module Ownership

Every automated test source file must have an explicit owning module and live under that module's test root, normally:

```txt
src/modules/[module]/tests/
```

Read `references/module-test-ownership.md` whenever planning test locations, handling cross-module tests, adapting a legacy project, or deciding whether a root-level test artifact is acceptable.

The base template defines only the module-local `tests/` root. Do not impose global internal subfolders. Plan the internal organization for each module when its tests are designed, based on the application, framework, test boundaries, fixtures, doubles, and commands.

## Test Priority

1. Domain invariants.
2. Application use cases.
3. Command handlers.
4. Query handlers.
5. Mappers and error mappers.
6. Adapter contract behavior.
7. API/interface behavior.
8. End-to-end flows only for critical paths.

## Rules

- Do not mock the domain.
- Replace external systems behind ports with focused doubles.
- Test unsupported capabilities explicitly.
- Test failure paths, not only success paths.
- Keep fixtures small and meaningful.
- Use regression tests for fixed bugs.
- Prefer deterministic tests over timing-dependent tests.
- Choose the narrowest test that can prove the approved behavior.
- Avoid duplicating the same business rule at every layer.
- Record the owning module, module test root, planned internal path, and run command before creating automated test files.
- Cross-module tests require an explicit owning or composition module.
- Do not use a generic root-level test directory as a shortcut for unresolved ownership.

## TDD Routing

After selecting test scope:

- new observable behavior -> invoke `test-driven-development` with `required`;
- bug fix -> `regression-first`;
- legacy refactor without coverage -> `characterization-first`;
- adapter or protocol boundary -> `contract-first`;
- non-behavioral configuration or infrastructure -> `verification-first`;
- documentation or visual-only work -> explicit exemption and replacement gate.

## CQRS Test Guidance

- Commands: success, validation failure, invariant failure, authorization failure, required side effects, and idempotent retry when applicable.
- Queries: shape, filters, permissions, empty state, pagination, and sorting.

## Expected Output

- Owning module and module test root.
- Planned internal test path and rationale.
- Test scope and level.
- Test cases and edge cases.
- Required fixtures and test doubles.
- Cross-module scope and owner, when applicable.
- TDD applicability mode.
- Verification command.
- Remaining risk if full verification cannot run.
