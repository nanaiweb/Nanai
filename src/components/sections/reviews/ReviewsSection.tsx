import type { ClientReview } from "@data/types";
import { RevealOnScroll } from "@components/ui/RevealOnScroll";
import { SectionHeading } from "@components/ui/SectionHeading";
import { ReviewCard } from "./ReviewCard";

interface ReviewsSectionProps {
  title: string;
  reviews: ClientReview[];
}

export function ReviewsSection({ title, reviews }: ReviewsSectionProps) {
  return (
    <section
      id="resenas"
      aria-labelledby="reviews-heading"
      className="flex flex-col justify-center scroll-mt-14 md:scroll-mt-20 bg-surface-warm lg:bg-surface-reviews-desktop py-12 md:py-24"
    >
      <div className="mx-auto flex w-full max-w-360 flex-col items-center gap-9 md:gap-11">
        <RevealOnScroll direction="up" className="px-4">
          <SectionHeading title={title} tone="brand" />
        </RevealOnScroll>

        {/* Pista horizontal deslizable en mobile (#2044754695) y fila/scroll limpia en desktop */}
        <div
          role="region"
          aria-label="Reseñas de clientes"
          className="nanai-carousel-track flex w-full justify-start lg:justify-center-safe gap-4 md:gap-8 overflow-x-auto px-4 md:px-12 scroll-px-4 md:scroll-px-12 pt-2 pb-4"
        >
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
