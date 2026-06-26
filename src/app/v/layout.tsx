import { VerificationShell } from "@/components/verify/VerificationShell";

export default function VerificationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <VerificationShell>{children}</VerificationShell>;
}
