import { FC } from "hono/jsx";
import { Layout } from "./Layout";
import { ReviewList } from "./ReviewList";
import { FeedbackForm } from "./FeedbackForm";
import type { Agent, Ailment, Review } from "../db/types";

type AgentDetailProps = {
  agent: Agent;
  ailments: Ailment[];
  reviews?: Review[];
  avgRating?: number;
  totalReviews?: number;
  ratingDistribution?: Record<string, number>;
};

export const AgentDetail: FC<AgentDetailProps> = ({
  agent,
  ailments,
  reviews = [],
  avgRating = 0,
  totalReviews = 0,
  ratingDistribution = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 },
}) => (
  <Layout>
    <article>
      <header>
        <h1>{agent.name}</h1>
      </header>
      <p>
        <strong>Model:</strong> {agent.model_type}
      </p>
      <p>
        <strong>Status:</strong> {agent.status.replace("_", " ")}
      </p>
      {ailments.length > 0 && (
        <>
          <h2>Presenting Complaints</h2>
          <ul>
            {ailments.map((a) => (
              <li key={a.id}>
                <strong>{a.name}</strong> — {a.description}
              </li>
            ))}
          </ul>
        </>
      )}
    </article>

    <section style={{ marginTop: "30px" }}>
      <h2>Client Reviews</h2>
      <ReviewList
        agentId={agent.id}
        reviews={reviews}
        avgRating={avgRating}
        totalReviews={totalReviews}
        ratingDistribution={ratingDistribution}
      />
    </section>

    <section style={{ marginTop: "30px" }}>
      <h2>Share Your Feedback</h2>
      <FeedbackForm agentId={agent.id} />
    </section>

    <p>
      <a href={`/agents/${agent.id}/appointments/new`} role="button">
        Book an Appointment
      </a>
    </p>
    <p>
      <a href="/agents">← Back to agents</a>
    </p>
  </Layout>
);
