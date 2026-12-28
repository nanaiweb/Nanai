import { useState, type MouseEvent } from "react";
import type { StoreProduct } from "@data/types";
import { resolveImageSrc } from "@components/ui/GalleryLightboxModal";
import { ChevronLeftIcon, ChevronRightIcon } from "@components/ui/Icons";

interface ProductCardProps {
  product: StoreProduct;
  onOpen: (imageIndex: number) => void;
  isClone?: boolean;
}

export function ProductCard({
  product,
  onOpen,
  isClone = false,
}: ProductCardProps) {
  const images =
    product.images && product.images.length > 0
      ? product.images
      : [
          {
            src: product.image,
            full: product.imageFull,
            alt: product.imageAlt,
          },
        ];

  const [activeSlide, setActiveSlide] = useState(0);
  const hasMultipleImages = images.length > 1;
  const safeSlide = activeSlide % images.length;

  const goPrev = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const goNext = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % images.length);
  };

  const goToSlide = (e: MouseEvent<HTMLButtonElement>, index: number) => {
    e.stopPropagation();
    setActiveSlide(index);
  };

  return (
    <article
      aria-hidden={isClone || undefined}
      onMouseDown={isClone ? (e) => e.preventDefault() : undefined}
      draggable={false}
      className="nanai-card group flex min-h-76 w-75 sm:w-85 lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/3)] shrink-0 snap-start flex-col overflow-hidden rounded-card bg-surface-card-violet text-left text-ink-inverse shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      {/* Mini carrusel de imágenes */}
      <div className="relative h-52 w-full shrink-0 overflow-hidden bg-nanai-violet-900/20">
        <button
          type="button"
          onClick={() => onOpen(safeSlide)}
          tabIndex={isClone ? -1 : undefined}
          aria-label={`Ver imagen completa de ${product.name}`}
          className="relative block size-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nanai-mint-300"
        >
          <div
            className="flex size-full transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${safeSlide * 100}%)` }}
          >
            {images.map((img, index) => (
              <img
                key={`${product.id}-img-${index}`}
                src={resolveImageSrc(img.src)}
                alt={img.alt}
                loading="eager"
                decoding="sync"
                draggable={false}
                className="size-full shrink-0 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ))}
          </div>
        </button>

        {hasMultipleImages ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              tabIndex={isClone ? -1 : undefined}
              aria-label={`Imagen anterior de ${product.name}`}
              className="nanai-control absolute top-1/2 left-2.5 z-10 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-[2px] transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white cursor-pointer"
            >
              <ChevronLeftIcon className="size-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              tabIndex={isClone ? -1 : undefined}
              aria-label={`Imagen siguiente de ${product.name}`}
              className="nanai-control absolute top-1/2 right-2.5 z-10 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-[2px] transition-colors hover:bg-black/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white cursor-pointer"
            >
              <ChevronRightIcon className="size-4" />
            </button>

            <div
              className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5"
              role="group"
              aria-label={`Imágenes de ${product.name}`}
            >
              {images.map((_, index) => {
                const isActive = index === safeSlide;
                return (
                  <button
                    key={`${product.id}-dot-${index}`}
                    type="button"
                    onClick={(e) => goToSlide(e, index)}
                    tabIndex={isClone ? -1 : undefined}
                    aria-label={`Ver imagen ${index + 1} de ${product.name}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`size-1.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isActive ? "bg-white scale-110" : "bg-white/50 hover:bg-white/80"
                    }`}
                  />
                );
              })}
            </div>
          </>
        ) : null}
      </div>

      {/* Detalle del producto */}
      <div
        onClick={() => onOpen(safeSlide)}
        className="flex flex-1 flex-col justify-between p-4 md:p-5 cursor-pointer"
      >
        <div className="flex flex-col gap-1.5">
          <h3 className="font-card-title text-lg font-normal tracking-[0.014em] text-ink-inverse">
            {product.name}
          </h3>
          <p className="font-sans text-sm md:text-base font-normal leading-snug tracking-[0.014em] text-ink-inverse/90">
            {product.description}
          </p>
        </div>

        <p className="font-sans text-base font-semibold tracking-[0.014em] text-ink-inverse pt-3">
          {product.priceFormatted}
        </p>
      </div>
    </article>
  );
}
