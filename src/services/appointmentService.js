import { api } from "./api";

export const getAppointments = (config) => api.get("/citas", config);
export const getAppointmentsByClient = (idUsuario) => api.get(`/citas/cliente/${idUsuario}`);
export const createAppointment = (payload) => api.post("/citas", payload);
export const updateAppointmentState = (idCita, estado) => api.put(`/citas/${idCita}`, { estado });
