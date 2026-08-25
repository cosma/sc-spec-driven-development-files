import { Hono } from "hono";
import type Database from "better-sqlite3";
import { AgentsList } from "../components/AgentsList";
import { AgentDetail } from "../components/AgentDetail";
import type { Agent, Ailment, Review, ReviewAggregation } from "../db/types";

export function agentsRouter(db: Database.Database) {
  const router = new Hono();

  const selectAll = db.prepare("SELECT * FROM agents ORDER BY name");
  const selectById = db.prepare("SELECT * FROM agents WHERE id = ?");
  const selectAilments = db.prepare(
    `SELECT al.* FROM ailments al
     JOIN agent_ailments aa ON al.id = aa.ailment_id
     WHERE aa.agent_id = ?
     ORDER BY al.name`
  );
  const selectRecentReviews = db.prepare(
    "SELECT * FROM reviews WHERE agent_id = ? ORDER BY created_at DESC LIMIT 10"
  );
  const selectReviewSummary = db.prepare(
    "SELECT * FROM review_aggregation WHERE agent_id = ?"
  );
  const insertReview = db.prepare(
    "INSERT INTO reviews (agent_id, client_id, rating, comment) VALUES (?, ?, ?, ?)"
  );
  const selectReviewByAgentAndClient = db.prepare(
    "SELECT id FROM reviews WHERE agent_id = ? AND client_id = ?"
  );

  function updateReviewAggregation(agentId: number) {
    const reviews = db
      .prepare("SELECT rating FROM reviews WHERE agent_id = ?")
      .all(agentId) as { rating: number }[];

    if (reviews.length === 0) {
      db.prepare("DELETE FROM review_aggregation WHERE agent_id = ?").run(
        agentId
      );
      return;
    }

    const avgRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    const distribution: Record<string, number> = {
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
      .get(agentId) as { id: number } | undefined;

    if (existing) {
      db.prepare(
        `UPDATE review_aggregation
         SET avg_rating = ?, total_reviews = ?, rating_distribution = ?, updated_at = datetime('now')
         WHERE agent_id = ?`
      ).run(avgRating, reviews.length, JSON.stringify(distribution), agentId);
    } else {
      db.prepare(
        `INSERT INTO review_aggregation (agent_id, avg_rating, total_reviews, rating_distribution)
         VALUES (?, ?, ?, ?)`
      ).run(agentId, avgRating, reviews.length, JSON.stringify(distribution));
    }
  }

  router.get("/", (c) => {
    const agents = selectAll.all() as Agent[];
    return c.html(<AgentsList agents={agents} />);
  });

  router.get("/:id", (c) => {
    const id = Number(c.req.param("id"));
    const agent = selectById.get(id) as Agent | undefined;
    if (!agent) return c.notFound();
    const ailments = selectAilments.all(id) as Ailment[];
    const reviews = selectRecentReviews.all(id) as Review[];
    const summary = selectReviewSummary.get(id) as
      | (ReviewAggregation & { rating_distribution: string })
      | undefined;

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

    return c.html(
      <AgentDetail
        agent={agent}
        ailments={ailments}
        reviews={reviews}
        avgRating={avgRating}
        totalReviews={totalReviews}
        ratingDistribution={ratingDistribution}
      />
    );
  });

  router.post("/:id/reviews", async (c) => {
    const id = Number(c.req.param("id"));
    const agent = selectById.get(id) as Agent | undefined;
    if (!agent) return c.notFound();

    const body = await c.req.parseBody();
    const rating = Number(body.rating ?? "");
    const comment = String(body.comment ?? "").trim();

    const errors: Record<string, string> = {};
    if (!rating || rating < 1 || rating > 5) {
      errors.rating = "Rating must be between 1 and 5.";
    }
    if (comment && comment.length > 500) {
      errors.comment = "Comment must be 500 characters or less.";
    }

    if (Object.keys(errors).length > 0) {
      const { FeedbackForm } = await import("../components/FeedbackForm");
      const { Layout } = await import("../components/Layout");
      return c.html(
        <Layout>
          <h1>Submit Feedback for {agent.name}</h1>
          <FeedbackForm agentId={id} errors={errors} values={{ rating: String(rating), comment }} />
          <p>
            <a href={`/agents/${id}`}>← Back to agent</a>
          </p>
        </Layout>
      );
    }

    const clientId = 1;
    const existing = selectReviewByAgentAndClient.get(id, clientId) as
      | { id: number }
      | undefined;

    if (existing) {
      const { FeedbackForm } = await import("../components/FeedbackForm");
      const { Layout } = await import("../components/Layout");
      const errors = {
        general: "You have already submitted a review for this agent.",
      };
      return c.html(
        <Layout>
          <h1>Submit Feedback for {agent.name}</h1>
          <FeedbackForm agentId={id} errors={errors} values={{ rating: String(rating), comment }} />
          <p>
            <a href={`/agents/${id}`}>← Back to agent</a>
          </p>
        </Layout>
      );
    }

    insertReview.run(id, clientId, rating, comment || "");
    updateReviewAggregation(id);

    return c.redirect(`/agents/${id}`);
  });

  return router;
}
