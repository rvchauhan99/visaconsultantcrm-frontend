import axios from "axios";

const RAW_BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://api.178.92.120.191.sslip.io";

// Ensure no trailing slash and strip /api if already present in env var to avoid /api/api
const CLEAN_BASE = RAW_BACKEND_URL.replace(/\/+$/, "").replace(/\/api$/, "");
export const API_BASE_URL = `${CLEAN_BASE}/api`;
console.log("API Base URL = ", API_BASE_URL);
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 25000,
});

function getStoredToken() {
  if (typeof window === "undefined") return null;
  try {
    return (
      sessionStorage.getItem("vc_customer_token") ||
      sessionStorage.getItem("amaravisa_token") ||
      localStorage.getItem("amaravisa_token") ||
      localStorage.getItem("vc_customer_token") ||
      null
    );
  } catch (e) {
    return null;
  }
}

// Attach customer JWT token if exists in storage
apiClient.interceptors.request.use(
  (config) => {
    const token = getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Intercept 401 unauthenticated
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const requestUrl = error.config?.url || "";
      const isAuthAttempt =
        requestUrl.includes("/auth/customer/login") ||
        requestUrl.includes("/auth/customer/google") ||
        requestUrl.includes("/auth/customer/register");

      if (!isAuthAttempt && typeof window !== "undefined") {
        try {
          sessionStorage.removeItem("vc_customer_token");
          sessionStorage.removeItem("vc_customer_user");
          sessionStorage.removeItem("amaravisa_token");
          localStorage.removeItem("amaravisa_token");
        } catch (e) {}
      }
    }
    return Promise.reject(error);
  },
);

/**
 * Fetch-based API client for direct server/client calls
 */
export async function apiRequest(
  endpoint,
  { method = "GET", body, headers = {}, isFormData = false } = {},
) {
  const token = getStoredToken();
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${API_BASE_URL}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;

  const defaultHeaders = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  };

  const response = await fetch(url, {
    method,
    headers: defaultHeaders,
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(
      errorBody.detail || errorBody.message || `HTTP error ${response.status}`,
    );
  }

  return response.json();
}
