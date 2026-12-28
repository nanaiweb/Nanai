import avatarLoto from "@assets/icons/avatar-loto.svg";
import decoEstrella from "@assets/icons/deco-estrella-solida.svg";
import decoHierba from "@assets/icons/deco-hierba.svg";
import type { ClientReview, ReviewAvatarKey } from "@data/types";
import { StarRating } from "@components/ui/StarRating";

const AVATAR_MAP: Record<ReviewAvatarKey, string> = {
  flordeLoto: avatarLoto.src,
  planta: decoHierba.src,
  estrella: decoEstrella.src,
  perfil: avatarLoto.src,
};

interface ReviewCardProps {
  review: ClientReview;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const avatarSrc = review.avatarUrl || AVATAR_MAP[review.avatarKey];
  const commentLines = review.comment.split(/\r?\n/).filter(Boolean);

  return (
    <article className="nanai-card flex h-85.25 w-72.5 shrink-0 snap-start flex-col overflow-hidden rounded-card bg-surface-card-violet text-ink-inverse shadow-card">
      {/* Header violeta */}
      <header className="flex h-27.25 shrink-0 items-center gap-3 bg-surface-brand px-4">
        <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-nanai-chalk-100">
          <img
            src={avatarSrc}
            alt=""
            aria-hidden="true"
            width={66}
            height={66}
            loading="lazy"
            decoding="async"
            className={
              review.avatarUrl
                ? "size-full object-cover"
                : "size-full object-contain"
            }
          />
        </div>

        <div className="min-w-0 font-sans text-sm font-semibold tracking-[0.014em]">
          <p className="truncate text-ink-inverse-warm">{review.author}</p>
          <p className="truncate text-ink-inverse/90 font-medium">
            {review.source}
          </p>
        </div>
      </header>

      {/* Estrellas + comentario */}
      <div className="flex flex-1 flex-col gap-3 px-4 py-4">
        <StarRating rating={review.rating} />
        <blockquote className="font-sans text-[0.8125rem] italic leading-relaxed tracking-[0.014em] text-ink-inverse-warm/95 overflow-y-auto">
          {commentLines.map((line, idx) => (
            <p key={idx}>
              {idx === 0 ? `“${line}` : line}
              {idx === commentLines.length - 1 ? "”" : ""}
            </p>
          ))}
        </blockquote>
      </div>
    </article>
  );
}
