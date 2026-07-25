# Claude Code Context Audit

Issue: #1  
Related updates: #3, #5, #12, #14, #16, #18, #19, #21

## Goal

Reduce always-loaded context while preserving detailed behavior through agents, skills, prompts, guides, templates, and reference documents.

The repository must support Claude Code, Codex-compatible workflows, and other coding-agent sessions without forcing every model to load every instruction.

---

## Methodology Applied

```txt
1. Keep CLAUDE.md as a compact Claude Code kernel.
2. Keep AGENTS.md as a thin Codex adapter, not a full duplicate.
3. Move detailed procedures to skills, prompts, guides, templates, or references.
4. Avoid duplicated instructions across always-loaded files.
5. Use smart dispatch for model/agent routing.
6. Keep issue/branch/draft-PR workflow for continuity.
7. Preload only the primary skill per subagent.
8. Invoke architecture/practice/delivery skills only on demand.
9. Keep project-specific domains out of the base template.
10. Keep review/planning agents read-oriented by default.
11. Keep project/feature planning guides on demand.
12. Keep fill-in documents as templates so models load only what they need.
13. Keep full template documentation in reference files, not CLAUDE.md.
14. Separate orchestration, testing-strategy, TDD, SDD, QA/CI, and Security responsibilities.
15. Keep the mandatory module test-root rule short in entrypoints and detailed ownership policy on demand.
16. Keep the mandatory 17-step code lifecycle short in entrypoints and the complete gate model in one on-demand orchestration reference.
```

---

## Current Repository State

```txt
Always-loaded or likely entrypoints:
- .claude/CLAUDE.md
- AGENTS.md
- README.md

Detailed behavior loaded on demand:
- .claude/skills/orchestrating-agents/
- .claude/skills/smart-dispatch/
- .claude/skills/designing-frontend/
- .claude/skills/building-backend-apis/
- .claude/skills/securing-apps/
- .claude/skills/qa-github-actions/
- .claude/skills/managing-infrastructure/
- .claude/skills/architecting-systems/
- .claude/skills/ddd-modeling/
- .claude/skills/clean-architecture/
- .claude/skills/hexagonal-architecture/
- .claude/skills/cqrs/
- .claude/skills/code-quality/
- .claude/skills/security-by-design/
- .claude/skills/testing-strategy/
- .claude/skills/test-driven-development/
- .claude/skills/tlc-spec-driven/

Specialists:
- .claude/agents/software-architect.md
- .claude/agents/frontend-specialist.md
- .claude/agents/backend-specialist.md
- .claude/agents/security-engineer.md
- .claude/agents/qa-engineer.md
- .claude/agents/devops-engineer.md

Session prompts:
- .claude/prompts/bootstrap.md

Project/feature planning:
- .claude/guides/
- .claude/templates/project/
- .claude/templates/feature/

Detailed reference sources:
- .claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
- .claude/skills/testing-strategy/references/module-test-ownership.md
- .claude/skills/test-driven-development/references/
- .claude/skills/tlc-spec-driven/references/

Human/governance references:
- .claude/template-usage.md
- .claude/agent-skill-governance.md
- .claude/architecture-skill-matrix.md
- .claude/context-audit.md
```

---

## Important Entry-Point Decision

Do not duplicate detailed agent, skill, guide, template, TDD, test-placement, QA, Security, or merge-gate behavior in `.claude/CLAUDE.md` or `AGENTS.md`.

`CLAUDE.md` contains only:

```txt
- compact mandatory delivery flow;
- non-negotiable workflow/safety rules;
- short agent and skill routing;
- required planning shape;
- sensitive access gate;
- completion report;
- pointer to the detailed workflow reference.
```

`AGENTS.md` contains only:

```txt
- compact Codex-compatible mandatory flow;
- minimal read order;
- short code/TDD/test ownership/QA/Security/CI rules;
- context-economy guidance;
- responsibility map;
- completion report;
- pointer to .claude/ detailed sources.
```

Detailed workflow logic stays in:

```txt
.claude/skills/orchestrating-agents/references/mandatory-code-change-workflow.md
```

Detailed RED/GREEN/REFACTOR stays in `test-driven-development`. Detailed test ownership stays in `testing-strategy/references/module-test-ownership.md`. SDD integration stays in `tlc-spec-driven/references/`. QA/Actions details stay in `qa-github-actions`. Security details stay in `securing-apps`.

---

## Mandatory Code Workflow Context Decision

Keep one short always-visible rule:

```txt
every code change
-> feasibility + issue + plan
-> linked branch + atomic execution + local gates
-> draft PR + mandatory QA + security triage + CI
-> corrections + current evidence + merge gate
-> merge + confirm issue closure + handoff/cleanup
```

Load `mandatory-code-change-workflow.md` when:

- implementing or altering code;
- planning a code-change issue or branch;
- opening or reviewing a code-change PR;
- deciding QA/Security/CI requirements;
- diagnosing failed or stale gates;
- approving or performing merge;
- confirming closure and cleanup.

The full lifecycle applies to source code, tests, scripts, migrations, CI/CD code, infrastructure-as-code, generators, dependencies, and configuration that changes executable behavior.

Analysis-only and documentation/comment-only work with no executable impact may use a shorter validated flow. The classification itself must be explicit so code work cannot be disguised as documentation.

### Gate model

```txt
QA review -> mandatory for every code change; light/standard/critical depth
Security triage -> mandatory for every code change
Full Security review -> conditional on risk surface
GitHub Actions -> required when configured
Missing CI -> explicit exception + equivalent local gates + residual risk + follow-up issue
Later commits -> repeat affected local/QA/Security/CI gates
Merge -> blocked by failed/missing/stale/pending/cancelled/unresolved required evidence
Closure -> verify issue state after merge
Cleanup -> remove branch when safe or report blocker
```

The draft PR must exist before final QA, Security, and CI decisions so reviewers inspect the consolidated diff. Actions may start automatically when the draft opens, but final evidence must correspond to the latest relevant PR head SHA.

---

## Skill Preload Policy

Each subagent preloads only its primary operational skill:

```txt
software-architect -> architecting-systems
frontend-specialist -> designing-frontend
backend-specialist -> building-backend-apis
security-engineer -> securing-apps
qa-engineer -> qa-github-actions
devops-engineer -> managing-infrastructure
```

On-demand architecture/practice/delivery skills:

```txt
ddd-modeling
clean-architecture
hexagonal-architecture
cqrs
code-quality
security-by-design
testing-strategy
test-driven-development
tlc-spec-driven
```

`orchestrating-agents` owns the mandatory lifecycle and is the orchestration source of truth.

`testing-strategy` selects test scope, type, fixtures, doubles, risk coverage, owning module, and placement.

`test-driven-development` controls implementation order for applicable observable behavior.

`tlc-spec-driven` owns feature specification, design, task breakdown, atomic execution detail, local/independent feature validation, and `.specs/` continuity.

`qa-github-actions` owns independent QA evidence, CI inspection/diagnosis, and merge recommendation.

`securing-apps` owns risk-based defensive Security review.

No agent receives a second preload because of this workflow. Review/planning agents remain read-oriented. Executor agents implement and correct code.

---

## Module Test Ownership Context Decision

Keep one short global rule:

```txt
every automated test source file -> one owning module -> that module's tests/ root
```

Load the detailed ownership reference only when planning test locations, handling cross-module tests, adapting legacy projects, or reviewing root-level test artifacts.

The base template does not globally prescribe `unit/`, `integration/`, `contract/`, `fixtures/`, or similar internal subfolders. Module/feature test planning chooses the justified structure.

---

## TDD and SDD Context Decision

Use this context path:

```txt
orchestrator feasibility/classification
  -> issue + impact + mandatory workflow state
  -> SDD design/tasks when complexity requires it
  -> testing-strategy for scope/ownership/placement
  -> test-driven-development for applicable atomic implementation
  -> executor local gates
  -> draft PR
  -> mandatory QA
  -> risk-based Security
  -> GitHub Actions
  -> corrections and repeated affected gates
  -> merge/closure/handoff
```

Within SDD, load only the phase reference being executed:

```txt
design -> architecture, module ownership, testability, QA/Security/CI plan
tasks -> atomic behavior slices, agents/skills, tests, gates
implement -> steps 6-7 of mandatory workflow
validate -> independent feature evidence and QA readiness
```

SDD does not replace the draft-PR, QA, Security, Actions, merge, closure, or cleanup lifecycle.

---

## Guide and Template Policy

Guides are short workflow spines. Templates are fill-in structures.

```txt
.claude/guides/project-from-zero.md -> project inception sequence
.claude/templates/project/ -> project artifacts
.claude/guides/feature-planning.md -> feature planning sequence
.claude/templates/feature/ -> feature artifacts
.github/ISSUE_TEMPLATE/task.md -> feasibility, impact, planning, QA/Security/CI lifecycle
.github/PULL_REQUEST_TEMPLATE.md -> current evidence, reviews, merge gate, post-merge confirmation
```

Issue and PR templates are detailed because they persist workflow state across sessions without bloating model entrypoints.

---

## Tool Permission Policy

Review/planning agents remain read-oriented:

```txt
software-architect -> Read, Glob, Grep, Bash, Skill
security-engineer -> Read, Glob, Grep, Bash, Skill
qa-engineer -> Read, Glob, Grep, Bash, Skill
```

Implementation agents retain edit/write tools:

```txt
backend-specialist
frontend-specialist
devops-engineer
```

The mandatory workflow changes sequencing and evidence, not permissions.

---

## Documentation Policy

```txt
README.md -> human overview and mandatory workflow summary
AGENTS.md -> thin Codex adapter
.claude/CLAUDE.md -> compact Claude kernel
mandatory-code-change-workflow.md -> detailed lifecycle source of truth
.claude/prompts/bootstrap.md -> session bootstrap policy
.claude/guides/ and templates/ -> project/feature planning
.github issue/PR templates -> persistent execution and gate evidence
.claude/template-usage.md -> adaptation guide
.claude/agent-skill-governance.md -> extension rules
.claude/architecture-skill-matrix.md -> agent/skill/permission map
.claude/context-audit.md -> context-economy record
```

---

## Ongoing Rules

```txt
- Keep CLAUDE.md and AGENTS.md concise.
- Keep the full 17-step lifecycle in one orchestration reference.
- Require the full lifecycle for every code/executable-behavior change.
- Prohibit direct default-branch code changes.
- Require QA for every code change and Security triage for every code change.
- Make full Security review risk-based.
- Never call unavailable CI passing.
- Require latest-head-SHA evidence and repeat affected stale gates.
- Block merge on failed, missing, stale, pending, cancelled, or unresolved required evidence.
- Confirm issue closure and branch cleanup after merge.
- Keep test-driven-development and tlc-spec-driven on demand.
- Keep testing-strategy responsible for scope/ownership/placement, not implementation order.
- Keep review/planning agents read-oriented unless a project explicitly changes roles.
- Do not add agents, preloads, or permissions merely to encode workflow detail.
- Keep the base template stack- and domain-neutral.
```
