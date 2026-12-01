# Architecture

<<<<<<< HEAD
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
=======
## Overview

Tax Payers Portal Verify is a document verification platform built as a modern web application. This document describes the intended architecture. Backend services are not implemented in Milestone 1.

## High-Level Diagram

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Public User    │────▶│  Next.js App     │────▶│  Verification   │
│  (QR scan)      │     │  (Frontend)      │     │  API (future)   │
└─────────────────┘     └──────────────────┘     └────────┬────────┘
                                                          │
                        ┌──────────────────┐              │
                        │  Issuer Admin    │              ▼
                        │  (future)        │     ┌─────────────────┐
                        └────────┬─────────┘     │  Database       │
                                 │               │  (future)       │
                                 └──────────────▶└─────────────────┘
```

## Tech Stack

| Layer       | Technology                          | Purpose                        |
| ----------- | ----------------------------------- | ------------------------------ |
| Framework   | Next.js 15 (App Router)             | Full-stack React framework     |
| Language    | TypeScript (strict)                 | Type safety                    |
| Styling     | Tailwind CSS 4                      | Utility-first CSS              |
| Fonts       | Geist Sans / Geist Mono             | Typography via `next/font`     |
| Linting     | ESLint + eslint-config-next         | Code quality                   |
| Deployment  | TBD (Vercel recommended)            | Hosting                        |

## Project Structure

```
taxpayerssportal/
├── docs/                    # Product and engineering documentation
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router pages and layouts
│   │   ├── layout.tsx       # Root layout with header/footer
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles and design tokens
│   └── components/          # Reusable UI components
│       ├── container.tsx
│       ├── site-header.tsx
│       └── site-footer.tsx
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## Routing (Planned)

| Route            | Milestone | Description                    |
| ---------------- | --------- | ------------------------------ |
| `/`              | M1        | Landing page                   |
| `/verify/[id]`   | M2        | Public document verification   |
| `/admin`         | M3        | Issuer dashboard               |
| `/api/verify`    | M2        | Verification API endpoint      |
| `/api/documents` | M3        | Document management API        |

## Data Model (Planned)

Not implemented in Milestone 1. Anticipated entities:

### Document

| Field        | Type       | Description                     |
| ------------ | ---------- | ------------------------------- |
| id           | UUID       | Unique document identifier      |
| issuerId     | UUID       | Reference to issuing org        |
| type         | string     | Document category               |
| status       | enum       | valid, expired, revoked         |
| issuedAt     | timestamp  | Issue date                      |
| expiresAt    | timestamp? | Optional expiration             |
| revokedAt    | timestamp? | Set when revoked                |
| metadata     | JSON       | Public-safe display fields      |

### Issuer

| Field   | Type   | Description              |
| ------- | ------ | ------------------------ |
| id      | UUID   | Unique issuer identifier |
| name    | string | Organization name        |
| slug    | string | URL-safe identifier      |

## Security Considerations (Future)

- QR codes contain only a document ID or short verification URL — no PII embedded
- All API endpoints over HTTPS
- Rate limiting on public verification to prevent enumeration
- Issuer actions require authenticated sessions
- Audit log for verification requests and document changes

## Milestone 1 Scope

Milestone 1 delivers static frontend pages and documentation only. No API routes, database connections, or authentication middleware are present.
>>>>>>> origin/main
