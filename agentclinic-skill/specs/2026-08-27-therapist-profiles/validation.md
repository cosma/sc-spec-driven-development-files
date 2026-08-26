# Validation — Phase 8: Therapist Profiles

## Typecheck

```
npm run typecheck
```

Must exit with code 0. All new routes, components, and database queries must have complete TypeScript types — no `any`.

## Automated Tests

Run `npm test`. All tests must pass. Specific assertions this phase requires:

**Migration & Data Backfill**
- Migration 007 creates the `therapists` table with columns: `id` (PK), `name`, `specialty`, `bio`, `email`, `phone`, `availability_hours_per_week`, `satisfaction_rating`, `completion_rate`.
- Migration 007 adds an FK constraint on `appointments.therapist_id` referencing `therapists.id`.
- Migration 008 backfill: count rows in `appointments` before and after; verify count is unchanged (same appointments, now with therapist_id set).
- Migration 008 backfill: verify that each unique therapist name from existing appointments creates exactly one therapist record (no duplicates).
- Migration 008 backfill: verify that all appointments now have a non-null `therapist_id` (no orphaned text values).

**Therapist CRUD**
- `POST /therapists` with valid input creates a new therapist record and returns 200/redirect; verify new therapist appears in database.
- `GET /therapists` returns all therapists with correct names, specialties, and contact info.
- `GET /therapists/:id` returns a single therapist's full profile (name, specialty, bio, email, phone, availability, satisfaction_rating, completion_rate).
- `POST /therapists/:id` (edit) updates therapist fields and persists to database; verify updated values appear on next GET.
- `POST /therapists/:id/delete` removes a therapist (soft or hard delete as per implementation); verify therapist no longer appears in list.
- Form validation: attempting to POST therapist with missing required fields (name, specialty) returns an error response (4xx).

**Appointment Booking & Therapist Selection**
- Booking form now displays therapist as a select dropdown (not a text field).
- Dropdown lists all available therapists by name and specialty.
- `POST /appointments` with a valid `therapist_id` creates an appointment and saves the FK (not text); verify appointment.therapist_id is set correctly.
- Attempting to book with an invalid therapist_id returns a 4xx error.

**Therapist Detail Page**
- `GET /therapists/:id` renders therapist name, specialty, bio, contact info, availability hours, satisfaction rating, completion rate.
- Therapist detail page includes a table or list of that therapist's upcoming appointments, showing agent name, ailment (if applicable), and appointment datetime.

**Row Count Assertions** (post-migration)
- `SELECT COUNT(*) FROM therapists` returns the expected number of unique therapists from the backfill.
- `SELECT COUNT(*) FROM appointments WHERE therapist_id IS NOT NULL` equals the original appointment count (all backfilled).

## Manual Smoke Test

Start the dev server: `npm run dev`. Visit `http://localhost:3000` and verify:

- [ ] Navigation menu includes a "Therapists" link; clicking it navigates to `/therapists`.
- [ ] `/therapists` page loads and displays a list of therapists (at least 3 from seed data).
- [ ] Each therapist row shows: name, specialty, and a link to their detail page.
- [ ] Click on a therapist name or "View" link; therapist detail page (`/therapists/:id`) loads.
- [ ] Detail page displays: name, specialty, bio, email, phone, availability hours per week, satisfaction rating (0–5), completion rate (0–100%).
- [ ] Detail page shows a table of upcoming appointments for this therapist (at least one if backfill created appointments).
- [ ] On the detail page or from `/therapists`, there's a link to "Edit Therapist"; click it.
- [ ] Edit form (`/therapists/:id/edit`) pre-populates all fields with current values; change one field (e.g., availability) and save.
- [ ] Verify the updated value appears on the therapist detail page after save.
- [ ] On the therapist list or detail page, there's a "Create New Therapist" button or form link.
- [ ] New therapist form loads; fill in all required fields (name, specialty, bio, email, phone, availability, satisfaction, completion) and submit.
- [ ] New therapist appears in the list immediately.
- [ ] Navigate to an agent detail page (e.g., `/agents/1`).
- [ ] Scroll to the "Book Appointment" section; the therapist field is now a **select dropdown** (not a text input).
- [ ] Dropdown shows all therapists by name and specialty (e.g., "Dr. Serenity (Context-Window Anxiety)").
- [ ] Select a therapist, fill in datetime, and submit the booking form.
- [ ] Appointment is created and confirmation page shows the selected therapist name (not blank or text).
- [ ] Verify the appointment appears on the therapist's detail page (`/therapists/:id`) in the appointments table.
- [ ] **Optional**: Delete a therapist from the detail page and verify it no longer appears in the therapist list (if delete is implemented; confirm behavior is as expected).

## Definition of Done

This phase is complete and mergeable when:

1. All TypeScript checks pass (`npm run typecheck` exits 0).
2. All automated tests pass (`npm test`), including migration backfill assertions, CRUD operations, form validation, and therapist detail rendering.
3. No existing appointments are lost during the backfill migration; row counts before and after are equal.
4. All therapist names from existing appointments are parsed and converted to therapist records (no data dropped).
5. New appointment bookings use `therapist_id` FK, not text.
6. Therapist list, detail, create, edit, and (if applicable) delete routes all function correctly per the manual smoke test.
7. The therapist select dropdown on the booking form displays all active therapists.
8. Staff can manage therapist records (CRUD) via the `/therapists` routes.
