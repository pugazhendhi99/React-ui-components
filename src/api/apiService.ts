import { AxiosRequestConfig } from "axios";
import axiosClient from "./axiosClient";

// Utility functions for API calls
const apiService = {
  get: async (url: string, config?: AxiosRequestConfig) => {
    try {
      const response = await axiosClient.get(url, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  post: async (url: string, data: unknown, config?: AxiosRequestConfig) => {
    try {
      const response = await axiosClient.post(url, data, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  put: async (url: string, data: unknown, config?: AxiosRequestConfig) => {
    try {
      const response = await axiosClient.put(url, data, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (url: string, config?: AxiosRequestConfig) => {
    try {
      const response = await axiosClient.delete(url, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default apiService;
