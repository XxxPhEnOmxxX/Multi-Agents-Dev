---
name: qa-github-actions
description: Use for independent acceptance-criteria validation, regression-risk review, GitHub Actions inspection, CI failure diagnosis, PR quality gates, release readiness, and evidence-based merge recommendations. Use `testing-strategy` separately when the test scope, level, fixtures, doubles, ownership, or placement must be designed.
---

# QA and GitHub Actions

## Purpose

Independently determine whether a change satisfies its approved criteria and is safe to merge or release based on current, trustworthy evidence.

This skill owns QA evidence and CI/merge assessment. It does not own production implementation or initial test-suite design.

## Evidence Rule

Do not report validation without evidence such as:

- local test results;
- lint, typecheck, build, migration, architecture, or configuration gates;
- GitHub Actions checks, jobs, logs, and artifacts;
- focused smoke/manual/UAT notes;
- screenshots or artifacts when applicable;
- acceptance criteria mapped to observed behavior;
- TDD or replacement-gate evidence;
- module test ownership and placement review.

If evidence is unavailable, state the limitation and residual risk.

## QA Depth

```txt
Light -> low-risk internal, docs/copy/visual/config with narrow impact
Standard -> feature, bug fix, API, UI behavior, data flow, integration
Critical -> auth, authorization, sensitive data, public API, migration, deploy, infrastructure, security
```

Every code change receives independent QA; depth is proportional to risk.

## Workflow

1. Identify issue, scope, acceptance criteria, risks, and latest PR head SHA.
2. Confirm implementation and tests remain inside approved scope and module boundaries.
3. Inspect the selected development mode and TDD/replacement-gate evidence.
4. Run or inspect available local gates; do not invent commands or results.
5. Inspect GitHub Actions for the latest head SHA when configured.
6. Diagnose failures from the first meaningful error.
7. Map each acceptance criterion and important edge case to evidence.
8. Review regression risk, skipped/deleted tests, test placement, and stale evidence.
9. Produce a merge recommendation.
10. After corrective commits, repeat every affected QA and CI check.

Use `testing-strategy` only when QA discovers that what/where/how to test is missing or inadequate. Strategy design and independent QA remain separate responsibilities.

## GitHub Actions Inspection

Review applicable workflow triggers, branch filters, permissions, runtime versions, package-manager commands, caching, matrix need, secrets handling, artifacts, concurrency, and actionable failure output.

Failure classifications:

```txt
code -> implemented behavior is wrong
test -> expectation/setup is wrong or flaky
workflow -> YAML, permission, cache, matrix, secret, or setup problem
infrastructure -> runner, registry, network, mirror, or external outage
unknown -> evidence insufficient
```

For each failure record workflow, job, step, first failing command, meaningful error, likely cause, owner, and retest scope.

Unavailable CI is not passing. Record the exception, equivalent local evidence, residual risk, and follow-up issue.

## QA Decision

```txt
Pass -> all required current evidence passes
Pass with notes -> core requirements pass; only accepted non-blocking risks remain
Blocked -> required evidence is missing/failed/stale or a blocking gap exists
Needs investigation -> cause/evidence remains uncertain
```

Do not approve merge using results from an older relevant PR diff.

## Output

```txt
QA result and depth:
Reviewed head SHA:
Acceptance criteria status:
Development-method evidence:
Module test ownership/placement:
Local gates:
GitHub Actions/CI exception:
Failures and owners:
Regression risks:
Required corrections/retest:
Merge recommendation:
```