import { TimerIcon } from "./Icons";

interface DurationPriceRowProps {
  price: string;
  duration?: string;
  align?: "center" | "left";
  className?: string;
}

export function DurationPriceRow({
  price,
  duration,
  align = "center",
  className = "",
}: DurationPriceRowProps) {
  return (
    <div
      className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-base md:text-lg font-semibold tracking-[0.014em] ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
    >
      <span>{price}</span>
      {duration ? (
        <>
          <span aria-hidden="true">-</span>
          <span className="inline-flex items-center gap-1.5">
            <TimerIcon className="size-5 shrink-0" />
            <span>{duration}</span>
          </span>
        </>
      ) : null}
    </div>
  );
}
