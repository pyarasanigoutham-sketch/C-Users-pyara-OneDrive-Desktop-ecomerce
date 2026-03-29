import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Clock, ShieldCheck } from 'lucide-react';

const Shipping = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl font-bold text-premium-dark mb-4 font-poppins">Shipping Information</h1>
          <p className="text-gray-600">Everything you need to know about how we deliver your favorites.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {[
            { icon: <Truck className="text-electric-orange" />, title: "Free Standard Shipping", desc: "On all orders over $100. Delivered in 3-5 business days." },
            { icon: <Clock className="text-blue-500" />, title: "Express Delivery", desc: "$15 flat rate. Delivered in 1-2 business days." },
            { icon: <ShieldCheck className="text-green-500" />, title: "Secure Packaging", desc: "All items are packed with extra care to ensure safe arrival." },
            { icon: <Package className="text-purple-500" />, title: "Order Tracking", desc: "Real-time updates from our warehouse to your porch." },
          ].map((item, idx) => (
            <div key={idx} className="p-8 bg-gray-50 rounded-3xl flex gap-6">
              <div className="shrink-0 p-4 bg-white rounded-2xl shadow-sm h-fit">{item.icon}</div>
              <div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-premium-dark text-white p-12 rounded-[3rem] shadow-xl">
          <h2 className="text-2xl font-bold mb-6">Holiday Shipping Notice</h2>
          <p className="text-gray-400 leading-relaxed">
            During peak seasons and holidays, delivery times may be slightly extended. 
            We recommend placing your orders at least 10 days in advance of any major holiday 
            to ensure on-time arrival. Thank you for your patience!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Shipping;
