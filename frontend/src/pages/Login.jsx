import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, loginWithGoogle } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      addToast('Please fill in all fields', 'error');
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      addToast('Welcome back to E-SHOP!', 'success');
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Login error:', error);
      addToast(error.message || 'Invalid email or password', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    setIsLoading(true);
    try {
      await loginWithGoogle();
      addToast('Welcome to E-SHOP!', 'success');
      navigate(from, { replace: true });
    } catch (error) {
      console.error('Social login error:', error);
      addToast(error.message || 'Failed to sign in', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white max-w-md w-full rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="bg-premium-dark p-8 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-black font-poppins text-white mb-2 tracking-tight">
              E-<span className="text-electric-orange">SHOP</span>
            </h1>
            <p className="text-gray-300 font-medium tracking-wide">Welcome Back</p>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-electric-orange/20 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"></div>
        </div>

        {/* Form */}
        <div className="p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange transition-colors bg-gray-50/50" 
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center ml-1">
                 <label className="text-sm font-semibold text-gray-700">Password</label>
                 <a href="#" className="text-xs font-semibold text-electric-orange hover:text-orange-600 transition-colors">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange transition-colors bg-gray-50/50" 
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-premium-dark hover:bg-black text-white font-bold py-4 rounded-xl mt-4 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed shadow-md"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
            

          </form>

          <p className="text-center font-medium text-gray-600 mt-8">
            Don't have an account?{' '}
            <Link to="/register" className="text-electric-orange hover:text-orange-600 font-bold transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
