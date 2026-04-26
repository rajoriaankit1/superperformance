import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SessionWrapper from "@/components/SessionWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: "SuperPerformance Stocks | India's SEPA & VCP Trading Platform",
  description: "India's first platform for SEPA-based momentum trading. Weekly VCP watchlists, Stage 2 screener, and expert analysis for NSE & BSE traders.",
  keywords: "VCP pattern India, SEPA strategy India, momentum stocks NSE, Stage 2 stocks India, swing trading India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen">
        <SessionWrapper>{children}</SessionWrapper>
      </body>
    </html>
  );
}
