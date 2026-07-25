# Agent and Skill Governance

Issue: #5  
Related optimizations: #21, #24  
Related TDD practice: #18

## Purpose

Keep the base template small, reusable, domain-neutral, and free of overlapping agents, skills, or workflow authorities.

Project-specific behavior belongs in project clones unless it is proven reusable across many project types.

## Choose the Smallest Artifact

| Artifact | Use When | Avoid When |
| --- | --- | --- |
| Agent | Recurring role needs independent judgment, permissions, review responsibility, and distinct output | A checklist, convention, narrow workflow, or knowledge package is enough |
| Skill | Repeatable workflow/practice needs a precise trigger and materially changes execution | Another skill already owns the responsibility or a reference is sufficient |
| Guide/template | Planning sequence or fill-in project/feature artifact is needed | Runtime execution or independent review is the responsibility |
| Reference | Shared detail should be read only when materially relevant and does not need automatic invocation | The content is a distinct repeatable workflow with a clear trigger |
| `CLAUDE.md` / `AGENTS.md` | Rule is global, short, and always relevant | Content is long, specialized, or useful only for some tasks |

## Non-Overlap Rule

Every responsibility has one primary authority:

```txt
orchestrating-agents -> delivery lifecycle, agent/model routing, gate state, merge, closure
project/feature guides + templates -> planning and .specs artifacts
architecting-systems -> architecture options and trade-offs
clean-hexagonal-architecture -> layers, dependencies, ports, adapters
testing-strategy -> what/where/how to test
test-driven-development -> implementation order
qa-github-actions -> independent QA, CI, merge recommendation
security-by-design -> preventive security decisions
securing-apps -> independent Security review
```

Do not create a new skill that merely wraps, renames, sequences, or repeats an existing authority.

## Base Template Boundary

The base may include universal roles, architecture/testing/security practices, orchestration/safety, context economy, generic infrastructure, and stack-neutral planning guides/templates.

It should not include company-, domain-, vendor-, cloud-, Docker-, Kubernetes-, n8n-, ERP-, telecom-, or product-specific workflows unless clearly isolated as optional examples or project-clone extensions.

## Tool Permission Tiers

| Tier | Agents | Default Tools | Reason |
| --- | --- | --- | --- |
| Review/planning | architect, Security, QA | `Read`, `Glob`, `Grep`, `Bash`, `Skill` | Inspect, test, review, recommend; do not silently implement |
| Implementation | backend, frontend, DevOps | Read/search, shell, edit/write, skills | Apply scoped changes after issue, planning, and delegation |

If a review agent finds a gap, route the fix to the relevant executor unless a project explicitly changes the role.

## Skill Authoring Standard

A skill should normally contain:

```txt
frontmatter with a precise description/trigger
purpose and responsibility boundary
use/do-not-use guidance
workflow
expected output
references only when needed
```

Rules:

- One clear responsibility per skill.
- Description must distinguish the skill from adjacent skills.
- Keep `SKILL.md` as a concise spine; move optional depth to references.
- Do not preload more than one primary skill per agent.
- Do not make a skill merely for general advice; use a shared reference.
- Before adding, compare triggers and outputs against the existing 13-skill catalog.
- Remove or migrate obsolete references when renaming/deleting a skill.

## Planning and Specification Rule

Project and feature specification is handled directly by guides and templates:

```txt
project-from-zero.md + project templates
feature-planning.md + feature templates
```

These artifacts may create `.specs/` context, spec, design, tasks, validation, STATE, and lessons. They do not replace the mandatory issue/branch/PR/review/CI/merge lifecycle owned by the orchestrator.

## TDD Rule

```txt
testing-strategy -> choose what, where, and how to test
test-driven-development -> order applicable implementation through the selected mode
qa-github-actions -> independently verify evidence and readiness
```

Keep TDD on demand. Executor agents own failing tests and implementation. Review agents assess applicability, adequacy, and evidence without becoming default authors.

## Security Rule

```txt
security-by-design -> preventive decisions during design/implementation
securing-apps -> independent authorized review, findings, severity, validation
```

A low-risk triage may conclude that full Security review is unnecessary. Do not load the full review skill without a relevant risk surface.

## Shared Reference Rule

Use `.claude/references/coding-principles.md` for general maintainability/refactoring guidance. Do not recreate a broad code-quality skill unless real usage proves a distinct workflow beyond executor practices and QA review.

## Infrastructure Extension Rule

Keep `managing-infrastructure` platform-neutral. Add vendor/platform-specific operational skills only in project clones and promote them back only after broad reuse is proven.

## Change Checklist

```txt
[ ] Belongs in generic base, not project clone
[ ] Does not increase always-loaded context unnecessarily
[ ] Preserves one primary preload per agent
[ ] Has one responsibility and precise trigger
[ ] Does not duplicate/wrap an existing authority
[ ] Could not be a guide, template, or reference instead
[ ] Permissions remain least-privilege
[ ] Deleted/renamed skill names and paths have zero live references
[ ] Matrix, README, context audit, agents, guides, and templates are aligned
[ ] Mandatory workflow, validation, rollback, and residual risk are documented
```