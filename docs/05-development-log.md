# Development Log

A chronological record of project progress and decisions.

---

## 2026-06-26 — Phase 3A: Dynamic Verification Route

### Completed

- Added mock document registry at `src/lib/verify/mock-documents.ts` with four statuses: VALID, INVALID, EXPIRED, REVOKED
- Added `getDocumentById()` helper for mock document lookup
- Added dynamic route `/v/[documentId]` that renders the cloned verification UI with matching document data
- Unknown document IDs render the same UI structure with INVALID DOCUMENT fallback (no redirect, no separate error page)
- Refactored `StatusBanner` and `DocumentDetailsCard` to accept props without changing visual design
- Kept `/verify/demo` working with the valid mock document

### Decisions

- **Mock data only** — no API routes, database, or backend integration yet
- **Invalid fallback in-place** — missing IDs show INVALID state within the existing layout
- **Status styling isolated** — only banner text color and icon color change per status; layout unchanged

### Next Steps

1. Replace mock lookup with API/database query
2. Wire QR codes to `/v/[documentId]` URLs
3. Add document issuance flow

---

## 2026-06-26 — Phase 1: Foundation

### Completed

- Initialized Next.js 16 project with TypeScript, Tailwind CSS 4, ESLint, and App Router
- Removed default create-next-app boilerplate (Vercel/Next.js branding, template links)
- Established project structure:
  - `src/components/layout/` — site header and footer
  - `src/components/home/` — hero, how-it-works, status cards
  - `src/lib/constants.ts` — shared site copy and static data
- Built professional home page introducing Tax Payers Portal Verify
- Created documentation set in `docs/`:
  - Vision, product requirements, UI guide, architecture, development log
- Updated `README.md` with product overview, tech stack, structure, and milestone roadmap

### Decisions

- **No component library yet** — keep Phase 1 lean with Tailwind-only components
- **No dark mode** — defer until design tokens are finalized
- **Constants in `lib/`** — site copy centralized for easy updates before CMS/i18n
- **"Coming soon" CTA** — primary verify action disabled until Phase 2

### Not Started (Intentionally Deferred)

- Authentication and authorization
- Database and ORM setup
- QR code generation and scanning
- Admin dashboard
- API routes and verification logic
- Automated tests

### Next Steps

1. Design verification result page mockup
2. Define verification URL format and ID scheme
3. Choose database and API approach for Phase 5
4. Implement public verification flow (Phase 2)
