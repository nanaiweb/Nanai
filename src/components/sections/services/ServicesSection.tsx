import { OrganicBlob } from "@components/ui/OrganicBlob";
import type { MassageService } from "@data/types";
import { DecorativeDivider } from "@components/ui/DecorativeDivider";
import { RevealOnScroll } from "@components/ui/RevealOnScroll";
import { SectionHeading } from "@components/ui/SectionHeading";
import { ServiceCard } from "./ServiceCard";

interface ServicesSectionProps {
  title: string;
  subtitle: string;
  services: MassageService[];
}

export function ServicesSection({
  title,
  subtitle,
  services,
}: ServicesSectionProps) {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="relative flex min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-5rem)] flex-col justify-center scroll-mt-14 md:scroll-mt-20 overflow-x-clip bg-surface-warm py-12 md:py-24"
    >
      {/* Blob móvil #675B82 colgando desde "Sobre mí" en la esquina superior derecha */}
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute -top-68.75 -right-43.75 w-86.25 rotate-[-47deg] select-none"
      >
        <OrganicBlob
          variant="mobile-services"
          durationSeconds={13}
          direction={1}
          phaseOffset={3.1}
          className="nanai-blob-wave w-full"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-360 flex-col items-center gap-9 md:gap-11">
        <RevealOnScroll direction="up" className="w-full max-w-2xl px-4">
          <SectionHeading title={title} subtitle={subtitle} />
        </RevealOnScroll>

        <div className="nanai-services-grid grid w-full max-w-sm md:max-w-173 2xl:max-w-none grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 auto-rows-fr gap-4 md:gap-8 xl:gap-8 px-4 md:px-12 xl:px-8">
          {services.map((service, index) => (
            <RevealOnScroll
              key={service.id}
              direction="up"
              delayMs={index * 80}
              className="h-full"
            >
              <ServiceCard service={service} />
            </RevealOnScroll>
          ))}
        </div>

        <DecorativeDivider variant="line-only" className="pt-2 px-4" />
      </div>
    </section>
  );
}
