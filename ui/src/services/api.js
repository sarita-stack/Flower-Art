import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL,
});

export const setAdminHeader = (key) => {
  if (key) {
    api.defaults.headers.common["x-admin-key"] = key;
  } else {
    delete api.defaults.headers.common["x-admin-key"];
  }
};

export default api;