import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
import { Hono } from "hono";
import { AgentsList } from "../components/AgentsList";
import { AgentDetail } from "../components/AgentDetail";
export function agentsRouter(db) {
    const router = new Hono();
    const selectAll = db.prepare("SELECT * FROM agents ORDER BY name");
    const selectById = db.prepare("SELECT * FROM agents WHERE id = ?");
    const selectAilments = db.prepare(`SELECT al.* FROM ailments al
     JOIN agent_ailments aa ON al.id = aa.ailment_id
     WHERE aa.agent_id = ?
     ORDER BY al.name`);
    const selectRecentReviews = db.prepare("SELECT * FROM reviews WHERE agent_id = ? ORDER BY created_at DESC LIMIT 10");
    const selectReviewSummary = db.prepare("SELECT * FROM review_aggregation WHERE agent_id = ?");
    const insertReview = db.prepare("INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)");
    const selectReviewByAgentAndClient = db.prepare("SELECT id FROM reviews WHERE agent_id = ? AND client_id = ?");
    function updateReviewAggregation(agentId) {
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
    router.get("/", (c) => {
        const agents = selectAll.all();
        return c.html(_jsx(AgentsList, { agents: agents }));
    });
    router.get("/:id", (c) => {
        const id = Number(c.req.param("id"));
        const agent = selectById.get(id);
        if (!agent)
            return c.notFound();
        const ailments = selectAilments.all(id);
        const reviews = selectRecentReviews.all(id);
        const summary = selectReviewSummary.get(id);
        let avgRating = 0;
        let totalReviews = 0;
        let ratingDistribution = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 };
        if (summary) {
            avgRating = summary.avg_rating;
            totalReviews = summary.total_reviews;
            ratingDistribution =
                typeof summary.rating_distribution === "string"
                    ? JSON.parse(summary.rating_distribution)
                    : summary.rating_distribution;
        }
        return c.html(_jsx(AgentDetail, { agent: agent, ailments: ailments, reviews: reviews, avgRating: avgRating, totalReviews: totalReviews, ratingDistribution: ratingDistribution }));
    });
    router.post("/:id/reviews", async (c) => {
        const id = Number(c.req.param("id"));
        const agent = selectById.get(id);
        if (!agent)
            return c.notFound();
        const body = await c.req.parseBody();
        const rating = Number(body.rating ?? "");
        const comment = String(body.comment ?? "").trim();
        const errors = {};
        if (!rating || rating < 1 || rating > 5) {
            errors.rating = "Rating must be between 1 and 5.";
        }
        if (comment && comment.length > 500) {
            errors.comment = "Comment must be 500 characters or less.";
        }
        if (Object.keys(errors).length > 0) {
            const { FeedbackForm } = await import("../components/FeedbackForm");
            const { Layout } = await import("../components/Layout");
            return c.html(_jsxs(Layout, { children: [_jsxs("h1", { children: ["Submit Feedback for ", agent.name] }), _jsx(FeedbackForm, { agentId: id, errors: errors, values: { rating: String(rating), comment } }), _jsx("p", { children: _jsx("a", { href: `/agents/${id}`, children: "\u2190 Back to agent" }) })] }));
        }
        const clientId = 1;
        const existing = selectReviewByAgentAndClient.get(id, clientId);
        if (existing) {
            const { FeedbackForm } = await import("../components/FeedbackForm");
            const { Layout } = await import("../components/Layout");
            const errors = {
                general: "You have already submitted a review for this agent.",
            };
            return c.html(_jsxs(Layout, { children: [_jsxs("h1", { children: ["Submit Feedback for ", agent.name] }), _jsx(FeedbackForm, { agentId: id, errors: errors, values: { rating: String(rating), comment } }), _jsx("p", { children: _jsx("a", { href: `/agents/${id}`, children: "\u2190 Back to agent" }) })] }));
        }
        insertReview.run(id, clientId, rating, comment || "");
        updateReviewAggregation(id);
        return c.redirect(`/agents/${id}`);
    });
    return router;
}
