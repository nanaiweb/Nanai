import type { ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right";
  delayMs?: number;
  className?: string;
}

export function RevealOnScroll({
  children,
  direction = "up",
  delayMs = 0,
  className = "",
}: RevealOnScrollProps) {
  return (
    <div
      data-reveal={direction}
      style={
        delayMs
          ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={`nanai-reveal ${className}`}
    >
      {children}
    </div>
  );
}
