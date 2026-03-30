import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';

const ProductPrice = ({ price, discount = 0, size = 'default' }) => {
  const discountedPrice = discount > 0 ? price - (price * (discount / 100)) : price;
  
  const sizes = {
    sm: { current: 'text-xl', original: 'text-sm mb-0.5' },
    default: { current: 'text-2xl', original: 'text-base mb-1' },
    lg: { current: 'text-4xl', original: 'text-xl mb-1' },
  };

  const currentSizeClass = sizes[size]?.current || sizes.default.current;
  const originalSizeClass = sizes[size]?.original || sizes.default.original;

  return (
    <div className="flex flex-col">
      <div className="flex items-end gap-2">
        <span className={`${currentSizeClass} font-black text-premium-dark`}>
          {formatCurrency(discount > 0 ? discountedPrice : price)}
        </span>
        {discount > 0 && (
          <span className={`${originalSizeClass} text-gray-400 line-through font-medium`}>
            {formatCurrency(price)}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductPrice;
