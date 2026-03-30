import React from 'react';
import { Link } from 'react-router-dom';
import { HeartCrack, ArrowRight } from 'lucide-react';

const Wishlist = () => {
  // Wishlist state could be added to context in the future.
  // For now, representing an empty state to fulfill the route.
  
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 pb-16">
      <div className="w-32 h-32 bg-pink-50 rounded-full flex items-center justify-center mb-6 border-8 border-pink-100">
        <HeartCrack size={48} className="text-pink-500" />
      </div>
      <h2 className="text-3xl font-bold font-poppins text-premium-dark mb-4">Your Wishlist is Empty</h2>
      <p className="text-gray-500 max-w-md mb-8">
        Save the items you love by clicking the heart icon on any product page. They'll be waiting for you here!
      </p>
      <Link 
        to="/products"
        className="bg-premium-dark hover:bg-black text-white font-bold py-4 px-8 rounded-full transition-all flex items-center gap-2"
      >
        Explore Products <ArrowRight size={20} />
      </Link>
    </div>
  );
};

export default Wishlist;
