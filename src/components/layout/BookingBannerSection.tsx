import { OrganicBlob } from "@components/ui/OrganicBlob";
import type { ImageSource } from "@data/types";
import { Button } from "@components/ui/Button";
import { resolveImageSrc } from "@components/ui/GalleryLightboxModal";
import { RevealOnScroll } from "@components/ui/RevealOnScroll";

interface BookingBannerSectionProps {
  title: string;
  description: string;
  benefits: string[];
  image: ImageSource;
  imageAlt: string;
  bookingUrl: string;
}

export function BookingBannerSection({
  title,
  description,
  benefits,
  image,
  imageAlt,
  bookingUrl,
}: BookingBannerSectionProps) {
  return (
    <section
      aria-labelledby="booking-heading"
      className="relative overflow-x-clip bg-surface-warm pt-0 md:pt-12"
    >
      {/* Blob decorativo animado en la transición Crema -> Violeta (solo desktop, comentario #2051641461) */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none relative mx-auto max-w-360 h-24 overflow-visible"
      >
        <OrganicBlob
          variant="turnos"
          durationSeconds={24}
          direction={-1}
          waveHeight={0.7}
          waveCount={5}
          phaseOffset={0.4}
          className="hidden md:block nanai-blob-wave pointer-events-none select-none absolute top-0 right-0 z-0 w-[clamp(32rem,55vw,60rem)] translate-x-[58%] translate-y-[-18%]"
        />
      </div>

      <div
        id="turnos"
        className="relative z-10 flex md:min-h-[calc(100svh-5rem)] flex-col justify-center scroll-mt-14 md:scroll-mt-20 bg-surface-muted-violet md:bg-surface-brand px-4 py-10 md:px-12 lg:px-24 md:py-24"
      >
        <RevealOnScroll
          direction="up"
          className="mx-auto flex max-w-310 flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12"
        >
          {/* Texto y CTA */}
          <div className="flex max-w-161 flex-col items-center lg:items-start text-center lg:text-left gap-6 md:gap-9">
            <h2
              id="booking-heading"
              className="font-sans text-lg md:text-2xl font-medium tracking-[0.013em] text-ink-inverse-warm"
            >
              {title}
            </h2>

            {description ? (
              <p className="hidden md:block font-sans text-lg lg:text-[1.375rem] font-light italic tracking-[0.015em] leading-relaxed text-ink-inverse">
                {description}
              </p>
            ) : null}

            {benefits.length > 0 ? (
              <ul className="hidden md:flex flex-col gap-2 list-disc pl-7 font-sans text-lg lg:text-[1.375rem] font-light italic tracking-[0.013em] text-ink-inverse">
                {benefits.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            ) : null}

            <Button
              href={bookingUrl}
              variant="primary-bold"
              size="lg"
              className="w-full"
            >
              Hacé click para reservar tu turno
            </Button>
          </div>

          {/* Imagen lateral en Desktop */}
          <div className="hidden md:block w-full max-w-129.75 shrink-0 overflow-hidden rounded-card shadow-card">
            <img
              src={resolveImageSrc(image)}
              alt={imageAlt}
              width={519}
              height={332}
              loading="lazy"
              decoding="async"
              className="aspect-519/332 w-full object-cover"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
