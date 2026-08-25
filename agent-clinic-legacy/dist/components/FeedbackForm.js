import { jsx as _jsx, jsxs as _jsxs } from "hono/jsx/jsx-runtime";
export const FeedbackForm = ({ agentId, errors = {}, values = {}, }) => (_jsxs("div", { style: { padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }, children: [_jsx("h3", { children: "Share Your Feedback" }), _jsxs("form", { method: "post", action: `/agents/${agentId}/reviews`, children: [_jsxs("label", { children: ["Rating (1-5 stars)", _jsx("div", { style: { display: "flex", gap: "10px", marginTop: "10px" }, children: [1, 2, 3, 4, 5].map((star) => (_jsxs("label", { style: { display: "flex", alignItems: "center" }, children: [_jsx("input", { type: "radio", name: "rating", value: star, defaultChecked: values.rating === String(star), required: true }), _jsx("span", { style: { fontSize: "20px", marginLeft: "5px" }, children: "\u2605" })] }, star))) }), errors.rating && _jsx("small", { style: { color: "red" }, children: errors.rating })] }), _jsxs("label", { style: { marginTop: "15px" }, children: ["Comment (optional, max 500 characters)", _jsx("textarea", { name: "comment", value: values.comment ?? "", maxLength: 500, style: {
                                width: "100%",
                                padding: "10px",
                                borderRadius: "4px",
                                border: "1px solid #dee2e6",
                                fontFamily: "inherit",
                                fontSize: "14px",
                                minHeight: "120px",
                                boxSizing: "border-box",
                                marginTop: "5px",
                            }, placeholder: "Tell us about your experience..." }), errors.comment && _jsx("small", { style: { color: "red" }, children: errors.comment })] }), errors.general && _jsx("p", { style: { color: "red" }, children: errors.general }), _jsx("button", { type: "submit", style: { marginTop: "15px" }, children: "Submit Feedback" })] })] }));
