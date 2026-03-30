import React, { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';

const CartSummary = ({ subtotal, tax, shipping, total, discount, itemCount, onApplyCoupon }) => {
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onApplyCoupon(couponCode);
  };

  return (
    <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 sticky top-24">
      <h2 className="text-xl font-bold font-poppins text-premium-dark mb-6">Order Summary</h2>
      
      <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({itemCount} items)</span>
          <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
        </div>
        
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span className="font-medium">-{formatCurrency(discount)}</span>
          </div>
        )}

        <div className="flex justify-between text-gray-600">
          <span>Tax (8%)</span>
          <span className="font-medium text-gray-900">{formatCurrency(tax)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {shipping === 0 ? (
            <span className="font-medium text-green-600">Free</span>
          ) : (
            <span className="font-medium text-gray-900">{formatCurrency(shipping)}</span>
          )}
        </div>
      </div>

      <div className="flex justify-between items-end mb-8">
        <span className="text-gray-900 font-bold text-lg">Total</span>
        <span className="text-3xl font-black text-premium-dark">{formatCurrency(total)}</span>
      </div>

      {/* Coupon Code */}
      <div className="mb-6">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input 
            type="text" 
            placeholder="Promo code (try ESHOP10)" 
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange uppercase"
          />
          <button 
            type="submit"
            disabled={!couponCode.trim()}
            className="bg-premium-dark text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Apply
          </button>
        </form>
      </div>

      <button 
        onClick={() => navigate('/checkout')}
        className="w-full bg-electric-orange hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 mb-4"
      >
        Proceed to Checkout <ArrowRight size={20} />
      </button>
      
      <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium">
         <ShieldCheck size={16} className="text-green-500" /> Secure encrypted checkout
      </div>
    </div>
  );
};

export default CartSummary;
