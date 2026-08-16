import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  size?: number;
  showText?: boolean;
  reviewCount?: number;
}

export const RatingStars: React.FC<RatingStarsProps> = ({
  rating,
  size = 16,
  showText = false,
  reviewCount,
}) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.25 && rating % 1 < 0.75;
  const roundedRating = Math.round(rating * 10) / 10;
  const starsArray = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <div className="flex items-center gap-1.5" aria-label={`Rating: ${rating} out of 5 stars`}>
      <div className="flex items-center gap-0.5">
        {starsArray.map((starIndex) => {
          if (starIndex <= fullStars) {
            return (
              <Star
                key={starIndex}
                size={size}
                className="text-amber-500 fill-amber-500"
                strokeWidth={1.5}
              />
            );
          } else if (starIndex === fullStars + 1 && hasHalf) {
            return (
              <StarHalf
                key={starIndex}
                size={size}
                className="text-amber-500 fill-amber-500"
                strokeWidth={1.5}
              />
            );
          } else if (starIndex === fullStars + 1 && rating % 1 >= 0.75) {
            return (
              <Star
                key={starIndex}
                size={size}
                className="text-amber-500 fill-amber-500"
                strokeWidth={1.5}
              />
            );
          } else {
            return (
              <Star
                key={starIndex}
                size={size}
                className="text-zinc-200"
                strokeWidth={1.5}
              />
            );
          }
        })}
      </div>
      {showText && (
        <span className="text-sm font-medium text-zinc-700 ml-1">
          {roundedRating}
          {reviewCount !== undefined && (
            <span className="text-zinc-400 font-normal text-xs ml-1">
              ({reviewCount})
            </span>
          )}
        </span>
      )}
    </div>
  );
};
