import React from 'react';
import { formatCurrency } from '../../utils/formatCurrency';
import { ShieldCheck, CheckCircle } from 'lucide-react';

const OrderSummary = ({ cart, subtotal, tax, shippingCost, total, onPlaceOrder }) => {
  return (
    <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 sticky top-24">
      <h2 className="text-xl font-bold font-poppins text-premium-dark mb-6">Order Summary</h2>
      
      {/* Cart Items Preview */}
      <div className="space-y-4 mb-6 pb-6 border-b border-gray-200 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        {cart.map(item => {
          const itemPrice = item.discount > 0 ? item.price - (item.price * (item.discount / 100)) : item.price;
          return (
            <div key={item.id} className="flex gap-4">
              <div className="w-16 h-16 bg-white rounded-lg border border-gray-100 p-1 shrink-0 mix-blend-multiply">
                <img src={item.images[0]} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1 text-sm">
                <p className="font-semibold text-gray-900 line-clamp-2 leading-tight">{item.title}</p>
                <p className="text-gray-500 mt-1">Qty: {item.quantity}</p>
              </div>
              <div className="text-right font-bold text-gray-900">
                {formatCurrency(itemPrice * item.quantity)}
              </div>
            </div>
          )
        })}
      </div>

      {/* Totals */}
      <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Tax (8%)</span>
          <span className="font-medium text-gray-900">{formatCurrency(tax)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {shippingCost === 0 ? (
            <span className="font-medium text-green-600">Free</span>
          ) : (
            <span className="font-medium text-gray-900">{formatCurrency(shippingCost)}</span>
          )}
        </div>
      </div>

      <div className="flex justify-between items-end mb-8">
        <span className="text-gray-900 font-bold text-lg">Total</span>
        <span className="text-3xl font-black text-electric-orange">{formatCurrency(total)}</span>
      </div>

      <button 
        onClick={onPlaceOrder}
        className="w-full bg-premium-dark hover:bg-black text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 mb-4 group"
      >
        <CheckCircle size={20} className="group-hover:scale-110 transition-transform text-electric-orange" /> Place Order
      </button>
      <div className="flex justify-center items-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={16} className="text-green-500" /> Secure SSL Checkout
      </div>
    </div>
  );
};

export default OrderSummary;
