import axios from "axios";

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/products`,
});

const authConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const fetchProducts = (params = {}) => API.get("/", { params });
export const fetchProductById = (id) => API.get(`/${id}`);
export const createProduct = (data) => API.post("/", data, authConfig());
export const updateProduct = (id, data) => API.put(`/${id}`, data, authConfig());
export const deleteProduct = (id) => API.delete(`/${id}`, authConfig());