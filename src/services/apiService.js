import axios from 'axios';
import { API_CONFIG } from '../config/apiConfig';
import { apiRequest } from '../config/authConfig';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

let msalInstanceRef = null;
let tokenRequest = null;

export const setMsalInstance = (instance) => {
  msalInstanceRef = instance;
};

apiClient.interceptors.request.use(
  async (config) => {
    if (!msalInstanceRef) {
      return config;
    }

    const accounts = msalInstanceRef.getAllAccounts();
    
    if (accounts.length > 0) {
      try {
        if (!tokenRequest) {
          tokenRequest = msalInstanceRef.acquireTokenSilent({
            ...apiRequest,
            account: accounts[0],
          });
        }
        
        const response = await tokenRequest;
        tokenRequest = null;
        
        config.headers.Authorization = `Bearer ${response.accessToken}`;
        console.log('✅ Token JWT adquirido para la API backend');
      } catch (error) {
        tokenRequest = null;
        console.error('❌ Error acquiring API token:', error);
      }
    }
    
    return config;
  },
  (error) => {
    tokenRequest = null;
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('❌ Unauthorized - token invalid or expired');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
