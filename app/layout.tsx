import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { company } from "@/lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} — Non-Custodial Crypto Card Infrastructure`,
    template: `%s · ${company.name}`,
  },
  description:
    "PayZero builds the PayZero Card: ERC-4337 account abstraction, session keys, and sub-2s crypto-to-fiat rails for enterprise payments.",
  metadataBase: new URL("https://payzero.example"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen bg-ink-900 font-sans text-silver antialiased">
        <div className="pointer-events-none fixed inset-0 bg-aurora" aria-hidden />
        <div className="pointer-events-none fixed inset-0 bg-grid bg-grid opacity-40" aria-hidden />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
