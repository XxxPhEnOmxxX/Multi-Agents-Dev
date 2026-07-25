# [Feature Name] Tasks

## Execution Order

```txt
T1 -> T2 -> T3
```

## Test Coverage Matrix

| Behavior / Layer | Test Type | TDD Mode | Required? | Command |
| --- | --- | --- | --- | --- |
| Domain | Unit | required/regression-first | Yes | |
| Application | Unit/Integration | required/regression-first | Yes | |
| Interface | Component/Integration/E2E | required | If behavior exists | |
| Infrastructure / Adapter | Contract/Integration | contract-first | If behavior or contract exists | |
| Config / Documentation / Visual-only | Build/Review/Smoke | verification-first/exempt | Explicit gate | |

## Gates

| Gate | Command | Required? |
| --- | --- | --- |
| Target test / initial evidence | | For TDD modes |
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
