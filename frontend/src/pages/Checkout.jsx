import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ShippingForm from '../components/checkout/ShippingForm';
import PaymentMethodSelector from '../components/checkout/PaymentMethodSelector';
import OrderSummary from '../components/checkout/OrderSummary';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  });

  const subtotal = getCartTotal();
  const tax = subtotal * 0.08;
  const shippingCost = shippingMethod === 'express' ? 15.00 : (subtotal > 50 ? 0 : 5.99);
  const total = subtotal + tax + shippingCost;

  useEffect(() => {
    // Redirect if cart is empty
    if (cart.length === 0) {
      addToast('Your cart is empty. Please add items to proceed.', 'error');
      navigate('/cart');
    }
    // Prefill user data if authenticated
    if (isAuthenticated && user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.name?.split(' ')[0] || '',
        lastName: user.name?.split(' ')[1] || ''
      }));
    }
  }, [cart, isAuthenticated, user, navigate, addToast]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // In a real app, this would submit the order to a backend.
    
    // Validate simple required fields mock
    if (!formData.firstName || !formData.address || !formData.city || !formData.zip) {
       addToast('Please fill out all required shipping fields.', 'error');
       return;
    }

    if (paymentMethod === 'credit_card' && (!formData.cardNumber || !formData.expDate || !formData.cvv)) {
       addToast('Please complete credit card information.', 'error');
       return;
    }

    // Success Simulation
    clearCart();
    addToast('Order placed successfully! Check your email for confirmation.', 'success');
    navigate('/orders'); // Redirect to orders page
  };

  if (cart.length === 0) return null; // handled by useEffect redirect

  return (
    <div className="pb-16 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold font-poppins text-premium-dark mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Forms */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          {/* Section 1: Shipping Address */}
          <ShippingForm formData={formData} onChange={handleInputChange} />

          {/* Section 2 & 3: Shipping & Payment Method */}
          <PaymentMethodSelector 
            shippingMethod={shippingMethod}
            onShippingChange={setShippingMethod}
            paymentMethod={paymentMethod}
            onPaymentChange={setPaymentMethod}
            formData={formData}
            onFormChange={handleInputChange}
            subtotal={subtotal}
          />

        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary 
            cart={cart}
            subtotal={subtotal}
            tax={tax}
            shippingCost={shippingCost}
            total={total}
            onPlaceOrder={handlePlaceOrder}
          />
        </div>

      </div>
    </div>
  );
};

export default Checkout;
