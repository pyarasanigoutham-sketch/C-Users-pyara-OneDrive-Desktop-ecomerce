import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getProducts } from '../services/mockData';
import ProductCard from '../components/product/ProductCard';
import SkeletonLoader from '../components/ui/SkeletonLoader';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const allProducts = await getProducts();
        
        if (!query.trim()) {
           setResults([]);
        } else {
           const lowerQuery = query.toLowerCase();
           const filtered = allProducts.filter(p => 
             p.title.toLowerCase().includes(lowerQuery) || 
             p.description.toLowerCase().includes(lowerQuery) ||
             p.category.toLowerCase().includes(lowerQuery)
           );
           setResults(filtered);
        }
      } catch (error) {
        console.error("Search failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[70vh]">
      
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black font-poppins text-premium-dark mb-2">Search Results</h1>
          <p className="text-gray-600">
            {query ? (
              <>Showing results for <span className="font-bold text-electric-orange">"{query}"</span></>
            ) : (
              "Enter a search term above to find products."
            )}
          </p>
        </div>
        <div className="text-gray-500 font-medium bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
          {loading ? 'Searching...' : `${results.length} Products Found`}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <SkeletonLoader count={4} type="card" />
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:grid-cols-3 gap-6">
          {results.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-3xl border border-dashed border-gray-200 text-center px-4">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
            <Search size={48} />
          </div>
          <h2 className="text-2xl font-bold text-premium-dark mb-3">No matching results found</h2>
          <p className="text-gray-500 max-w-md mx-auto mb-8">
            We couldn't find any products matching "{query}". Try checking your spelling or using more general terms.
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className="text-sm font-semibold text-gray-400 mr-2 self-center">Popular searches:</span>
            {['Laptops', 'Headphones', 'Cameras', 'Smartphones'].map(term => (
              <a key={term} href={`/search?q=${term}`} className="px-4 py-1.5 bg-gray-50 hover:bg-orange-50 text-gray-600 hover:text-electric-orange rounded-full text-sm font-medium transition-colors border border-gray-100">
                {term}
              </a>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default SearchResults;
