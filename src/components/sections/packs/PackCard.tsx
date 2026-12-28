import type { MassagePack } from "@data/types";
import { DurationPriceRow } from "@components/ui/DurationPriceRow";
import { resolveImageSrc } from "@components/ui/GalleryLightboxModal";

interface PackCardProps {
  pack: MassagePack;
  onOpen: () => void;
  className?: string;
}

export function PackCard({ pack, onOpen, className = "" }: PackCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ver imagen completa de ${pack.name}`}
      className={`nanai-card group relative flex h-73.5 w-full flex-col justify-end overflow-hidden rounded-card text-left text-ink-inverse shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-violet-700 cursor-pointer ${className}`}
    >
      <img
        src={resolveImageSrc(pack.image)}
        alt={pack.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Degradado editorial inferior para garantizar legibilidad del texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-nanai-violet-900/90 via-nanai-violet-900/35 to-transparent"
      />

      <div className="relative z-10 flex flex-col gap-3 p-5 md:p-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="font-card-title text-lg font-normal tracking-[0.014em] text-ink-inverse">
            {pack.name}
          </h3>
          <p className="font-sans text-sm md:text-base font-normal leading-snug tracking-[0.014em] text-ink-inverse/95 line-clamp-2">
            {pack.description}
          </p>
        </div>

        <DurationPriceRow
          price={pack.priceFormatted}
          duration={pack.duration}
          align="left"
          className="text-ink-inverse"
        />
      </div>
    </button>
  );
}
