import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on init
  useEffect(() => {
    const savedUser = localStorage.getItem('ecom_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const mockUser = {
      uid: 'mock-123',
      email: email,
      name: email.split('@')[0],
      photoURL: null
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('ecom_user', JSON.stringify(mockUser));
    return { user: mockUser };
  };

  const register = async (name, email, password) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = {
      uid: 'mock-' + Date.now(),
      email: email,
      name: name,
      photoURL: null
    };
    
    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem('ecom_user', JSON.stringify(mockUser));
    return { user: mockUser };
  };

  const logout = async () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('ecom_user');
  };

  const loginWithGoogle = async () => {
    return login('google-user@example.com', 'dummy');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      loading,
      login,
      register,
      logout,
      loginWithGoogle
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
