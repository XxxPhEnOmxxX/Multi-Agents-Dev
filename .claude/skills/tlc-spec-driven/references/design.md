# Design

## Goal

Define **how** the approved spec will be built: architecture, components, interfaces, data, reuse, testability, risks, and decisions.

Skip this phase only when the change is straightforward and has no architectural decision, no new pattern, no meaningful component interaction, and no testability concern beyond an existing pattern.

## Required context

Before designing:

1. Read `.specs/features/[feature]/spec.md`.
2. Read `.specs/features/[feature]/context.md` if it exists.
3. Read `.specs/STATE.md` decisions section if it exists.
4. Load confirmed lessons if `.specs/lessons.json` exists.
5. Inspect nearby code, tests, and existing project conventions.

## Knowledge verification chain

```txt
Codebase -> Project docs -> Context7 MCP -> Web/official docs -> Flag uncertainty
```

Never invent APIs, commands, patterns, or library behavior.

## Design process

1. Confirm the feature boundary and observable behaviors from the spec.
2. Identify existing production and test code to reuse.
3. For large/complex features, compare 2-3 viable approaches and recommend one.
4. Define components, interfaces, dependencies, and data models.
5. Define layer ownership, ports, adapters, and external trust boundaries.
6. Define error handling and state behavior.
7. Design the narrowest useful test boundaries for acceptance criteria.
8. Identify controllable seams for external systems, persistence, clocks, IDs, randomness, environment access, and side effects when behavior depends on them.
9. Select likely TDD modes: required, regression-first, characterization-first, contract-first, verification-first, or exempt.
10. Record non-obvious decisions.
11. Flag risks and mitigations.

Do not add interfaces or mocks only for test convenience. Add seams when architecture, ownership, substitution, or contract protection justifies them.

## Project-level decisions

If a decision becomes a convention for future features, append it to `.specs/STATE.md` under `## Decisions` as the next `AD-NNN` entry.

Feature-local decisions stay in `design.md` only.

## Output: `.specs/features/[feature]/design.md`

````markdown
# [Feature] Design

**Spec:** `.specs/features/[feature]/spec.md`
**Status:** Draft | Approved

## Architecture Overview

[Recommended approach and why.]

```mermaid
graph TD
  A[User/System Event] --> B[Application Boundary]
  B --> C[Use Case / Service]
  C --> D[Port]
  D --> E[Adapter]
```

## Code Reuse Analysis

| Existing component | Location | How to use |
| --- | --- | --- |
| [Component] | `path` | [Reuse/extend/follow pattern] |

## Components

### [Component]

- **Purpose:** [one sentence]
- **Location:** `path`
- **Interfaces:** [methods/contracts]
- **Dependencies:** [ports/adapters/services]
- **Reuses:** [existing code]

## Data Models

[Models, fields, relationships, invariants, migrations if applicable.]

## Testability Design

| Behavior / criterion | Owning layer | Test boundary | Seam / double | TDD mode |
| --- | --- | --- | --- | --- |
| [Behavior] | domain/application/interface/infrastructure | [unit/integration/contract/e2e] | [real object/fake/stub/spy/test server/none] | [mode] |

Document:

- which domain objects remain real;
- which external dependencies sit behind ports;
- which adapter contracts require separate tests;
- which changes use verification-first or an exemption and why.

## Error Handling Strategy

| Error | Handling | User/API impact |
| --- | --- | --- |
| [Scenario] | [Behavior] | [Impact] |

## Risks & Concerns

| Concern | Location | Impact | Mitigation |
| --- | --- | --- | --- |
| [Risk] | `file:line` | [Impact] | [Mitigation] |

## Tech Decisions

| Decision | Choice | Rationale | Scope |
| --- | --- | --- | --- |
| [Decision] | [Choice] | [Reason] | feature/project |
````

## Approval gate

Do not break into tasks until the design is internally consistent, aligned with active decisions, testable at the correct boundaries, and either approved or explicitly marked as an assumption.
