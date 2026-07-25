## Workflow state

- [ ] Draft — implementation/review/gates still in progress
- [ ] Ready for review — latest head SHA is ready for final gates
- [ ] Merge approved — every applicable gate below is current and passing

**Latest reviewed head SHA:**

## Linked issue

Use `Closes #N` only when this PR fully completes the issue. Use `Refs #N` for partial delivery.

```txt
Closes #
```

## Request, feasibility, and impact

**Request summary:**

**Why this change is feasible:**

| Impact area | Result |
| --- | --- |
| Architecture / modules | |
| API / contracts | |
| Data / migrations | |
| Security / privacy | |
| Runtime / deployment | |
| Build / CI / dependencies | |
| Backward compatibility | |

## Summary and rationale

What changed and why?

## Scope

What is included?

## Out of scope

What was intentionally not changed?

## Atomic changes

| Task | Behavior or explicit change | Owning module/surface | Commit or files | Result |
| --- | --- | --- | --- | --- |
| T1 | | | | |

## Files and modules changed

List the important files, modules, migrations, workflows, or infrastructure areas changed.

## Agents and skills

### Agents involved

- [ ] software-architect
- [ ] frontend-specialist
- [ ] backend-specialist
- [ ] security-engineer
- [ ] qa-engineer — mandatory for code changes
- [ ] devops-engineer

### Skills used

```txt
orchestrating-agents:
tlc-spec-driven:
testing-strategy:
test-driven-development:
qa-github-actions:
securing-apps:
other:
```

## Development method and evidence

**Selected mode:** `required | regression-first | characterization-first | contract-first | verification-first | exempt`

**Behavior / criterion:**

### RED / initial evidence or replacement gate

```txt
Test/gate:
Command:
Expected result:
Observed result:
Evidence valid:
```

### GREEN / implementation

```txt
Minimum implementation:
Command:
Result:
```

### REFACTOR / final local evidence

```txt
Refactoring:
Relevant suite:
Result:
```

## Module test ownership

| Test | Owning module | Module test root | Actual path | Planned path followed? | Cross-module scope |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

- [ ] Every automated test source file is inside its owning module's `tests/` root
- [ ] Internal test paths follow the approved plan or an existing module convention
- [ ] No generic root test folder was introduced to avoid ownership
- [ ] No automated test applies; replacement gate is documented

## Local tests and gates

| Gate | Command | Result | Evidence / notes |
| --- | --- | --- | --- |
| Focused test / replacement gate | | pass / fail / not available | |
| Module / regression tests | | pass / fail / not available | |
| Integration / contract | | pass / fail / not available | |
| Architecture | | pass / fail / not available | |
| Lint | | pass / fail / not available | |
| Typecheck | | pass / fail / not available | |
| Build | | pass / fail / not available | |
| Migration/config/smoke | | pass / fail / not available | |

Unavailable gates are not passes. Explain equivalent evidence and residual risk.

## Mandatory QA review

**QA depth:** light / standard / critical

**Reviewer / agent:**

**Reviewed head SHA:**

```txt
Acceptance criteria:
Test adequacy and placement:
TDD/replacement-gate evidence:
Regression risk:
Scope/documentation/rollback:
QA decision: pass / pass with non-blocking notes / blocked / needs investigation
Merge recommendation:
```

- [ ] QA evidence applies to the latest relevant head SHA
- [ ] Later commits did not invalidate QA evidence, or affected QA gates were repeated

## Security triage and review

**Security risk:** none / low / medium / high / critical

**Affected surfaces:**

**Full Security review required:** yes / no

**Reason:**

**Reviewer / agent, when required:**

**Reviewed head SHA:**

| Finding | Severity | Status | Evidence / risk acceptance / follow-up |
| --- | --- | --- | --- |
| | | | |

- [ ] No critical or high finding remains open
- [ ] Medium findings are remediated or have explicit authorized risk acceptance
- [ ] Low/informational deferred findings have follow-up issues when needed
- [ ] Security evidence applies to the latest relevant head SHA
- [ ] No secrets, tokens, private keys, credentials, or customer data are included
- [ ] Sensitive access was not used, or approval is documented in the issue

## GitHub Actions / CI

**PR head SHA inspected:**

| Workflow / check | Result | Run/evidence | Required? |
| --- | --- | --- | --- |
| | pass / fail / pending / unavailable | | |

- [ ] Required Actions pass for the latest head SHA
- [ ] Actions are unavailable and an explicit temporary CI exception is documented below

### Temporary CI exception, only when unavailable

```txt
CI status: unavailable
Reason:
Equivalent local commands and evidence:
Residual risk:
Follow-up CI issue:
Authorized acceptance, when required:
```

Unavailable CI must never be described as passing.

## Corrections and revalidation

| Trigger | Root cause | Correction | Gates repeated | Latest result |
| --- | --- | --- | --- | --- |
| local/QA/Security/review/CI/conflict/stale evidence | | | | |

- [ ] All blocking review threads are resolved
- [ ] Every affected local, QA, Security, and CI gate was repeated after relevant commits
- [ ] Merge conflicts are resolved and revalidated

## Documentation updated

- [ ] README/docs updated where needed
- [ ] Specs/STATE/ADRs updated where needed
- [ ] Architecture/API/data/migration/infra notes updated where needed
- [ ] Run/test/deploy commands documented where needed
- [ ] Comments added only for non-obvious behavior
- [ ] No documentation update needed — reason:

## Risks and rollback

**Residual risks:**

**Rollback / mitigation:**

## Follow-up work

- [ ] None
- [ ] Follow-up issues:

## Final merge gate

A failed, missing, stale, pending, cancelled, or unresolved required gate blocks merge.

- [ ] Issue is linked and PR scope matches it
- [ ] Acceptance criteria are satisfied
- [ ] Branch targets the correct base and has no unresolved conflict
- [ ] Atomic implementation is complete
- [ ] Required local gates pass
- [ ] QA is pass or accepted pass-with-non-blocking-notes
- [ ] Security triage is recorded
- [ ] Required Security review passes or accepted risk is documented
- [ ] Required GitHub Actions pass on the latest head SHA
- [ ] Any CI exception is explicit, justified, and authorized
- [ ] No blocking review thread or finding remains
- [ ] PR documentation is complete and current
- [ ] Rollback and follow-up issues are documented
- [ ] PR is ready to leave draft state

## Post-merge confirmation

Complete after merge in the issue, PR comment, or handoff record:

- [ ] Merge reached the intended base branch
- [ ] Merge commit recorded
- [ ] Issue closure state confirmed
- [ ] Follow-up issues created/linked
- [ ] `.specs/STATE.md` or handoff updated when present
- [ ] Remote/local branch removed when safe, or cleanup blocker reported
