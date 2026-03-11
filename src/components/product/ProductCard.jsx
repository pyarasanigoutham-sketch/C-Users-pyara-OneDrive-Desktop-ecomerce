import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import RatingStars from '../ui/RatingStars';
import ProductPrice from './ProductPrice';
import WishlistButton from './WishlistButton';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    addToast(`${product.title} added to cart`, 'success');
  };

  const discountedPrice = product.price - (product.price * (product.discount / 100));

  return (
    <Link to={`/product/${product.id}`} className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden border border-gray-100 h-full">
      {/* Discount Badge */}
      {product.discount > 0 && (
        <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-10">
          -{product.discount}%
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center p-6">
        <div className="absolute top-3 right-3 z-30">
           <WishlistButton product={product} className="bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white" />
        </div>
        <img
          src={product.images[0]}
          alt={product.title}
          className="object-contain w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Quick Add Button Layout overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex justify-center">
          <button 
            onClick={handleAddToCart}
            className="bg-premium-dark hover:bg-black text-white rounded-full p-3 shadow-lg flex items-center gap-2 transform active:scale-95 transition-transform"
          >
            <ShoppingCart size={18} />
            <span className="text-sm font-semibold pr-2">Quick Add</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="text-xs text-electric-orange font-semibold mb-1 uppercase tracking-wider">
          {product.category}
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 leading-snug flex-1 group-hover:text-electric-orange transition-colors">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="mb-3">
          <RatingStars rating={product.rating} size={14} showCount={true} count={product.reviews?.length || 0} />
        </div>

        {/* Price layout */}
        <div className="mt-auto">
          <ProductPrice price={product.price} discount={product.discount} size="sm" />
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
