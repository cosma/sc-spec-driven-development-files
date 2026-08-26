---
name: feature-spec
description: Start the next phase of work by checking specs/roadmap.md against what is actually built, interviewing the user about scope/decisions/validation, cutting a branch, and writing a dated spec directory (plan.md, requirements.md, validation.md) under specs/. Use this whenever the user wants to start the next phase, kick off a feature, write or refresh a feature spec, plan the next slice of roadmap work, or says anything like "what's next on the roadmap" — even if they don't use the words "feature spec".
---

# Feature Spec

Turns the next piece of real work into a branch plus three planning documents,
after interviewing the user about what they actually want.

Two things make or break this skill. The first is picking the *right* work — the
roadmap's tick marks lie, and the section below exists because of it. The second
is the interview: a spec written from the roadmap alone is just the roadmap
reworded, and the value comes from decisions the user makes out loud before any
code exists. So ground truth comes first, questions second, files last.

## 1. Find the next real work

Read `specs/roadmap.md` for the candidate, then **verify it against the codebase
before accepting it.** The roadmap is a statement of intent that someone has to
remember to update, and in this repo people forget — at the time of writing, only
Phase 1 carried a `✅` while Phases 2 through 7 were all built and merged. Taking
the first unticked heading would produce a spec for work that shipped months ago.

So treat the roadmap as a hypothesis and check it:

- **Which phases have a spec?** `specs/YYYY-MM-DD-*/` directories name the phases
  they covered. A phase with a spec directory was at least planned, and probably
  shipped. Watch for multi-phase specs — `2026-04-06-mvp/` covered phases 3–7 in
  one go.
- **What does `CHANGELOG.md` say?** It records phases as they land ("Implement
  Phase 2: agents and ailments pages") and is usually more honest than the roadmap.
- **Does the code exist?** Look for the phase's deliverables in the tree —
  migrations in `src/db/migrations/`, routers in `src/routes/`, components in
  `src/components/`. This is the decisive check.

**"The roadmap says open but the code exists" is the signal to stop and ask.** It
won't feel ambiguous — the markers look perfectly clear and are simply stale — so
you have to go looking for the contradiction rather than wait for it to announce
itself.

### Check deliverable by deliverable, not phase by phase

A phase is often *partly* built, and this is where the useful work usually hides.
Phase 3 is the live example: the `therapies` table, its seed data, `/therapies`,
the `TherapiesList` component and the nav link all exist and are tested — but
`ailment_therapies` is created and seeded and then read by nothing. No route or
component ever joins it, so "map ailments → recommended therapies" is invisible
in the UI even though the schema is there.

A table existing does not mean the feature exists. Grep for each deliverable's
identifiers in `src/` and check whether anything *reads* them, not just whether
they were created. When you find a partial phase, say so plainly, write the
requirements to cover the whole phase with a short "current state" table marking
what's already done, and scope `plan.md` to the remaining gap only. Planning work
that already exists is the most expensive mistake this skill can make.

### When the roadmap runs out

The roadmap's numbered phases end with an unnumbered tail — "Later phases (not
yet planned): auth, email notifications, therapist profiles, reporting". If
everything numbered is built, the next work comes from that list. There's no
heading, no number and no bullet list to inherit, so number by continuation
(Phase 8), pick the item with the strongest case, and expect to write the
deliverables yourself from the mission file and from what earlier specs
explicitly deferred. Prior specs are the best source here: the MVP spec recorded
"therapist is a plain text field for MVP — no separate `therapists` table", which
is a deferred deliverable with a paper trail.

Choosing among unplanned items is a real prioritisation decision, not a lookup.
Present the candidates with your reasoning and let the user pick.

### Confirm the phase before the interview

If the roadmap and the code disagree, or the roadmap has run out, confirm which
work you're specifying **before** the three-question interview below. That's a
separate, earlier `AskUserQuestion` call — the "exactly three questions" rule
governs the interview, not this. Getting the phase wrong wastes the whole
interview, so it's worth its own question.

## 2. Read the guidance files

Read `specs/mission.md` and `specs/tech-stack.md`, and skim the most recent
`specs/YYYY-MM-DD-*/` directory. The existing specs are the house style — match
their structure and voice rather than inventing a new format each time.

`tech-stack.md` matters most for what the project deliberately *isn't* using; a
spec that quietly introduces React or an ORM is a bad spec however well written.

**When a doc and the code disagree, the code wins — and say so.** `tech-stack.md`
says "No CSS framework", but `Layout.tsx` loads PicoCSS from a CDN and
`static/style.css` is built on Pico's custom properties. Follow what's there,
and flag the drift in the spec's Context section so someone can reconcile it.

**Read paths off the real tree.** Route files that render JSX are `.tsx`, not
`.ts`. Seeds live in a single `src/db/seed.ts`, not the `src/db/seeds/` directory
the MVP plan references. Prior specs contain paths that were never accurate —
copying them forward puts wrong filenames in your plan. Check before you write.

Note the actual scripts in `package.json` too (`npm run typecheck`, `npm test`,
`npm run seed`) so `validation.md` names commands that exist.

## 3. Interview the user — before writing anything to disk

Use `AskUserQuestion` with **exactly three questions in a single call**, grouped
this way:

| Header | What it's for | Feeds |
|---|---|---|
| **Scope** | What this phase does and doesn't include — routes, data shape, fields, behaviour | `requirements.md` |
| **Decisions** | The implementation choices worth pinning now — storage, validation, UX pattern, whether to extend an existing table or add one | `requirements.md`, `plan.md` |
| **Validation** | What "done and mergeable" looks like — which tests must exist, what to check by hand | `validation.md` |

Write the options from the *actual work you verified in step 1*, not generic
placeholders. If the gap is "nothing reads `ailment_therapies`", one Scope option
should be about where those recommendations surface — on the ailment detail page,
the list page, or both. Concrete options are answerable in a click; abstract ones
force the user to type out the whole spec themselves, which defeats the purpose.

Do not create the branch or write any file until all three are answered. If the
answers reveal the work spans several phases (there's precedent — the MVP spec
covered phases 3 through 7 in one directory), fold them into one spec and say so;
that changes the branch name, which is why the branch is cut after this step and
not before.

## 4. Cut the branch

```
git checkout -b phase-<N>-<kebab-name>
```

For example `phase-3-therapies-catalog`. If the spec covers a range, name it for
the range or the theme (`mvp`, `phase-3-7-mvp`).

## 5. Write the spec directory

Create `specs/YYYY-MM-DD-<feature-name>/` using today's date and a kebab-case
name derived from the phase. Three files, all drawn from the interview answers —
if an answer doesn't show up somewhere in these documents, you didn't need to ask
it.

### `requirements.md`

```markdown
# Requirements — <Phase name>

## Scope
<what this phase delivers, as prose plus a bullet list of deliverables>

## Current State
<only when the phase is partly built: a table of deliverables marked done or
outstanding, with the file that proves it>

## Decisions
<each choice from the interview, with the reason — "therapist is a plain text
field for now, no separate table, because X">

## Context
<pointers to mission.md, tech-stack.md, and the prior spec dir whose patterns
this extends; any doc-vs-code drift you found; tone or copy constraints>

## Out of Scope
<what someone might reasonably expect here but isn't included, and where it
lives instead>
```

The Decisions section is the one that earns its keep months later. Record *why*,
not just what — a decision without a rationale gets silently reversed by the next
person who finds it inconvenient.

If this spec supersedes part of an earlier one (finishing work the MVP spec
planned but never completed), say so explicitly in Context and name the file.
Otherwise the two specs quietly contradict each other.

### `plan.md`

Numbered task groups in implementation order. Group by area (Data → Components →
Routes → Navigation → Tests), and number the individual tasks **continuously
across groups** so any task can be referenced by number in a commit or PR.

```markdown
# Plan — <Phase name>

## Group 1 — <area>
1. <task, naming the concrete file path where possible>
2. ...

## Group 2 — <area>
3. ...
```

Name real file paths (`src/db/migrations/007_create_therapists.sql`,
`src/routes/therapies.tsx`) rather than describing them — following the existing
layout is most of the work, and a task that names the file has already done it.

Aim for groups that are independently *reviewable*. Truly independent shipping is
realistic when a phase adds a new feature, but a phase that modifies an existing
one will have cross-group dependencies — a route change that needs a component
change first. That's fine; just order the groups so dependencies point backwards.

### `validation.md`

Three sections, because that's what it takes to know a phase is mergeable:

1. **Typecheck** — `npm run typecheck` exits 0.
2. **Automated tests** — `npm test` passes, with a bulleted list of the specific
   assertions this phase requires (migration created the expected columns,
   `GET /ailments/:id` lists recommended therapy names, re-running the seed
   doesn't duplicate rows). Write these as claims a test can check, not as areas
   to cover.

   **Assert the user-visible behaviour, not just that the data exists.** The
   existing suite has a test asserting `ailment_therapies` contains at least one
   row — it passes, and has always passed, while nothing in the app reads that
   table. A row-count assertion can't tell a working feature from dead data. For
   anything user-facing, assert against the rendered response: that the therapy
   *name* appears on the ailment page, not that a join row exists.
3. **Manual smoke test** — a `- [ ]` checklist someone can walk through against
   `npm run dev`, covering the user-visible behaviour and the edge cases.

Close with a short "definition of done". Derive all of it from the user's
Validation answer; where they were vague, propose specifics rather than leaving
the section soft — a validation doc that says "tests should pass" doesn't tell
anyone whether they can merge.

**Give destructive migrations their own assertion.** A backfill that joins on a
text column can silently drop rows instead of erroring. If the phase includes a
non-additive migration, require a row-count check before and after, and put it
first in the automated list.

## 6. Update the roadmap

This is what stops the drift that step 1 has to work around. On the same branch:

- Mark `✅` on every phase you confirmed is actually built.
- Add a heading and bullet list for the phase you just specified, if it came from
  the unnumbered "Later phases" tail.
- Leave the remaining unplanned items as they are unless the user re-prioritised
  them during the interview.

Only tick phases you verified against the code in step 1. Ticking on the strength
of a spec directory alone just moves the lie somewhere harder to catch.

## 7. Commit

Commit the spec directory and the roadmap update to the new branch, so
implementation starts from a clean base:

```
git add specs/ && git commit -m "Add <phase name> spec: requirements, plan, validation"
```

Match the style of existing messages in `git log`. Don't push and don't open a PR
unless asked.

## Constraints

- Stay inside the stack in `specs/tech-stack.md`, as corrected by what the code
  actually does. No new dependencies without asking first.
- Follow patterns already in the codebase — plain SQL migrations, idempotent
  `INSERT OR IGNORE` seeds, Hono routers, server-side JSX components.
- Keep the phase shippable on its own. If scope grows past what one reviewable
  branch can hold, say so and suggest splitting it.
- Don't write implementation code. This skill produces the plan; the work comes
  after.
