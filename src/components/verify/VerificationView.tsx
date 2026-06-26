import type { DocumentVerification } from "@/lib/verify/types";
import { DocumentDetailsCard } from "./DocumentDetailsCard";
import { StatusBanner } from "./StatusBanner";
import { VerificationHeader } from "./VerificationHeader";

interface VerificationViewProps {
  document: DocumentVerification;
}

export function VerificationView({ document }: VerificationViewProps) {
  return (
    <div className="flex flex-col gap-3">
      <VerificationHeader />
      <StatusBanner status={document.status} label={document.statusLabel} />
      <DocumentDetailsCard document={document} />
    </div>
  );
}
