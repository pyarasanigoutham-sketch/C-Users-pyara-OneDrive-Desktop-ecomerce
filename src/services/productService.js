// import api from './api';
import { getProducts as mockGetProducts, getProductById as mockGetProductById } from './mockData';

// Production-ready service class outline. 
// Currently utilizing the mock data to keep the frontend operational 
// until the real backend endpoints are ready.

export const productService = {
  
  /**
   * Fetch all products with optional query parameters
   */
  async getAllProducts(params = {}) {
    // REAL API: return api.get('/products', { params });
    return mockGetProducts();
  },

  /**
   * Fetch a single product by ID
   */
  async getProduct(id) {
    // REAL API: return api.get(`/products/${id}`);
    return mockGetProductById(id);
  },

  /**
   * Fetch recommended products based on history/cart
   */
  async getRecommendations(limit = 4) {
    // REAL API: return api.get('/products/recommendations', { params: { limit } });
    const all = await mockGetProducts();
    return all.sort(() => 0.5 - Math.random()).slice(0, limit);
  },

  /**
   * Fetch categories list
   */
  async getCategories() {
    // REAL API: return api.get('/categories');
    const all = await mockGetProducts();
    const categoriesSet = new Set(all.map(p => p.category));
    return Array.from(categoriesSet);
  }
};
