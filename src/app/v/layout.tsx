export default function VerificationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className="min-h-full bg-[#ebebeb]"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <main className="mx-auto w-full max-w-[400px] px-4 pt-4">{children}</main>
    </div>
  );
}
