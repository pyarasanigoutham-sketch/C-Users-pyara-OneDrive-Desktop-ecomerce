import React, { useState, useEffect } from 'react';
import { getProducts } from '../../services/mockData';
import ProductCard from './ProductCard';
import SkeletonLoader from '../ui/SkeletonLoader';

const RelatedProducts = ({ currentProductId, category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelated = async () => {
      setLoading(true);
      try {
        const allProducts = await getProducts();
        
        // Filter by category and exclude current product
        let related = allProducts.filter(p => p.category === category && p.id !== currentProductId);
        
        // If not enough products in category, just grab some high rated ones
        if (related.length < 4) {
          const others = allProducts.filter(p => p.id !== currentProductId && p.category !== category).sort((a,b) => b.rating - a.rating);
          related = [...related, ...others].slice(0, 4);
        } else {
          related = related.slice(0, 4); // limit to 4
        }
        
        setProducts(related);
      } catch (error) {
        console.error("Failed to fetch related products", error);
      } finally {
        setLoading(false);
      }
    };

    if (category) {
      fetchRelated();
    }
  }, [currentProductId, category]);

  if (loading) {
    return (
      <div className="mt-16">
        <h2 className="text-2xl font-bold font-poppins text-premium-dark mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkeletonLoader count={4} type="card" />
        </div>
      </div>
    );
  }

  if (products.length === 0) return null;

  return (
    <div className="mt-16">
      <h2 className="text-2xl font-bold font-poppins text-premium-dark mb-6 border-b pb-4">You Might Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
