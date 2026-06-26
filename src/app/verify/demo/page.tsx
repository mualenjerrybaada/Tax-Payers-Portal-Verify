import { DocumentDetailsCard } from "@/components/verify/DocumentDetailsCard";
import { StatusBanner } from "@/components/verify/StatusBanner";
import { VerificationHeader } from "@/components/verify/VerificationHeader";

export default function VerifyDemoPage() {
  return (
    <div className="flex flex-col gap-3">
      <VerificationHeader />
      <StatusBanner />
      <DocumentDetailsCard />
    </div>
  );
}
