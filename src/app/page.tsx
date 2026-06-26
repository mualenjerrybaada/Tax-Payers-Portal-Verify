import { VerificationShell } from "@/components/verify/VerificationShell";
import { VerificationView } from "@/components/verify/VerificationView";
import { DEMO_DOCUMENT } from "@/lib/verify/mock-documents";

export default function HomePage() {
  return (
    <VerificationShell>
      <VerificationView document={DEMO_DOCUMENT} />
    </VerificationShell>
  );
}
