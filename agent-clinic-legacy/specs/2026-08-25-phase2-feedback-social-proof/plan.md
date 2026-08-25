# Phase 2: Feedback & Social Proof — Implementation Plan

## Overview
This plan outlines the tasks to implement the feedback form, review display, and review aggregation system. Work should be completed in dependency order: database/API first, then UI, then integration.

---

## Task Groups

### 1. Database Schema & Data Model
**Objective**: Define tables/collections for feedback and reviews; ensure efficient queries.

- [ ] Design `Review` schema (agent_id, client_id, rating, comment, created_at, updated_at)
- [ ] Design `ReviewAggregation` cache table (agent_id, avg_rating, total_reviews, updated_at) for fast profile loads
- [ ] Add indexes for common queries (agent_id, agent_id + created_at DESC)
- [ ] Write database migration/setup script
- [ ] Test query performance with realistic data volume

**Why first**: Everything else depends on how we store and retrieve data.

---

### 2. Backend API: Feedback Form Submission
**Objective**: Create endpoint to capture post-booking feedback.

- [ ] POST `/api/reviews` endpoint (client submits rating + comment)
- [ ] Validate: rating is 1-5, comment is optional, client is authenticated
- [ ] Validate: client can only review agents they've booked with (check booking history)
- [ ] Validate: client can only submit one review per booking (idempotent)
- [ ] Create review record in database
- [ ] Trigger aggregation recalculation for the agent
- [ ] Return 201 Created with review object

**Why next**: Unblock frontend feedback form work.

---

### 3. Backend API: Fetch Agent Reviews
**Objective**: Create endpoints to display reviews on agent profile.

- [ ] GET `/api/agents/{id}/reviews` endpoint (list all reviews for an agent, paginated)
- [ ] Support sorting: newest first (default), highest rated first, lowest rated first
- [ ] Support filtering: by rating (e.g., 5-star only, 4+ stars)
- [ ] GET `/api/agents/{id}/reviews/summary` endpoint (return aggregated stats: avg_rating, total_reviews, rating_distribution)
- [ ] Apply rating display limits: show only last N reviews (e.g., 10) on profile, paginate for full history

**Why next**: Unblock review display UI.

---

### 4. Frontend: Feedback Form UI
**Objective**: Build the post-booking feedback form (React component).

- [ ] Create FeedbackForm component (Star rating input 1-5, optional text area)
- [ ] Integrate with React form state (manage rating, comment, loading, error states)
- [ ] Add client-side validation (rating required, comment optional, max 500 chars)
- [ ] Show success message after submission ("Thanks for your feedback!")
- [ ] Show error message if submission fails (retry logic)
- [ ] Display form after booking confirmation or on agent profile/booking detail page
- [ ] Mobile-responsive styling (stars clickable on touch devices)

**Why next**: Collect feedback from clients.

---

### 5. Frontend: Agent Profile Review Display
**Objective**: Display reviews and aggregated stats on agent profile.

- [ ] Create ReviewSummary component (show avg rating, star breakdown, total review count)
- [ ] Create ReviewList component (display individual reviews with rating, comment, client name, date)
- [ ] Add filter UI (sort by: newest/highest/lowest, filter by: 5 stars, 4+, etc.)
- [ ] Add pagination (show 5-10 reviews per page, load more or pagination controls)
- [ ] Mobile-responsive layout (reviews stack vertically)
- [ ] Handle empty state (no reviews yet)

**Why next**: Show social proof on agent profile.

---

### 6. Integration & Wiring
**Objective**: Connect form submission to review display; ensure real-time updates.

- [ ] Wire FeedbackForm to POST `/api/reviews` endpoint
- [ ] Wire ReviewSummary & ReviewList to GET `/api/agents/{id}/reviews` and `/api/agents/{id}/reviews/summary`
- [ ] Refresh review display after successful submission (or refetch on profile visit)
- [ ] Ensure aggregation updates propagate to agent profile within seconds
- [ ] Test end-to-end: submit review → see it appear on agent profile

**Why next**: Verify all pieces work together.

---

### 7. Testing & QA
**Objective**: Validate functionality, edge cases, and performance.

- [ ] Unit tests: ReviewForm component (submission, validation, error handling)
- [ ] Unit tests: ReviewList component (filtering, sorting, pagination)
- [ ] Integration tests: Feedback submission → DB record → review display
- [ ] Edge cases: Client reviews own agent (prevent), submit multiple reviews for same booking (reject), extreme comment length
- [ ] Performance: Load 1000 reviews for an agent (measure query time, render time)
- [ ] Manual QA: Test in modern browsers (Chrome, Safari, Firefox); test on mobile
- [ ] Accessibility: Star ratings keyboard navigable, reviews readable by screen readers

**Why last**: Verify quality before merge.

---

## Estimated Task Complexity

| Task Group | Complexity | Estimated Time |
|-----------|-----------|-----------------|
| 1. Database Schema | Low | 1-2h |
| 2. Feedback API | Low-Medium | 2-3h |
| 3. Review Fetch API | Medium | 3-4h |
| 4. Feedback Form UI | Medium | 3-4h |
| 5. Review Display UI | Medium | 3-4h |
| 6. Integration | Medium | 2-3h |
| 7. Testing | Medium | 4-6h |
| **Total** | | **18-26h** |

---

## Blockers & Assumptions

- Assumes Phase 1 (booking system) is complete and clients have valid booking records
- Assumes authentication system exists (or at least request context includes user/client identity)
- Assumes database is already set up (PostgreSQL or MongoDB decision deferred to tech-stack refinement)

---

## Rollback Plan

If critical issues arise:
1. Disable feedback form UI (remove from agent profile / booking page)
2. Keep review data in database (no deletion)
3. Create GitHub issue for investigation
4. Revert commits; redeploy previous version
