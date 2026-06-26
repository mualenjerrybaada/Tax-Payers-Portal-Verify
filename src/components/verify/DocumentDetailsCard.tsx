import { DetailRow } from "./DetailRow";

const cardClass =
  "rounded-[10px] border border-[#dddddd] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]";

const DOCUMENT = {
  status: "VALID DOCUMENT",
  documentType: "Tax Clearance Certificate",
  documentId: "TTAM226001548",
  issuedOn: "Jun 15 2026",
  issuedTo: "A. FATAW WUNPIN LTD",
  tin: "C000510890X",
  purpose: "To apply for award of contracts",
  validUntil: "Jul 13 2026",
  taxOffice: "TAMALE WEST TSC",
} as const;

export function DocumentDetailsCard() {
  return (
    <section className={`${cardClass} px-4 py-[6px]`}>
      <dl>
        <DetailRow label="Status" value={DOCUMENT.status} />
        <DetailRow label="Document type" value={DOCUMENT.documentType} />
        <DetailRow label="Document ID" value={DOCUMENT.documentId} />
        <DetailRow label="Issued On" value={DOCUMENT.issuedOn} />
        <DetailRow label="Issued To" value={DOCUMENT.issuedTo} />
        <DetailRow label="TIN" value={DOCUMENT.tin} />
        <DetailRow label="Purpose" value={DOCUMENT.purpose} />
        <DetailRow label="Valid Until" value={DOCUMENT.validUntil} />
        <DetailRow label="Tax Office" value={DOCUMENT.taxOffice} />
      </dl>
    </section>
  );
}
