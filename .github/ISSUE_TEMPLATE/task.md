---
name: Agent Task
description: Use this template for any task handled by the agent orchestration workflow.
title: "[Task]: "
labels: ["agent-task"]
assignees: []
---

## Goal

What should be accomplished?

## Context

What background, repository, system, user need, or previous decision matters?

## Scope

What is included in this task?

## Out of scope

What should not be changed?

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Development method

Does this task create or change observable behavior?

- [ ] Yes
- [ ] No

Select the planned mode:

- [ ] `required` — new observable behavior
- [ ] `regression-first` — reproducible bug fix
- [ ] `characterization-first` — legacy/refactor without adequate coverage
- [ ] `contract-first` — adapter, repository, mapper, protocol, or external contract
- [ ] `verification-first` — declarative or operational change with no useful behavior-level test
- [ ] `exempt` — documentation, visual-only, generated, or other justified non-TDD work

First test and expected RED, or replacement gate and rationale:

## Agent plan

Recommended agents:

- [ ] software-architect
- [ ] frontend-specialist
- [ ] backend-specialist
- [ ] security-engineer
- [ ] qa-engineer
- [ ] devops-engineer

Execution order:

1.
2.
3.

## Sensitive access needs

Does this task require access to secrets, production, customer data, private keys, automation platform credentials, or destructive operations?

- [ ] No sensitive access needed
- [ ] Sensitive access may be needed and requires explicit approval

Details:

## Risks

List technical, security, data, deploy, testing, or operational risks.

## Validation plan

What RED/GREEN/REFACTOR evidence, replacement gates, tests, checks, GitHub Actions, smoke tests, or manual validations are required?

## Documentation plan

What docs, comments, README, runbook, architecture notes, specs, or validation evidence must be updated?

## Continuity notes

Add enough detail so this work can be resumed in another chat/session.
