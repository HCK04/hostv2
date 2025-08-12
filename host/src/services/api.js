import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: false // Keep this false for now to simplify testing
});

// Add a request interceptor to include auth token
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Add a response interceptor to handle connection errors
api.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error);
    
    if (!error.response) {
      return Promise.reject({ 
        response: { 
          data: { message: 'Network error - Unable to connect to the server. Make sure Laravel is running.' } 
        } 
      });
    }
    
    return Promise.reject(error);
  }
);

// Auth service functions
export const authService = {
  register: async (username, password) => {
    try {
      const response = await api.post('/register', { username, password });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  login: async (username, password) => {
    try {
      // Try regular login first
      const response = await api.post('/login', { username, password });
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 401) {
        // If unauthorized, try simple login as fallback
        const fallbackResponse = await api.post('/simple-login', { username, password });
        return fallbackResponse.data;
      }
      throw error;
    }
  },
  
  simpleLogin: async (username, password) => {
    try {
      const response = await api.post('/simple-login', { username, password });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  logout: async () => {
    try {
      const response = await api.post('/logout');
      return response.data;
    } catch (error) {
      // If token is invalid or expired, just clear local storage
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      localStorage.removeItem('authenticated');
      return { message: 'Logged out locally' };
    }
  },
  
  getCurrentUser: async () => {
    try {
      const response = await api.get('/user');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  fallbackLogin: async (username, password) => {
    try {
      const response = await axios.post('http://localhost/Hosting%20test/simple-auth.php/login', { 
        username, 
        password 
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  fallbackRegister: async (username, password) => {
    try {
      const response = await axios.post('http://localhost/Hosting%20test/simple-auth.php/register', { 
        username, 
        password 
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default api;