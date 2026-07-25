---
name: testing-strategy
description: Use when designing what, where, and how to test: scope, test level, fixtures, doubles, risk coverage, module ownership, and test placement for domain rules, use cases, commands, queries, adapters, mappers, security behavior, and regressions. Use `test-driven-development` separately for implementation order and `qa-github-actions` for independent evidence/CI/merge review.
---

# Testing Strategy

## Purpose

Choose the narrowest useful test that proves approved behavior and increase coverage where risk is highest.

This skill owns **test design**:

```txt
what to test
where the test belongs
which level proves it
which fixtures/doubles are justified
which risks and edge cases need coverage
```

It does not own implementation order or final independent QA approval.

## Mandatory Module Ownership

Every automated test source file has one owning module and lives under that module's test root, normally:

```txt
src/modules/[module]/tests/
```

Read `references/module-test-ownership.md` when planning locations, handling cross-module tests, adapting legacy structure, or deciding whether a root artifact is configuration or test source.

The base template defines only the module-local `tests/` root. Internal folders are planned from the actual module, framework, boundaries, fixtures, doubles, and commands.

## Test Priority

1. Domain invariants and state transitions.
2. Application use-case outcomes and failures.
3. Commands, queries, authorization, and side effects.
4. Mappers and error translation.
5. Adapter/repository/protocol contracts.
6. Interface/API/component behavior.
7. End-to-end tests only for critical cross-boundary paths.

## Rules

- Test approved behavior and contracts, not private implementation details.
- Do not mock domain behavior.
- Replace external systems behind ports with focused fakes, stubs, spies, or test servers.
- Test failure paths and unsupported capabilities, not only success.
- Keep fixtures small, explicit, and meaningful.
- Prefer deterministic tests over timing-dependent tests.
- Avoid duplicating the same business rule at every layer.
- Record owning module, test root, planned internal path, level, cases, and command before creating test files.
- Cross-module tests require an explicit initiating or composition module.
- Do not create a generic root test directory to avoid ownership decisions.
- Reproducible defects require regression coverage when automation is useful.

## Development Method Routing

After test scope is chosen:

```txt
new observable behavior -> test-driven-development: required
reproducible bug -> regression-first
legacy refactor without protection -> characterization-first
adapter/protocol contract -> contract-first
non-behavioral executable configuration -> verification-first
documentation or visual-only work -> explicit exemption + replacement gate
```

## QA Boundary

`qa-github-actions` independently checks whether acceptance criteria, test evidence, local gates, GitHub Actions, regression risk, and merge readiness are trustworthy. QA may identify a strategy gap and request this skill, but QA validation is not the same as designing the test suite.

## Expected Output

```txt
Behavior/criterion:
Owning module and test root:
Planned internal path:
Test level and rationale:
Cases and edge cases:
Fixtures/doubles:
Cross-module scope:
TDD/replacement mode:
Verification command:
Remaining risk:
```