import React from 'react';
import { Check, Star } from 'lucide-react';

const FilterSidebar = ({
  isMobileOpen,
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceChange,
  minRating,
  onRatingChange
}) => {
  return (
    <aside className={`md:w-64 shrink-0 ${isMobileOpen ? 'block' : 'hidden md:block'}`}>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
        <h2 className="text-lg font-bold font-poppins text-premium-dark mb-6 border-b pb-3">Filters</h2>
        
        {/* Categories */}
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">Category</h3>
          <ul className="space-y-3">
            {categories.map(cat => (
              <li key={cat}>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${selectedCategory === cat ? 'bg-electric-orange border-electric-orange' : 'border-gray-300 group-hover:border-electric-orange'}`}>
                    {selectedCategory === cat && <Check size={14} className="text-white" />}
                  </div>
                  <span className={`capitalize transition-colors ${selectedCategory === cat ? 'font-medium text-premium-dark' : 'text-gray-600 group-hover:text-electric-orange'}`}>
                    {cat}
                  </span>
                </label>
                <input 
                  type="radio" 
                  name="category" 
                  className="hidden" 
                  checked={selectedCategory === cat}
                  onChange={() => onCategoryChange(cat)}
                />
              </li>
            ))}
          </ul>
        </div>

        {/* Price Range */}
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-4 flex justify-between">
            <span>Max Price</span>
            <span className="text-electric-orange font-bold">${priceRange}</span>
          </h3>
          <input
            type="range"
            min="0"
            max="2000"
            step="50"
            value={priceRange}
            onChange={(e) => onPriceChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-electric-orange"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>$0</span>
            <span>$2000+</span>
          </div>
        </div>

        {/* Ratings */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Minimum Rating</h3>
          <ul className="space-y-3">
            {[4, 3, 2, 1].map(rating => (
              <li key={rating}>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${minRating === rating ? 'bg-electric-orange border-electric-orange' : 'border-gray-300 group-hover:border-electric-orange'}`}>
                     {minRating === rating && <Check size={14} className="text-white" />}
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"} />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">& Up</span>
                  </div>
                </label>
                <input 
                  type="radio" 
                  name="rating" 
                  className="hidden" 
                  checked={minRating === rating}
                  onChange={() => onRatingChange(rating)}
                />
              </li>
            ))}
          </ul>
        </div>

      </div>
    </aside>
  );
};

export default FilterSidebar;
