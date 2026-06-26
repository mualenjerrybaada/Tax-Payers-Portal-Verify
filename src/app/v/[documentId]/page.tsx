import { VerificationView } from "@/components/verify/VerificationView";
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

  return <VerificationView document={document} />;
}
