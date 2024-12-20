import axios from "axios";
import { getLocalStorage } from "../utils/localStorage";
import axiosRetry from "axios-retry";

const axiosClient = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    "https://668025b656c2c76b495b4b2e.mockapi.io", // Use an environment variable for flexibility
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000, // Set a timeout for requests
});

// Retry failed requests

axiosRetry(axiosClient, {
  retries: 3, // Retry up to 3 times
  retryCondition: (error) => error.response?.status >= 500, // Retry for server errors
});

// Optional: Add request interceptors
axiosClient.interceptors.request.use(
  (config) => {
    // Add authentication token or custom headers
    if (typeof window === "undefined") return config;
    const token = getLocalStorage("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Add response interceptors
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle global errors like token expiration
    console.error("API error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosClient;
