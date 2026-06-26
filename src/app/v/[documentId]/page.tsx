import { DocumentDetailsCard } from "@/components/verify/DocumentDetailsCard";
import { StatusBanner } from "@/components/verify/StatusBanner";
import { VerificationHeader } from "@/components/verify/VerificationHeader";
import {
  createInvalidFallback,
  getDocumentById,
} from "@/lib/verify/mock-documents";

interface VerificationPageProps {
  params: Promise<{ documentId: string }>;
}

export default async function VerificationPage({
  params,
}: VerificationPageProps) {
  const { documentId } = await params;

  // Future: const document = await fetchDocumentFromApi(documentId);
  const document = getDocumentById(documentId) ?? createInvalidFallback(documentId);

  return (
    <div className="flex flex-col gap-3">
      <VerificationHeader />
      <StatusBanner status={document.status} label={document.statusLabel} />
      <DocumentDetailsCard document={document} />
    </div>
  );
}
