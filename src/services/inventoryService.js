import { api } from "./api";

export const getInventory = () => api.get("/inventario");
export const getInventorySummary = () => api.get("/inventario/summary");
export const getInventoryByState = (estado) => api.get(`/inventario/estado/${encodeURIComponent(estado)}`);
export const createInventory = (payload) => api.post("/inventario", payload);
export const updateInventory = (id, payload) => api.put(`/inventario/${id}`, payload);
export const deleteInventory = (id) => api.delete(`/inventario/${id}`);
