import { api } from "./api";

export const getUsers = () => api.get("/usuarios");
export const getRoles = () => api.get("/roles");
export const createUser = (payload) => api.post("/usuarios", payload);
export const updateUser = (id, payload) => api.put(`/usuarios/${id}`, payload);
export const deleteUser = (id) => api.delete(`/usuarios/${id}`);
