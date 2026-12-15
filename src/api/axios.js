
import axios from "axios";

const API = axios.create({
  baseURL: "https://employee360-backend-dwfk.onrender.com/api"
});

// Automatically attach JWT token to requests
API.interceptors.request.use((config) => {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default API;
