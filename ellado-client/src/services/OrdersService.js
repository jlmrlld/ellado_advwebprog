import axios from "axios";

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/orders`,
});

const authConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});

export const fetchOrders = () => API.get("/", authConfig());
export const fetchMyOrders = () => API.get("/my-orders", authConfig());
export const fetchOrderById = (id) => API.get(`/${id}`, authConfig());
export const createOrder = (data) => API.post("/", data, authConfig());
export const updateOrder = (id, data) => API.put(`/${id}`, data, authConfig());
export const deleteOrder = (id) => API.delete(`/${id}`, authConfig());