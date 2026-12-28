import { OrganicBlob } from "@components/ui/OrganicBlob";
import type { ImageSource } from "@data/types";
import { DecorativeDivider } from "@components/ui/DecorativeDivider";
import { resolveImageSrc } from "@components/ui/GalleryLightboxModal";
import { RevealOnScroll } from "@components/ui/RevealOnScroll";

interface AboutSectionProps {
  title: string;
  bio: string;
  photo: ImageSource;
  photoAlt: string;
}

export function AboutSection({
  title,
  bio,
  photo,
  photoAlt,
}: AboutSectionProps) {
  const paragraphs = bio.split(/\r?\n/).filter(Boolean);

  return (
    <section
      id="sobre-mi"
      aria-labelledby="about-heading"
      className="relative flex min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-5rem)] flex-col justify-center scroll-mt-14 md:scroll-mt-20 bg-surface-muted-violet lg:bg-transparent px-4 pt-9 pb-10 lg:px-24 lg:pt-8 lg:pb-16"
    >
      {/* Blob móvil continuo anclado al borde superior de Sobre mí para cruzar Hero y Sobre mí */}
      <OrganicBlob
        variant="mobile-lilac"
        durationSeconds={15}
        direction={-1}
        phaseOffset={1.6}
        waveCount={5}
        delaySeconds={-4}
        className="lg:hidden nanai-blob-wave-slow pointer-events-none absolute -top-120 -left-90 w-140 z-10 select-none"
      />
      <RevealOnScroll direction="up" className="relative z-20 mx-auto max-w-310">
        {/* En mobile es un bloque full-bleed #675B82; en desktop es píldora horizontal */}
        <div className="mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 rounded-none bg-transparent p-0 shadow-none lg:rounded-pill lg:bg-surface-muted-violet lg:px-10 lg:py-12 lg:shadow-card">
          {/* Retrato circular doble anillo */}
          <div className="flex flex-col items-center gap-4 shrink-0">
            <h2
              id="about-heading"
              className="lg:hidden font-heading text-lg font-normal tracking-[0.013em] text-ink-inverse"
            >
              {title}
            </h2>
            <div className="relative flex size-44 lg:size-85 items-center justify-center rounded-full bg-surface-brand p-2.5 lg:p-6 shadow-md">
              <img
                src={resolveImageSrc(photo)}
                alt={photoAlt}
                width={308}
                height={308}
                loading="lazy"
                decoding="async"
                className="size-full rounded-full object-cover"
              />
            </div>
          </div>

          {/* Biografía */}
          <div className="flex max-w-202.5 flex-col items-center text-center gap-4">
            <h2 className="hidden lg:block font-heading text-[1.875rem] font-normal tracking-[0.013em] text-ink-inverse">
              {title}
            </h2>
            <div className="space-y-2 font-sans text-sm md:text-[1.375rem] leading-relaxed tracking-[0.015em] text-ink-inverse">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>

      <DecorativeDivider
        variant="loto-menta"
        className="relative z-20 mt-10 lg:mt-16"
      />
    </section>
  );
}
