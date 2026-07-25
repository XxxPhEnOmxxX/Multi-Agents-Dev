---
name: clean-hexagonal-architecture
description: Use when defining or reviewing layer ownership, dependency direction, application boundaries, ports, adapters, repositories, gateways, external integrations, anti-corruption layers, or testability seams. This skill combines the Clean Architecture layer model with Hexagonal Architecture boundary design.
---

# Clean and Hexagonal Architecture

## Purpose

Protect domain and application behavior from frameworks, transport, persistence, vendors, and runtime details while connecting the system to the outside world through explicit ports and adapters.

Use this skill for structural placement and dependency decisions. Use `ddd-modeling` for domain language and aggregates, and `cqrs` for command/query flow design.

## Layer Ownership

- **Domain:** entities, value objects, domain services, domain events, and invariants.
- **Application:** use cases, commands, queries, orchestration, transaction boundaries, and application-owned ports.
- **Interface:** controllers, routes, presenters, serializers, CLI handlers, workers, and request validation.
- **Infrastructure:** databases, ORMs, external clients, queues, storage, email, telemetry, and concrete adapters.

## Dependency Direction

```txt
Interface -> Application -> Domain
Infrastructure -> Application ports
Domain -> no outer layer
```

Inner layers must not depend on frameworks, transport, persistence, or vendor-specific code.

## Ports and Adapters

```txt
External actor/system -> Adapter -> Port -> Application -> Domain
```

- **Inbound port:** operation exposed by the application, such as a use case or command handler.
- **Outbound port:** capability required by the application, such as repository, gateway, storage, notification, queue, clock, or external-system access.
- **Inbound adapter:** HTTP controller, CLI, worker, webhook, scheduled job, or BFF endpoint.
- **Outbound adapter:** repository implementation, external API client, payment provider, object storage, notification provider, or message broker.

The application owns ports. Adapters translate external details into application contracts.

## Workflow

1. Identify the behavior and owning module.
2. Place invariants and business rules in the domain.
3. Place use-case orchestration in the application layer.
4. Define inbound and outbound ports from application needs.
5. Keep transport parsing and presentation in interface adapters.
6. Keep database, vendor, protocol, credentials, headers, endpoints, and raw payloads in infrastructure adapters.
7. Add mappers and error translation at external boundaries.
8. Verify imports and dependencies point inward.
9. Define test seams at ports and stable behavior boundaries.
10. Protect adapter compatibility with contract or mapper tests when risk justifies it.

## Rules

- Controllers and adapters do not own business rules.
- Use cases depend on ports, not concrete adapters.
- Port names describe business capabilities, not vendors.
- Adapter names may identify vendors or technologies.
- Raw external payloads, database rows, and transport DTOs are not domain models by default.
- Do not add abstractions only to satisfy a test; add a boundary when ownership, substitution, translation, or contract protection justifies it.
- Do not share concrete infrastructure across modules as a shortcut around explicit contracts.
- Keep automated tests inside the owning module's `tests/` root and plan their internal path according to that module.

## Review Checklist

- Domain imports no framework, ORM, HTTP, queue, or vendor code.
- Application orchestration does not contain transport or persistence details.
- Interface code contains no hidden business rules.
- Infrastructure implements application-owned ports.
- External errors and field names are translated before entering application/domain behavior.
- Module boundaries and data ownership are explicit.
- Tests can exercise domain/application behavior without live external systems.
- Cross-module collaboration uses explicit contracts rather than internal imports.

## Expected Output

```txt
Owning module:
Layer placement:
Inbound ports/adapters:
Outbound ports/adapters:
Dependency risks:
Translation/error-mapping rules:
Testability seams:
Recommended file locations:
Boundary tests required:
```