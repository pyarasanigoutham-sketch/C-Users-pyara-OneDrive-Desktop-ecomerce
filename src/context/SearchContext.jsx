import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchContext = createContext();

export const useSearch = () => useContext(SearchContext);

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  // Load history from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('eshop_search_history');
      if (stored) setSearchHistory(JSON.parse(stored));
    } catch (e) {
      console.error("Could not load search history", e);
    }
  }, []);

  // Save history to local storage
  useEffect(() => {
    localStorage.setItem('eshop_search_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const performSearch = (query) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    
    // Add to history (keep recent 5 unique)
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item.toLowerCase() !== trimmed.toLowerCase());
      return [trimmed, ...filtered].slice(0, 5);
    });
    
    setIsSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const clearSearchHistory = () => setSearchHistory([]);

  return (
    <SearchContext.Provider value={{
      searchQuery,
      setSearchQuery,
      performSearch,
      searchHistory,
      clearSearchHistory,
      isSearchOpen,
      setIsSearchOpen
    }}>
      {children}
    </SearchContext.Provider>
  );
};
