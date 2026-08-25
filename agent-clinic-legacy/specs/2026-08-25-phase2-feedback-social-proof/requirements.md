# Phase 2: Feedback & Social Proof — Requirements

## Mission Alignment

Per [mission.md](../mission.md): AI agents are the primary users. This feature serves agents by giving them **visibility into client sentiment** and building **reputation through reviews**. Clients benefit by seeing **peer validation** before booking.

---

## Feature Scope

### 1. Feedback Form (Post-Booking)

**What it is**: A simple form clients fill out after a booking is complete, capturing satisfaction with the agent.

**Timing**: Clients submit feedback after the appointment or within a reasonable window (24-48h after booking end time).

**Form Fields**:
- **Rating** (required): 1–5 star scale, clickable
- **Comment** (optional): Free-text feedback, max 500 characters
- **Booking reference** (implicit): Linked to the specific booking ID

**Submission**:
- POST to `/api/reviews` with `{ booking_id, rating, comment }`
- Only clients who booked the appointment can submit feedback for that booking
- One review per booking (idempotent: resubmitting the same booking updates the review if needed)
- Response includes review ID and created timestamp

**Validation**:
- Rating must be 1–5 (integers only)
- Comment must be ≤ 500 characters, no HTML/scripts
- Client must be authenticated
- Booking must exist and be in past/completed state

---

### 2. Review Display on Agent Profile

**What it is**: A section on the agent's profile showing individual reviews and aggregate statistics.

**Display Components**:

#### Review Summary (Aggregated Stats)
- **Average Rating**: Displayed as stars + number (e.g., ⭐⭐⭐⭐ 4.2 / 5)
- **Review Count**: Total number of reviews (e.g., "23 reviews")
- **Rating Distribution**: Bar chart or breakdown (e.g., 15 five-star, 5 four-star, 2 three-star, 1 two-star, 0 one-star)
- **Update Timing**: Refresh every time agent profile loads (or cache for 5-10 minutes)

#### Review List (Individual Reviews)
- **Per-review display**:
  - Star rating (1–5 visual stars)
  - Comment text
  - Client name (or "Anonymous Client" if privacy preferred)
  - Review date (e.g., "2 weeks ago" or "August 18, 2026")
  - Do NOT display client profile link or contact info (privacy)

- **Pagination**: Show 5–10 reviews per page; "Load More" button or numbered pagination
- **Sorting** (user-selectable):
  - Newest first (default)
  - Highest rated first
  - Lowest rated first
- **Filtering** (user-selectable):
  - All reviews (default)
  - 5-star only
  - 4+ stars only
  - 3+ stars only
  - Other breakdowns as desired

- **Empty State**: If agent has no reviews yet, display "No reviews yet. Book an appointment to be the first to review!" (encourages clients)

---

### 3. Review Aggregation & Caching

**What it is**: Pre-computed statistics so agent profile loads fast.

**Aggregation Logic**:
- Trigger recalculation whenever a new review is submitted or updated
- Calculate and store:
  - Average rating (sum of all ratings ÷ count)
  - Total review count
  - Rating breakdown (count of 1-star, 2-star, ..., 5-star)
  - Last updated timestamp

- **Caching Strategy**:
  - Store aggregated stats in `ReviewAggregation` table (agent_id → avg_rating, total_reviews, distribution, updated_at)
  - Frontend queries summary from this cache, not by summing all individual reviews
  - Recalculate cache within 1-2 seconds of new review submission (async job or trigger)

---

## Technology Stack

Per [tech-stack.md](../tech-stack.md):

- **Frontend**: React + TypeScript
  - Components: FeedbackForm, ReviewSummary, ReviewList
  - State management: React hooks (useState, useEffect) or centralized state (Redux/Zustand) if already in use
  - Styling: Match existing project styling (TBD: Tailwind, CSS-in-JS, etc.)

- **Backend**: Node.js + TypeScript + Express (or similar HTTP framework)
  - Endpoints: POST `/api/reviews`, GET `/api/agents/{id}/reviews`, GET `/api/agents/{id}/reviews/summary`
  - Validation: Zod, Joi, or similar schema validation
  - Database: PostgreSQL or MongoDB (schema design agnostic; both can handle this workload)

- **No external dependencies**: Avoid adding new libraries for star ratings if React + CSS can handle it; prefer built-in patterns

---

## Scope Boundaries

### In Scope
- ✅ Clients submit 1-5 star rating + optional comment
- ✅ Reviews appear on agent profile with filters/sorting
- ✅ Aggregated stats (average, breakdown) displayed prominently
- ✅ Authentication guard (only authenticated clients can review; only if they booked)

### Out of Scope
- ❌ Review moderation (editing/deleting reviews by clients or admins) — version 2
- ❌ Reported/flagged reviews — version 2
- ❌ Review responses by agents — version 2
- ❌ Email notifications to agents on new review — version 2 (can add later)
- ❌ Sentiment analysis or AI classification of reviews — version 2
- ❌ Review photos/attachments — out of scope for now

---

## Key Decisions

1. **Anonymous vs. Named Reviews**: Reviews show client name (or "Anonymous Client" if user opts). Rationale: Peer validation is stronger with identity; anonymity option respects privacy.

2. **Review Immutability**: Once submitted, reviews cannot be edited/deleted by clients (prevent reputation gaming). Admins can remove abusive reviews (future feature).

3. **Immediate Visibility**: Reviews appear on agent profile instantly after submission (within 1-2s). No manual approval queue.

4. **No Incentive for Fake Reviews**: No rewards for reviewing; no penalization for low ratings. Keep honest.

5. **Rating Only Required**: Comment is optional because some clients just want to rate quickly. Both are valuable signals.

---

## Constraints & Risks

| Constraint | Mitigation |
|-----------|-----------|
| **Review spam**: Clients could fake reviews or post offensive content | Add comment moderation flag; future: ML-based spam detection |
| **Agent reputation gaming**: Agents could book their own appointments and rate themselves | Validate: review can only come from different user than agent |
| **Performance**: Aggregation recalculation on high-volume agents | Use async job queue; cache aggregated stats; index agent_id |
| **User identity**: Must ensure client is who they claim (authentication) | Require login; link review to authenticated user ID |

---

## Success Metrics (Phase 2 Criteria)

Per [roadmap.md](../roadmap.md#success-criteria-per-phase):
- ✅ Agents receive at least one review
- ✅ Clients see review before booking (displayed on agent profile)

**Additional success criteria**:
- Feedback form submission succeeds >99% (only failures: network, server error)
- Reviews visible on agent profile within 2 seconds of submission
- Agent profile page load time <500ms even with 100+ reviews
- Mobile UI is touch-friendly (5mm+ tap targets for star rating)
