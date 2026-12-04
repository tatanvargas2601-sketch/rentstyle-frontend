import { api } from "./api";

export const getProducts = () => api.get("/prendas");
export const createProduct = (payload) => api.post("/prendas", payload);
export const updateProduct = (id, payload) => api.put(`/prendas/${id}`, payload);
export const deleteProduct = (id) => api.delete(`/prendas/${id}`);
