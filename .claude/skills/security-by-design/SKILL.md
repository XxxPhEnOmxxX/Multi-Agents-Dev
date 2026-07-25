---
name: security-by-design
description: Use during architecture or implementation to prevent security defects in authentication, authorization, secrets, input validation, logging, permissions, uploads, integrations, or sensitive-data handling. Do not use this skill as the final independent Security review; use `securing-apps` for authorized assessment, findings, severity, and release validation.
---

# Security by Design

## Purpose

Build security into architecture and implementation decisions before independent review.

This is a preventive checklist for architects and executor agents. It does not produce the final Security approval or replace `securing-apps`.

## Preventive Checklist

- Authentication requirements and session/token behavior are explicit.
- Authorization and object ownership are enforced before sensitive operations or responses.
- Secrets are loaded from secure configuration and never committed or logged.
- External input is validated before reaching use cases or side effects.
- Database/ORM and shell interactions avoid injection-prone construction.
- Logs, errors, analytics, and telemetry exclude secrets and sensitive payloads.
- HTTP clients use appropriate timeouts, retry limits, and failure handling.
- File uploads validate type, size, path, storage access, and authorization.
- Webhooks, callbacks, bot inputs, and vendor payloads are treated as untrusted.
- Destructive operations require explicit permission, auditability, and rollback thinking.
- Dependencies and runtime configuration are assessed when they change exposure.
- Security-sensitive behavior has focused regression protection.

## Integration Boundaries

- Keep third-party credentials outside code.
- Mask credentials and raw sensitive responses in errors/logs.
- Translate and sanitize external payloads before exposing them internally or to clients.
- Define trust boundaries in ports/adapters and validate at the correct boundary.
- Apply least privilege to service accounts, tokens, roles, and infrastructure access.

## Escalation to Independent Review

Invoke `securing-apps` when the change touches auth, authorization, sessions/tokens, secrets, sensitive data, public APIs, webhooks, uploads, database queries, dependencies, CORS/headers, logging, infrastructure, deployment, or production exposure—or when the mandatory Security triage requires full review.

## Expected Output

```txt
Preventive security area:
Affected boundary:
Threat/failure scenario:
Design or implementation control:
Regression test/control:
Independent Security review required: yes/no
Reason:
```