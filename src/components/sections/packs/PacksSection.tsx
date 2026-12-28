import { useMemo, useState } from "react";
import type { MassagePack } from "@data/types";
import { DecorativeDivider } from "@components/ui/DecorativeDivider";
import {
  GalleryLightboxModal,
  type LightboxItem,
} from "@components/ui/GalleryLightboxModal";
import { RevealOnScroll } from "@components/ui/RevealOnScroll";
import { SectionHeading } from "@components/ui/SectionHeading";
import { SparkleCluster } from "@components/ui/SparkleCluster";
import { PackCard } from "./PackCard";
import { getPackColSpanClass, orderPacksForLayout } from "./packsLayout";

interface PacksSectionProps {
  title: string;
  subtitle: string;
  packs: MassagePack[];
}

export function PacksSection({ title, subtitle, packs }: PacksSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const orderedPacks = useMemo(() => orderPacksForLayout(packs), [packs]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      orderedPacks.map((pack) => ({
        id: pack.id,
        title: pack.name,
        description: pack.description,
        price: pack.priceFormatted,
        duration: pack.duration,
        image: pack.imageFull,
        imageAlt: pack.imageAlt,
      })),
    [orderedPacks],
  );

  return (
    <section
      id="packs"
      aria-labelledby="packs-heading"
      className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center scroll-mt-14 md:scroll-mt-20 overflow-x-clip bg-surface-warm px-4 pt-6 pb-10 md:px-12 lg:px-24 md:py-16"
    >
      <div className="mx-auto flex w-full max-w-310 flex-col items-center gap-10 md:gap-16">
        <RevealOnScroll
          direction="up"
          className="relative w-full"
        >
          {/* Estrellas destellantes en desktop (#2050547672) y mobile */}
          <SparkleCluster
            size="md"
            className="md:hidden absolute! right-0  -top-7"
          />
          <SparkleCluster
            size="md"
            className="hidden md:block left-110"
          />

          <SectionHeading
            title={title}
            subtitle={subtitle}
            align="left"
          />

          {/* Estrellas destellantes en desktop (#2050547672) y mobile */}
          <SparkleCluster
            size="sm"
            className="hidden absolute! ml-auto -mb-2 mr-1"
          />
          <SparkleCluster
            size="md"
            className="hidden absolute! md:block  -left-14"
          />
        </RevealOnScroll>

        <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8">
          {orderedPacks.map((pack, index) => (
            <PackCard
              key={pack.id}
              pack={pack}
              onOpen={() => setLightboxIndex(index)}
              className={getPackColSpanClass(index, orderedPacks.length)}
            />
          ))}
        </div>

        <DecorativeDivider variant="hierba" className="pt-4" />
      </div>

      <GalleryLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
