import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LeadPopup from "./components/LeadPopup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DebtCares - Escape Debt. Rebuild Your Future.",
  description:
    "DebtCares is the modern debt relief platform. Reduce, settle, and resolve credit card debt, personal loans, and collections with a personalized strategy backed by certified specialists.",
  metadataBase: new URL("https://debtcares.example.com"),
  openGraph: {
    title: "DebtCares - Escape Debt. Rebuild Your Future.",
    description:
      "Personalized debt relief plans, transparent pricing, and certified specialists. Get your free debt demo today.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05060a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <LeadPopup />
        {children}
      </body>
    </html>
  );
}
