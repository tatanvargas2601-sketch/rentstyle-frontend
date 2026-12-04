import { api } from "./api";

export const getReservations = () => api.get("/reservas");
export const getReservationsByClient = (idUsuario) => api.get(`/reservas/cliente/${idUsuario}`);
export const createReservation = (payload) => api.post("/reservas/crear-con-detalles", payload);
export const updateReservation = (id, payload) => api.put(`/reservas/${id}`, payload);
