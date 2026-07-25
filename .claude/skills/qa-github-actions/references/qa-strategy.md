# QA Evidence and Depth Reference

## Purpose

Choose independent QA depth and determine whether the evidence produced by implementation, test design, local gates, and CI is sufficient for the approved change.

This reference does not design the test suite. Invoke `testing-strategy` when test scope, level, ownership, placement, fixtures, or doubles are unclear.

## QA Depth

### Light

Use for low-risk, isolated changes with narrow impact. Review the relevant criterion, focused gate/replacement evidence, scope discipline, documentation, and regression surface.

### Standard

Use for normal features, bug fixes, API/UI behavior, data flows, integrations, and refactors. Require criterion mapping, focused and neighboring tests, module placement, local gates, CI evidence, and rollback/risk review.

### Critical

Use for auth, authorization, sensitive data, public APIs, migrations, deployments, infrastructure, payments, high-traffic paths, or broad shared components. Require negative paths, compatibility/migration/rollback evidence, applicable Security review, complete CI, and stronger regression analysis.

## Evidence by Change Type

### Documentation or text-only

- Clarity and correctness review.
- Link/command/example validation when applicable.
- Explicit replacement gate when no executable behavior changed.

### Frontend behavior

- Acceptance-state mapping: loading, empty, error, success, populated.
- Interaction, validation, permissions, accessibility, and affected responsive states.
- Build/typecheck/lint and critical smoke/E2E evidence when available.

### Backend/API

- Behavior and failure-path evidence.
- API/error/authorization contract evidence.
- Persistence, transaction, race, migration, and compatibility evidence when affected.

### Database/migration

- Apply/validation result, data integrity, indexes/constraints, compatibility, and rollback/mitigation.

### Security-sensitive

- Positive and negative behavior evidence.
- Independent Security review on the current diff when required.
- No sensitive values in logs, artifacts, PR, or client output.

### Infrastructure/deployment

- Configuration validation/dry run where supported.
- Health, exposure, secrets/config, persistence, observability, rollback, and deployment evidence.

## Acceptance-Criteria Mapping

For each important criterion:

```txt
Criterion and spec-defined outcome:
Evidence source and command/check:
Observed result:
Status: pass / fail / not validated
Residual risk:
```

“Looks good” or “tests passed” without mapping is not sufficient.

## Evidence Integrity

Check that:

- evidence applies to the latest relevant PR head SHA;
- test source files have valid module ownership and placement;
- no tests were weakened, deleted, or silently skipped;
- TDD/replacement evidence is valid for the selected mode;
- unavailable gates are explicitly marked and mitigated;
- later commits triggered repetition of affected QA/Security/CI gates;
- manual/UAT evidence records the scenario and observed outcome;
- the PR documents scope, risks, rollback, and follow-ups.

## QA Decisions

```txt
Pass -> all required current evidence supports the criteria and risk is acceptable
Pass with notes -> criteria pass; only accepted non-blocking limitations remain
Blocked -> required evidence is missing, failed, stale, or a blocker remains
Needs investigation -> cause or evidence remains uncertain
```

## Output

```txt
QA depth:
Reviewed head SHA:
Criteria/evidence mapping:
Test adequacy and placement review:
Local and CI gates:
Security-review dependency:
Regression risks:
Limitations/exceptions:
Decision and merge recommendation:
```