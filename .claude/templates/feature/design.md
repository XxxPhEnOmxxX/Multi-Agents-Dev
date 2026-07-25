# [Feature Name] Design

## Architecture Overview

## Affected Modules

| Module | Responsibility | Change |
| --- | --- | --- |

## Layering

| Layer | Responsibility |
| --- | --- |
| Domain | |
| Application | |
| Interface | |
| Infrastructure | |

## Ports and Adapters

| Port | Direction | Adapter | Purpose |
| --- | --- | --- | --- |

## Commands and Queries

| Type | Name | Purpose |
| --- | --- | --- |
| Command | | |
| Query | | |

## Data Model

| Entity / Table | Change | Reason |
| --- | --- | --- |

## API / UI Contract

| Surface | Contract |
| --- | --- |

## Security and Permissions

| Action | Required Permission |
| --- | --- |

## Module Test Ownership

| Behavior / criterion | Owning module | Module test root | Planned internal path | Cross-module scope |
| --- | --- | --- | --- | --- |

Mandatory rules:

- Automated test source files live under the owning module's `tests/` root.
- The base template does not define universal internal subfolders below `tests/`.
- Choose the internal path during this planning step from the module's actual behaviors, test boundaries, framework, fixtures, doubles, and commands.
- Reuse an approved module pattern when one exists.
- Cross-module tests require an explicit owning or composition module.
- Do not create a generic root-level automated-test directory to avoid deciding ownership.

## Testability Design

| Behavior / criterion | Owning layer | Test boundary | Seam / double | TDD mode |
| --- | --- | --- | --- | --- |

Document as applicable:

- real domain objects used by tests;
- ports for external systems, persistence, clocks, IDs, randomness, or side effects;
- adapter contracts requiring separate verification;
- UI behaviors that need component/integration coverage;
- verification-first or exempt changes and their replacement gates.

## Validation Strategy

| Behavior / risk | Test or gate type | Module-local path or evidence | Command |
| --- | --- | --- | --- |

## Risks

| Risk | Mitigation |
| --- | --- |

## Learning Notes

### Concept Used

### Simple Explanation

### Why We Use It Here

### Common Mistake

### How to Validate
