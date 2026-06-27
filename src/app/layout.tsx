import type { Metadata } from "next";
import { Fraunces, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SessionWrapper from "@/components/SessionWrapper";
import SmoothScroll from "@/components/SmoothScroll";

const fraunces = Fraunces({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
});
const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});
const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Super Performance Stocks · Momentum & Growth Trading Education for India",
  description: "Education-first momentum trading education built on a rule-based growth-stock method, refined for NSE & BSE — the Trend Qualifier Checklist, Compression Breakout setups, Relative Strength. For Indian markets. Not tips. Not advice.",
  keywords: "Compression Breakout India, Stage Analysis NSE, breakout stocks India, momentum trading NSE BSE, growth stock trading India, Trend Qualifier Checklist",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen">
        <SessionWrapper>
          <SmoothScroll>{children}</SmoothScroll>
        </SessionWrapper>
      </body>
    </html>
  );
}
