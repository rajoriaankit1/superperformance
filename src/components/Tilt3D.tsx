"use client";
import { useRef, useState, ReactNode, CSSProperties } from "react";

/**
 * Tilt3D — Wraps any element with mouse-follow 3D tilt + gradient glow.
 * Zero dependencies. Pure CSS transforms. GPU-accelerated.
 *
 * Usage:
 *   <Tilt3D maxTilt={10} glow>
 *     <YourCard />
 *   </Tilt3D>
 */
export default function Tilt3D({
  children,
  maxTilt = 8,
  glow = true,
  glowColor = "rgba(201, 168, 76, 0.25)",
  scale = 1.02,
  className = "",
  style = {},
}: {
  children: ReactNode;
  maxTilt?: number;
  glow?: boolean;
  glowColor?: string;
  scale?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;       // 0 → 1
    const py = y / rect.height;      // 0 → 1

    setTilt({
      rx: (0.5 - py) * maxTilt * 2,  // tilt up/down
      ry: (px - 0.5) * maxTilt * 2,  // tilt left/right
    });
    setGlowPos({ x: px * 100, y: py * 100 });
  };

  const reset = () => {
    setTilt({ rx: 0, ry: 0 });
    setHovering(false);
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        position: "relative",
        transformStyle: "preserve-3d",
        transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${hovering ? scale : 1})`,
        // Longhand (not the `transition` shorthand) so this never collides with a
        // caller's inline `transitionDelay` from the .reveal stagger — mixing
        // shorthand + longhand and updating on rerender triggers a React warning.
        transitionProperty: "transform",
        transitionDuration: hovering ? "0.12s" : "0.5s",
        transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)",
        willChange: "transform",
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={reset}
    >
      {children}

      {/* Gradient glow follows cursor */}
      {glow && hovering && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            borderRadius: "inherit",
            background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, ${glowColor}, transparent 50%)`,
            opacity: 1,
            transition: "opacity 0.2s",
            mixBlendMode: "screen",
          }}
        />
      )}
    </div>
  );
}
