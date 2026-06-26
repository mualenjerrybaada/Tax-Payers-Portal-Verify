# Architecture

## Current State (Phase 1)

Phase 1 is a **frontend-only** Next.js application with no backend services, database, or external integrations.

```
┌─────────────────────────────────────┐
│           Browser (Client)          │
│                                     │
│   Next.js App Router (React 19)     │
│   ├── layout.tsx (shell)            │
│   ├── page.tsx (home)               │
│   └── components/ (UI sections)     │
└─────────────────────────────────────┘
```

---

## Planned Architecture (Future Phases)

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Browser    │────▶│  Next.js App │────▶│   API Layer  │
│  (Verify UI) │     │  (Frontend)  │     │  (REST/tRPC) │
└──────────────┘     └──────────────┘     └──────┬───────┘
                                                  │
                                          ┌───────▼───────┐
                                          │   Database    │
                                          │  (documents,  │
                                          │   orgs, audit)│
                                          └───────────────┘
```

---

## Directory Structure

```
taxpayerssportal/
├── docs/                    # Product & engineering documentation
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js routes and global styles
│   │   ├── layout.tsx       # Root layout with header/footer
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Tailwind imports and base styles
│   ├── components/
│   │   ├── home/            # Home page sections
│   │   └── layout/          # Shared layout components
│   └── lib/
│       └── constants.ts     # Site copy and static data
├── package.json
├── tsconfig.json
└── README.md
```

---

## Key Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js App Router | SSR/SSG ready, strong TypeScript support |
| Styling | Tailwind CSS 4 | Utility-first, fast iteration, small bundle |
| Source layout | `src/` directory | Separates app code from config at root |
| State management | None (Phase 1) | No client state needed yet |
| API pattern | TBD (Phase 5) | REST or tRPC depending on team preference |

---

## Verification Flow (Planned)

```
User scans QR
      │
      ▼
Extract verification ID from URL/code
      │
      ▼
GET /api/verify/:id
      │
      ├── 200 → { status, document, issuer }
      ├── 404 → { status: "invalid" }
      └── 500 → error page
      │
      ▼
Render status result page
```

---

## Data Model (Draft — Not Implemented)

```
Organization
  ├── id
  ├── name
  └── ...

Document
  ├── id
  ├── verification_code (unique, encoded in QR)
  ├── organization_id
  ├── type
  ├── issued_at
  ├── expires_at
  ├── status (valid | expired | revoked)
  └── metadata (JSON)

AuditLog
  ├── id
  ├── document_id
  ├── action
  ├── performed_by
  └── timestamp
```

---

## Security Considerations (Future)

- Verification IDs must be unguessable (UUID or similar)
- Rate limiting on verification endpoint
- No sensitive PII exposed in verification response
- Admin routes protected by authentication
- HTTPS enforced in production

---

## Deployment (Future)

Target: Vercel or equivalent Node.js hosting with environment-based configuration for database and API keys.
