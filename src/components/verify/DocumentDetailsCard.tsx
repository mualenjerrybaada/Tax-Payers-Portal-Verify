import type { DocumentVerification } from "@/lib/verify/types";
import { DetailRow } from "./DetailRow";

interface DocumentDetailsCardProps {
  document: DocumentVerification;
}

/**
 * Renders the verified document metadata table.
 * Field list mirrors the GRA Tax Clearance Certificate layout.
 */
export function DocumentDetailsCard({ document }: DocumentDetailsCardProps) {
  return (
    <section
      aria-label="Document details"
      className="rounded-2xl border border-gray-200 bg-white px-5 py-2 shadow-sm sm:px-6"
    >
      <dl>
        <DetailRow label="Status" value={document.statusLabel} />
        <DetailRow label="Document type" value={document.documentType} />
        <DetailRow label="Document ID" value={document.documentId} />
        <DetailRow label="Issued On" value={document.issuedOn} />
        <DetailRow label="Issued To" value={document.issuedTo} />
        <DetailRow label="TIN" value={document.tin} />
        <DetailRow label="Purpose" value={document.purpose} />
        <DetailRow label="Valid Until" value={document.validUntil} />
        <DetailRow label="Tax Office" value={document.taxOffice} />
      </dl>
    </section>
  );
}
