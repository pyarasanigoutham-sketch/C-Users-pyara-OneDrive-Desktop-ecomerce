import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { ShoppingCart, User, Menu, Search, Heart, X, Package } from 'lucide-react';
import SearchBar from './SearchBar';
import UserDropdown from './UserDropdown';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { getCartCount } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { wishlistCount } = useWishlist();

  return (
    <header className="bg-premium-dark text-white sticky top-0 z-50">
      {/* Top Main Bar */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-4 lg:gap-8 flex-wrap lg:flex-nowrap">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl font-bold font-inter tracking-tight">
              E-<span className="text-electric-orange">SHOP</span>
            </span>
          </Link>

          {/* Search Bar - Center */}
          <SearchBar />

          {/* Icons */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0 ml-auto lg:ml-0">
            {isAuthenticated ? (
              <div 
                className="relative flex flex-col border border-transparent hover:border-white hover:bg-white/10 px-3 py-1.5 rounded-sm transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setIsUserDropdownOpen(true)}
                onMouseLeave={() => setIsUserDropdownOpen(false)}
              >
                 <span className="text-xs text-gray-300 transition-colors">Hello, {user?.name?.split(' ')[0] || 'User'}</span>
                 <span className="text-sm font-bold flex items-center gap-1">
                   Account & Lists
                 </span>
                 <UserDropdown isOpen={isUserDropdownOpen} onClose={() => setIsUserDropdownOpen(false)} />
              </div>
            ) : (
              <Link to="/login" className="flex flex-col border border-transparent hover:border-white hover:bg-white/10 px-3 py-1.5 rounded-sm transition-all duration-200 group">
                <span className="text-xs text-gray-300 group-hover:text-white transition-colors">Hello, sign in</span>
                <span className="text-sm font-bold flex items-center gap-1">
                  <User size={16} className="hidden sm:block text-electric-orange group-hover:text-white transition-colors" /> Account
                </span>
              </Link>
            )}
            
            <Link to="/orders" className="flex flex-col border border-transparent hover:border-white hover:bg-white/10 px-3 py-1.5 rounded-sm transition-all duration-200 group">
              <span className="text-xs text-gray-300 group-hover:text-white transition-colors">Returns</span>
              <span className="text-sm font-bold flex items-center gap-1">
                <Package size={16} className="hidden sm:block text-electric-orange group-hover:text-white transition-colors" /> & Orders
              </span>
            </Link>

            <Link to="/wishlist" className="relative flex items-center gap-2 border border-transparent hover:border-white hover:bg-white/10 px-3 py-1.5 rounded-sm transition-all duration-200 group">
              <div className="relative flex items-end pb-1">
                <Heart size={26} className="text-white group-hover:text-pink-500 transition-all duration-300 transform group-hover:scale-110" />
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full z-20 shadow-sm border border-premium-dark">
                  {wishlistCount}
                </span>
              </div>
              <span className="text-sm font-bold hidden sm:block mt-auto pb-0.5 group-hover:text-pink-400 transition-colors">Wishlist</span>
            </Link>

            <Link to="/cart" className="relative flex items-center gap-2 border border-transparent hover:border-white hover:bg-white/10 px-3 py-1.5 rounded-sm transition-all duration-200 group">
              <div className="relative flex items-end pb-1">
                <ShoppingCart size={32} className="text-white group-hover:text-electric-orange transition-colors" />
                <span className="absolute -top-1 left-3 bg-electric-orange text-gray-900 text-sm font-bold w-5 h-5 flex items-center justify-center rounded-full z-20">
                  {getCartCount()}
                </span>
              </div>
              <span className="text-sm font-bold hidden xl:block mt-auto pb-0.5 group-hover:text-electric-orange transition-colors">Cart</span>
            </Link>
          </div>

        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="bg-gray-900 px-4 py-2">
        <div className="container mx-auto flex items-center gap-6 overflow-x-auto whitespace-nowrap text-sm font-medium">
          <button 
            className="flex items-center gap-1 hover:text-electric-orange md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu size={20} /> All
          </button>
          <div className="hidden md:flex gap-4">
             <Link to="/" className="hover:text-electric-orange border border-transparent hover:border-white px-2 py-1 rounded transition-colors">Home</Link>
             <Link to="/products" className="hover:text-electric-orange border border-transparent hover:border-white px-2 py-1 rounded transition-colors">Products</Link>
             <Link to="/products?category=smartphones" className="hover:text-electric-orange border border-transparent hover:border-white px-2 py-1 rounded transition-colors">Categories</Link>
             <Link to="/deals" className="hover:text-electric-orange border border-transparent hover:border-white px-2 py-1 rounded transition-colors font-bold">Today's Deals</Link>
             <Link to="/contact" className="hover:text-electric-orange border border-transparent hover:border-white px-2 py-1 rounded transition-colors">Contact</Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 md:hidden" onClick={() => setIsMenuOpen(false)}>
          <div className="bg-white text-gray-900 w-64 h-full p-4 relative shadow-xl" onClick={e => e.stopPropagation()}>
            <button className="absolute top-4 right-4 text-gray-500 hover:text-premium-dark p-2" onClick={() => setIsMenuOpen(false)}>
               <X size={24} />
            </button>
            <h2 className="text-xl font-bold mb-6 text-premium-dark border-b pb-4 mt-2">Browse Store</h2>
            <nav className="flex flex-col gap-5">
              <Link to="/" className="font-medium text-lg text-gray-700 hover:text-electric-orange flex items-center" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/products" className="font-medium text-lg text-gray-700 hover:text-electric-orange flex items-center" onClick={() => setIsMenuOpen(false)}>Products</Link>
               <Link to="/products?category=smartphones" className="font-medium text-lg text-gray-700 hover:text-electric-orange flex items-center" onClick={() => setIsMenuOpen(false)}>Categories</Link>
              <Link to="/deals" className="font-medium text-lg text-gray-700 hover:text-electric-orange flex items-center" onClick={() => setIsMenuOpen(false)}>Deals</Link>
              <Link to="/contact" className="font-medium text-lg text-gray-700 hover:text-electric-orange flex items-center" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              <div className="border-t border-gray-200 pt-5 mt-2">
                 <Link to="/login" className="font-medium text-lg text-premium-dark hover:text-electric-orange flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
                    <User size={20} /> Sign In
                 </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
