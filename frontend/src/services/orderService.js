// import api from './api';

export const orderService = {
  
  /**
   * Process a checkout attempt
   */
  async checkout(orderData) {
    // REAL API: return api.post('/orders/checkout', orderData);
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          success: true,
          orderId: `ORD-${Math.floor(Math.random() * 1000000)}`,
          status: 'processing'
        });
      }, 1500);
    });
  },

  /**
   * Fetch order history for the current user
   */
  async getOrderHistory() {
    // REAL API: return api.get('/orders/history');
    return new Promise(resolve => {
      setTimeout(() => {
        resolve([
          { id: 'ORD-789312', date: 'Oct 24, 2026', total: 1299.99, status: 'Delivered', items: 2 },
          { id: 'ORD-789311', date: 'Sep 12, 2026', total: 45.00, status: 'Processing', items: 1 },
        ]);
      }, 600);
    });
  }
};
