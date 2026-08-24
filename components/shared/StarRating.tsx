import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  className?: string;
}

export function StarRating({ rating, className }: StarRatingProps) {
  const filled = Math.round(rating);
  return (
    <div
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
      className={cn("flex items-center gap-1", className)}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            "size-4",
            index < filled ? "fill-accent text-accent" : "text-muted/40",
          )}
        />
      ))}
    </div>
  );
}
