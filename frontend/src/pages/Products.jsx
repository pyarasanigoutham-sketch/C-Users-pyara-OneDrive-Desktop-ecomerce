import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Filter } from 'lucide-react';
import FilterSidebar from '../components/filters/FilterSidebar';
import SortDropdown from '../components/filters/SortDropdown';
import Pagination from '../components/ui/Pagination';
import ProductCard from '../components/product/ProductCard';
import SkeletonLoader from '../components/ui/SkeletonLoader';
import { getProducts } from '../services/mockData';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters State
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState(1500);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Parse URL params for initial category
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [location]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filtering and Sorting Logic
  const filteredAndSortedProducts = useMemo(() => {
    let result = products;

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory);
    }

    // Filter by Price
    result = result.filter(p => p.price <= priceRange);

    // Filter by Rating
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        // Mock sorting by ID since we don't have dates
        result.sort((a, b) => b.id.localeCompare(a.id));
        break;
      default: // 'featured'
        // No explicit sort needed, use default order
        break;
    }

    return result;
  }, [products, selectedCategory, priceRange, minRating, sortBy]);

  // Pagination Logic
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const paginatedProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const categories = ['all', 'electronics', 'fashion', 'mobiles', 'appliances', 'books', 'beauty'];

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    // Update URL quietly
    if (cat === 'all') {
      navigate('/products', { replace: true });
    } else {
      navigate(`/products?category=${cat}`, { replace: true });
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 min-h-screen">
      
      {/* Mobile Filter Toggle */}
      <div className="md:hidden flex justify-between items-center mb-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <button 
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
          className="flex items-center gap-2 font-semibold text-premium-dark"
        >
          <Filter size={20} /> Filters
        </button>
        <span className="text-sm text-gray-500">{filteredAndSortedProducts.length} Results</span>
      </div>

      {/* Sidebar Filters */}
      <FilterSidebar 
        isMobileOpen={isMobileFilterOpen}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        priceRange={priceRange}
        onPriceChange={(val) => { setPriceRange(val); setCurrentPage(1); }}
        minRating={minRating}
        onRatingChange={(val) => { setMinRating(val === minRating ? 0 : val); setCurrentPage(1); }}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-[600px]">
        {/* Top bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 font-medium">
            Showing <span className="text-premium-dark font-bold">{filteredAndSortedProducts.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}</span> to <span className="text-premium-dark font-bold">{Math.min(currentPage * itemsPerPage, filteredAndSortedProducts.length)}</span> of <span className="text-premium-dark font-bold">{filteredAndSortedProducts.length}</span> Results
          </p>
          
          <div className="flex items-center gap-3">
            <SortDropdown 
              sortBy={sortBy} 
              onSortChange={(val) => { setSortBy(val); setCurrentPage(1); }} 
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 flex-1">
          {loading ? (
             <SkeletonLoader count={6} type="card" />
          ) : paginatedProducts.length > 0 ? (
            paginatedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center p-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
               <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Filter size={32} className="text-gray-400" />
               </div>
               <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
               <p className="text-gray-500 text-center max-w-md">We couldn't find any products matching your current filters. Try adjusting your category, price range, or rating requirements.</p>
               <button 
                 onClick={() => {
                   setSelectedCategory('all');
                   setPriceRange(2000);
                   setMinRating(0);
                 }}
                 className="mt-6 font-semibold text-electric-orange hover:text-orange-600 border border-electric-orange px-6 py-2 rounded-lg hover:bg-orange-50 transition-colors"
               >
                 Clear All Filters
               </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </main>
    </div>
  );
};

export default Products;
