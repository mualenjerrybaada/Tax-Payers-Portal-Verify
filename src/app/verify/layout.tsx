import { VerificationShell } from "@/components/verify/VerificationShell";

export default function VerifyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <VerificationShell>{children}</VerificationShell>;
}
