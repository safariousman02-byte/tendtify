
import type { ReactNode } from "react";

/**
 * Frosted glass card used across the site.
 * Pass any extra classes via `className`.
 */
export default function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`
        rounded-3xl border border-white/40 bg-white/35
        shadow-lg backdrop-blur-xl ${className}
      `}
    >
      {children}
    </div>
  );
}
