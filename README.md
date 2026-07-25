# Multi-Agents Dev Template

A reusable multi-agent development template for Claude Code, Codex, and other coding-agent workflows.

This repository provides a generic agent, skill, prompt, guide, and template structure that can be cloned into different software projects, then adapted with project-specific rules only when the real project needs them.

The template is intentionally domain-neutral. It is not tied to ERP systems, telecom systems, SaaS products, marketplaces, mobile apps, infrastructure vendors, automation platforms, or any specific company workflow.

---

## Core Idea

Use a small stable set of specialist agents and reusable skills to support software delivery without overloading model context.

```txt
AGENTS.md -> thin Codex-compatible entrypoint
.claude/CLAUDE.md -> short Claude Code orchestration kernel
agents -> recurring specialist roles
skills -> reusable practices and workflows
prompts -> reusable session bootstrap policies
guides -> short on-demand planning spines
templates -> fill-in documents loaded only when needed
reference docs -> detailed guidance loaded only when needed
```

Principles:

1. Keep always-loaded context small.
2. Use agents for recurring responsibilities.
3. Use skills for repeatable practices invoked on demand.
4. Use guides and templates for project/feature planning without bloating `CLAUDE.md`.
5. Use `AGENTS.md` only as a thin Codex adapter, not a duplicate of `.claude/`.
6. Separate orchestration, test strategy, TDD execution, QA/CI, Security review, and spec-driven delivery.
7. Make every code change traceable from request through issue closure and handoff.

---

## Repository Structure

```txt
AGENTS.md
.claude/
  CLAUDE.md
  agents/
  skills/
  prompts/
  guides/
  templates/
    project/
    feature/
  architecture-skill-matrix.md
  agent-skill-governance.md
  context-audit.md
  template-usage.md
.github/
  ISSUE_TEMPLATE/
  PULL_REQUEST_TEMPLATE.md
```

| Path | Purpose |
| --- | --- |
| `AGENTS.md` | Thin Codex-compatible repository entrypoint. Keep minimal. |
| `.claude/CLAUDE.md` | Always-loaded orchestration kernel for Claude Code. Keep short. |
| `.claude/agents/` | Specialist subagents with role prompts, tool permissions, and one preloaded primary skill. |
| `.claude/skills/` | Reusable workflows, architecture practices, quality practices, and operational skills. |
| `.claude/prompts/` | Reusable session bootstrap policies loaded only when needed. |
| `.claude/guides/` | Short on-demand guides for project inception and feature planning. |
| `.claude/templates/` | Fill-in project and feature templates opened only when needed. |
| `.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md` | Detailed mandatory lifecycle for every implementation or alteration of code. |
| `.claude/architecture-skill-matrix.md` | Human-readable map of agents, preloaded skills, on-demand skills, and tool tiers. |
| `.claude/agent-skill-governance.md` | Rules for deciding when to add an agent, skill, global rule, or reference document. |
| `.claude/context-audit.md` | Documentation of context economy decisions and always-loaded vs on-demand content. |
| `.claude/template-usage.md` | Detailed guide for cloning, adapting, and maintaining this template. |

---

## Included Agents

The template keeps the number of agents stable. Add a new agent only when a project introduces a recurring responsibility that cannot be represented well as a skill.

| Agent | Role | Default tier |
| --- | --- | --- |
| `software-architect` | Feasibility, architecture, boundaries, trade-offs, DDD, Clean/Hexagonal/CQRS, migrations, testability. | Review/planning |
| `backend-specialist` | APIs, services, validation, persistence, jobs, integrations, backend tests, TDD implementation. | Implementation |
| `frontend-specialist` | UI, UX, responsive behavior, accessibility, design systems, observable UI behavior. | Implementation |
| `security-engineer` | Security triage/review, threat modeling, auth, permissions, secrets, sensitive data, findings. | Review/planning |
| `qa-engineer` | Mandatory code-change QA, test strategy, acceptance criteria, TDD evidence, CI, release/merge readiness. | Review/planning |
| `devops-engineer` | Infrastructure, cloud/VPS/bare metal, containers, orchestration, CI/CD, networking, observability, production ops. | Implementation |

---

## Included Skills

Each agent preloads only one primary operational skill. Architecture, practice, and delivery skills remain on demand.

| Skill | Purpose |
| --- | --- |
| `orchestrating-agents` | Mandatory 17-step code lifecycle, issue/branch/PR state, delegation, review sequencing, merge gates, closure, and handoff. |
| `smart-dispatch` | Model/task routing and choosing the smallest useful agent team. |
| `architecting-systems` | System architecture, trade-offs, module boundaries, migrations, runtime views. |
| `building-backend-apis` | Backend APIs, services, validation, persistence, integrations, jobs. |
| `designing-frontend` | Product UI, UX, responsive behavior, interface states, design-system consistency. |
| `securing-apps` | Defensive risk-based Security review and validation. |
| `qa-github-actions` | Mandatory QA evidence, CI inspection, Actions diagnosis, and merge recommendation. |
| `managing-infrastructure` | Infrastructure, deployment, runtime, CI/CD, networking, secrets, backups, and observability. |
| `ddd-modeling` | Domain language, bounded contexts, aggregates, value objects, invariants. |
| `clean-architecture` | Layer ownership and dependency direction. |
| `hexagonal-architecture` | Ports, adapters, gateways, repositories, and anti-corruption layers. |
| `cqrs` | Command/query separation and read/write flow design. |
| `code-quality` | Maintainability, naming, cohesion, error handling, type safety. |
| `security-by-design` | Auth, permissions, secrets, validation, logging, sensitive-data boundaries. |
| `testing-strategy` | Test scope, type, fixtures, doubles, risk coverage, module ownership, and placement. |
| `test-driven-development` | RED/GREEN/REFACTOR or explicit replacement modes for applicable implementation. |
| `tlc-spec-driven` | Spec, design, atomic tasks, execution, validation, `.specs/` continuity, and lessons. |

### Responsibility flow

```txt
orchestrating-agents -> own the complete delivery lifecycle and gate state
tlc-spec-driven -> specify, design, task, execute, and validate the feature
testing-strategy -> choose what/where to test and module ownership
test-driven-development -> drive applicable atomic implementation cycles
qa-github-actions -> independent QA and CI/merge recommendation
securing-apps -> risk-based defensive Security review
```

TDD is not a separate agent. QA review is mandatory for every code change. Security triage is mandatory, while full Security review depends on risk.

---

## Mandatory Workflow for Every Code Change

Every implementation or alteration of code must follow all 17 steps:

```txt
1. Receive and classify request
2. Perform initial feasibility triage
3. Locate or create issue
4. Plan impact, execution, tests, agents, and skills
5. Create issue-linked branch
6. Execute atomic tasks
7. Run local tests and gates
8. Push and open draft PR
9. Execute mandatory QA review
10. Execute Security review according to risk
11. Run or inspect GitHub Actions
12. Correct failures and repeat affected gates
13. Finalize structured PR documentation
14. Approve merge
15. Merge
16. Confirm issue closure
17. Update handoff and remove branch
```

The workflow applies to:

- application and library code;
- automated tests;
- scripts, jobs, CLIs, and generators;
- migrations and executable seed logic;
- GitHub Actions and CI/CD code;
- infrastructure-as-code and deployment automation;
- configuration and dependencies that alter executable behavior;
- generated code included in a deliverable.

Small or urgent changes do not bypass the workflow. They may use a short plan, QA light, and a low/not-applicable Security result, but issue, branch, draft PR, QA, Security triage, CI handling, merge gate, closure confirmation, and handoff remain mandatory.

Detailed step entry/exit criteria, correction loops, severity rules, CI exceptions, and gate-freshness requirements live in:

```txt
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
```

### Gate rules

- Direct code changes on the default branch are prohibited.
- The draft PR is opened before final QA, Security, and CI decisions.
- Every required review/check must apply to the latest relevant PR head SHA.
- Later commits require repetition of affected local, QA, Security, and CI gates.
- Missing or unavailable GitHub Actions are not passing; use an explicit temporary exception with equivalent local evidence and a follow-up issue.
- Failed, missing, stale, pending, cancelled, or unresolved required gates block merge.
- Issue closure and branch cleanup must be confirmed after merge.

---

## Tool Permission Model

| Tier | Agents | Default behavior |
| --- | --- | --- |
| Review/planning | `software-architect`, `security-engineer`, `qa-engineer` | Inspect, test, review, and recommend without directly editing files. |
| Implementation | `backend-specialist`, `frontend-specialist`, `devops-engineer` | Apply scoped changes after planning and delegation. |

Review/planning agents remain read-oriented by default. The mandatory workflow does not broaden tool permissions or add skill preloads.

---

## How to Use This Template

1. Copy `.claude/` into the target project.
2. Copy `AGENTS.md` when Codex-compatible workflows are needed.
3. Copy/adapt `.github/ISSUE_TEMPLATE/task.md` and `.github/PULL_REQUEST_TEMPLATE.md`.
4. Keep base agents unless the project clearly needs a new recurring role.
5. Keep `.claude/CLAUDE.md` short and global.
6. Use `.claude/prompts/bootstrap.md` to start/resume sessions.
7. Use `.claude/guides/project-from-zero.md` for project inception.
8. Use `.claude/guides/feature-planning.md` for feature planning.
9. Use `.claude/templates/` to create project and feature specs.
10. Add project-specific skills only after the domain/platform is known.
11. Update `.claude/context-audit.md` when always-loaded context, workflow authority, topology, or preload policy changes.
12. Use `.claude/agent-skill-governance.md` before adding agents or changing permissions.

See `.claude/template-usage.md` for the full adaptation guide.

---

## What Belongs in the Base Template

Good candidates:

- universal software-engineering roles;
- reusable architecture practices;
- security, testing, TDD, infrastructure, QA, and quality practices;
- generic issue, branch, draft PR, review, CI, merge, closure, and handoff workflow;
- generic context-economy and agent-governance rules;
- stack-neutral feature-delivery workflows kept on demand;
- small guide spines and reusable templates.

Poor candidates:

- ERP-, telecom-, payment-, vendor-, cloud-, Docker-, or n8n-specific assumptions;
- company-specific deployment commands;
- project-specific environment variables;
- product-specific domain language;
- one-off workflow details.

Project-specific knowledge belongs in project adaptations.

---

## Maintenance Checklist

Before merging changes to this template, check:

```txt
- Is this generic enough for many software projects?
- Does it increase always-loaded context unnecessarily?
- Does any agent preload more than one primary skill?
- Did tool permissions become broader than necessary?
- Does it preserve the mandatory code-change workflow?
- Does it duplicate orchestrating-agents, testing-strategy, TDD, QA, Security, or SDD responsibilities?
- Should detail live in a reference/template rather than CLAUDE.md?
- Are project-specific examples avoided or clearly optional?
- Is issue, PR, QA, Security, CI, merge, closure, and handoff evidence documented?
```

---

## Current Status

This template is a reusable foundation. Improvements should come from real project usage, while preserving the mandatory delivery lifecycle and keeping specialized detail on demand.
