import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, Search, Zap, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar (Optional, can keep it simple or remove, let's keep it simple with main header) */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-premium-dark shrink-0">
            <Zap className="h-8 w-8 text-electric-orange fill-electric-orange" />
            <span className="text-2xl font-bold font-inter tracking-tight">
              Electro<span className="text-electric-orange">Store</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <Link to="/" className="hover:text-electric-orange transition-colors">Home</Link>
            <Link to="/products" className="hover:text-electric-orange transition-colors">Products</Link>
            <Link to="/products?category=smartphones" className="hover:text-electric-orange transition-colors">Categories</Link>
            <Link to="#contact" className="hover:text-electric-orange transition-colors">Contact</Link>
          </nav>

          {/* Search Bar - Hidden on small screens */}
          <div className="hidden lg:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search for electronics..."
              className="w-full bg-gray-100 border-transparent focus:bg-white focus:border-electric-orange focus:ring-2 focus:ring-electric-orange rounded-full py-2 pl-4 pr-10 outline-none transition-all"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-electric-orange">
              <Search size={20} />
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 text-premium-dark">
            <Link to="/login" className="hidden sm:flex items-center gap-2 hover:text-electric-orange transition-colors">
              <User size={24} />
              <span className="text-sm font-medium">Account</span>
            </Link>
            <Link to="/cart" className="relative p-2 hover:text-electric-orange transition-colors">
              <ShoppingCart size={24} />
              <span className="absolute top-0 right-0 bg-electric-orange text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                0
              </span>
            </Link>
            <button 
              className="md:hidden p-2 text-gray-600 hover:text-electric-orange"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Search - Visible only on small screens */}
      <div className="lg:hidden px-4 pb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-gray-100 border-transparent focus:bg-white focus:border-electric-orange focus:ring-2 focus:ring-electric-orange rounded-full py-2 pl-4 pr-10 outline-none transition-all"
          />
          <Search size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden border-t border-gray-100 bg-white absolute w-full left-0 px-4 py-4 flex flex-col gap-4 shadow-lg">
          <Link to="/" className="text-gray-600 font-medium hover:text-electric-orange" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/products" className="text-gray-600 font-medium hover:text-electric-orange" onClick={() => setIsMenuOpen(false)}>Products</Link>
          <Link to="/products?category=smartphones" className="text-gray-600 font-medium hover:text-electric-orange" onClick={() => setIsMenuOpen(false)}>Categories</Link>
          <Link to="#contact" className="text-gray-600 font-medium hover:text-electric-orange" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <div className="border-t border-gray-100 pt-4 mt-2">
            <Link to="/login" className="flex items-center gap-2 text-gray-600 font-medium hover:text-electric-orange" onClick={() => setIsMenuOpen(false)}>
              <User size={20} />
              Login / Register
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
