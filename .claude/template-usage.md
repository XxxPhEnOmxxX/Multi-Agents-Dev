# Template Usage Guide

Issue: #5  
Related updates: #14, #16, #21, #24

## Purpose

Use this repository as a small, reusable, domain-neutral multi-agent foundation, then add project-specific knowledge only inside real project clones.

```txt
Load the minimum context needed now.
Keep detailed guidance available, but not always loaded.
Use one authority per responsibility.
```

## Context Layers

| Layer | Loaded When | Purpose |
| --- | --- | --- |
| `AGENTS.md` | Codex-compatible entrypoint | Thin mandatory workflow and read order |
| `.claude/CLAUDE.md` | Claude Code entrypoint | Compact orchestration kernel |
| Agents | Delegated | Recurring roles, tools, one primary skill |
| Skills | Preloaded once or invoked on demand | Distinct reusable workflows/practices |
| Guides | Planning requires them | Project/feature planning sequence |
| Templates | Specific artifact required | Fill-in `.specs/` and architecture documents |
| References | Material detail required | Shared guidance without automatic skill triggers |
| Prompts | Session start/resume/handoff | Context reconstruction and continuity |

## Base Structure

```txt
project-root/
  AGENTS.md
  .claude/
    CLAUDE.md
    agents/
    skills/
    guides/
    templates/
    references/
    prompts/
    architecture-skill-matrix.md
    agent-skill-governance.md
    context-audit.md
    template-usage.md
  .github/
    ISSUE_TEMPLATE/
    PULL_REQUEST_TEMPLATE.md
```

## First-Time Project Adaptation

1. Inspect language, framework, package manager, tests, build, deployment, architecture, data, security boundaries, domain language, CI/CD, and production risks.
2. Keep `CLAUDE.md` limited to always-relevant project rules and short routing hints.
3. Keep `AGENTS.md` as a thin Codex adapter.
4. Use `project-from-zero.md` and selected project templates only when starting or substantially restructuring a project.
5. Use `feature-planning.md` and selected feature templates when behavior needs traceable specification/design/tasks/validation.
6. Add project-specific skills only after a repeated workflow with a precise trigger exists.
7. Add agents only for recurring roles requiring distinct judgment, permissions, and outputs.
8. Keep vendor/platform/domain procedures in the project clone, not the generic base.

## Mandatory Delivery

Every implementation or alteration of executable behavior follows the 17-step lifecycle owned by `orchestrating-agents`. The detailed source is:

```txt
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
```

The orchestrator also owns agent count, model class, sequencing, correction routing, merge, closure, and handoff. Use its delegation matrix when routing is unclear.

## Planning and Specification

Guides/templates own planning artifacts directly; there is no separate delivery skill between planning and orchestration.

```txt
project-from-zero guide + project templates -> project decisions and roadmap
feature-planning guide + feature templates -> context/spec/design/tasks/validation
orchestrating-agents -> issue, branch, execution, draft PR, reviews, CI, merge, closure
```

For feature scope:

```txt
Small -> inline criterion + atomic steps + gates
Medium -> concise spec/design + task checklist
Large -> full context/spec/design/tasks/validation artifacts
Complex -> full artifacts + explicit gray-area decisions, phases, UAT, continuity
```

Do not load every guide or template. Read only the phase and artifacts needed.

## Skill Loading

Exactly one primary skill is preloaded per agent:

| Agent | Primary Skill |
| --- | --- |
| `software-architect` | `architecting-systems` |
| `backend-specialist` | `building-backend-apis` |
| `frontend-specialist` | `designing-frontend` |
| `security-engineer` | `securing-apps` |
| `qa-engineer` | `qa-github-actions` |
| `devops-engineer` | `managing-infrastructure` |

On-demand practices:

```txt
ddd-modeling
clean-hexagonal-architecture
cqrs
security-by-design
testing-strategy
test-driven-development
```

Shared maintainability/refactoring guidance is a reference:

```txt
.claude/references/coding-principles.md
```

Use a skill or reference only when its distinct responsibility materially improves the task.

## Responsibility Boundaries

```txt
orchestrating-agents -> delivery lifecycle and routing
architecting-systems -> architecture options/trade-offs
clean-hexagonal-architecture -> layers, dependencies, ports/adapters
testing-strategy -> what/where/how to test
test-driven-development -> implementation order
qa-github-actions -> independent QA, CI, merge recommendation
security-by-design -> preventive implementation/design controls
securing-apps -> independent Security review
```

## Permission Tiers

| Tier | Agents | Default Behavior |
| --- | --- | --- |
| Review/planning | architect, Security, QA | Inspect, test, review, recommend; no edit/write by default |
| Implementation | backend, frontend, DevOps | Apply scoped changes after issue, plan, and delegation |

Route fixes from reviewers to an executor unless a project explicitly reassigns permissions.

## Context Budget

| Level | Use When | Load |
| --- | --- | --- |
| S | one small file/task | entrypoint, issue/task, touched file, required gate |
| M | one implementation slice | workflow reference, relevant spec/design/task, touched code, selected practices |
| L | feature planning | feature guide and selected templates; specialists only as needed |
| XL | project/major architecture | project guide/templates, architect, selected reviewers/practices |

Escalate only when scope, risk, or ambiguity requires it.

## Skill/Agent Addition Check

Before adding a skill, ask whether the responsibility already exists, whether a reference or project document is enough, whether the trigger is precise, and whether it applies across multiple project types.

Before adding an agent, require a recurring role with distinct responsibility, judgment, permissions, and output. A checklist or narrow workflow is not an agent.

## Template Change Gate

```txt
[ ] Generic across project types
[ ] Mandatory code lifecycle preserved
[ ] No unnecessary always-loaded context
[ ] One primary preload per agent
[ ] No overlapping skill responsibility or stale reference
[ ] Review/planning permissions unchanged unless explicitly justified
[ ] Long detail lives in skills/guides/templates/references
[ ] Matrix, governance, context audit, and README aligned
[ ] QA, Security, CI, rollback, and follow-up evidence documented
```

## Final Rule

Keep the base smaller. Extend project clones from real recurring needs, and promote a pattern back only after it proves broadly reusable.