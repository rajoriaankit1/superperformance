"use client";
import { useEffect, ReactNode } from "react";

/**
 * SmoothScroll — Lenis smooth scrolling wrapper.
 * Disables on prefers-reduced-motion. Degrades gracefully if Lenis fails.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let rafId: number | null = null;

    (async () => {
      try {
        const Lenis = (await import("lenis")).default;
        lenis = new Lenis({
          duration: 1.15,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.4,
        });

        const raf = (time: number) => {
          lenis?.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      } catch {
        // Graceful fallback: native scroll
      }
    })();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      lenis?.destroy?.();
    };
  }, []);

  return <>{children}</>;
}
