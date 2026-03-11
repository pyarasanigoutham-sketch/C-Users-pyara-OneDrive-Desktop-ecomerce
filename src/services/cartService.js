// import api from './api';

export const cartService = {
  
  /**
   * Sync local cart with backend (useful for logged in users)
   */
  async syncCart(cartItems) {
    // REAL API: return api.post('/cart/sync', { items: cartItems });
    return new Promise(resolve => setTimeout(() => resolve({ success: true }), 500));
  },

  /**
   * Validate a coupon code
   */
  async validateCoupon(code) {
    // REAL API: return api.post('/cart/coupon/validate', { code });
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (code.toUpperCase() === 'ESHOP10') {
          resolve({ valid: true, discountPercentage: 10 });
        } else {
          reject(new Error('Invalid coupon code'));
        }
      }, 600);
    });
  }
};
