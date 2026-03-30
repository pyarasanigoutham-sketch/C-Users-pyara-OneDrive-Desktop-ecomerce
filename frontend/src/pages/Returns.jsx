import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const Returns = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl font-bold text-premium-dark mb-4 font-poppins">Returns & Exchanges</h1>
          <p className="text-gray-600">Hassle-free returns because we want you to be 100% happy.</p>
        </motion.div>

        <div className="space-y-8">
          <section className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <RefreshCcw className="text-electric-orange" size={28} />
              <h2 className="text-2xl font-bold">30-Day Easy Returns</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              If you're not completely satisfied with your purchase, you can return it within 30 days 
              of delivery. We'll provide a full refund or exchange, no questions asked.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-green-50 rounded-3xl">
              <div className="flex items-center gap-3 mb-4 text-green-700">
                <CheckCircle size={24} />
                <h3 className="font-bold text-lg">What can be returned</h3>
              </div>
              <ul className="space-y-3 text-green-800/80">
                <li>• Items in original packaging</li>
                <li>• Products with all accessories</li>
                <li>• Unused and undamaged items</li>
                <li>• Manufacturer defects</li>
              </ul>
            </div>
            <div className="p-8 bg-red-50 rounded-3xl">
              <div className="flex items-center gap-3 mb-4 text-red-700">
                <XCircle size={24} />
                <h3 className="font-bold text-lg">What cannot be returned</h3>
              </div>
              <ul className="space-y-3 text-red-800/80">
                <li>• Software with broken seals</li>
                <li>• Personal hygiene electronics</li>
                <li>• Items damaged by misuse</li>
                <li>• Clearance "as-is" items</li>
              </ul>
            </div>
          </div>

          <div className="p-8 bg-orange-50 border border-orange-100 rounded-3xl flex gap-6 items-start">
            <AlertCircle className="text-electric-orange shrink-0" size={28} />
            <div>
              <h3 className="text-lg font-bold mb-2">How to start a return?</h3>
              <p className="text-gray-700">
                Simply log in to your account, go to "My Orders", select the order you wish to return, 
                and click the "Initiate Return" button. Our team will guide you through the process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns;
