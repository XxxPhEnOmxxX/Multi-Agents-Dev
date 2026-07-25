# Multi-Agent Development Guides

## Purpose

This directory contains short, on-demand planning spines for project inception and feature planning.

Detailed fill-in artifacts live in `.claude/templates/`. Guides are not imported into `CLAUDE.md`; read them only when the current session needs planning or specification.

## Available Guides

| Guide | Use When |
| --- | --- |
| `project-from-zero.md` | Turning a raw idea into project decisions, architecture, roadmap, STATE, and feature-planning inputs |
| `feature-planning.md` | Defining context, specification, design, atomic tasks, validation plan, and implementation issue for one feature |

## Related Templates

| Directory | Outputs |
| --- | --- |
| `.claude/templates/project/` | Project brief, vision, rules, architecture, domain, UI/UX, integrations, security, roadmap, STATE |
| `.claude/templates/feature/` | Feature context, spec, design, tasks, validation |

Open only the guide phase and templates required by the current scope.

## Responsibility Boundaries

| File / Area | Responsibility |
| --- | --- |
| `.claude/CLAUDE.md` | Compact always-loaded Claude orchestration kernel |
| `AGENTS.md` | Thin Codex-compatible entrypoint |
| `.claude/prompts/bootstrap.md` | Session reconstruction, workflow state, continuity, and handoff |
| `.claude/guides/` + `.claude/templates/` | Project and feature planning artifacts |
| `.claude/skills/orchestrating-agents/` | Mandatory issue/branch/draft-PR/review/CI/merge/closure lifecycle and agent/model routing |
| Specialist agents and practice skills | Distinct architecture, implementation, testing, Security, QA, or infrastructure concerns |

Planning guides do not implement code and do not replace the mandatory delivery workflow.

## Usage

```txt
new session -> entrypoint + bootstrap as needed
new project -> project-from-zero + selected project templates
new feature -> feature-planning + selected feature templates
code implementation -> orchestrating-agents mandatory workflow + selected executor/practices
independent QA -> qa-github-actions
independent Security review -> securing-apps when triage requires it
```

Do not preload all guides, templates, skills, or references.

## Learning Rule

Explain only concepts that materially affect the current decision:

```txt
Concept -> Why it matters -> Common mistake -> How this project applies it -> How to validate
```

Do not turn every implementation session into a tutorial.