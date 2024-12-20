// src/api/endpoints.ts
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.example.com";

export const ENDPOINTS = {
  auth: {
    login: `${API_BASE_URL}/auth/login`,
  },
};
