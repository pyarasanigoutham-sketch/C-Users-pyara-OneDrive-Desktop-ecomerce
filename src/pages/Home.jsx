import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';

const Home = () => {
  // Electronics featured products data
  const featuredProducts = [
    {
      id: 1,
      title: 'iPhone 15 Pro Max 256GB - Natural Titanium',
      price: 1199.99,
      discount: 0,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=600',
      category: 'smartphones'
    },
    {
      id: 2,
      title: 'Samsung 65" Class OLED 4K Smart TV',
      price: 1799.99,
      discount: 15,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=600',
      category: 'televisions'
    },
    {
      id: 3,
      title: 'MacBook Pro 16" M3 Max 36GB RAM',
      price: 3499.00,
      discount: 5,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600',
      category: 'laptops'
    },
    {
      id: 4,
      title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
      price: 398.00,
      discount: 10,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=600',
      category: 'headphones'
    },
    {
      id: 5,
      title: 'Apple Watch Series 9 GPS 45mm',
      price: 429.00,
      discount: 12,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&q=80&w=600',
      category: 'smart watches'
    },
    {
      id: 6,
      title: 'LG 4.5 cu.ft. Front Load Washing Machine',
      price: 799.00,
      discount: 20,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&q=80&w=600', // Close representation of an appliance setting or washer
      category: 'washing machines'
    },
    {
      id: 7,
      title: 'Samsung Galaxy S24 Ultra 512GB',
      price: 1299.99,
      discount: 0,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=600',
      category: 'smartphones'
    },
    {
      id: 8,
      title: 'Dell XPS 15 OLED Touch Laptop',
      price: 1899.99,
      discount: 15,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=600',
      category: 'laptops'
    }
  ];

  const categories = [
    { name: 'Smartphones', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400', count: 124 },
    { name: 'Televisions', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=400', count: 85 },
    { name: 'Laptops', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=400', count: 112 },
    { name: 'Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400', count: 210 },
    { name: 'Smart Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400', count: 64 },
    { name: 'Washing Machines', image: 'https://images.unsplash.com/photo-1582735689309-84b3970fd6fd?auto=format&fit=crop&q=80&w=400', count: 42 }
  ];

  const bestSellers = [...featuredProducts].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const dealsOfTheDay = [...featuredProducts].sort((a, b) => b.discount - a.discount).slice(0, 4);

  const testimonials = [
    {
      id: 1,
      name: 'Alex Rivera',
      comment: 'Got my new MacBook here. Fast shipping and the laptop was perfectly sealed. Highly recommend ElectroStore!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      comment: 'The OLED TV is incredible. Best price I could find online and delivery was smooth and professional.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
    },
    {
      id: 3,
      name: 'David Smith',
      comment: 'Customer support was very helpful when I had questions about the headphones. Great overall experience.',
      rating: 4,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="relative bg-premium-dark text-white overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-electric-orange/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10 flex flex-col md:flex-row items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-2xl mb-12 md:mb-0"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6 border border-white/20">
              <Zap className="w-4 h-4 text-electric-orange" />
              <span className="text-sm font-medium tracking-wide">THE LATEST GADGETS ARE HERE</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-inter leading-tight mb-6 tracking-tight flex flex-col">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Upgrade Your</span>
              <span>Tech Lifestyle.</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
              Explore the pinnacle of modern technology. From flagship smartphones to next-gen home appliances, ElectroStore brings the future to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="bg-electric-orange hover:bg-orange-500 text-white font-semibold py-4 px-8 rounded-xl transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 inline-flex items-center justify-center gap-2 group"
              >
                Shop Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/products?category=laptops"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold py-4 px-8 rounded-xl transition-all backdrop-blur-md flex items-center justify-center"
              >
                View Laptops
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative w-full flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-tr from-electric-orange/40 to-transparent rounded-full blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1592899677974-9c0bb13038ce?auto=format&fit=crop&q=80&w=800"
                alt="Latest Electronics"
                className="relative z-10 w-full h-auto object-cover rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border border-white/10"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-premium-dark mb-4 tracking-tight">Shop by Category</h2>
            <p className="text-gray-500 text-lg">Browse our extensive collection of premium electronics across various categories.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
              >
                <Link
                  to={`/products?category=${category.name.toLowerCase()}`}
                  className="block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100 relative">
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors z-10"></div>
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-semibold text-premium-dark text-lg group-hover:text-electric-orange transition-colors">{category.name}</h3>
                    <p className="text-sm text-gray-400 mt-1">{category.count} Items</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals of the Day */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-electric-orange fill-electric-orange" />
                <span className="text-electric-orange font-bold tracking-wider text-sm uppercase">Limited Offers</span>
              </div>
              <h2 className="text-4xl font-bold text-premium-dark tracking-tight">Deals of the Day</h2>
            </div>
            <div className="hidden sm:flex gap-3">
              <button className="p-3 bg-gray-50 rounded-full text-gray-400 hover:text-premium-dark hover:bg-gray-100 transition-colors border border-gray-100">
                <ChevronLeft size={24} />
              </button>
              <button className="p-3 bg-gray-50 rounded-full text-gray-400 hover:text-premium-dark hover:bg-gray-100 transition-colors border border-gray-100">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {dealsOfTheDay.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <ProductCard product={product} showDiscount />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-premium-dark tracking-tight">Trending Now</h2>
            <Link to="/products" className="text-electric-orange hover:text-orange-600 font-semibold flex items-center gap-2 group">
              View All Collection <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.slice(0, 4).map((product, index) => (
               <motion.div
               key={product.id}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: index * 0.1 }}
               viewport={{ once: true, margin: "-50px" }}
             >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-premium-dark/5 -skew-y-3 origin-top-left -z-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-premium-dark mb-4 tracking-tight">What Tech Enthusiasts Say</h2>
            <p className="text-gray-500 text-lg">Don't just take our word for it. Trusted by thousands of customers worldwide.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200 fill-gray-200'}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-8 italic text-lg leading-relaxed">"{testimonial.comment}"</p>
                </div>
                <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover shadow-sm"
                  />
                  <div>
                    <h4 className="font-bold text-premium-dark">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">Verified Buyer</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-premium-dark text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-orange/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Stay Ahead of the Curve</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            Subscribe to our newsletter to receive exclusive tech news, early access to sales, and special discounts directly to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email address..."
              className="flex-1 px-6 py-4 rounded-xl bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-electric-orange focus:bg-white/20 transition-all placeholder:text-gray-400"
            />
            <button className="bg-electric-orange hover:bg-orange-500 text-white font-bold py-4 px-10 rounded-xl transition-colors shadow-lg shadow-orange-500/30 shrink-0">
              Subscribe Now
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-6">We respect your privacy. No spam, ever.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
