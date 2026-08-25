# Feature Spec Template

This template standardizes how you document new features before implementation.

## Workflow

1. **Find the next phase** in `specs/roadmap.md`
2. **Create a new branch** named `feature/YYYY-MM-DD-feature-name`
3. **Create feature directory** at `specs/YYYY-MM-DD-feature-name/`
4. **Use templates** to create three required docs:
   - `requirements.md` — scope, decisions, context
   - `plan.md` — numbered task groups with effort estimates
   - `validation.md` — acceptance criteria and test scenarios

## Template Files

Each `.template` file in this directory contains guidance and examples. Copy the appropriate template to your feature directory, rename it (remove `.template`), and fill in the content.

### requirements.md
- Mission alignment: How does this align with specs/mission.md?
- Tech stack: What tech decisions does this require?
- Scope: What's in/out?
- Key decisions: What tradeoffs were made?
- Context: Why are we building this now?

### plan.md
- Series of numbered task groups (e.g., "1. Database schema", "2. API endpoints")
- Each task includes effort estimate (days)
- Define dependencies and implementation order
- Include definition of done for each major phase

### validation.md
- Acceptance criteria: How to verify the feature works
- Functional scenarios: Happy path and edge cases
- API/response validation: Schema expectations
- Frontend validation: What the UI should show
- Integration tests: End-to-end scenarios
- Performance benchmarks: If applicable

## Reference Docs

Consult these when planning:
- `specs/mission.md` — product strategy and goals
- `specs/tech-stack.md` — technology choices and constraints
