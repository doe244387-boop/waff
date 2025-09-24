import axios from "axios";

// Base URL: VITE_API_BASE_URL takes precedence, fallback to ""
const baseURL =
  typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE_URL
    ? String(import.meta.env.VITE_API_BASE_URL)
    : "";

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: false,
});

// Request/response interceptors (extend as needed)
api.interceptors.request.use((config) => {
  // Example: attach auth token if you later store one in localStorage/context
  // const token = localStorage.getItem("auth_token");
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Centralized error handling hook
    return Promise.reject(err);
  },
);

// Typed helpers
export const http = {
  get: async <T = unknown>(url: string, params?: Record<string, any>) => {
    const { data } = await api.get<T>(url, { params });
    return data;
  },
  post: async <T = unknown>(url: string, body?: any) => {
    const { data } = await api.post<T>(url, body);
    return data;
  },
  put: async <T = unknown>(url: string, body?: any) => {
    const { data } = await api.put<T>(url, body);
    return data;
  },
  patch: async <T = unknown>(url: string, body?: any) => {
    const { data } = await api.patch<T>(url, body);
    return data;
  },
  delete: async <T = unknown>(url: string) => {
    const { data } = await api.delete<T>(url);
    return data;
  },
};
