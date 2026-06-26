import type { DocumentVerification } from "@/lib/verify/types";
import { DetailRow } from "./DetailRow";

const cardClass =
  "rounded-[10px] border border-[#dddddd] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]";

interface DocumentDetailsCardProps {
  document: DocumentVerification;
}

export function DocumentDetailsCard({ document }: DocumentDetailsCardProps) {
  return (
    <section className={`${cardClass} px-4 py-[6px]`}>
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
