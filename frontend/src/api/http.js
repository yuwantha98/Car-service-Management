import axios from "axios";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

http.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem("token");
  const customerToken = localStorage.getItem("customerToken");

  const url = config.url || "";
  const method = config.method;

  // ADMIN
  if (
    url.startsWith("/auth") ||
    url.startsWith("/services") ||
    (url === "/bookings" && method === "get") ||
    (url.startsWith("/bookings/") && method !== "post")
  ) {
    if (adminToken) config.headers.Authorization = `Bearer ${adminToken}`;
  }

  // CUSTOMER
  if (
    url.startsWith("/customers") ||
    (url === "/bookings" && method === "post") ||
    url.startsWith("/bookings/my")
  ) {
    if (customerToken) config.headers.Authorization = `Bearer ${customerToken}`;
  }

  return config;
});

export default http;
