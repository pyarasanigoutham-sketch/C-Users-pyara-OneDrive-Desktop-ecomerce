import React from 'react';
import { CreditCard, Truck } from 'lucide-react';

const PaymentMethodSelector = ({ 
  shippingMethod, 
  onShippingChange, 
  paymentMethod, 
  onPaymentChange, 
  formData, 
  onFormChange,
  subtotal 
}) => {
  return (
    <>
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-premium-dark mb-6 flex items-center gap-2 border-b pb-4">
          <span className="bg-premium-dark text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
          Shipping Method
        </h2>
        <div className="flex flex-col gap-4">
            <label className={`relative flex items-start gap-4 p-4 border rounded-2xl cursor-pointer transition-all ${shippingMethod === 'standard' ? 'border-electric-orange bg-orange-50 ring-1 ring-electric-orange' : 'border-gray-200 hover:border-gray-300'}`}>
              <input type="radio" name="shippingMethod" value="standard" checked={shippingMethod === 'standard'} onChange={() => onShippingChange('standard')} className="mt-1 accent-electric-orange" />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-gray-900 flex items-center gap-2"><Truck size={18} /> Standard Shipping</span>
                  <span className="font-bold">{subtotal > 50 ? 'Free' : '$5.99'}</span>
                </div>
                <p className="text-sm text-gray-500">Delivery in 3-5 business days.</p>
              </div>
            </label>
            <label className={`relative flex items-start gap-4 p-4 border rounded-2xl cursor-pointer transition-all ${shippingMethod === 'express' ? 'border-electric-orange bg-orange-50 ring-1 ring-electric-orange' : 'border-gray-200 hover:border-gray-300'}`}>
              <input type="radio" name="shippingMethod" value="express" checked={shippingMethod === 'express'} onChange={() => onShippingChange('express')} className="mt-1 accent-electric-orange" />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-gray-900 flex items-center gap-2"><Truck size={18} className="text-electric-orange" /> Express Shipping</span>
                  <span className="font-bold">$15.00</span>
                </div>
                <p className="text-sm text-gray-500">Delivery in 1-2 business days.</p>
              </div>
            </label>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-premium-dark mb-6 flex items-center gap-2 border-b pb-4">
          <span className="bg-premium-dark text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
          Payment Information
        </h2>
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-4">
              <label className={`flex items-center gap-2 cursor-pointer p-3 rounded-xl border ${paymentMethod === 'credit_card' ? 'border-electric-orange bg-orange-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <input type="radio" value="credit_card" checked={paymentMethod === 'credit_card'} onChange={() => onPaymentChange('credit_card')} className="accent-electric-orange" />
                <CreditCard size={20} className={paymentMethod === 'credit_card' ? 'text-electric-orange' : 'text-gray-500'} />
                <span className="font-medium text-gray-900">Credit Card</span>
              </label>
              <label className={`flex items-center gap-2 cursor-pointer p-3 rounded-xl border ${paymentMethod === 'paypal' ? 'border-electric-orange bg-orange-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <input type="radio" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => onPaymentChange('paypal')} className="accent-electric-orange" />
                <span className="font-medium text-gray-900">PayPal</span>
              </label>
            </div>

            {paymentMethod === 'credit_card' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1 md:col-span-2">
                  <label className="text-sm font-semibold text-gray-700">Card Number <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <CreditCard size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={onFormChange} className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Expiration Date <span className="text-red-500">*</span></label>
                  <input type="text" name="expDate" placeholder="MM/YY" value={formData.expDate} onChange={onFormChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">CVV <span className="text-red-500">*</span></label>
                  <input type="text" name="cvv" placeholder="123" value={formData.cvv} onChange={onFormChange} className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-electric-orange" />
                </div>
              </div>
            )}

            {paymentMethod === 'paypal' && (
              <div className="bg-blue-50 text-blue-800 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                <p className="mb-4">You will be redirected to PayPal to complete your purchase securely.</p>
              </div>
            )}
        </div>
      </div>
    </>
  );
};

export default PaymentMethodSelector;
