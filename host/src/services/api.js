import axios from 'axios';

const API_BASE_URL = 'https://api.xn--vi-sant-hya.com/api';

const api = axios.create({
  baseURL: API_BASE_URL, // Hardcoded for testing
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true // Changed to true for proper cookie handling in production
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

// Add this debug function
const debugApiCall = async (url, method, data = null) => {
  console.log(`Attempting ${method} request to: ${url}`);
  try {
    const response = method === 'GET' 
      ? await axios.get(url) 
      : await axios.post(url, data);
    console.log('Success response:', response);
    return response;
  } catch (error) {
    console.error('Error details:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      headers: error.response?.headers,
    });
    throw error;
  }
};

// Auth service functions
export const authService = {
  register: async (username, password) => {
    try {
      const response = await api.post('/register', { username, password });
      return response.data;
    } catch (error) {
      console.error('Laravel register failed, trying fallback:', error);
      // If Laravel register fails, try fallback
      return authService.fallbackRegister(username, password);
    }
  },
  
  login: async (username, password) => {
    try {
      // Try regular login first
      const response = await api.post('/login', { username, password });
      return response.data;
    } catch (error) {
      console.error('Laravel login failed, trying fallback:', error);
      // If Laravel login fails, try fallback
      return authService.fallbackLogin(username, password);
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
      const response = await axios.post('https://api.vi-santé.com/simple-auth.php/login', {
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
      const response = await axios.post('https://api.vi-santé.com/simple-auth.php/register', {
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
