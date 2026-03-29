import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, loginWithGoogle } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      addToast('Passwords do not match', 'error');
      return;
    }

    if (formData.password.length < 6) {
      addToast('Password must be at least 6 characters', 'error');
      return;
    }

    setIsLoading(true);
    try {
      await register(
        formData.name, 
        formData.email, 
        formData.password 
      );
      addToast('Account created successfully! Welcome to E-SHOP.', 'success');
      navigate('/');
    } catch (error) {
      console.error('Registration error:', error);
      addToast(error.message || 'Failed to create account.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    try {
      await loginWithGoogle();
      addToast('Welcome to E-SHOP!', 'success');
      navigate('/');
    } catch (error) {
      console.error('Social login error:', error);
      addToast(error.message || 'Failed to sign in', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white max-w-md w-full rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col">
        
        {/* Header */}
        <div className="bg-linear-to-br from-electric-orange to-orange-500 p-8 text-center relative overflow-hidden">
          <div className="relative z-10 flex flex-col justify-center items-center">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg rotate-3">
               <span className="text-3xl font-black font-poppins text-premium-dark">E</span>
             </div>
            <h1 className="text-2xl font-black font-poppins text-white mb-1 tracking-tight">Create Account</h1>
            <p className="text-orange-100 font-medium">Join thousands of smart shoppers</p>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl"></div>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700 ml-1">Full Name</label>
              <div className="relative">
                <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange transition-colors bg-gray-50/50" 
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange transition-colors bg-gray-50/50" 
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
               <label className="text-sm font-semibold text-gray-700 ml-1">Password</label>
              <div className="relative">
                <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange transition-colors bg-gray-50/50" 
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
               <label className="text-sm font-semibold text-gray-700 ml-1">Confirm Password</label>
              <div className="relative">
                <ShieldCheck size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="password" 
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange transition-colors bg-gray-50/50" 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-premium-dark hover:bg-black text-white font-bold py-4 rounded-xl mt-6 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-black/10"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Sign Up <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>

            <p className="text-xs text-center text-gray-500 mt-2 px-6">
              By signing up, you agree to our <a href="#" className="underline hover:text-electric-orange">Terms of Service</a> and <a href="#" className="underline hover:text-electric-orange">Privacy Policy</a>.
            </p>

          </form>

          <p className="text-center font-medium text-gray-600 mt-8">
            Already have an account?{' '}
            <Link to="/login" className="text-electric-orange hover:text-orange-600 font-bold transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
