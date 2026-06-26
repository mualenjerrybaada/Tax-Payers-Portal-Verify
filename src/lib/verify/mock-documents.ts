import type { DocumentVerification } from "./types";
import { STATUS_STYLES } from "./status-styles";

/**
 * Mock document registry — replace with database/API lookup in a future phase.
 * Each entry is keyed by documentId for GET /v/[documentId] resolution.
 */
const MOCK_DOCUMENTS: DocumentVerification[] = [
  {
    status: "valid",
    statusLabel: STATUS_STYLES.valid.label,
    documentType: "Tax Clearance Certificate",
    documentId: "TTAM226001154",
    issuedOn: "June 24 2026",
    issuedTo: "LOGISTICS SUPPORT SERVICES LTD",
    tin: "C0001096370",
    purpose: "To apply for award of contracts",
    validUntil: "Jul 23 2026",
    taxOffice: "TAMALE WEST TSC",
  },
  {
    status: "invalid",
    statusLabel: STATUS_STYLES.invalid.label,
    documentType: "Tax Clearance Certificate",
    documentId: "TTAM226009999",
    issuedOn: "—",
    issuedTo: "—",
    tin: "—",
    purpose: "—",
    validUntil: "—",
    taxOffice: "—",
  },
  {
    status: "expired",
    statusLabel: STATUS_STYLES.expired.label,
    documentType: "Tax Clearance Certificate",
    documentId: "TTAM226001200",
    issuedOn: "Jan 10 2025",
    issuedTo: "SUNRISE TRADING CO LTD",
    tin: "C0002201450",
    purpose: "To apply for award of contracts",
    validUntil: "Feb 08 2025",
    taxOffice: "ACCRA CENTRAL TSC",
  },
  {
    status: "revoked",
    statusLabel: STATUS_STYLES.revoked.label,
    documentType: "Tax Clearance Certificate",
    documentId: "TTAM226001350",
    issuedOn: "Mar 22 2026",
    issuedTo: "COASTAL FREIGHT SERVICES LTD",
    tin: "C0003302781",
    purpose: "To apply for award of contracts",
    validUntil: "Apr 20 2026",
    taxOffice: "TAKORADI TSC",
  },
];

/**
 * Looks up a document by ID in the mock registry.
 * Returns null when not found — caller should render INVALID fallback UI.
 *
 * Future: replace with `await db.document.findUnique({ where: { documentId } })`
 * or `fetch(\`/api/verify/\${documentId}\`)`.
 */
export function getDocumentById(documentId: string): DocumentVerification | null {
  return MOCK_DOCUMENTS.find((doc) => doc.documentId === documentId) ?? null;
}

/**
 * Builds the INVALID fallback record for unknown document IDs.
 * Keeps the cloned UI structure with placeholder field values.
 */
export function createInvalidFallback(documentId: string): DocumentVerification {
  return {
    status: "invalid",
    statusLabel: STATUS_STYLES.invalid.label,
    documentType: "—",
    documentId,
    issuedOn: "—",
    issuedTo: "—",
    tin: "—",
    purpose: "—",
    validUntil: "—",
    taxOffice: "—",
  };
}

/** Valid demo document used by /verify/demo */
export const DEMO_DOCUMENT = MOCK_DOCUMENTS[0];
