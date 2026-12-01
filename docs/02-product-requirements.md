# Product Requirements

## Overview

<<<<<<< HEAD
Tax Payers Portal Verify enables document issuance with QR-based verification and public status lookup. This document captures requirements for the full product; items marked **Phase 1** are in scope for the current setup milestone.

---

## Functional Requirements

### FR-1: Public Home Page (Phase 1)

- Display product name, purpose, and how verification works.
- Explain the four document statuses: valid, expired, revoked, invalid.
- Provide navigation anchors to key sections.
- No authentication required.

### FR-2: Document Verification (Future)

- Accept a verification code via QR scan or manual entry.
- Query the authoritative record and return the current status.
- Display issuer name, document type, issue date, and expiry where applicable.
- Handle not-found and error states gracefully.

### FR-3: Document Issuance (Future)

- Allow authorized organizations to create documents with unique verification IDs.
- Generate QR codes linked to the verification endpoint.
- Support document metadata: type, recipient, validity period.

### FR-4: Document Lifecycle (Future)

- Support revocation by the issuing organization.
- Automatically mark documents as expired after their validity period.
- Maintain an audit trail of status changes.

### FR-5: Administration (Future)

- Organization onboarding and management.
- Document search, filter, and bulk operations.
- Role-based access for issuers and administrators.
=======
This document defines the functional and non-functional requirements for Tax Payers Portal Verify. Requirements are organized by milestone to guide phased delivery.

---

## Milestone 1 — Foundation (Current)

### Goals

Establish project structure, branding, documentation, and a public-facing landing page.

### Requirements

| ID    | Requirement                                      | Status      |
| ----- | ------------------------------------------------ | ----------- |
| M1-01 | Next.js application with TypeScript and Tailwind | Done        |
| M1-02 | Professional home page introducing the product   | Done        |
| M1-03 | Project documentation in `/docs`                 | Done        |
| M1-04 | README with roadmap and tech stack               | Done        |

### Out of Scope (Milestone 1)

- User authentication
- Database integration
- QR code generation
- Admin dashboard
- Public verification flow

---

## Milestone 2 — Public Verification

### Goals

Allow anyone to scan or enter a document reference and receive a verification result.

### Requirements

| ID    | Requirement                                                |
| ----- | ---------------------------------------------------------- |
| M2-01 | Verification page accessible via QR code URL               |
| M2-02 | Display one of four statuses: valid, expired, revoked, invalid |
| M2-03 | Show document metadata safe for public display (type, issuer, dates) |
| M2-04 | Mobile-responsive verification UI                            |
| M2-05 | Graceful handling of malformed or unknown document IDs       |

---

## Milestone 3 — Issuer & Document Management

### Goals

Enable authorized organizations to create, manage, and revoke documents.

### Requirements

| ID    | Requirement                                      |
| ----- | ------------------------------------------------ |
| M3-01 | Issuer authentication and role-based access      |
| M3-02 | Document creation with unique identifiers        |
| M3-03 | QR code generation linked to verification URL    |
| M3-04 | Document lifecycle: active, expired, revoked       |
| M3-05 | Admin dashboard for issuers                        |

---

## Milestone 4 — Platform & Scale

### Goals

Harden the platform for production use with auditing, APIs, and operational tooling.

### Requirements

| ID    | Requirement                                      |
| ----- | ------------------------------------------------ |
| M4-01 | Verification audit log                           |
| M4-02 | Public API for third-party integrations          |
| M4-03 | Rate limiting and abuse prevention               |
| M4-04 | Multi-issuer support with issuer branding        |
| M4-05 | Deployment pipeline and monitoring               |
>>>>>>> origin/main

---

## Non-Functional Requirements

<<<<<<< HEAD
| ID | Requirement |
|----|-------------|
| NFR-1 | Verification page loads in under 2 seconds on average connections |
| NFR-2 | Mobile-first responsive design |
| NFR-3 | WCAG 2.1 AA accessibility target |
| NFR-4 | HTTPS everywhere in production |
| NFR-5 | Verification API rate-limited to prevent abuse |

---

## Document Status Definitions

| Status | Meaning | User-facing message |
|--------|---------|---------------------|
| **Valid** | Document exists, is active, and within its validity period | "This document is valid." |
| **Expired** | Document exists but validity period has ended | "This document has expired." |
| **Revoked** | Document was explicitly withdrawn by the issuer | "This document has been revoked." |
| **Invalid** | No matching record or verification failed | "This document could not be verified." |

---

## User Stories (Prioritized)

### Phase 1 — Foundation

- As a visitor, I want to understand what the platform does so I know whether to use it.
- As a developer, I want clear documentation so I can build the next phases efficiently.

### Phase 2 — Verification

- As a citizen, I want to scan a QR code and see the document status immediately.
- As a verifier, I want to enter a code manually when scanning is not possible.

### Phase 3 — Issuance

- As an issuing officer, I want to create a document and download a QR-enabled PDF.
- As an administrator, I want to revoke a document when it is no longer valid.

---

## Acceptance Criteria — Phase 1

- [x] Next.js project initialized with TypeScript and Tailwind CSS
- [x] Default boilerplate removed
- [x] Professional home page live at `/`
- [x] Documentation folder with vision, requirements, UI guide, architecture, and dev log
- [x] README updated with product info and roadmap
- [ ] No backend, auth, database, or QR logic introduced
=======
| Category        | Requirement                                           |
| --------------- | ----------------------------------------------------- |
| Performance     | Verification results within 2 seconds (p95)           |
| Availability    | 99.9% uptime target for public verification           |
| Security        | HTTPS only; no sensitive data in QR payloads          |
| Accessibility   | WCAG 2.1 AA compliance for public pages               |
| Maintainability | TypeScript strict mode; documented architecture       |
>>>>>>> origin/main
