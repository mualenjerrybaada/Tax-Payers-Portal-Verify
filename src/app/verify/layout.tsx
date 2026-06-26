export default function VerifyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-full bg-[#ececec]">
      <main className="mx-auto min-h-full max-w-lg px-4 py-5 sm:px-5 sm:py-6">
        {children}
      </main>
    </div>
  );
}
