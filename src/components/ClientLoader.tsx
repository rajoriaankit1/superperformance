"use client";
import dynamic from "next/dynamic";

/**
 * Client-side wrapper for PageLoader.
 * Forces ssr:false to avoid hydration mismatch issues
 * that break Vercel's modifyConfig step in Next.js 16.
 */
const PageLoader = dynamic(() => import("./PageLoader"), {
  ssr: false,
  loading: () => null,
});

export default function ClientLoader() {
  return <PageLoader />;
}
