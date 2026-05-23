import axios from 'axios';

import type {
  ApiResponse,
  AuthSession,
  Filters,
  Lead,
  LeadsListResponse,
  LoginFormValues,
  RegisterFormValues,
  User,
} from '../types';

const TOKEN_KEY = 'smart-leads-dashboard:token';
const USER_KEY = 'smart-leads-dashboard:user';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const persistSession = (session: AuthSession): void => {
  localStorage.setItem(TOKEN_KEY, session.token);
  localStorage.setItem(USER_KEY, JSON.stringify(session.user));
};

export const clearSession = (): void => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const getStoredUser = (): User | null => {
  const rawUser = localStorage.getItem(USER_KEY);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser) as User;
  } catch {
    return null;
  }
};

export const getStoredToken = (): string | null => localStorage.getItem(TOKEN_KEY);

export const loginUser = async (payload: LoginFormValues): Promise<AuthSession> => {
  const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/login', payload);

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || 'Login failed');
  }

  return response.data.data;
};

export const registerUser = async (payload: RegisterFormValues): Promise<AuthSession> => {
  const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/register', payload);

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || 'Registration failed');
  }

  return response.data.data;
};

export const fetchLeads = async (filters: Filters): Promise<LeadsListResponse> => {
  const response = await api.get<ApiResponse<LeadsListResponse>>('/leads', { params: filters });

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || 'Failed to load leads');
  }

  return response.data.data;
};

export const createLead = async (payload: Omit<Lead, '_id' | 'createdAt' | 'updatedAt' | 'createdBy'>): Promise<Lead> => {
  const response = await api.post<ApiResponse<Lead>>('/leads', payload);

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || 'Failed to create lead');
  }

  return response.data.data;
};

export const updateLead = async (id: string, payload: Partial<Lead>): Promise<Lead> => {
  const response = await api.put<ApiResponse<Lead>>(`/leads/${id}`, payload);

  if (!response.data.success || !response.data.data) {
    throw new Error(response.data.message || 'Failed to update lead');
  }

  return response.data.data;
};

export const deleteLead = async (id: string): Promise<void> => {
  const response = await api.delete<ApiResponse<void>>(`/leads/${id}`);

  if (!response.data.success) {
    throw new Error(response.data.message || 'Failed to delete lead');
  }
};

export const exportLeadsCsv = async (filters: Filters): Promise<string> => {
  const response = await api.post('/leads/export/csv', null, {
    params: filters,
    responseType: 'text',
  });

  return response.data as string;
};
