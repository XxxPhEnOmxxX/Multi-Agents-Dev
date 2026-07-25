## Workflow state

- [ ] Draft — implementation/review/gates in progress
- [ ] Ready for review — latest head SHA ready for final gates
- [ ] Merge approved — every applicable gate is current and accepted

**Latest reviewed head SHA:**

## Linked issue

Use `Closes #N` only for complete delivery; use `Refs #N` for partial work.

```txt
Closes #
```

## Request, feasibility, and impact

**Request summary:**

**Why feasible:**

| Impact area | Result |
| --- | --- |
| Architecture / modules | |
| API / contracts | |
| Data / migrations | |
| Security / privacy | |
| Runtime / deployment | |
| Build / CI / dependencies | |
| Compatibility | |

## Summary and rationale

## Scope

## Out of scope

## Atomic changes

| Task | Behavior or explicit change | Owning module/surface | Commit/files | Result |
| --- | --- | --- | --- | --- |
| T1 | | | | |

## Files and modules changed

## Planning/spec artifacts

```txt
Issue:
STATE/decisions:
Feature context/spec/design/tasks/validation:
Guides/templates used:
```

## Agents, models, skills, and references

### Agents/model classes

```txt
software-architect:
frontend-specialist:
backend-specialist:
security-engineer:
qa-engineer (mandatory for code):
devops-engineer:
```

### Distinct skills/practices

```txt
orchestrating-agents:
ddd-modeling:
clean-hexagonal-architecture:
cqrs:
security-by-design:
testing-strategy:
test-driven-development:
qa-github-actions:
securing-apps:
other:
```

### References

```txt
delegation matrix:
coding-principles:
other:
```

## Development method and evidence

**Mode:** `required | regression-first | characterization-first | contract-first | verification-first | exempt`

**Behavior / criterion:**

### RED / initial evidence or replacement gate

```txt
Test/gate:
Command:
Expected:
Observed:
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

| Test | Owning module | Test root | Actual path | Planned path? | Cross-module scope |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

- [ ] Tests are inside owning module `tests/` roots
- [ ] Internal paths follow approved module/feature planning
- [ ] Cross-module owner/composition module is explicit
- [ ] No generic root test directory avoids ownership
- [ ] No automated test applies; replacement gate documented

## Local tests and gates

| Gate | Command | Result | Evidence/notes |
| --- | --- | --- | --- |
| Focused test / replacement | | pass / fail / not available | |
| Module / regression | | pass / fail / not available | |
| Integration / contract | | pass / fail / not available | |
| Architecture / boundary | | pass / fail / not available | |
| Lint | | pass / fail / not available | |
| Typecheck | | pass / fail / not available | |
| Build | | pass / fail / not available | |
| Migration/config/smoke | | pass / fail / not available | |

Unavailable gates are not passes.

## Mandatory QA review

**Depth:** light / standard / critical

**Reviewer:**

**Reviewed head SHA:**

```txt
Acceptance criteria:
Scope and atomicity:
Test design/adequacy/placement:
TDD/replacement evidence:
Regression risk:
Local gates and CI:
Documentation/rollback:
Decision: pass / pass with notes / blocked / needs investigation
Merge recommendation:
```

- [ ] QA applies to latest relevant SHA
- [ ] Affected QA was repeated after later commits

## Security triage and independent review

**Risk:** none / low / medium / high / critical

**Affected surfaces:**

**Preventive `security-by-design` used:** yes / no / not applicable

**Independent `securing-apps` review required:** yes / no

**Reason:**

**Reviewer / reviewed SHA when required:**

| Finding | Severity | Status | Evidence / acceptance / follow-up |
| --- | --- | --- | --- |
| | | | |

- [ ] No critical/high finding remains
- [ ] Medium findings remediated or explicitly accepted
- [ ] Deferred low/info findings tracked when needed
- [ ] Security evidence applies to latest relevant SHA
- [ ] No secrets, credentials, keys, or customer data included
- [ ] Sensitive access unused or approved in issue

## GitHub Actions / CI

**PR head SHA inspected:**

| Workflow/check | Result | Run/evidence | Required? |
| --- | --- | --- | --- |
| | pass / fail / pending / unavailable | | |

- [ ] Required Actions pass on latest SHA
- [ ] Actions unavailable; explicit exception below

### CI exception

```txt
CI status: unavailable
Reason:
Equivalent local evidence:
Residual risk:
Follow-up issue:
Authorized acceptance when required:
```

Unavailable CI is never passing.

## Corrections and revalidation

| Trigger | Root cause | Correction/owner | Gates repeated | Latest result |
| --- | --- | --- | --- | --- |
| local/QA/Security/review/CI/conflict/stale evidence | | | | |

- [ ] Blocking review threads resolved
- [ ] Affected local/QA/Security/CI evidence repeated after relevant commits
- [ ] Conflicts resolved and revalidated

## Documentation, STATE, and lessons

- [ ] README/docs updated where needed
- [ ] Specs/STATE/ADRs updated where needed
- [ ] Architecture/API/data/migration/infra notes updated where needed
- [ ] Commands/runbooks updated where needed
- [ ] Grounded reusable lessons recorded where appropriate
- [ ] No documentation update needed — reason:

## Risks and rollback

**Residual risks:**

**Rollback / mitigation:**

## Follow-up work

- [ ] None
- [ ] Follow-up issues:

## Final merge gate

A failed, missing, stale, pending, cancelled, or unresolved required gate blocks merge.

- [ ] Issue linked and scope matches
- [ ] Criteria satisfied
- [ ] Correct base and no unresolved conflict
- [ ] Atomic implementation complete
- [ ] Required local gates pass
- [ ] QA passes or accepted non-blocking notes remain
- [ ] Security triage recorded
- [ ] Required independent Security review passes/risks accepted
- [ ] Required Actions pass on latest SHA
- [ ] Any CI exception is explicit and authorized
- [ ] No blocking thread/finding remains
- [ ] PR documentation is current
- [ ] Rollback and follow-ups documented
- [ ] PR ready to leave draft

## Post-merge confirmation

- [ ] Merge reached intended base
- [ ] Merge commit recorded
- [ ] Issue closure confirmed
- [ ] Follow-ups created/linked
- [ ] STATE/handoff/lessons updated when present
- [ ] Branch removed when safe or blocker reported