# TDD Applicability

## Goal

Select the development mode before production code is written. The mode is based on the kind of change, not on the executor's preference.

## Modes

| Mode | Use when | First evidence |
| --- | --- | --- |
| `required` | New observable behavior is being added or changed. | A focused test fails because the behavior is absent or incorrect. |
| `regression-first` | A defect is being fixed. | A test reproduces the defect and fails before the fix. |
| `characterization-first` | Legacy behavior or a risky refactor lacks adequate coverage. | A test records current approved behavior before structural changes. |
| `contract-first` | A port, adapter, repository, protocol, mapper, or external contract is being added or changed. | A contract test fails against the missing or incompatible implementation. |
| `verification-first` | The change is declarative or operational and has no useful unit-level behavior. | The validation command and expected before/after result are stated before editing. |
| `exempt` | TDD would add no meaningful signal. | A written rationale and replacement validation gate. |

## Decision Guide

```txt
Does the change create or alter observable behavior?
  yes -> required

Is it fixing a defect?
  yes -> regression-first

Is it a refactor or legacy change without trustworthy coverage?
  yes -> characterization-first

Is the main boundary an external contract or adapter?
  yes -> contract-first

Is it declarative configuration, infrastructure wiring, or generated output with no useful behavior-level test?
  yes -> verification-first

Is it documentation or visual-only work?
  yes -> exempt, with an appropriate review or validation gate
```

## Typical Classification

| Change | Default mode |
| --- | --- |
| Domain invariant, value object, policy, calculation | `required` |
| Use case, command, query, handler | `required` |
| Authorization or security behavior | `required` or `regression-first` |
| Bug fix | `regression-first` |
| Existing code refactor without coverage | `characterization-first` |
| Port, adapter, repository, mapper, API client | `contract-first` |
| Interactive UI state or validation | `required` |
| Visual-only spacing, color, or typography | `exempt` |
| Script or automation with branching logic | `required` |
| Simple declarative configuration | `verification-first` |
| Data migration with transformation logic | `required` or `contract-first` |
| Structural migration with no transformation | `verification-first` |
| Documentation | `exempt` |
| Generated artifact | `verification-first`; test the generator or contract instead |
| Exploratory spike | `exempt` while disposable; productionization requires reclassification |

## Exception Rule

An exception must record:

```txt
TDD mode: exempt | verification-first
Reason TDD adds no useful signal:
Replacement gate:
Residual risk:
```

Do not use `exempt` to avoid writing a difficult test. Difficulty may indicate an architecture seam is missing; involve `software-architect` or use `test-doubles-and-architecture.md` before accepting the exception.
