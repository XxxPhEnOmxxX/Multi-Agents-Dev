# [Feature Name] Tasks

## Execution Order

```txt
T1 -> T2 -> T3
```

## Test Coverage Matrix

| Behavior / Layer | Owning Module | Module Test Root | Planned Internal Path | Test Type | TDD Mode | Required? | Command |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Domain | | | | Unit | required/regression-first | Yes | |
| Application | | | | Unit/Integration | required/regression-first | Yes | |
| Interface | | | | Component/Integration/E2E | required | If behavior exists | |
| Infrastructure / Adapter | | | | Contract/Integration | contract-first | If behavior or contract exists | |
| Config / Documentation / Visual-only | N/A or owner | N/A or module root | N/A or planned path | Build/Review/Smoke | verification-first/exempt | Explicit gate | |

Automated test source files must be placed under the corresponding module's `tests/` root. Define the internal path in this planning document from the module's actual needs; do not apply an unapproved universal subfolder tree.

## Gates

| Gate | Command | Required? |
| --- | --- | --- |
| Target test / initial evidence | | For TDD modes |
| Module test ownership | | For automated tests |
| Architecture | | Yes |
| Unit Tests | | If available |
| Integration / Contract | | If applicable |
| Lint | | If available |
| Typecheck | | If available |
| Build | | Before merge |

## Tasks

### T1: [Behavior-Oriented Task Name]

**Behavior / outcome**:

**Scope**:

**Owning module**:

**Module test root**:

```txt
[module-root]/[module]/tests/
```

**Planned test path**:

```txt
[module test root]/[internally planned path]
```

Use `N/A` only when no automated test source file applies.

**Cross-module scope**:

List exercised modules or `none`. Cross-module tests still require one owning or composition module.

**Files likely affected**:

```txt
[path]
```

**Depends on**:

**Requirement IDs**:

**Suggested agent**:

**TDD mode**:

`required | regression-first | characterization-first | contract-first | verification-first | exempt`

**First test and expected RED**:

**Replacement gate and rationale**:

Use only for `verification-first` or `exempt`.

**Done when**:

- [ ] Observable criterion or explicit non-behavioral outcome is satisfied
- [ ] Automated test files are inside the owning module's `tests/` root
- [ ] Internal test path matches the approved module/feature plan
- [ ] Cross-module ownership is explicit when applicable
- [ ] Valid RED/characterization/contract evidence or replacement gate is recorded
- [ ] GREEN and relevant regression gates pass
- [ ] No tests were silently deleted, weakened, or skipped
- [ ] Requirement traceability is updated

**Tests**:

**Gate**:

**Out of scope**:

**Suggested commit**:

```txt
feat(scope): description
```

## Handoff Notes
