# Phase 2: Feedback & Social Proof — Validation

## Definition of Done

This section defines what "complete and ready to merge" looks like for this feature.

---

## Acceptance Criteria

### Feedback Form
- [ ] Form appears in the correct location (e.g., booking detail page, post-booking confirmation)
- [ ] Star rating input works (click to select 1–5 stars, keyboard arrow keys to navigate)
- [ ] Comment text area accepts input, enforces 500-character limit, shows character count
- [ ] Form validates on submit (rating required, comment optional)
- [ ] Form disables submit button while submitting (prevents double-submission)
- [ ] Success message displays after form submission ("Thanks for your feedback!")
- [ ] Error message displays if submission fails; user can retry
- [ ] Form clears or closes after successful submission
- [ ] Unauthenticated users cannot see or submit the form (redirected to login)
- [ ] Client can only review a booking they participated in (server-side validation)

### Review Display
- [ ] Agent profile displays review summary (average rating, total count, rating breakdown)
- [ ] Agent profile displays list of individual reviews (rating, comment, client name/anonymous, date)
- [ ] Review list is sortable (newest first, highest rated, lowest rated)
- [ ] Review list is filterable (5-star only, 4+ stars, etc.)
- [ ] Review list is paginated (5-10 per page; load more or pagination controls work)
- [ ] Empty state is shown if agent has no reviews ("No reviews yet...")
- [ ] Reviews are readable on mobile (responsive layout, font size adequate)
- [ ] Client identity is protected (no email, phone, or direct contact info shown)

### Review Aggregation
- [ ] Average rating is calculated correctly (sum of ratings ÷ count)
- [ ] Rating breakdown is accurate (correct count of 1-star, 2-star, etc.)
- [ ] Aggregation updates within 2 seconds of a new review submission
- [ ] Agent profile reflects new aggregation without page refresh (or reloads fresh data)

### API Contracts
- [ ] POST `/api/reviews` accepts `{ booking_id, rating, comment }` and returns 201 + review object
- [ ] GET `/api/agents/{id}/reviews` returns paginated list with sorting/filtering params
- [ ] GET `/api/agents/{id}/reviews/summary` returns aggregated stats (avg_rating, total_reviews, distribution)
- [ ] All endpoints properly validate inputs (rating 1–5, comment ≤500 chars, etc.)
- [ ] All endpoints return appropriate HTTP status codes (201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found)

---

## Testing Checklist

### Unit Tests
- [ ] FeedbackForm component: renders stars, text input, submit button
- [ ] FeedbackForm component: validates rating required, comment ≤500 chars
- [ ] FeedbackForm component: handles submission success and error states
- [ ] ReviewList component: renders reviews, handles sorting/filtering
- [ ] ReviewList component: pagination controls work
- [ ] Backend review endpoint: rejects review from non-authenticated client
- [ ] Backend review endpoint: rejects review if client didn't book the appointment
- [ ] Backend review endpoint: rejects duplicate reviews for same booking (or idempotent)
- [ ] Backend review endpoint: validates rating is 1–5, comment is clean text

### Integration Tests
- [ ] Client submits feedback → review is stored in database → review appears on agent profile
- [ ] Multiple clients review same agent → aggregation updates correctly
- [ ] Sorting/filtering reviews → correct order/subset displayed
- [ ] Pagination → navigating pages shows different reviews

### Performance Tests
- [ ] Agent profile with 100 reviews loads in <500ms
- [ ] Review aggregation calculation completes in <2s after new submission
- [ ] Database queries use indexes (check query plan for agent_id lookup)

### Edge Case Tests
- [ ] Agent tries to review themselves → rejected
- [ ] Client submits review with SQL injection attempt in comment → sanitized/rejected
- [ ] Client submits comment with HTML tags → escaped/rendered as plain text
- [ ] Client re-submits same review → idempotent (creates once, updates thereafter)
- [ ] Agent with no reviews → empty state message displays
- [ ] Agent with 1000+ reviews → pagination/truncation works without slowing page

### Manual QA (Cross-Browser)
- [ ] Chrome (latest): feedback form works, reviews display correctly
- [ ] Safari (latest): responsive layout, stars clickable
- [ ] Firefox (latest): form submission, review sorting works
- [ ] Mobile (iOS Safari, Chrome Android): form and reviews touch-friendly
- [ ] Accessibility: Star rating navigable with keyboard (Tab, Arrow keys); review text readable by screen reader

---

## Code Quality Standards

- [ ] All TypeScript code compiles without errors (`tsc --noEmit`)
- [ ] No `console.log` statements in production code (use proper logging)
- [ ] No comments stating the obvious ("this function returns the reviews")
- [ ] Error messages are user-friendly (not raw error stack traces)
- [ ] API responses follow consistent JSON structure (check against other endpoints)
- [ ] React components are reusable (ReviewSummary, ReviewList can be used elsewhere)
- [ ] Database queries are optimized (use indexes, avoid N+1)

---

## Deployment & Rollback

### Before Merge
- [ ] All tests pass (unit, integration, manual QA)
- [ ] Code review completed (≥1 approval)
- [ ] No console errors in browser DevTools
- [ ] No unhandled promise rejections
- [ ] Performance profiling done (agent profile load time, aggregation recalc time)

### During Deployment
- [ ] Database migration runs successfully (if adding new tables/indexes)
- [ ] Feature flag exists to disable feedback form if needed (optional but recommended)
- [ ] Monitoring is set up (track form submission success rate, API error rates)

### Rollback Criteria
- If >1% of form submissions fail → disable form, investigate
- If agent profile page load time >1s → investigate aggregation query, consider caching
- If reviews don't appear on profile → check if async aggregation job is running

---

## Merge Checklist

**Before pressing "Merge"**, verify:

- [ ] All acceptance criteria ✅
- [ ] All tests pass ✅
- [ ] Code review approved ✅
- [ ] No merge conflicts ✅
- [ ] Branch name aligns with spec directory name (`2026-08-25-phase2-feedback-social-proof`) ✅
- [ ] Commit messages are clear and reference this spec ✅
- [ ] No temporary debug code or TODO comments left behind ✅
- [ ] Performance benchmarks met (profile load <500ms, aggregation <2s) ✅

---

## Post-Merge Tasks

- [ ] Close related issues/PRs (link this merge to blocking work)
- [ ] Update roadmap.md (mark Phase 2 items as complete)
- [ ] Notify stakeholders (Mary: engineering, Susan: product, Steve: marketing)
- [ ] Schedule retro if major blockers were hit
- [ ] Begin work on Phase 3 (About Us page + agent filters)
