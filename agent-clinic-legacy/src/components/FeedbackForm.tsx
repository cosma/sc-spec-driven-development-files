import { FC } from "hono/jsx";

type FormErrors = {
  rating?: string;
  comment?: string;
  general?: string;
};

type FormValues = {
  rating?: string;
  comment?: string;
};

type FeedbackFormProps = {
  agentId: number;
  errors?: FormErrors;
  values?: FormValues;
};

export const FeedbackForm: FC<FeedbackFormProps> = ({
  agentId,
  errors = {},
  values = {},
}) => (
  <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
    <h3>Share Your Feedback</h3>
    <form method="post" action={`/agents/${agentId}/reviews`}>
      <label>
        Rating (1-5 stars)
        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star} style={{ display: "flex", alignItems: "center" }}>
              <input
                type="radio"
                name="rating"
                value={star}
                defaultChecked={values.rating === String(star)}
                required
              />
              <span style={{ fontSize: "20px", marginLeft: "5px" }}>★</span>
            </label>
          ))}
        </div>
        {errors.rating && <small style={{ color: "red" }}>{errors.rating}</small>}
      </label>

      <label style={{ marginTop: "15px" }}>
        Comment (optional, max 500 characters)
        <textarea
          name="comment"
          value={values.comment ?? ""}
          maxLength={500}
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "4px",
            border: "1px solid #dee2e6",
            fontFamily: "inherit",
            fontSize: "14px",
            minHeight: "120px",
            boxSizing: "border-box",
            marginTop: "5px",
          }}
          placeholder="Tell us about your experience..."
        />
        {errors.comment && <small style={{ color: "red" }}>{errors.comment}</small>}
      </label>

      {errors.general && <p style={{ color: "red" }}>{errors.general}</p>}

      <button type="submit" style={{ marginTop: "15px" }}>
        Submit Feedback
      </button>
    </form>
  </div>
);
