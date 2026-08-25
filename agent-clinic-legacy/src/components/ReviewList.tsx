import { FC } from "hono/jsx";
import type { Review } from "../db/types";

type ReviewListProps = {
  agentId: number;
  reviews: Review[];
  avgRating: number;
  totalReviews: number;
  ratingDistribution?: Record<string, number>;
};

const renderStars = (rating: number) => {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: "14px",
            color: star <= rating ? "#ffc107" : "#ddd",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const ReviewList: FC<ReviewListProps> = ({
  agentId,
  reviews,
  avgRating,
  totalReviews,
  ratingDistribution = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 },
}) => {
  if (totalReviews === 0) {
    return (
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
        }}
      >
        <p style={{ color: "#666", margin: 0 }}>No reviews yet.</p>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <h3 style={{ marginTop: 0 }}>Agent Reviews</h3>
        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "flex-start",
          }}
        >
          <div style={{ minWidth: "150px" }}>
            <div
              style={{
                fontSize: "32px",
                fontWeight: "bold",
                marginBottom: "5px",
              }}
            >
              {avgRating.toFixed(1)}
            </div>
            <div style={{ display: "flex", gap: "2px", marginBottom: "10px" }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  style={{
                    fontSize: "16px",
                    color:
                      star <= Math.round(avgRating) ? "#ffc107" : "#ddd",
                  }}
                >
                  ★
                </span>
              ))}
            </div>
            <div style={{ fontSize: "12px", color: "#666" }}>
              Based on {totalReviews} review
              {totalReviews !== 1 ? "s" : ""}
            </div>
          </div>

          <div style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map((rating) => {
              const count = ratingDistribution[String(rating)] || 0;
              const percentage =
                totalReviews === 0 ? 0 : (count / totalReviews) * 100;
              return (
                <div
                  key={rating}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "8px",
                  }}
                >
                  <span style={{ fontSize: "12px", width: "40px" }}>
                    {rating} star
                  </span>
                  <div
                    style={{
                      backgroundColor: "#e9ecef",
                      borderRadius: "4px",
                      height: "20px",
                      width: "100px",
                      overflow: "hidden",
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "#ffc107",
                        height: "100%",
                        width: `${percentage}%`,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: "12px",
                      width: "30px",
                      textAlign: "right",
                    }}
                  >
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <h4>Recent Reviews</h4>
        {reviews.map((review) => (
          <div
            key={review.id}
            style={{
              padding: "15px",
              marginBottom: "15px",
              backgroundColor: "white",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "10px",
              }}
            >
              <div>{renderStars(review.rating)}</div>
              <div style={{ fontSize: "12px", color: "#666" }}>
                {formatDate(review.created_at)}
              </div>
            </div>
            {review.comment && (
              <p
                style={{
                  margin: "10px 0 0 0",
                  lineHeight: "1.5",
                  color: "#333",
                }}
              >
                {review.comment}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
