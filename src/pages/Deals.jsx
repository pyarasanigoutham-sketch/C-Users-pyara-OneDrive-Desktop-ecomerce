import React, { useState, useEffect } from 'react';
import { getProducts } from '../services/mockData';
import ProductCard from '../components/product/ProductCard';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { Tag, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const Deals = () => {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const data = await getProducts();
        // Filter out products with discount > 0 and sort by largest discount
        const discountedProducts = data
          .filter(p => p.discount > 0)
          .sort((a, b) => b.discount - a.discount);
        setDeals(discountedProducts);
      } catch (error) {
        console.error('Failed to load deals');
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
    <div className="pb-16 flex flex-col gap-8">
      
      {/* Deals Header Section */}
      <div className="bg-linear-to-r from-red-600 to-orange-500 rounded-3xl p-8 md:p-16 text-white text-center relative overflow-hidden">
        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-md mb-6 border border-white/30 font-bold"
          >
            <Clock size={20} className="animate-pulse" /> Limited Time Offers
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black font-poppins mb-4 tracking-tight">
            Today's Epic Deals
          </h1>
          <p className="text-xl text-orange-100 max-w-2xl mx-auto font-medium">
            Save up to 40% on top electronics, fashion, and everyday essentials. Hurry before they're gone!
          </p>
        </div>
        
        <div className="absolute top-1/2 left-10 -translate-y-1/2 text-white/10 hidden lg:block">
           <Tag size={180} />
        </div>
        <div className="absolute top-1/2 right-10 -translate-y-1/2 text-white/10 hidden lg:block -scale-x-100">
           <Tag size={180} />
        </div>
      </div>

      {/* Deals Grid */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold font-poppins text-premium-dark flex items-center gap-2">
             All Deals <span className="bg-red-100 text-red-600 text-sm py-1 px-3 rounded-full font-bold">{deals.length} items</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
             <SkeletonLoader count={8} type="card" />
          ) : deals.length > 0 ? (
            deals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500 font-medium">
               No active deals at the moment. Check back soon!
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Deals;
