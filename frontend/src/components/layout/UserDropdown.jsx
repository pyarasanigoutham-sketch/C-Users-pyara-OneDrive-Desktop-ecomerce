import React from 'react';
import { ShoppingCart, Heart, Package, LogOut, Settings, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

const UserDropdown = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const { addToast } = useToast();
  const navigate = useNavigate();

  if (!isOpen || !user) return null;

  const handleLogout = () => {
    onClose();
    logout();
    addToast('Successfully logged out', 'info');
    navigate('/login');
  };

  const handleNavigation = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <>
      <div className="fixed inset-0 z-40 hidden md:block" onClick={onClose}></div>
      <div className="absolute top-full right-0 mt-3 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50 transform origin-top-right transition-all animate-in fade-in zoom-in-95 duration-200">
        
        <div className="px-5 py-3 border-b border-gray-50 mb-2 flex items-center gap-3">
          <div className="w-10 h-10 bg-electric-orange text-white rounded-full flex items-center justify-center font-bold text-lg uppercase">
            {user.name?.charAt(0) || 'U'}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-premium-dark truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
        </div>

        <div className="flex flex-col gap-1 px-2">
          <button onClick={() => handleNavigation('/dashboard')} className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
            <User size={18} className="text-gray-400" /> Account Dashboard
          </button>
          <button onClick={() => handleNavigation('/dashboard')} className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
            <Package size={18} className="text-gray-400" /> Orders
          </button>
          <button onClick={() => handleNavigation('/wishlist')} className="flex items-center justify-between w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
            <span className="flex items-center gap-3"><Heart size={18} className="text-gray-400" /> Saved Items</span>
            {wishlistCount > 0 && <span className="bg-orange-100 text-electric-orange text-xs font-bold px-2 py-0.5 rounded-full">{wishlistCount}</span>}
          </button>
        </div>

        <div className="border-t border-gray-50 my-2"></div>

        <div className="px-2">
          <button onClick={handleLogout} className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-red-50 text-red-600 transition-colors text-sm font-bold">
            <LogOut size={18} /> Sign out
          </button>
        </div>

      </div>
    </>
  );
};

export default UserDropdown;
