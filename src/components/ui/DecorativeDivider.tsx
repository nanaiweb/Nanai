import decoHierba from "@assets/icons/deco-hierba.svg";
import decoLotoBlanco from "@assets/icons/deco-loto-blanco.svg";
import decoLotoMenta from "@assets/icons/deco-loto-menta.svg";

interface DecorativeDividerProps {
  variant?: "loto-menta" | "loto-blanco" | "hierba" | "line-only";
  className?: string;
}

export function DecorativeDivider({
  variant = "loto-menta",
  className = "",
}: DecorativeDividerProps) {
  const iconSrc =
    variant === "loto-blanco"
      ? decoLotoBlanco.src
      : variant === "hierba"
        ? decoHierba.src
        : variant === "loto-menta"
          ? decoLotoMenta.src
          : null;

  const lineColorClass =
    variant === "loto-blanco" ? "bg-ink-inverse/60" : "bg-nanai-mint-400/70";
  const dotColorClass =
    variant === "loto-blanco" ? "bg-ink-inverse" : "bg-nanai-mint-400";

  return (
    <div
      aria-hidden="true"
      className={`flex flex-col items-center justify-center gap-2.5 ${className}`}
    >
      {iconSrc ? (
        <img
          src={iconSrc}
          alt=""
          width={92}
          height={92}
          className="h-12 w-auto md:h-20 object-contain select-none"
          loading="lazy"
          decoding="async"
        />
      ) : null}
      <div className="flex items-center justify-center gap-3 w-36 md:w-40">
        <span className={`h-px flex-1 ${lineColorClass}`} />
        <span className={`size-2 rounded-full ${dotColorClass}`} />
        <span className={`h-px flex-1 ${lineColorClass}`} />
      </div>
    </div>
  );
}
