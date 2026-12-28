import type { ReactNode } from "react";
import { OrganicBlob } from "@components/ui/OrganicBlob";

interface HeroAboutAtmosphereProps {
  children: ReactNode;
}

/**
 * Envuelve Hero y Sobre Mí en un lienzo continuo para que los blobs orgánicos
 * crucen ambas secciones.
 */
export function HeroAboutAtmosphere({ children }: HeroAboutAtmosphereProps) {
  return (
    <div className="relative overflow-x-clip bg-surface-hero">
      {/* Blob superior derecho en Mobile (el blob del cruce Hero/Sobre mí está anclado dentro de AboutSection) */}
      <div
        aria-hidden="true"
        className="lg:hidden pointer-events-none absolute inset-0 overflow-hidden select-none z-10"
      >
        <OrganicBlob
          variant="mobile-lilac"
          durationSeconds={14}
          direction={1}
          className="nanai-blob-wave absolute -top-67.5 -right-50 w-95"
        />
      </div>

      {/* Blobs en Desktop: detrás del contenido (z-0) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
      >
        {/* Blob superior derecho */}
        <OrganicBlob
          variant="desktop-1"
          durationSeconds={15}
          direction={1}
          phaseOffset={0}
          className="nanai-blob-wave-slow absolute -top-72 -right-40 md:w-180 opacity-90"
        />
        {/* Blob medio izquierdo que une Hero y Sobre mí */}
        <OrganicBlob
          variant="desktop-2"
          durationSeconds={18}
          direction={-1}
          phaseOffset={2.1}
          delaySeconds={-6}
          className="nanai-blob-wave-slow absolute top-55 -left-72 w-185 opacity-90"
        />
        {/* Blob inferior derecho menta */}
        <OrganicBlob
          variant="desktop-mint"
          durationSeconds={16}
          direction={1}
          phaseOffset={4.2}
          delaySeconds={-10}
          className="nanai-blob-wave-slow absolute -bottom-30 -right-40 w-180 opacity-90"
        />
      </div>

      {children}
    </div>
  );
}
