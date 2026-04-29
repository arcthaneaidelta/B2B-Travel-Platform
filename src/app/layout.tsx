import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/layout/Preloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Aura | Premium B2B Travel Platform",
  description: "Experience the future of B2B travel management with Aura. AI-driven insights, seamless bookings, and enterprise-grade tools.",
  keywords: ["B2B travel", "SaaS", "AI travel", "booking platform", "enterprise travel management"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full font-sans bg-brand-bg text-brand-primary">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
