import logoNanaiHero from "@assets/icons/logo-nanai-hero.svg";
import { Button } from "@components/ui/Button";
import { ArrowRightIcon } from "@components/ui/Icons";
import { RevealOnScroll } from "@components/ui/RevealOnScroll";

interface HeroSectionProps {
  description: string;
  bookingUrl: string;
}

export function HeroSection({ description, bookingUrl }: HeroSectionProps) {
  const lines = description.split(/\r?\n/).filter(Boolean);

  return (
    <section
      id="inicio"
      aria-label="Presentación de Nanai"
      className="relative flex min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-5rem)] scroll-mt-14 md:scroll-mt-20 flex-col justify-center px-4 pt-9 pb-12 md:px-12 md:pt-14 md:pb-20"
    >
      <RevealOnScroll
        direction="down"
        className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <h1 className="sr-only">Nanai · Terapia Manual</h1>

        <img
          src={logoNanaiHero.src}
          alt="Nanai · Terapia Manual"
          width={404}
          height={353}
          className="h-auto w-49 md:w-90 lg:w-101 select-none"
          fetchPriority="high"
        />

        <p className="mt-2 md:mt-4 max-w-81.5 md:max-w-165.5 font-sans text-base md:text-[1.375rem] leading-relaxed tracking-[0.014em] text-ink-secondary">
          {lines.map((line, index) => (
            <span key={index}>
              {line}
              {index < lines.length - 1 ? <br /> : null}
            </span>
          ))}
        </p>

        <div className="mt-7 md:mt-14 flex flex-wrap items-center justify-center gap-2 md:gap-9">
          <Button
            href={bookingUrl}
            variant="primary"
            className="min-w-39.5 md:min-w-45.75"
          >
            Reservá tu turno
          </Button>
          <Button
            href="#servicios"
            variant="outline"
            className="min-w-39.5 md:min-w-49.5"
          >
            <span>Ver servicios</span>
            <ArrowRightIcon className="size-4 md:size-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </div>
      </RevealOnScroll>
    </section>
  );
}
