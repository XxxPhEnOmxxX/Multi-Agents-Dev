# Technical Architecture

## Stack

| Area | Choice | Reason |
| --- | --- | --- |

## Architecture Style

- [ ] Clean Architecture
- [ ] Hexagonal Architecture
- [ ] DDD
- [ ] CQRS
- [ ] Modular Monolith
- [ ] Other

## Layering

| Layer | Responsibility | Must Not Depend On |
| --- | --- | --- |

## Module Structure

```txt
src/
  modules/
    [module]/
      domain/
      application/
      infrastructure/
      interface/
      tests/
```

### Mandatory automated-test ownership

Every automated test source file must belong to an explicit module and live under that module's `tests/` root:

```txt
src/modules/[module]/tests/
```

If this project uses another module root, preserve the same module-local rule relative to that root.

Do not define a universal internal tree below `tests/` in this project template. During feature or test planning, document the internal organization required by each module according to its behaviors, test boundaries, framework, fixtures, doubles, adapters, and execution commands. Reuse an approved module pattern when one already exists.

Cross-module automated tests must have an explicit owning or composition module and remain inside that owner's `tests/` root. Do not create a generic root-level automated-test directory to avoid deciding ownership.

Root-level test configuration, runner setup, reports, or generated artifacts are allowed when required by the toolchain, but module-owned automated test source files remain inside their modules.

## Dependency Rules

## Database Strategy

## API Strategy

## Authentication and Authorization Strategy

## Integration Strategy

## Testing Strategy

For each module, record:

```txt
Owning module:
Module test root:
Planned internal test organization:
Test boundaries and types:
Cross-module ownership, if applicable:
Commands and gates:
```

## Deployment Strategy

## Architecture Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |

## Learning Notes

### Concept

### Why It Matters

### Common Mistake

### How This Project Applies It
