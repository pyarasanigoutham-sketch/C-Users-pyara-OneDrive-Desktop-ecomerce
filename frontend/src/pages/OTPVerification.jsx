import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const OTPVerification = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { verifyOTP } = useAuth();
  const { addToast } = useToast();

  const email = location.state?.email;

  // Focus management
  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join('');
    if (otpValue.length < 6) {
      addToast('Please enter the complete 6-digit OTP', 'error');
      return;
    }
    
    setLoading(true);
    try {
      await verifyOTP(email, otpValue);
      addToast('OTP Verified! You can now reset your password.', 'success');
      // In a full app, this might navigate to /reset-password
      // We'll just simulate logging them in for now
      navigate('/login');
    } catch (error) {
      addToast(error.message || 'Verification failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    return <Navigate to="/forgot-password" />;
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center -mt-10">
      <div className="w-full max-w-md bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
        
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold font-poppins text-premium-dark mb-2">Verify OTP</h1>
          <p className="text-gray-500 text-sm">We've sent a 6-digit verification code to <span className="font-semibold text-gray-800">{email}</span></p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-8">
          <div className="flex justify-between gap-2">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={data}
                onChange={e => handleChange(e.target, index)}
                onKeyDown={e => handleKeyDown(e, index)}
                className="w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-electric-orange transition-all"
              />
            ))}
          </div>

          <button 
            type="submit" 
            disabled={loading || otp.join('').length < 6}
            className="w-full bg-electric-orange text-white font-bold py-3.5 rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          <span className="text-gray-500">Didn't receive the code? </span>
          <button className="font-semibold text-electric-orange hover:text-orange-600 cursor-pointer">
            Resend it
          </button>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
