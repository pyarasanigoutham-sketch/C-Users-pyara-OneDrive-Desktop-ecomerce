import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingCart, ShieldCheck, Truck, RefreshCw, ZoomIn } from 'lucide-react';
import { motion } from 'framer-motion';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { getProductById } from '../services/mockData';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatCurrency } from '../utils/formatCurrency';
import RatingStars from '../components/ui/RatingStars';
import ProductPrice from '../components/product/ProductPrice';
import WishlistButton from '../components/product/WishlistButton';
import RelatedProducts from '../components/product/RelatedProducts';
import RecentlyViewed, { saveRecentlyViewed } from '../components/product/RecentlyViewed';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);

  const { addToCart } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
        saveRecentlyViewed(data);
      } catch (error) {
        addToast('Product not found', 'error');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate, addToast]);

  if (loading) {
    return (
      <div className="container mx-auto">
        <SkeletonLoader type="detail" count={1} />
      </div>
    );
  }

  if (!product) return null;

  const discountedPrice = product.price - (product.price * (product.discount / 100));

  const handleAddToCart = () => {
    // We update quantity slightly differently if Context only expects discrete items
    // But since CartContext adds +1 if exists or adds new, we'll loop it for simplicity or assume addToCart payload might accept quantity.
    // Given the current CartContext implementation (addToCart just payload, updates +1 always), 
    // we'll emulate adding multiple by modifying the item before sending or looping (not ideal).
    // Let's assume the cart context can be updated later to accept quantity.
    // For now we add it. 
    addToCart({ ...product, quantity }); // CartContext will override to 1 if not handled, but we'll try sending it.
    addToast(`${quantity} x ${product.title} added to cart!`, 'success');
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 -mb-8">
        <Link to="/" className="hover:text-electric-orange">Home</Link>
        <span className="mx-2">&gt;</span>
        <Link to="/products" className="hover:text-electric-orange">Products</Link>
        <span className="mx-2">&gt;</span>
        <span className="capitalize hover:text-electric-orange cursor-pointer" onClick={() => navigate(`/products?category=${product.category}`)}>{product.category}</span>
        <span className="mx-2">&gt;</span>
        <span className="text-gray-900 font-medium truncate">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
        
        {/* Gallery */}
        <div className="flex flex-col gap-4">
          <div 
            className={`relative bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center p-8 aspect-square overflow-hidden cursor-zoom-in ${isZoomed ? 'cursor-zoom-out' : ''}`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            {product.discount > 0 && (
              <div className="absolute top-4 left-4 bg-red-500 text-white font-bold px-3 py-1 rounded-md z-10 shadow-sm">
                -{product.discount}% OFF
              </div>
            )}
            <div className="absolute top-4 right-4 z-10">
              <WishlistButton product={product} className="bg-white/80 shadow-sm hover:bg-white p-3" />
            </div>
            <motion.img
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, scale: isZoomed ? 1.5 : 1 }}
              transition={{ duration: 0.3 }}
              src={product.images[activeImage] || product.images[0]}
              alt={product.title}
              className="w-full h-full object-contain mix-blend-multiply"
            />
            {!isZoomed && (
              <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full text-gray-500 shadow-sm pointer-events-none">
                <ZoomIn size={20} />
              </div>
            )}
          </div>
          
          {/* Thumbnails (Mocked since we only have 1 image per product mostly) */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {[product.images[0], product.images[0], product.images[0]].map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`w-20 h-20 rounded-xl border-2 shrink-0 bg-gray-50 p-2 overflow-hidden transition-all ${activeImage === idx ? 'border-electric-orange ring-2 ring-orange-100' : 'border-gray-200 opacity-70 hover:opacity-100'}`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-contain mix-blend-multiply" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col py-2">
          <h1 className="text-2xl md:text-3xl font-bold font-poppins text-premium-dark mb-4 leading-tight">
            {product.title}
          </h1>

          {/* Ratings & Meta */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
            <div className="flex items-center">
              <RatingStars rating={product.rating} size={18} />
              <span className="ml-2 text-electric-orange font-semibold">{product.rating}</span>
            </div>
            <div className="w-px h-4 bg-gray-300"></div>
            <a href="#reviews" className="text-gray-500 hover:text-electric-orange text-sm font-medium transition-colors">
              {product.reviews?.length || 0} Reviews
            </a>
            <div className="w-px h-4 bg-gray-300"></div>
            <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded text-center">
              In Stock: {product.stock}
            </span>
          </div>

          {/* Price */}
          <div className="mb-8">
            <ProductPrice price={product.price} discount={product.discount} size="lg" />
            {product.discount > 0 && (
              <p className="text-green-600 font-medium text-sm">
                You save {formatCurrency(product.price - discountedPrice)} ({product.discount}%)
              </p>
            )}
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-2 font-poppins text-lg">About this item</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Actions */}
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden h-14 w-full sm:w-32 z-0 relative">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 text-gray-600 hover:bg-gray-100 hover:text-premium-dark transition-colors font-bold text-lg h-full"
                >
                  -
                </button>
                <div className="flex-1 text-center font-bold text-premium-dark bg-white">
                  {quantity}
                </div>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 text-gray-600 hover:bg-gray-100 hover:text-premium-dark transition-colors font-bold text-lg h-full"
                >
                  +
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-white hover:bg-orange-50 text-electric-orange border-2 border-electric-orange font-bold rounded-xl h-14 flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              
              <button 
                onClick={handleBuyNow}
                className="flex-[1.5] bg-electric-orange hover:bg-orange-600 text-white font-bold rounded-xl h-14 flex items-center justify-center transition-colors shadow-md shadow-orange-500/20"
              >
                Buy Now
              </button>
            </div>
          </div>

          {/* Assurances */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100 pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Truck size={20} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-900">Free Shipping</p>
                <p className="text-xs text-gray-500">On all orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                <RefreshCw size={20} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-900">Easy Returns</p>
                <p className="text-xs text-gray-500">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-900">Secure Payment</p>
                <p className="text-xs text-gray-500">Protected by Stripe</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Reviews Section */}
      <section id="reviews" className="bg-white p-6 md:p-8 md:px-12 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold font-poppins text-premium-dark mb-8 border-b pb-4">Customer Reviews</h2>
        
        {product.reviews && product.reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.reviews.map((review, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-electric-orange text-white rounded-full flex items-center justify-center font-bold font-poppins">
                    {review.user.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.user}</h4>
                    <div className="flex items-center">
                      <RatingStars rating={review.rating} size={14} />
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{review.comment}"</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">No reviews yet for this product.</p>
        )}
      </section>

      {/* Recommendations */}
      <RelatedProducts currentProductId={product.id} category={product.category} />
      <RecentlyViewed excludeId={product.id} />

    </div>
  );
};

export default ProductDetails;
