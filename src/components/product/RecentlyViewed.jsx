import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

export const saveRecentlyViewed = (product) => {
  if (!product) return;
  
  try {
    const existing = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
    
    // Remove if already exists
    const filtered = existing.filter(p => p.id !== product.id);
    
    // Add to beginning
    filtered.unshift(product);
    
    // Limit to 4 items
    const limited = filtered.slice(0, 4);
    
    localStorage.setItem('recentlyViewed', JSON.stringify(limited));
  } catch (error) {
    console.error("Failed to save recently viewed:", error);
  }
};

const RecentlyViewed = ({ excludeId }) => {
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
      const filtered = stored.filter(p => p.id !== excludeId); // don't show current product in its own recently viewed
      setRecentProducts(filtered);
    } catch (e) {
      console.error(e);
    }
  }, [excludeId]);

  if (recentProducts.length === 0) return null;

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold font-poppins text-premium-dark mb-6 border-b pb-4">Recently Viewed</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recentProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default RecentlyViewed;
