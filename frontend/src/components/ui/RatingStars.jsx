import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating = 0, size = 18, showCount = false, count = 0 }) => {
  return (
    <div className="flex items-center">
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs text-gray-500 ml-1">({count})</span>
      )}
    </div>
  );
};

export default RatingStars;
