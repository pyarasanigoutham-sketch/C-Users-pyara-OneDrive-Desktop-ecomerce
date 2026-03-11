import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="text-9xl font-black font-poppins text-gray-100 mb-4 select-none relative">
        404
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-32 h-32 bg-red-50 text-red-500 rounded-full flex flex-col items-center justify-center border-8 border-red-100 shadow-xl rotate-12">
            <AlertTriangle size={48} />
          </div>
        </div>
      </div>
      <h1 className="text-3xl font-bold font-poppins text-premium-dark mb-4">Page Not Found</h1>
      <p className="text-gray-500 max-w-md mb-8 text-lg">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link 
        to="/"
        className="bg-electric-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full transition-all flex items-center gap-2 shadow-lg shadow-orange-500/30 group"
      >
        Back to Homepage <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

export default NotFound;
