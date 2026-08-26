# Requirements — Phase 8: Therapist Profiles

## Scope

Phase 8 upgrades therapists from plain text fields to first-class entities with comprehensive profiles. Staff can now manage therapist records, track their specialties and availability, and view their appointment load. Existing appointments are backfilled with references to therapist records, and new bookings use therapist IDs instead of free text.

## Deliverables

- `therapists` table with schema: `id`, `name`, `specialty`, `bio`, `email`, `phone`, `availability_hours_per_week`, `satisfaction_rating`, `completion_rate`
- Migration to backfill existing `appointments` with `therapist_id` (create therapist records from existing text names)
- `/therapists` list page showing all therapists with basic info and link to detail pages
- `/therapists/:id` detail page showing profile, availability, contact info, performance metrics, and upcoming appointments
- Staff can create, edit, and delete therapists (forms on `/therapists`, detail page)
- Appointment booking form updated to select from available therapists (dropdown or UI list) instead of text field
- Database migration strategy for existing appointments (parse names, deduplicate, link)

## Current State

Therapist is currently stored as `therapist` (text) on the `appointments` table. There are no therapist records or dedicated table. Phase 4 seeded sample appointment data with therapist names like "Dr. Serenity" and "Midnight Listener". This phase creates the therapist concept and links existing appointments to therapist records.

| Deliverable | Status | Proof |
|---|---|---|
| `therapists` table | Pending | — |
| `/therapists` list page | Pending | — |
| `/therapists/:id` detail page | Pending | — |
| Therapist CRUD forms | Pending | — |
| Appointment booking updated to use therapist_id | Pending | — |
| Migration strategy & backfill logic | Pending | — |

## Decisions

- **Backfill strategy**: Parse therapist names from existing appointments, deduplicate (multiple appointments with "Dr. Serenity" → one therapist record), create therapist records, update appointments to reference therapist_id. This preserves history and makes old and new data consistent.
- **Therapist profiles include**: name, specialty (string), bio, email, phone, availability_hours_per_week, satisfaction_rating (0–5 decimal), completion_rate (0–100 decimal). These cover the user-visible profile, availability, contact info, and performance metrics.
- **No auth this phase**: Therapists cannot log in yet. All therapist management is staff-only, via `/therapists` routes. Authentication is deferred to Phase 9.
- **Availability is informational**: `availability_hours_per_week` is a number staff enters; there's no automatic scheduling conflict detection yet. It's for staff reference only.
- **Satisfaction rating and completion rate** are tracked per therapist (not per appointment). They're updated manually by staff for now; automated calculations can come later.

## Context

See `specs/mission.md` for domain context, `specs/tech-stack.md` for stack constraints, and `specs/2026-04-06-mvp/` for the patterns this phase extends (Hono routes, server-side JSX, plain SQL migrations, `INSERT OR IGNORE` seeds).

This phase completes the therapist concept deferred in the MVP spec, which noted: *"Therapist is a plain text field on `appointments` for MVP — no separate `therapists` table."* With therapist profiles, the concept becomes real and the UI can display therapist details alongside appointments.

## Out of Scope

- Therapist authentication or login flow (Phase 9)
- Automatic scheduling or conflict detection
- Advanced availability (calendar/time slots; informational hours only)
- Email notifications to therapists (Phase 9 or later)
- Therapist ratings or review system (separate from performance metrics)
