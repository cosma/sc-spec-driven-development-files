import { FC } from "hono/jsx";

type ReviewSummaryProps = {
  avgRating?: number;
  totalReviews?: number;
  ratingDistribution?: Record<string, number>;
};

const renderStars = (rating: number) => {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: "16px",
            color: star <= rating ? "#ffc107" : "#ddd",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

const renderRatingBar = (
  rating: number,
  count: number,
  total: number
) => {
  const percentage = total === 0 ? 0 : (count / total) * 100;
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
      <span style={{ fontSize: "12px", width: "40px" }}>{rating} star</span>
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
      <span style={{ fontSize: "12px", width: "30px", textAlign: "right" }}>
        {count}
      </span>
    </div>
  );
};

export const ReviewSummary: FC<ReviewSummaryProps> = ({
  avgRating = 0,
  totalReviews = 0,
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
        <p style={{ color: "#666", margin: 0 }}>
          No reviews yet. Be the first to share your feedback!
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f8f9fa",
        borderRadius: "8px",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Agent Reviews</h3>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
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
          {renderStars(Math.round(avgRating))}
          <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
            Based on {totalReviews} review{totalReviews !== 1 ? "s" : ""}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          {[5, 4, 3, 2, 1].map((rating) =>
            renderRatingBar(
              rating,
              ratingDistribution[String(rating)] || 0,
              totalReviews
            )
          )}
        </div>
      </div>
    </div>
  );
};
