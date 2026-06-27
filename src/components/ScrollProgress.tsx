"use client";
import { useEffect, useState } from "react";

/**
 * ScrollProgress — Thin gold gradient line at top of page that fills as user scrolls.
 * Used as a visual scroll indicator. Premium feel.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: "rgba(201, 168, 76, 0.06)",
        zIndex: 1001,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          background: "linear-gradient(90deg, var(--gold) 0%, var(--gold-2) 50%, var(--gold) 100%)",
          boxShadow: "0 0 12px rgba(201, 168, 76, 0.8), 0 0 24px rgba(201, 168, 76, 0.4)",
          transition: "width 0.1s linear",
        }}
      />
    </div>
  );
}
