import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatCurrency';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orderData, setOrderData] = useState(null);

  useEffect(() => {
    // In a real app, you would fetch the order details by ID from the URL or state
    // For now, we simulate order data. If no state, we might just show a generic success message
    // or redirect to home if accessed directly without an order.
    
    // Simulating an order object for display
    const mockOrder = {
      id: `ORD-${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      total: 125.99,
      email: user?.email || 'customer@example.com'
    };
    
    setOrderData(mockOrder);
  }, [user]);

  if (!orderData) return null;

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4">
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 max-w-2xl w-full text-center">
        
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-black font-poppins text-premium-dark mb-4">Payment Successful!</h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
          Thank you for your purchase. We've received your order and are getting it ready to ship.
        </p>

        {/* Order Info Card */}
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left border border-gray-100 grid grid-cols-2 gap-y-4 md:grid-cols-4">
          <div>
            <p className="text-sm text-gray-500 mb-1">Order Number</p>
            <p className="font-bold text-gray-900">{orderData.id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Date</p>
            <p className="font-bold text-gray-900">{orderData.date}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Total</p>
            <p className="font-bold text-gray-900">{formatCurrency(orderData.total)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1">Payment Method</p>
            <p className="font-bold text-gray-900">Credit Card</p>
          </div>
        </div>

        <p className="text-gray-600 mb-8 text-sm">
          A confirmation email has been sent to <span className="font-bold text-gray-800">{orderData.email}</span>.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => navigate('/orders')}
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white border-2 border-premium-dark text-premium-dark font-bold rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Package size={18} /> View Order Details
          </button>
          
          <button 
            onClick={() => navigate('/products')}
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-electric-orange text-white font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/20"
          >
            <ShoppingBag size={18} /> Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;
