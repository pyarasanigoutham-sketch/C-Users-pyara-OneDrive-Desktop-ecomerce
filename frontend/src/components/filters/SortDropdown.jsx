import React from 'react';
import { ChevronDown } from 'lucide-react';

const SortDropdown = ({ sortBy, onSortChange }) => {
  return (
    <div className="flex items-center gap-3">
      <span className="text-gray-500 text-sm">Sort by:</span>
      <div className="relative">
        <select 
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="appearance-none bg-gray-50 border border-gray-200 text-gray-800 py-2 pl-4 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-electric-orange focus:border-transparent font-medium cursor-pointer"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Newest Arrivals</option>
        </select>
        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      </div>
    </div>
  );
};

export default SortDropdown;
