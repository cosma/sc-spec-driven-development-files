# Plan — Phase 8: Therapist Profiles

## Group 1 — Data & Migrations

1. Create `src/db/migrations/007_create_therapists.sql` with schema: `id` (PK), `name`, `specialty`, `bio`, `email`, `phone`, `availability_hours_per_week`, `satisfaction_rating`, `completion_rate`. Add FK constraint on `appointments.therapist_id` referencing this table.

2. Create `src/db/migrations/008_backfill_therapist_ids.sql` to parse existing therapist names from appointments, create therapist records for each unique name (with sensible defaults for specialty, bio, etc.), and update appointments to reference therapist_id. Include row-count assertions before and after.

3. Update `src/db/seed.ts` to populate the `therapists` table with sample therapists (3–5 detailed profiles with realistic names, specialties like "Context-Window Anxiety", contact info, and metrics).

## Group 2 — Components

4. Create `src/components/TherapistList.tsx` to render a table or card grid of therapists with name, specialty, email, and link to detail page.

5. Create `src/components/TherapistDetail.tsx` to display a full therapist profile: name, specialty, bio, contact info (email, phone), availability hours, satisfaction rating, completion rate, and a table of upcoming appointments for that therapist.

6. Create `src/components/TherapistForm.tsx` (reusable for create and edit) with fields: name, specialty, bio, email, phone, availability_hours_per_week, satisfaction_rating, completion_rate. Include client-side validation hints (required fields, numeric ranges).

7. Update `src/components/AppointmentForm.tsx` to replace the plain text "therapist" input with a select dropdown or list showing available therapists. Display therapist name, specialty, and current load (e.g., "X hours booked this week").

## Group 3 — Routes

8. Create `src/routes/therapists.tsx` with `GET /therapists` to list all therapists. Render the `TherapistList` component.

9. Add `GET /therapists/:id` to `src/routes/therapists.tsx` showing individual therapist detail page. Render `TherapistDetail` component with upcoming appointments query.

10. Add `GET /therapists/new` and `POST /therapists` to `src/routes/therapists.tsx` for therapist creation. Validate input, insert, and redirect to therapist detail page or list.

11. Add `GET /therapists/:id/edit` and `POST /therapists/:id` to `src/routes/therapists.tsx` for therapist editing. Pre-populate form, validate, update, redirect.

12. Add `POST /therapists/:id/delete` to `src/routes/therapists.tsx` for soft or hard delete. Check for active appointments (no delete if appointments exist) or cascade behavior based on product decision. Redirect to therapist list.

13. Update `src/routes/appointments.tsx` in the booking form section: change the therapist input from text field to a dropdown selecting from active therapists. On POST, save therapist_id instead of therapist text.

## Group 4 — Navigation & Layout

14. Update `src/components/Layout.tsx` (or nav) to add a `/therapists` link in the main navigation menu, positioned logically (between agents/ailments and appointments, or with staff tools).

## Group 5 — Tests

15. Add test cases for therapist CRUD: create a new therapist (POST /therapists), verify it appears in list (GET /therapists), retrieve by ID (GET /therapists/:id), edit (POST /therapists/:id), verify updates, delete (POST /therapists/:id/delete), verify removal.

16. Add test cases for migration backfill: verify that 007 creates the therapists table with correct schema and FK constraint; verify that 008 parses existing therapist names, creates one record per unique name, and updates all matching appointments to reference therapist_id. Assert row counts before and after.

17. Add test cases for appointment booking form: verify that the therapist field is now a select dropdown with all active therapists listed, and that booking an appointment saves therapist_id (not text).

18. Add test cases for therapist detail page: render a therapist, verify profile info, availability, metrics, and upcoming appointments are displayed correctly.
