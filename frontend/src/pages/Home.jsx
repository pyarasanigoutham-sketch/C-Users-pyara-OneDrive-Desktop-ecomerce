import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { getProducts } from '../services/mockData';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const categories = [
    { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400', count: '10K+' },
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400', count: '25K+' },
    { name: 'Mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', count: '5K+' },
    { name: 'Appliances', image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400', count: '2K+' },
    { name: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', count: '50K+' },
    { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400', count: '8K+' }
  ];

  const featured = products.slice(0, 4);
  const bestSellers = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const deals = [...products].sort((a, b) => b.discount - a.discount).filter(p => p.discount > 0).slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-16">
      
      {/* Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-premium-dark text-white mt-4">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 p-8 md:p-16 lg:p-24 flex flex-col items-start justify-center min-h-[500px] max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-electric-orange/20 text-electric-orange font-semibold text-sm mb-6 border border-electric-orange/30">
              NEW COLLECTION 2026
            </span>
            <h1 className="text-4xl md:text-6xl font-black font-poppins mb-6 leading-tight">
              Upgrade Your <br />
              <span className="text-electric-orange">Digital Lifestyle</span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
              Discover the latest tech, fashion, and home essentials. Quality products perfectly curated just for you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-electric-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full transition-colors flex items-center gap-2"
              >
                Shop Now <ArrowRight size={20} />
              </Link>
              <Link
                to="/deals"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold py-4 px-8 rounded-full transition-all"
              >
                View Deals
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-premium-dark font-poppins">Shop By Category</h2>
          <Link to="/products" className="text-electric-orange hover:text-orange-600 font-medium flex items-center gap-1">
            See All Categories <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                to={`/products?category=${cat.name.toLowerCase()}`}
                className="group block relative overflow-hidden rounded-2xl aspect-square"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                  <h3 className="text-white font-semibold text-lg">{cat.name}</h3>
                  <p className="text-gray-300 text-xs">{cat.count} Products</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-premium-dark font-poppins">Featured Products</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <SkeletonLoader count={4} type="card" />
          ) : (
            featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>

      {/* Deals of the Day Banner */}
      <section className="bg-orange-50 rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-orange-100">
        <div className="max-w-xl">
          <span className="text-electric-orange font-bold text-sm tracking-wider uppercase mb-2 block">Limited Time Offer</span>
          <h2 className="text-3xl md:text-5xl font-black text-premium-dark font-poppins mb-4">
            Deals of the Day
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Get up to 40% off on top electronics, fashion, and home appliances. Hurry, offers end soon!
          </p>
          <Link
             to="/deals"
             className="bg-premium-dark hover:bg-black text-white font-bold py-3 px-8 rounded-full transition-colors inline-block"
          >
            Explore All Deals
          </Link>
        </div>
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            {loading ? (
               <SkeletonLoader count={2} type="card" />
            ) : deals.slice(0, 2).map((product) => (
               <ProductCard key={`deal-${product.id}`} product={product} />
            ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-premium-dark font-poppins">Best Sellers</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading ? (
            <SkeletonLoader count={4} type="card" />
          ) : (
            bestSellers.map((product) => (
              <ProductCard key={`bestseller-${product.id}`} product={product} />
            ))
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-premium-dark rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white font-poppins mb-4">Subscribe to E-SHOP</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Get exclusive updates on new arrivals and special discounts straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 justify-center w-full max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="px-6 py-4 rounded-full flex-1 focus:outline-none focus:ring-2 focus:ring-electric-orange bg-white/10 border border-white/20 text-white placeholder-gray-400"
              required
            />
            <button 
              type="submit" 
              className="bg-electric-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full transition-colors whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </form>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-electric-orange opacity-20 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-500 opacity-20 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>
      </section>

    </div>
  );
};

export default Home;
