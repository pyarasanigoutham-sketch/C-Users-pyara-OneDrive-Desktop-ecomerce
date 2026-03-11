import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import { SearchProvider } from './context/SearchContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Toast from './components/ui/Toast';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Contact = lazy(() => import('./pages/Contact'));
const Deals = lazy(() => import('./pages/Deals'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Orders = lazy(() => import('./pages/Orders'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const OTPVerification = lazy(() => import('./pages/OTPVerification'));
const SearchResults = lazy(() => import('./pages/SearchResults'));
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'));

const PageLoader = () => (
  <div className="flex-1 flex items-center justify-center min-h-[60vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-electric-orange"></div>
  </div>
);

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <ToastProvider>
          <AuthProvider>
            <SearchProvider>
              <WishlistProvider>
                <CartProvider>
                  <div className="min-h-screen bg-white flex flex-col">
                <Header />
                <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8">
                  <Suspense fallback={<PageLoader />}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/products" element={<Products />} />
                      <Route path="/product/:id" element={<ProductDetails />} />
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/register" element={<Register />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/deals" element={<Deals />} />
                      <Route path="/wishlist" element={<Wishlist />} />
                      <Route path="/forgot-password" element={<ForgotPassword />} />
                      <Route path="/verify-otp" element={<OTPVerification />} />
                      <Route path="/search" element={<SearchResults />} />

                      {/* Protected Routes */}
                      <Route path="/checkout" element={
                         <ProtectedRoute>
                           <Checkout />
                         </ProtectedRoute>
                      } />
                      <Route path="/dashboard" element={
                         <ProtectedRoute>
                           <Dashboard />
                         </ProtectedRoute>
                      } />
                      <Route path="/orders" element={
                         <ProtectedRoute>
                           <Orders />
                         </ProtectedRoute>
                      } />
                      <Route path="/order-success" element={
                         <ProtectedRoute>
                           <OrderSuccess />
                         </ProtectedRoute>
                      } />

                      {/* Fallback */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </main>
                <Footer />
                <Toast />
              </div>
                </CartProvider>
              </WishlistProvider>
            </SearchProvider>
          </AuthProvider>
        </ToastProvider>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
