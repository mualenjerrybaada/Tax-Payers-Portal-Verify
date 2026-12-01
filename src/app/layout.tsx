import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
<<<<<<< HEAD
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
=======
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
>>>>>>> origin/main
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
<<<<<<< HEAD
    default: `${SITE_NAME} ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
=======
    default: "Tax Payers Portal Verify",
    template: "%s | Tax Payers Portal Verify",
  },
  description:
    "Verify the authenticity of tax and official documents issued with QR codes. Instantly confirm whether a document is valid, expired, revoked, or invalid.",
>>>>>>> origin/main
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
<<<<<<< HEAD
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        {children}
=======
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <main className="flex-1">{children}</main>
>>>>>>> origin/main
      </body>
    </html>
  );
}
