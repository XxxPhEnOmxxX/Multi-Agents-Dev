# Claude Code Context Audit

Issue: #1  
Related updates: #3, #5, #14, #16, #18, #19, #21, #24

## Goal

Reduce context waste while preserving mandatory delivery, architecture, implementation, testing, Security, QA, and continuity guidance through the smallest appropriate artifact.

## Current Decisions

```txt
1. Keep CLAUDE.md compact and always relevant.
2. Keep AGENTS.md as a thin Codex adapter.
3. Preload exactly one primary operational skill per specialist agent.
4. Invoke only distinct on-demand practices required by the current step.
5. Put project/feature specification in guides and templates, not a duplicate delivery skill.
6. Keep agent/model routing inside orchestrating-agents.
7. Keep general coding advice in a reference, not a broad automatic skill.
8. Combine Clean and Hexagonal guidance because this template uses them as one structural boundary decision.
9. Keep preventive Security separate from independent Security review.
10. Keep test design separate from TDD implementation order and independent QA/CI.
11. Keep the full 17-step lifecycle in one orchestration reference.
12. Keep project-specific domain/vendor/platform knowledge out of the base template.
```

## Repository Context Topology

### Entrypoints

```txt
.claude/CLAUDE.md -> compact Claude orchestration kernel
AGENTS.md -> thin Codex-compatible adapter
README.md -> human overview
```

### Mandatory Delivery Authority

```txt
.claude/skills/orchestrating-agents/SKILL.md
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
.claude/skills/orchestrating-agents/references/delegation-matrix.md
```

The orchestrator owns feasibility, issue/branch/draft-PR state, agent/model routing, permission gates, review/CI sequencing, corrections, merge, closure, and handoff.

### Planning and Continuity

```txt
.claude/prompts/bootstrap.md
.claude/guides/project-from-zero.md
.claude/guides/feature-planning.md
.claude/templates/project/
.claude/templates/feature/
.specs/ artifacts in target projects
```

Guides/templates directly own project and feature context, spec, design, tasks, validation, STATE, and grounded lessons. There is no separate spec-driven delivery skill between planning and orchestration.

### Shared References

```txt
.claude/references/coding-principles.md
.claude/skills/testing-strategy/references/module-test-ownership.md
.claude/skills/test-driven-development/references/
```

References have no automatic skill trigger and are loaded only when their detail materially helps.

## Skill Catalog

The base contains **13 skills**.

### Orchestration

```txt
orchestrating-agents
```

### Primary Operational Skills

```txt
architecting-systems
building-backend-apis
designing-frontend
securing-apps
qa-github-actions
managing-infrastructure
```

### On-Demand Practices

```txt
ddd-modeling
clean-hexagonal-architecture
cqrs
security-by-design
testing-strategy
test-driven-development
```

## Removed or Consolidated Responsibilities

### Routing Consolidation

Agent count, model class, sequencing, cost, and escalation moved into the orchestrator delegation matrix. A separate dispatch skill created an unnecessary routing hop.

### Feature Delivery Consolidation

Specification, design, tasks, validation, UAT, STATE, lessons, and context-sizing guidance moved into project/feature guides, templates, bootstrap, QA, testing, and orchestration authorities. This removes a second complete delivery workflow.

### Code Quality Consolidation

General maintainability principles moved to `.claude/references/coding-principles.md`. Backend, frontend, DevOps, architecture, TDD, and QA already contain their domain-specific quality rules, so a broad quality skill caused trigger overlap.

### Architecture Consolidation

Layer ownership/dependency direction and ports/adapters/external translation are now one `clean-hexagonal-architecture` practice. DDD and CQRS remain separate because they solve domain-modeling and read/write-flow problems.

## Preload Policy

| Agent | Single Primary Skill |
| --- | --- |
| `software-architect` | `architecting-systems` |
| `backend-specialist` | `building-backend-apis` |
| `frontend-specialist` | `designing-frontend` |
| `security-engineer` | `securing-apps` |
| `qa-engineer` | `qa-github-actions` |
| `devops-engineer` | `managing-infrastructure` |

No agent gains a second preload. Review/planning permissions remain read-oriented.

## Responsibility Boundaries

```txt
orchestrating-agents -> lifecycle, routing, current gate state
project/feature guides + templates -> planning and .specs artifacts
architecting-systems -> architecture discovery, options, trade-offs
clean-hexagonal-architecture -> layers, dependencies, ports/adapters
ddd-modeling -> domain language, aggregates, invariants
cqrs -> command/query and read/write flows
security-by-design -> preventive controls during design/implementation
securing-apps -> independent authorized Security review/testing
 testing-strategy -> what, where, and how to test
test-driven-development -> implementation order and evidence
qa-github-actions -> independent criteria/CI/merge assessment
coding-principles reference -> general maintainability advice only when needed
```

## Security Trigger Decision

```txt
during planning/implementation -> security-by-design
mandatory triage -> always recorded for code changes
independent deep review -> securing-apps only when a relevant risk surface exists
```

This avoids loading a full security assessment workflow for a low-risk change while preserving mandatory triage.

## Testing Trigger Decision

```txt
testing-strategy -> choose scope, level, ownership, placement, fixtures, doubles
test-driven-development -> write failing test, minimum code, refactor
qa-github-actions -> independently decide whether evidence and CI support merge
```

No one of these replaces another.

## Module Test Ownership

Keep one short global rule visible:

```txt
every automated test source file -> one owning module -> that module's tests/ root
```

Do not preload a fixed internal tree. Feature/module planning defines paths from actual needs. Cross-module tests require an explicit initiating or composition owner.

## Mandatory Delivery Context

For a code change, load:

```txt
entrypoint
mandatory workflow reference
matching issue and relevant spec/task
current touched code/tests
only required specialist/practice guidance
current draft PR and gate evidence during review
```

Do not load entire agent/skill/guide/template/reference directories.

## Context Budget

```txt
S -> one file/task; entrypoint + issue/task + touched file + gate
M -> one behavior slice; workflow + relevant spec/design/task + touched code + selected practices
L -> feature planning; feature guide + selected templates + specialists only as needed
XL -> project/major architecture; project guide/templates + architect + selected reviewers/practices
```

Escalate context only when risk, ambiguity, or dependencies justify it.

## Documentation Locations

```txt
README.md -> human overview and 13-skill catalog
AGENTS.md -> thin Codex entrypoint
CLAUDE.md -> compact Claude kernel
mandatory-code-change-workflow.md -> lifecycle source of truth
delegation-matrix.md -> agent/model routing
bootstrap.md -> session reconstruction and handoff
project/feature guides + templates -> planning artifacts
coding-principles.md -> shared maintainability reference
architecture-skill-matrix.md -> topology/preloads/permissions
agent-skill-governance.md -> extension and non-overlap rules
context-audit.md -> context-economy decisions
```

## Ongoing Rules

```txt
- Keep entrypoints concise.
- Keep exactly one primary preload per agent.
- Add no skill that wraps or repeats another authority.
- Prefer a reference for general advice without a distinct workflow.
- Prefer guides/templates for planning artifacts.
- Keep routing in the orchestrator.
- Keep QA mandatory and independent.
- Keep Security triage mandatory and deep review risk-based.
- Keep test design, TDD, and QA separate.
- Keep the module test-root rule without a universal internal tree.
- Remove every live reference when deleting or renaming a skill.
- Preserve least-privilege agent tools.
- Keep the base stack-, vendor-, and domain-neutral.
```
