// src/api/axios.js
import axios from "axios";

// ----------------- Axios Instance -----------------
const API_BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api";

const axiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 10000, // optional: 10s timeout
});

// ----------------- Request Interceptor -----------------
// Automatically attach JWT token from localStorage
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ----------------- Response Interceptor -----------------
// Global handling for 401, expired tokens, etc.
axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login"; // redirect to login
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
