---
name: feature-spec
description: Create a feature specification directory with planning, requirements, and validation documents for the next phase
tags: [specs, planning, roadmap]
---

# Feature Spec Skill

Creates a structured feature specification for the next phase in the roadmap.

## What This Does

1. Finds the next incomplete phase in `specs/roadmap.md`
2. Creates a git branch with the format `YYYY-MM-DD-feature-name`
3. Asks you about the feature spec using grouped questions (plan, requirements, validation)
4. Creates a new directory `specs/YYYY-MM-DD-feature-name/` with:
   - `plan.md` - numbered task groups for implementation
   - `requirements.md` - scope, decisions, and context
   - `validation.md` - success criteria and how to verify completion

## Instructions

**Step 1: Identify Next Phase**
- Read `specs/roadmap.md` to find the first incomplete phase (one marked with `[ ]` deliverables, not `[x]`)
- Extract the phase name (e.g., "Gamification & Metrics") and number
- Note the phase goals and context

**Step 2: Gather Feature Spec**
- Use the AskUserQuestion tool to ask three grouped questions:
  1. **Plan** - Describe the task groups and implementation approach for this phase
  2. **Requirements** - What are the scope, key decisions, and context for this feature?
  3. **Validation** - How will we know this phase is complete? What are the success criteria?
- Make these questions specific to the phase you identified

**Step 3: Create Branch**
- Create a git branch named `YYYY-MM-DD-{feature-slug}` (e.g., `2026-08-25-gamification-metrics`)
- Use `git checkout -b` to create and switch to the branch

**Step 4: Generate Documentation**
- Create directory: `specs/YYYY-MM-DD-feature-name/`
- Write `plan.md`: Use the user's plan answer to create numbered task groups
- Write `requirements.md`: Document scope, decisions, and context using the requirements answer
- Write `validation.md`: List success criteria and validation approach from the validation answer
- Reference `specs/mission.md` and `specs/tech-stack.md` for alignment guidance

## Reference Files
- `specs/mission.md` - Vision, purpose, and stakeholder alignment
- `specs/tech-stack.md` - Technology decisions and rationale
- `specs/roadmap.md` - Current project phases and status
