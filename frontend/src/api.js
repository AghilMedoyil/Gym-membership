import axios from "axios";

export const API_URL = 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-type": "application/json"
  }
});

// 🔐 Automatically add token to all requests (if available)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access"); // or sessionStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default class ApiService {
  static saveStripeInfo(data = {}) {
    return api.post(`/api/payments/save-stripe-info/`, data);
  }

  static testPayment() {
    return api.post(`/api/payments/test-payment/`);
  }
}
