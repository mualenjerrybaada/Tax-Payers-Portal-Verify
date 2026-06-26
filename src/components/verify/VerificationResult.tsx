import type { DocumentVerification, VerificationIssuer } from "@/lib/verify/types";
import { DocumentDetailsCard } from "./DocumentDetailsCard";
import { StatusBanner } from "./StatusBanner";
import { VerificationHeader } from "./VerificationHeader";

interface VerificationResultProps {
  issuer: VerificationIssuer;
  document: DocumentVerification;
  onClose?: () => void;
}

/**
 * Composes the full verification result view.
 * Parent page fetches data and passes it here — no data fetching inside.
 */
export function VerificationResult({
  issuer,
  document,
  onClose,
}: VerificationResultProps) {
  return (
    <div className="mx-auto w-full max-w-lg space-y-4">
      {/* Header + status share one white card, matching the reference layout */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <VerificationHeader issuer={issuer} onClose={onClose} />
        <StatusBanner status={document.status} label={document.statusLabel} />
      </div>

      <DocumentDetailsCard document={document} />
    </div>
  );
}
