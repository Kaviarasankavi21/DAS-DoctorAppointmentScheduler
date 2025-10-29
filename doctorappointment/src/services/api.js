import axios from "axios";

const API_BASE_URL = "https://localhost:7132/api/";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // allows sending cookies / auth data if backend supports it
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// 🔒 Request interceptor — attach JWT token if exists
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ⚙️ Response interceptor — handle unauthorized or server errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status } = error.response;
      // Unauthorized
      if (status === 401) {
        console.warn("Unauthorized! Redirecting to login...");
        // Optional: redirect or clear token
        // localStorage.removeItem("token");
        // window.location.href = "/login";
      }
      // Server down or 500 error
      else if (status >= 500) {
        console.error("Server error:", error.response);
      }
    } else {
      console.error("Network/connection error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
