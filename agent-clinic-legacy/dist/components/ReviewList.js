import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
const renderStars = (rating) => {
    return (_jsx("div", { style: { display: "flex", gap: "2px" }, children: [1, 2, 3, 4, 5].map((star) => (_jsx("span", { style: {
                fontSize: "14px",
                color: star <= rating ? "#ffc107" : "#ddd",
            }, children: "\u2605" }, star))) }));
};
const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};
export const ReviewList = ({ agentId, reviews, avgRating, totalReviews, ratingDistribution = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 }, }) => {
    if (totalReviews === 0) {
        return (_jsx("div", { style: {
                padding: "20px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px",
            }, children: _jsx("p", { style: { color: "#666", margin: 0 }, children: "No reviews yet." }) }));
    }
    return (_jsxs("div", { children: [_jsxs("div", { style: {
                    padding: "20px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "8px",
                    marginBottom: "20px",
                }, children: [_jsx("h3", { style: { marginTop: 0 }, children: "Agent Reviews" }), _jsxs("div", { style: {
                            display: "flex",
                            gap: "20px",
                            alignItems: "flex-start",
                        }, children: [_jsxs("div", { style: { minWidth: "150px" }, children: [_jsx("div", { style: {
                                            fontSize: "32px",
                                            fontWeight: "bold",
                                            marginBottom: "5px",
                                        }, children: avgRating.toFixed(1) }), _jsx("div", { style: { display: "flex", gap: "2px", marginBottom: "10px" }, children: [1, 2, 3, 4, 5].map((star) => (_jsx("span", { style: {
                                                fontSize: "16px",
                                                color: star <= Math.round(avgRating) ? "#ffc107" : "#ddd",
                                            }, children: "\u2605" }, star))) }), _jsxs("div", { style: { fontSize: "12px", color: "#666" }, children: ["Based on ", totalReviews, " review", totalReviews !== 1 ? "s" : ""] })] }), _jsx("div", { style: { flex: 1 }, children: [5, 4, 3, 2, 1].map((rating) => {
                                    const count = ratingDistribution[String(rating)] || 0;
                                    const percentage = totalReviews === 0 ? 0 : (count / totalReviews) * 100;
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
                                                    } }) }), _jsx("span", { style: {
                                                    fontSize: "12px",
                                                    width: "30px",
                                                    textAlign: "right",
                                                }, children: count })] }, rating));
                                }) })] })] }), _jsxs("div", { children: [_jsx("h4", { children: "Recent Reviews" }), reviews.map((review) => (_jsxs("div", { style: {
                            padding: "15px",
                            marginBottom: "15px",
                            backgroundColor: "white",
                            border: "1px solid #dee2e6",
                            borderRadius: "4px",
                        }, children: [_jsxs("div", { style: {
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    marginBottom: "10px",
                                }, children: [_jsx("div", { children: renderStars(review.rating) }), _jsx("div", { style: { fontSize: "12px", color: "#666" }, children: formatDate(review.created_at) })] }), review.comment && (_jsx("p", { style: {
                                    margin: "10px 0 0 0",
                                    lineHeight: "1.5",
                                    color: "#333",
                                }, children: review.comment }))] }, review.id)))] })] }));
};
