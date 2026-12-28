import type { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "brand" | "light";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const titleToneClass =
    tone === "light"
      ? "text-ink-inverse"
      : tone === "brand"
        ? "text-ink-brand"
        : "text-ink-primary";

  const alignClass =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col gap-4 ${alignClass} ${className}`}>
      <h2
        className={`font-heading text-lg md:text-[1.875rem] font-normal tracking-[0.013em] leading-snug ${titleToneClass}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <div
          className={`font-sans text-sm md:text-[1.375rem] font-regular md:font-normal tracking-[0.015em] leading-relaxed ${titleToneClass}`}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
}
