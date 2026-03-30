// import api from './api';

export const authService = {
  async login(credentials) {
    // REAL API: return api.post('/auth/login', credentials);
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          user: { id: 'u1', name: 'John Doe', email: credentials.email },
          token: 'mock_jwt_token_123'
        });
      }, 800);
    });
  },

  async register(userData) {
    // REAL API: return api.post('/auth/register', userData);
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          user: { id: 'u2', name: userData.name, email: userData.email },
          token: 'mock_jwt_token_456'
        });
      }, 800);
    });
  },
  
  async resetPassword(email) {
    // REAL API: return api.post('/auth/reset-password', { email });
    return new Promise(resolve => setTimeout(resolve, 800));
  },

  async verifyOtp(email, code) {
    // REAL API: return api.post('/auth/verify-otp', { email, code });
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (code === '123456') resolve({ success: true });
        else reject(new Error('Invalid OTP'));
      }, 800);
    });
  }
};
