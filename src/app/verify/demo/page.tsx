import { VerificationView } from "@/components/verify/VerificationView";
import { DEMO_DOCUMENT } from "@/lib/verify/mock-documents";

export default function VerifyDemoPage() {
  return <VerificationView document={DEMO_DOCUMENT} />;
}
