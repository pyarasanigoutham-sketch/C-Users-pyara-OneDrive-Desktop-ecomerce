import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = getCartTotal();
  const tax = subtotal * 0.08; // 8% pretend tax
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + tax + shipping - discount;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (coupon.toUpperCase() === 'ESHOP10') {
      setDiscount(subtotal * 0.1);
      addToast('10% Discount applied!', 'success');
    } else {
      setDiscount(0);
      addToast('Invalid coupon code', 'error');
    }
  };

  const handleRemove = (item) => {
    removeFromCart(item.id);
    addToast(`${item.title} removed from cart`, 'info');
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-32 h-32 bg-orange-50 rounded-full flex items-center justify-center mb-6 border-8 border-orange-100">
          <ShoppingBag size={48} className="text-electric-orange" />
        </div>
        <h2 className="text-3xl font-bold font-poppins text-premium-dark mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 max-w-md mb-8">
          Looks like you haven't added anything to your cart yet. Discover our premium collection of products.
        </p>
        <Link 
          to="/products"
          className="bg-electric-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full transition-all flex items-center gap-2"
        >
          Start Shopping <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-16">
      <h1 className="text-3xl font-bold font-poppins text-premium-dark mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Items List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="hidden sm:grid grid-cols-12 gap-4 p-6 border-b border-gray-100 text-sm font-semibold text-gray-500 uppercase tracking-wider bg-gray-50/50">
              <div className="col-span-6">Product Details</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-1 text-center">Action</div>
            </div>

            {/* Items */}
            <div className="divide-y divide-gray-100">
              {cart.map((item) => (
                <CartItem 
                  key={item.id} 
                  item={item} 
                  onUpdateQuantity={updateQuantity} 
                  onRemove={handleRemove} 
                />
              ))}
            </div>

            {/* Footer Actions */}
            <div className="p-6 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center sm:hidden">
              <span className="font-bold text-gray-900">Total:</span>
              <span className="text-xl font-black text-electric-orange">{formatCurrency(subtotal)}</span>
            </div>
            <div className="p-4 sm:p-6 bg-white border-t border-gray-100 flex justify-between items-center">
              <Link to="/products" className="text-premium-dark font-medium hover:text-electric-orange flex items-center gap-1 transition-colors">
                <ArrowRight size={18} className="rotate-180" /> Continue Shopping
              </Link>
              <button 
                onClick={() => {
                   clearCart();
                   addToast('Cart cleared', 'info');
                }}
                className="text-gray-500 hover:text-red-500 text-sm font-medium transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <CartSummary 
            subtotal={subtotal}
            tax={tax}
            shipping={shipping}
            total={total}
            discount={discount}
            itemCount={cart.length}
            onApplyCoupon={(code) => {
              if (code.toUpperCase() === 'ESHOP10') {
                setDiscount(subtotal * 0.1);
                addToast('10% Discount applied!', 'success');
              } else {
                setDiscount(0);
                addToast('Invalid coupon code', 'error');
              }
            }}
          />
        </div>

      </div>
    </div>
  );
};

export default Cart;
