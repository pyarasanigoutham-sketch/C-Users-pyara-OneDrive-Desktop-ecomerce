import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';

const ProductCard = ({ product, showDiscount = false }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center p-4">
        {showDiscount && product.discount && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md z-10">
            {product.discount}% OFF
          </div>
        )}
        <button className="absolute top-3 right-3 text-gray-400 hover:text-red-500 z-10 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white rounded-full shadow-md">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
        <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-contain max-h-48 group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-700">{product.rating}</span>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-premium-dark text-lg mb-1 hover:text-electric-orange transition-colors line-clamp-2 leading-tight">
            {product.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-4 capitalize">{product.category}</p>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            {showDiscount && product.discount ? (
              <>
                <span className="text-gray-400 text-sm line-through">${product.price.toFixed(2)}</span>
                <span className="font-bold text-xl text-premium-dark">
                  ${(product.price - (product.price * product.discount / 100)).toFixed(2)}
                </span>
              </>
            ) : (
              <span className="font-bold text-xl text-premium-dark">${product.price.toFixed(2)}</span>
            )}
          </div>
          
          <button className="bg-gray-100 hover:bg-electric-orange text-premium-dark hover:text-white p-3 rounded-xl transition-colors duration-300 group/btn">
            <ShoppingCart size={20} className="group-hover/btn:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
