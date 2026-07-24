import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
});

// Log every request
api.interceptors.request.use((config) => {
  console.log(`[API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
  return config;
});

// Log every response or error
api.interceptors.response.use(
  (response) => {
    console.log(`[API] ✅ ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    console.error(
      `[API] ❌ ${error.config?.url}`,
      error.response?.status,
      error.response?.data || error.message
    );
    return Promise.reject(error);
  }
);

export default api;
