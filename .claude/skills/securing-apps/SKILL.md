---
name: securing-apps
description: Use for independent defensive Security review, authorized low-impact security checks, threat-surface assessment, finding severity, remediation validation, and release decisions. Use `security-by-design` earlier during architecture or implementation to prevent defects; do not invoke this full review for low-risk changes after triage finds no relevant security surface.
---

# Securing Apps

## Purpose

Independently assess security risk, collect safe evidence, classify findings, recommend remediation, and validate fixes for systems the user owns or is authorized to assess.

This skill is the Security review authority. It does not implement production fixes by default.

## Safety Boundaries

Before active testing, confirm:

```txt
System and owner/authorization:
Environment: local / staging / production
Allowed and forbidden targets:
Authentication and roles:
Sensitive data involved:
Acceptable test intensity:
Rollback/contact plan:
```

Prefer static review, local/staging checks, test accounts, and low-impact validation. Do not perform unauthorized testing, credential attacks, persistence, stealth, malware, destructive fuzzing, denial-of-service, broad data extraction, or attempts to bypass monitoring/legal controls.

## Review Workflow

### 1. Confirm Review Trigger

Full review is normally required when the change affects:

- authentication, sessions, tokens, or password flows;
- authorization, roles, ownership, or admin actions;
- secrets, credentials, sensitive/personal/payment data;
- public APIs, webhooks, callbacks, uploads, CORS, or headers;
- database queries, command execution, templates, redirects, or untrusted input;
- dependencies with security impact;
- logging, audit, or sensitive error handling;
- infrastructure, exposed services, deployment, CI credentials, or production access.

If none apply, record the triage result and do not run a deep review by habit.

### 2. Map the Attack Surface

Identify public routes/APIs, auth/session flows, roles, data ownership, uploads/downloads, webhooks, admin surfaces, queries, third-party integrations, exposed services, secrets/configuration, dependencies, logging, and deployment boundaries.

### 3. Review Risk Areas

Check the applicable areas:

```txt
Authentication and session lifecycle
Horizontal/vertical authorization and object ownership
Server-side input validation and injection risk
API methods, errors, pagination, rate limits, CORS, headers
Frontend token/data exposure and unsafe rendering
Secrets, environment files, logs, and build artifacts
Dependency/runtime vulnerability risk
Container/runtime/network privilege and public exposure
Security logging, auditability, and detection
```

### 4. Choose Safe Evidence

Prefer:

- static code and configuration review;
- dependency audit;
- secret scanning without exposing values;
- HTTP header or CORS inspection;
- auth/authorization checks with owned test records;
- harmless invalid-input checks;
- container/deployment configuration inspection;
- focused regression tests for confirmed defects.

Do not invent successful command results. Use project-supported commands and record limitations.

### 5. Report Findings

For each finding:

```txt
Title:
Severity: critical / high / medium / low / info
Area and affected component:
Evidence:
Impact/failure scenario:
Safe reproduction summary:
Recommended fix:
Validation after fix:
Residual risk:
```

Never include real secrets, tokens, customer data, or exploit-ready payload collections.

## Severity and Merge Effect

```txt
Critical -> immediate realistic compromise or control; blocks merge
High -> privilege escalation, broken authorization, takeover path, major sensitive exposure; blocks merge
Medium -> meaningful abuse path or important misconfiguration; remediate or explicitly accept risk
Low -> hardening or limited-impact issue; may be tracked when non-blocking
Info -> observation or future improvement
```

Any corrective commit affecting the reviewed surface invalidates relevant evidence and requires repeated review on the current PR head SHA.

## Role Boundary

- `security-by-design` prevents defects during planning/implementation.
- Executor agents implement fixes and regression tests.
- `securing-apps` independently reviews, classifies, and validates.
- `qa-github-actions` independently assesses overall acceptance/CI/merge readiness.

## Output

```txt
Security review result:
Authorization/environment:
Reviewed head SHA:
Attack surface reviewed:
Findings by severity:
Evidence/tests executed:
Fixes required:
Validation after fixes:
Merge effect:
Residual risks:
```