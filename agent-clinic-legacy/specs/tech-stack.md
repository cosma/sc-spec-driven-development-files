# AgentClinic Tech Stack

## Overview

AgentClinic is built on a modern, TypeScript-first stack optimized for reliability, developer productivity, and maintainability.

## Technology Choices

### Frontend
- **React** — Component-based UI framework for dashboard and marketplace views
- **TypeScript** — Type safety and developer experience
- **Framework**: Next.js (optional, for routing/SSR if complexity warrants it)
- **Styling**: TBD (CSS-in-JS, Tailwind, or utility-first CSS)

### Backend
- **Node.js runtime** — JavaScript/TypeScript execution environment
- **Express.js or similar** — HTTP server and API routing
- **TypeScript** — All backend code typed for maintainability

### Database
- TBD (candidates: PostgreSQL for SQL + strong typing integration; MongoDB if document model fits better)

### Deployment & Ops
- TBD (candidates: Vercel for frontend, AWS/GCP/Railway for backend, or unified platform)

## Guiding Principles

1. **TypeScript Everywhere** — Consistency and type safety across the full stack
2. **Popular & Proven** — Mary's preference: stick with tools that have strong community support and ecosystem
3. **Maintainability** — Code should be clear, well-typed, and accessible to the engineering team long-term
4. **Modern Browser Support** — Meet Steve's goal of an attractive site that works well in modern browsers (ES2020+, no legacy IE)

## Tech Debt & Gaps

As the project matures, address:
- [ ] Authentication & authorization (JWT, OAuth, or session-based)
- [ ] Real-time features (WebSocket for live availability/calendar updates, if needed)
- [ ] File uploads (agent photos, documents)
- [ ] Search & filtering (performant agent discovery)
- [ ] Payment processing (if commission/fees are part of the model)
- [ ] Analytics & monitoring (uptime, performance metrics)
