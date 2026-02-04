import axios from 'axios';
import type { User, Category, Service, ServiceCreateDto, Ticket, TicketCreateDto, Report } from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Auth
export const authApi = {
  login: async (username: string, password: string): Promise<User> => {
    const response = await axios.post('/api/auth/login', { username, password }, {
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true
    });
    localStorage.setItem('credentials', btoa(`${username}:${password}`));
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post('/auth/logout');
    localStorage.removeItem('credentials');
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Add auth interceptor
api.interceptors.request.use((config) => {
  const credentials = localStorage.getItem('credentials');
  if (credentials) {
    config.headers.Authorization = `Basic ${credentials}`;
  }
  return config;
});

// Categories
export const categoryApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await api.get('/categories');
    return response.data;
  },

  create: async (data: { name: string; description: string }): Promise<Category> => {
    const response = await api.post('/categories', data);
    return response.data;
  },
};

// Services
export const serviceApi = {
  getAll: async (filters?: { category?: number; owner?: number; search?: string }): Promise<Service[]> => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', String(filters.category));
    if (filters?.owner) params.append('owner', String(filters.owner));
    if (filters?.search) params.append('search', filters.search);

    const response = await api.get(`/services?${params.toString()}`);
    return response.data;
  },

  getById: async (id: number): Promise<Service> => {
    const response = await api.get(`/services/${id}`);
    return response.data;
  },

  create: async (data: ServiceCreateDto): Promise<Service> => {
    const response = await api.post('/services', data);
    return response.data;
  },

  update: async (id: number, data: ServiceCreateDto): Promise<Service> => {
    const response = await api.put(`/services/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/services/${id}`);
  },
};

// Tickets
export const ticketApi = {
  getAll: async (): Promise<Ticket[]> => {
    const response = await api.get('/tickets');
    return response.data;
  },

  getById: async (id: number): Promise<Ticket> => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  },

  getByServiceId: async (serviceId: number): Promise<Ticket[]> => {
    const response = await api.get(`/tickets/service/${serviceId}`);
    return response.data;
  },

  create: async (data: TicketCreateDto): Promise<Ticket> => {
    const response = await api.post('/tickets', data);
    return response.data;
  },

  updateStatus: async (id: number, status: string): Promise<Ticket> => {
    const response = await api.put(`/tickets/${id}/status`, { status });
    return response.data;
  },
};

// Users
export const userApi = {
  getAll: async (): Promise<User[]> => {
    const response = await api.get('/users');
    return response.data;
  },
};

// Reports
export const reportApi = {
  getTicketsByService: async (from: string, to: string): Promise<Report> => {
    const response = await api.get(`/reports/tickets-by-service?from=${from}&to=${to}`);
    return response.data;
  },
};
