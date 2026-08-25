# Feedback Foundation — Implementation Plan

## Task Groups (in order)

### 1. Database Setup
- [ ] Create `feedback_submissions` table (name, email, message, status, timestamps)
- [ ] Create `feedback_responses` table (feedback_id, staff_member, response, created_at)
- [ ] Add indexes on `created_at` and `status` for query performance
- [ ] Write migration script for version control

### 2. Backend API (Core Endpoints)
- [ ] `POST /api/feedback` — Accept form submission, validate inputs, store in DB
- [ ] `GET /api/feedback` — List all submissions (admin only), paginate, filter by status
- [ ] `GET /api/feedback/:id` — Fetch single submission + all responses
- [ ] `POST /api/feedback/:id/respond` — Staff submits reply, updates status to "responded"
- [ ] `PATCH /api/feedback/:id/status` — Admin updates status (new → reviewed → archived)

### 3. Email Service
- [ ] Set up email provider (nodemailer / SendGrid config)
- [ ] Email template: confirmation when feedback submitted
- [ ] Email template: notifies submitter when staff responds
- [ ] Test email delivery (local dev + staging)

### 4. Admin Panel UI (React)
- [ ] Create admin page component (protected route)
- [ ] Display submissions table with columns: name, email, message preview, status, timestamp
- [ ] Add filter tabs: new, reviewed, responded, archived
- [ ] Reply composer: text area + submit button
- [ ] Show staff response below each feedback
- [ ] Add delete/archive buttons (confirm before action)

### 5. Public Feedback Form & Board
- [ ] Create feedback form component (name, email, message inputs)
- [ ] Form validation: required fields, email format, min message length
- [ ] Success modal: "Thank you, confirmation email sent"
- [ ] Create public feedback board page
- [ ] Display submissions: name, timestamp, message, staff response (if any)
- [ ] Responsive layout (mobile-first per Steve's requirement)

### 6. Integration & Testing
- [ ] End-to-end test: submit form → confirm email sent → appears on board
- [ ] Test: staff reply → confirmation email to submitter → shows on board
- [ ] Test: admin filtering and status updates work
- [ ] Basic load test (simulate 10+ concurrent submissions)
- [ ] Cross-browser test (Chrome, Safari, Firefox)

### 7. Deployment & Launch
- [ ] Deploy migrations to staging
- [ ] Deploy API + UI to staging
- [ ] Smoke test on staging environment
- [ ] Deploy to production
- [ ] Monitor logs for errors (first 24 hours)
- [ ] Announce to team: feedback form live

## Effort Estimate
- **Team size**: 1–2 developers
- **Duration**: 1–2 weeks (aggressive schedule)
- **Critical path**: Database → API → UI (can parallelize API + UI after DB is ready)

## Dependencies
- Email service credentials (needs Mary's approval)
- Authentication middleware (scope: basic, can be minimal for MVP)
- Staging environment (must be ready before task group 6)
