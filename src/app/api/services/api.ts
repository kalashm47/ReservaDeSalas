import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Serviço de Reservas
export const reservasService = {
  list: (salaId?: number) =>
    api.get('/reservas', { params: { salaId } }),

  getByStatus: (status: string, salaId?: number) =>
    api.get('/reservas/status', { params: { status, salaId } }),

  getById: (id: number) =>
    api.get(`/reservas/${id}`),

  create: (data: any) =>
    api.post('/reservas', data),

  update: (id: number, data: any) =>
    api.put(`/reservas/${id}`, data),

  delete: (id: number) =>
    api.delete(`/reservas/${id}`),
};

// Serviço de Salas
export const salasService = {
  list: () =>
    api.get('/salas'),

  getById: (id: number) =>
    api.get(`/salas/${id}`),

  create: (data: any) =>
    api.post('/salas', data),

  update: (id: number, data: any) =>
    api.put(`/salas/${id}`, data),

  delete: (id: number) =>
    api.delete(`/salas/${id}`),
};