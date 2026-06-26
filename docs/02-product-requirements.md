# Product Requirements

## Overview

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

---

## Non-Functional Requirements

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
