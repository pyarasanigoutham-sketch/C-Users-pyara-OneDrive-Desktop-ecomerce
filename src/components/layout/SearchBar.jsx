import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useSearch } from '../../context/SearchContext';
import { useNavigate } from 'react-router-dom';
import { productService } from '../../services/productService';
import useDebounce from '../../hooks/useDebounce';

const SearchBar = () => {
  const { searchQuery, setSearchQuery, performSearch } = useSearch();
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!debouncedSearch) {
        setSuggestions([]);
        return;
      }
      setLoading(true);
      try {
        const products = await productService.getAllProducts();
        const matches = products.filter(p => 
          p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          p.category.toLowerCase().includes(debouncedSearch.toLowerCase())
        ).slice(0, 5); // Limit to 5 suggestions
        setSuggestions(matches);
      } catch (e) {
        console.error("Failed to fetch search suggestions", e);
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, [debouncedSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    performSearch(searchQuery);
    setIsFocused(false);
  };

  const handleSuggestionClick = (product) => {
    setSearchQuery('');
    setIsFocused(false);
    navigate(`/product/${product.id}`);
  };

  return (
    <div ref={searchRef} className="flex-1 max-w-xl hidden md:flex mx-8 relative">
      <form onSubmit={handleSubmit} className="relative w-full group">
        <input 
          type="text" 
          placeholder="Search products, brands and categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          className="w-full bg-gray-100/50 border border-gray-200 text-gray-900 rounded-full pl-5 pr-12 py-2.5 focus:outline-none focus:border-electric-orange focus:ring-1 focus:ring-electric-orange focus:bg-white transition-all peer placeholder-gray-500"
        />
        {searchQuery ? (
          <button 
            type="button"
            onClick={() => setSearchQuery('')}
            className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X size={16} />
          </button>
        ) : null}
        <button 
          type="submit" 
          className="absolute right-0 top-0 h-full px-5 text-gray-400 peer-focus:text-electric-orange hover:text-electric-orange transition-colors flex items-center justify-center rounded-r-full"
        >
          <Search size={20} />
        </button>
      </form>

      {/* Live Suggestions Dropdown */}
      {isFocused && searchQuery && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50 py-2">
          {loading ? (
             <div className="px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-electric-orange border-t-transparent rounded-full animate-spin"></div>
                Searching...
             </div>
          ) : suggestions.length > 0 ? (
            <ul>
              {suggestions.map(suggestion => (
                <li key={suggestion.id}>
                  <button 
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="w-full text-left px-4 py-3 hover:bg-orange-50/50 flex items-center gap-3 transition-colors"
                  >
                    <img src={suggestion.images[0]} alt={suggestion.title} className="w-10 h-10 object-contain mix-blend-multiply bg-gray-50 rounded" />
                    <div>
                      <p className="text-sm font-medium text-gray-900 truncate">{suggestion.title}</p>
                      <p className="text-xs text-electric-orange font-bold uppercase">{suggestion.category}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-gray-500">
              No products found matching "{searchQuery}"
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
