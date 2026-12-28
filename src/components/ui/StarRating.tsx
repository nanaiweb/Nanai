import { StarGlyph } from "./Icons";

interface StarRatingProps {
  rating: number;
  className?: string;
}

export function StarRating({ rating, className = "" }: StarRatingProps) {
  const clamped = Math.min(5, Math.max(0, rating));

  return (
    <div
      role="img"
      aria-label={`Calificación: ${clamped} de 5 estrellas`}
      className={`inline-flex items-center gap-1.5 text-nanai-gold-400 ${className}`}
    >
      {[1, 2, 3, 4, 5].map((position) => {
        const state =
          clamped >= position
            ? "full"
            : clamped >= position - 0.5
              ? "half"
              : "empty";
        return <StarGlyph key={position} state={state} className="size-5" />;
      })}
    </div>
  );
}
