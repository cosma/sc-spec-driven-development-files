import { Hono } from "hono";
function updateReviewAggregation(db, agentId) {
    const reviews = db
        .prepare("SELECT rating FROM reviews WHERE agent_id = ?")
        .all(agentId);
    if (reviews.length === 0) {
        db.prepare("DELETE FROM review_aggregation WHERE agent_id = ?").run(agentId);
        return;
    }
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    const distribution = {
        "1": 0,
        "2": 0,
        "3": 0,
        "4": 0,
        "5": 0,
    };
    reviews.forEach((r) => {
        distribution[String(r.rating)]++;
    });
    const existing = db
        .prepare("SELECT id FROM review_aggregation WHERE agent_id = ?")
        .get(agentId);
    if (existing) {
        db.prepare(`UPDATE review_aggregation
       SET avg_rating = ?, total_reviews = ?, rating_distribution = ?, updated_at = datetime('now')
       WHERE agent_id = ?`).run(avgRating, reviews.length, JSON.stringify(distribution), agentId);
    }
    else {
        db.prepare(`INSERT INTO review_aggregation (agent_id, avg_rating, total_reviews, rating_distribution)
       VALUES (?, ?, ?, ?)`).run(agentId, avgRating, reviews.length, JSON.stringify(distribution));
    }
}
export function reviewsRouter(db) {
    const router = new Hono();
    const insertReview = db.prepare("INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)");
    const selectReviewByAgentAndClient = db.prepare("SELECT id FROM reviews WHERE agent_id = ? AND client_id = ?");
    const selectReviews = db.prepare("SELECT * FROM reviews WHERE agent_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?");
    const selectReviewsSortedByRating = db.prepare("SELECT * FROM reviews WHERE agent_id = ? ORDER BY rating DESC, created_at DESC LIMIT ? OFFSET ?");
    const selectReviewsFilteredByRating = db.prepare("SELECT * FROM reviews WHERE agent_id = ? AND rating >= ? ORDER BY created_at DESC LIMIT ? OFFSET ?");
    const selectAgentReviewSummary = db.prepare("SELECT * FROM review_aggregation WHERE agent_id = ?");
    const countReviewsByAgent = db.prepare("SELECT COUNT(*) as count FROM reviews WHERE agent_id = ?");
    router.post("/api/reviews", async (c) => {
        const body = await c.req.json();
        const { agent_id, client_id, rating, comment } = body;
        const errors = {};
        if (!agent_id)
            errors.agent_id = "Agent ID is required.";
        if (!client_id)
            errors.client_id = "Client ID is required.";
        if (typeof rating !== "number" || rating < 1 || rating > 5) {
            errors.rating = "Rating must be between 1 and 5.";
        }
        if (comment && comment.length > 500) {
            errors.comment = "Comment must be 500 characters or less.";
        }
        if (Object.keys(errors).length > 0) {
            return c.json({ errors }, 400);
        }
        const existing = selectReviewByAgentAndClient.get(agent_id, client_id);
        if (existing) {
            return c.json({ error: "Client can only submit one review per agent." }, 409);
        }
        const result = insertReview.run(agent_id, client_id, rating, comment || "");
        const reviewId = Number(result.lastInsertRowid);
        updateReviewAggregation(db, agent_id);
        const review = db.prepare("SELECT * FROM reviews WHERE id = ?").get(reviewId);
        return c.json(review, 201);
    });
    router.get("/api/agents/:id/reviews", async (c) => {
        const agentId = Number(c.req.param("id"));
        const sortBy = c.req.query("sort") || "newest";
        const filterByRating = c.req.query("minRating");
        const page = Number(c.req.query("page") || "1");
        const pageSize = 10;
        const offset = (page - 1) * pageSize;
        let reviews;
        let totalCount;
        const countResult = countReviewsByAgent.get(agentId);
        totalCount = countResult.count;
        if (filterByRating) {
            const minRating = Number(filterByRating);
            reviews = selectReviewsFilteredByRating.all(agentId, minRating, pageSize, offset);
        }
        else if (sortBy === "highest") {
            reviews = selectReviewsSortedByRating.all(agentId, pageSize, offset);
        }
        else {
            reviews = selectReviews.all(agentId, pageSize, offset);
        }
        return c.json({
            reviews,
            pagination: {
                page,
                pageSize,
                totalCount,
                totalPages: Math.ceil(totalCount / pageSize),
            },
        });
    });
    router.get("/api/agents/:id/reviews/summary", (c) => {
        const agentId = Number(c.req.param("id"));
        const summary = selectAgentReviewSummary.get(agentId);
        if (!summary) {
            return c.json({
                agent_id: agentId,
                avg_rating: 0,
                total_reviews: 0,
                rating_distribution: {
                    "1": 0,
                    "2": 0,
                    "3": 0,
                    "4": 0,
                    "5": 0,
                },
            }, 200);
        }
        return c.json({
            ...summary,
            rating_distribution: typeof summary.rating_distribution === "string"
                ? JSON.parse(summary.rating_distribution)
                : summary.rating_distribution,
        });
    });
    return router;
}
