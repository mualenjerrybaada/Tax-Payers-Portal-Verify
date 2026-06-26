import { DocumentDetailsCard } from "@/components/verify/DocumentDetailsCard";
import { StatusBanner } from "@/components/verify/StatusBanner";
import { VerificationHeader } from "@/components/verify/VerificationHeader";
import { DEMO_DOCUMENT } from "@/lib/verify/mock-documents";

export default function VerifyDemoPage() {
  return (
    <div className="flex flex-col gap-3">
      <VerificationHeader />
      <StatusBanner
        status={DEMO_DOCUMENT.status}
        label={DEMO_DOCUMENT.statusLabel}
      />
      <DocumentDetailsCard document={DEMO_DOCUMENT} />
    </div>
  );
}
