import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
const renderStars = (rating) => {
    return (_jsx("div", { style: { display: "flex", gap: "2px" }, children: [1, 2, 3, 4, 5].map((star) => (_jsx("span", { style: {
                fontSize: "16px",
                color: star <= rating ? "#ffc107" : "#ddd",
            }, children: "\u2605" }, star))) }));
};
const renderRatingBar = (rating, count, total) => {
    const percentage = total === 0 ? 0 : (count / total) * 100;
    return (_jsxs("div", { style: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "8px",
        }, children: [_jsxs("span", { style: { fontSize: "12px", width: "40px" }, children: [rating, " star"] }), _jsx("div", { style: {
                    backgroundColor: "#e9ecef",
                    borderRadius: "4px",
                    height: "20px",
                    width: "100px",
                    overflow: "hidden",
                    flex: 1,
                }, children: _jsx("div", { style: {
                        backgroundColor: "#ffc107",
                        height: "100%",
                        width: `${percentage}%`,
                    } }) }), _jsx("span", { style: { fontSize: "12px", width: "30px", textAlign: "right" }, children: count })] }, rating));
};
export const ReviewSummary = ({ avgRating = 0, totalReviews = 0, ratingDistribution = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 }, }) => {
    if (totalReviews === 0) {
        return (_jsx("div", { style: {
                padding: "20px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px",
            }, children: _jsx("p", { style: { color: "#666", margin: 0 }, children: "No reviews yet. Be the first to share your feedback!" }) }));
    }
    return (_jsxs("div", { style: {
            padding: "20px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
        }, children: [_jsx("h3", { style: { marginTop: 0 }, children: "Agent Reviews" }), _jsxs("div", { style: {
                    display: "flex",
                    gap: "20px",
                    marginBottom: "20px",
                    alignItems: "flex-start",
                }, children: [_jsxs("div", { style: { minWidth: "150px" }, children: [_jsx("div", { style: {
                                    fontSize: "32px",
                                    fontWeight: "bold",
                                    marginBottom: "5px",
                                }, children: avgRating.toFixed(1) }), renderStars(Math.round(avgRating)), _jsxs("div", { style: { fontSize: "12px", color: "#666", marginTop: "5px" }, children: ["Based on ", totalReviews, " review", totalReviews !== 1 ? "s" : ""] })] }), _jsx("div", { style: { flex: 1 }, children: [5, 4, 3, 2, 1].map((rating) => renderRatingBar(rating, ratingDistribution[String(rating)] || 0, totalReviews)) })] })] }));
};
