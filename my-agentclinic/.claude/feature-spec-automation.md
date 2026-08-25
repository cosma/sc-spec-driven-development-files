# Feature Spec Automation

How to streamline the feature spec workflow using automation and templates.

## Quick Start

```bash
./scripts/new-feature-spec.sh my-feature-name
```

This:
1. Creates a new feature branch: `feature/YYYY-MM-DD-my-feature-name`
2. Creates spec directory: `specs/YYYY-MM-DD-my-feature-name/`
3. Copies templates for requirements.md, plan.md, validation.md
4. Stages files for commit

Then edit the three spec files and ask Claude Code to refine them.

## Templates

Located in `.claude/templates/feature-spec/`:
- `requirements.md.template` — Scope, decisions, context
- `plan.md.template` — Task breakdown with effort estimates
- `validation.md.template` — Acceptance criteria and test scenarios

See `README.md` in that directory for guidance on what goes in each file.

## Settings.json Automation (Optional)

You can add hooks to `settings.json` to partially automate the workflow. Examples:

### Hook: Remind about feature spec before creating feature branch

Add to `.claude/settings.json`:
```json
{
  "hooks": {
    "beforeGitCheckout": [
      {
        "pattern": "^feature/.*",
        "command": "echo 'Tip: Use ./scripts/new-feature-spec.sh to create feature branches with specs'"
      }
    ]
  }
}
```

### Hook: Validate spec files before commit

Add to `.claude/settings.json`:
```json
{
  "hooks": {
    "beforeGitCommit": [
      {
        "pattern": "specs/.*/(requirements|plan|validation)\\.md",
        "command": "echo 'Validating spec files...'; [ -f specs/*/requirements.md ] && [ -f specs/*/plan.md ] && [ -f specs/*/validation.md ] && echo '✓ All spec files present' || echo '⚠ Missing spec files'"
      }
    ]
  }
}
```

## Manual Workflow

If you prefer not to use the script:

1. **Create branch:** `git checkout -b feature/YYYY-MM-DD-feature-name`
2. **Create directory:** `mkdir specs/YYYY-MM-DD-feature-name`
3. **Copy templates:**
   ```bash
   cp .claude/templates/feature-spec/requirements.md.template specs/YYYY-MM-DD-feature-name/requirements.md
   cp .claude/templates/feature-spec/plan.md.template specs/YYYY-MM-DD-feature-name/plan.md
   cp .claude/templates/feature-spec/validation.md.template specs/YYYY-MM-DD-feature-name/validation.md
   ```
4. **Edit files** — Fill in the three spec documents
5. **Ask Claude Code** to review and refine
6. **Commit and push** when ready

## Tips

- **Reference existing specs** in `specs/phase-3-gamification/` for examples
- **Use specs/mission.md** to align features with product strategy
- **Check specs/tech-stack.md** for technology decisions already made
- **Reference specs/roadmap.md** to find the next phase to work on
- **Ask Claude Code** to help refine your specs before implementation — catch ambiguities early
