# Test Doubles and Architecture

## Goal

Use TDD to improve design without coupling tests to implementation details.

## Architecture Principle

A difficult behavior test often signals a missing boundary. Prefer explicit seams over increasingly complex mocks.

Useful seams include:

- domain objects independent from frameworks and persistence;
- application use cases callable without HTTP or UI;
- external systems behind ports;
- repositories behind interfaces when replacement adds real test value;
- clocks, ID generation, randomness, and environment access behind controllable boundaries when behavior depends on them;
- mappers and anti-corruption layers for vendor-specific data.

Do not introduce an interface only because a mocking library can use it. Add a boundary when the architecture or behavior requires substitution, ownership separation, or contract protection.

## Test Double Selection

| Double | Use for | Avoid |
| --- | --- | --- |
| Fake | Small working substitute such as an in-memory repository. | Reimplementing a large production system. |
| Stub | Supplying a controlled response or error. | Verifying unrelated internal calls. |
| Spy | Observing a required side effect at a port boundary. | Asserting every call or incidental order. |
| Mock | Enforcing a narrow interaction contract when interaction is the behavior. | Mocking domain rules, entities, or most collaborators by default. |

Prefer state and outcome assertions. Use interaction assertions only for meaningful boundary effects such as publishing an event, sending a command, or preventing an external call after a validation failure.

## Layer Guidance

### Domain

- Use plain unit tests.
- Instantiate real entities, value objects, policies, and domain services.
- Do not mock domain behavior.
- Cover invariants, transitions, calculations, and failure paths.

### Application

- Exercise use cases, commands, queries, and handlers through public methods.
- Replace external dependencies at ports.
- Verify outcomes, persisted state, emitted effects, authorization, and idempotency.

### Interface

- Test request/response, UI behavior, validation mapping, permissions, and error contracts.
- Do not repeat every domain rule through the interface layer.
- Prefer user-observable queries and interactions in UI tests.

### Infrastructure and Adapters

- Use contract, integration, fixture-based, or local-server tests.
- Verify translation, serialization, persistence, failure mapping, unsupported capabilities, and compatibility.
- Keep live production dependencies outside the normal suite.

### End to End

- Reserve for critical cross-boundary paths.
- Keep the suite small, deterministic, and independent from tests that already prove lower-level behavior.

## Clean and Hexagonal Alignment

TDD should reinforce dependency direction:

```txt
interface -> application -> domain
infrastructure -> application/domain ports
```

Tests should not force the domain to depend on databases, frameworks, controllers, UI libraries, or vendors.

For ports and adapters:

- application tests use focused doubles at the port;
- adapter tests prove the concrete adapter honors the port or external contract;
- end-to-end tests prove only the critical assembled flow.

## CQRS Alignment

Commands commonly need tests for:

- success;
- validation and invariant failure;
- authorization failure;
- required side effects;
- transaction behavior;
- idempotent retry when applicable.

Queries commonly need tests for:

- result shape;
- filters;
- permissions;
- empty state;
- pagination and sorting;
- mapping from read models.

Do not force command and query tests through the same setup when their dependencies and risks differ.

## Design Review Questions

Before implementation, ask:

```txt
What behavior is observable?
Which layer owns it?
What is the narrowest useful test boundary?
Which external dependencies require a port or controlled substitute?
Can the test use real domain objects?
Would this assertion survive a safe refactor?
Which contract needs separate adapter verification?
```

If the answer requires broad mocks or private-method assertions, revisit the design before proceeding.
