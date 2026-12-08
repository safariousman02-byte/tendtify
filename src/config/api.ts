// src/config/api.ts

// Centralized API configuration
// Uses the .env variable, with a fallback for safety
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

export const AUTH_ENDPOINTS = {
  login: `${API_BASE_URL}/auth/login`,
  me: `${API_BASE_URL}/auth/me`,
  refresh: `${API_BASE_URL}/auth/refresh`,
} as const;