import axios from "axios";

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/users`,
});

const authConfig = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});

export const registerUser = (user) => API.post("/register", user);
export const loginUser = (credentials) => API.post("/login", credentials);

export const fetchUsers = () => API.get("/", authConfig());
export const fetchUserById = (id) => API.get(`/${id}`, authConfig());
export const createUser = (user) => API.post("/", user, authConfig());
export const updateUser = (id, data) => API.put(`/${id}`, data, authConfig());
export const deleteUser = (id) => API.delete(`/${id}`, authConfig());
export const changePassword = (id, data) => API.put(`/${id}/password`, data, authConfig());

export const adminCreateUser = (data) => API.post("/admin", data, authConfig());
export const adminUpdateUser = (id, data) => API.put(`/admin/${id}`, data, authConfig());
export const updateUserStatus = (id, is_active) => API.patch(`/admin/${id}/status`, { is_active }, authConfig());