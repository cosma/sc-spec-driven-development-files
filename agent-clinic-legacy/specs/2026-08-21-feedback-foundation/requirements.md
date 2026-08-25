# Feedback Foundation — Requirements

## Overview
Users submit open-ended feedback (bug reports, feature requests, comments) via a simple form. Submissions are publicly displayed on a feedback board. Staff can respond, acknowledge, and notify submitters.

## Scope

### User Experience
- **Feedback Form** (public-facing)
  - Name (required)
  - Email (required)
  - Feedback text (required, min 10 chars)
  - No categories/dropdowns (open-ended as requested)
  - Submit button
  - Success message + confirmation email

- **Feedback Board** (public)
  - List of all submitted feedback (newest first)
  - Submitter name + timestamp
  - Feedback text
  - Staff response (if replied)
  - Responsive design (mobile-friendly per Steve's requirement)

### Admin Interface
- **Feedback Admin View**
  - Table/list of all submissions
  - Filter: new / responded / archived
  - Status tracking (new → reviewed → responded)
  - Staff reply composer
  - Ability to archive/delete spam
  - Notification: email sent to submitter when staff responds

## Technical Decisions

### Database Schema
```
feedback_submissions:
  id (UUID, PK)
  name (string)
  email (string)
  message (text)
  status (enum: new, reviewed, responded, archived)
  created_at (timestamp)
  updated_at (timestamp)

feedback_responses:
  id (UUID, PK)
  feedback_id (FK → feedback_submissions)
  staff_member (string)
  response (text)
  created_at (timestamp)
```

### Frontend
- React component for feedback form (reusable)
- Feedback board page (public, no auth required)
- Admin panel page (protected route, auth required)
- Use TypeScript for type safety (per tech-stack.md)

### Backend
- REST endpoints:
  - `POST /api/feedback` — submit feedback
  - `GET /api/feedback` — list submissions (admin only)
  - `GET /api/feedback/:id` — view single submission with responses
  - `POST /api/feedback/:id/respond` — staff reply (admin only)
  - `PATCH /api/feedback/:id/status` — update status (admin only)
- Email service for confirmations & staff responses

### Aligned with Constitution
- **Mission**: Establishes user voice (Relief & Support pillar)
- **Tech Stack**: TypeScript, React, PostgreSQL — no external dependencies
- **Roadmap**: Phase 1, stakeholder Susan, 1–2 week effort

## Out of Scope
- Feedback categorization / tagging (keep simple)
- Advanced analytics (e.g., feedback sentiment)
- Email templating beyond basic text
- Integration with external tools (Slack, Linear, etc.)
- Multi-language support

## Dependencies
- Email service (e.g., nodemailer, SendGrid) — TBD
- Authentication system (basic, may reuse from other phases)
