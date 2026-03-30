import React from 'react';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';

const WishlistButton = ({ product, className = '' }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  if (!product) return null;

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const isActive = isInWishlist(product.id);

  return (
    <button 
      onClick={handleToggle}
      className={`relative p-2 rounded-full transition-all duration-300 hover:bg-gray-100 ${isActive ? 'text-pink-500' : 'text-gray-400'} ${className}`}
      aria-label="Toggle Wishlist"
    >
      <Heart size={20} className={isActive ? 'fill-pink-500' : ''} />
    </button>
  );
};

export default WishlistButton;
