import type { DocumentVerification, VerificationIssuer } from "./types";

/**
 * Static demo issuer — replace with organization data from API.
 */
export const DEMO_ISSUER: VerificationIssuer = {
  name: "Ghana Revenue Authority",
  shortName: "GRA",
  productLabel: "Document Checker",
};

/**
 * Static demo document — replace with GET /api/verify/:id response.
 */
export const DEMO_DOCUMENT: DocumentVerification = {
  status: "valid",
  statusLabel: "VALID DOCUMENT",
  documentType: "Tax Clearance Certificate",
  documentId: "TTAM226001154",
  issuedOn: "June 24 2026",
  issuedTo: "LOGISTICS SUPPORT SERVICES LTD",
  tin: "C0001096370",
  purpose: "To apply for award of contracts",
  validUntil: "Jul 23 2026",
  taxOffice: "TAMALE WEST TSC",
};
