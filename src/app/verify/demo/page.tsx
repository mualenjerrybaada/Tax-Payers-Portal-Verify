import type { Metadata } from "next";
import { VerificationResult } from "@/components/verify/VerificationResult";
import { DEMO_DOCUMENT, DEMO_ISSUER } from "@/lib/verify/demo-data";

export const metadata: Metadata = {
  title: "Document Verification",
  description: "Verify the authenticity of a GRA tax clearance certificate.",
};

/**
 * Demo verification page — static preview of the public verify experience.
 *
 * Phase 2 integration:
 * 1. Replace DEMO_* constants with data from GET /api/verify/[id]
 * 2. Move this to app/verify/[id]/page.tsx with dynamic params
 * 3. Handle loading, not-found, and error states
 */
export default function VerifyDemoPage() {
  // Future: const document = await fetchVerification(params.id);
  const issuer = DEMO_ISSUER;
  const document = DEMO_DOCUMENT;

  return <VerificationResult issuer={issuer} document={document} />;
}
