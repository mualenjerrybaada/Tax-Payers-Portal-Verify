/**
 * Verification status values returned by the future API.
 * Maps to the four public-facing document states.
 */
export type VerificationStatus = "valid" | "invalid" | "expired" | "revoked";

/**
 * Shape of a verified document record.
 * Replace static demo data with API response mapping in Phase 2.
 */
export interface DocumentVerification {
  status: VerificationStatus;
  statusLabel: string;
  documentType: string;
  documentId: string;
  issuedOn: string;
  issuedTo: string;
  tin: string;
  purpose: string;
  validUntil: string;
  taxOffice: string;
}

/**
 * Issuer branding shown in the verification header.
 * Will be driven per-organization once multi-issuer support is added.
 */
export interface VerificationIssuer {
  name: string;
  shortName: string;
  productLabel: string;
}
