import { useEffect, useMemo, useState } from "react";
import type { StoreProduct } from "@data/types";
import {
  GalleryLightboxModal,
  type LightboxItem,
} from "@components/ui/GalleryLightboxModal";
import { RevealOnScroll } from "@components/ui/RevealOnScroll";
import { SectionHeading } from "@components/ui/SectionHeading";
import {
  INFINITE_CENTER_SET,
  INFINITE_REPEAT_COUNT,
  shouldAutoPlayCarousel,
  shouldEnableInfiniteCarousel,
  useCarousel,
} from "@hooks/useCarousel";
import { ProductCard } from "./ProductCard";

interface ProductsSectionProps {
  title: string;
  subtitle: string;
  products: StoreProduct[];
}

interface RenderedProductItem {
  key: string;
  product: StoreProduct;
  originalIndex: number;
  isClone: boolean;
}

export function ProductsSection({
  title,
  subtitle,
  products,
}: ProductsSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hasMounted, setHasMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    setHasMounted(true);
    const mql = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mql.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const shouldAutoPlay = shouldAutoPlayCarousel(products.length);
  const isInfinite =
    hasMounted && shouldEnableInfiniteCarousel(products.length, isDesktop);

  const { trackRef, activeIndex, scrollToIndex, pauseProps } = useCarousel({
    itemCount: products.length,
    autoPlayMs: shouldAutoPlay ? 4500 : 0,
    infinite: isInfinite,
  });

  const renderedItems: RenderedProductItem[] = useMemo(() => {
    if (!isInfinite) {
      return products.map((product, index) => ({
        key: `${product.id}-${index}`,
        product,
        originalIndex: index,
        isClone: false,
      }));
    }

    return Array.from({ length: INFINITE_REPEAT_COUNT }, (_, copyIndex) => {
      const isCenter = copyIndex === INFINITE_CENTER_SET;
      return products.map((product, index) => ({
        key: isCenter
          ? `${product.id}-${index}`
          : `clone-${copyIndex}-${product.id}-${index}`,
        product,
        originalIndex: index,
        isClone: !isCenter,
      }));
    }).flat();
  }, [isInfinite, products]);

  const { lightboxItems, productStartIndices } = useMemo(() => {
    const items: LightboxItem[] = [];
    const starts: number[] = [];

    for (const product of products) {
      starts.push(items.length);
      const imgs =
        product.images && product.images.length > 0
          ? product.images
          : [
              {
                src: product.image,
                full: product.imageFull,
                alt: product.imageAlt,
              },
            ];

      for (let i = 0; i < imgs.length; i += 1) {
        const img = imgs[i];
        items.push({
          id: `${product.id}-${i}`,
          title: product.name,
          description: product.description,
          price: product.priceFormatted,
          image: img.full,
          imageAlt: img.alt,
        });
      }
    }

    return { lightboxItems: items, productStartIndices: starts };
  }, [products]);

  return (
    <section
      id="productos"
      aria-labelledby="products-heading"
      className="flex  flex-col justify-center scroll-mt-14 md:scroll-mt-20 bg-surface-warm px-4 py-8 md:px-12 lg:px-24 md:py-16"
    >
      <div className="mx-auto flex w-full max-w-310 flex-col gap-8 md:gap-12">
        <RevealOnScroll direction="up" className="w-full">
          <SectionHeading
            title={title}
            subtitle={subtitle}
            align="left"
          />
        </RevealOnScroll>

        {/* Carrusel de 1 sola fila (#2050552809) */}
        <div {...pauseProps} className="flex w-full min-w-0 flex-col items-center gap-6">
          <div
            ref={trackRef}
            role="region"
            aria-label="Catálogo de productos"
            className="nanai-carousel-track snap-x snap-mandatory flex w-full gap-6 xl:gap-9 overflow-x-auto pt-2 pb-4"
          >
            {renderedItems.map((item) => (
              <ProductCard
                key={item.key}
                product={item.product}
                isClone={item.isClone}
                onOpen={(imageIndex) =>
                  setLightboxIndex(
                    productStartIndices[item.originalIndex] + imageIndex,
                  )
                }
              />
            ))}
          </div>

          {/* Indicadores por puntos debajo del carrusel */}
          {products.length > 1 ? (
            <div
              role="tablist"
              aria-label="Seleccionar producto"
              className={`flex items-center justify-center gap-2.5 ${shouldAutoPlay ? "" : "lg:hidden"
                }`}
            >
              {products.map((product, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${product.id}-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ir a ${product.name}`}
                    onClick={() => scrollToIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nanai-violet-700 ${isActive
                      ? "w-7 bg-surface-brand"
                      : "w-2.5 bg-nanai-violet-700/30 hover:bg-nanai-violet-700/55"
                      }`}
                  />
                );
              })}
            </div>
          ) : null}
        </div>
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
