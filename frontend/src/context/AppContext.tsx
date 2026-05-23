import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import {
  clearSession,
  createLead as createLeadRequest,
  deleteLead as deleteLeadRequest,
  exportLeadsCsv,
  fetchLeads,
  getStoredToken,
  getStoredUser,
  loginUser,
  persistSession,
  registerUser,
  updateLead as updateLeadRequest,
} from '../lib/api';
import type { Filters, Lead, LeadFormValues, LoginFormValues, RegisterFormValues, User } from '../types';

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  leads: Lead[];
  pagination: { currentPage: number; totalPages: number; totalRecords: number; recordsPerPage: number } | null;
  login: (values: LoginFormValues) => Promise<void>;
  register: (values: RegisterFormValues) => Promise<void>;
  logout: () => void;
  refreshLeads: () => Promise<void>;
  createLead: (values: LeadFormValues) => Promise<void>;
  updateLead: (id: string, values: LeadFormValues) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  exportDashboardCsv: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const defaultFilters: Filters = {
  status: undefined,
  source: undefined,
  search: '',
  sortBy: 'latest',
  page: 1,
  limit: 10,
};

const THEME_KEY = 'smart-leads-dashboard:theme';

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const storedTheme = localStorage.getItem(THEME_KEY);
    return storedTheme === 'dark' ? 'dark' : 'light';
  });
  const [token, setToken] = useState<string | null>(getStoredToken());
  const [user, setUser] = useState<User | null>(getStoredUser());
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [pagination, setPagination] = useState<AppContextValue['pagination']>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const setSession = useCallback((nextToken: string, nextUser: User) => {
    setToken(nextToken);
    setUser(nextUser);
    persistSession({ token: nextToken, user: nextUser });
  }, []);

  const clearSessionState = useCallback(() => {
    setToken(null);
    setUser(null);
    setLeads([]);
    setPagination(null);
    clearSession();
  }, []);

  const refreshLeads = useCallback(async () => {
    if (!token) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchLeads(filters);
      setLeads(response.leads);
      setPagination(response.pagination);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load leads';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [filters, token]);

  useEffect(() => {
    if (!token) {
      return;
    }

    void refreshLeads();
  }, [refreshLeads, token]);

  const login = useCallback(async (values: LoginFormValues) => {
    setError(null);
    const session = await loginUser(values);
    setSession(session.token, session.user);
  }, [setSession]);

  const register = useCallback(async (values: RegisterFormValues) => {
    setError(null);
    const session = await registerUser(values);
    setSession(session.token, session.user);
  }, [setSession]);

  const logout = useCallback(() => {
    clearSessionState();
  }, [clearSessionState]);

  const createLead = useCallback(async (values: LeadFormValues) => {
    setError(null);
    try {
      const payload = {
        ...values,
        assignedTo: values.assignedTo || undefined,
      };

      await createLeadRequest(payload);
      await refreshLeads();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create lead';
      setError(message);
      throw err;
    }
  }, [refreshLeads]);

  const updateLead = useCallback(async (id: string, values: LeadFormValues) => {
    setError(null);
    try {
      await updateLeadRequest(id, values);
      await refreshLeads();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update lead';
      setError(message);
      throw err;
    }
  }, [refreshLeads]);

  const deleteLead = useCallback(async (id: string) => {
    setError(null);
    try {
      await deleteLeadRequest(id);
      await refreshLeads();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete lead';
      setError(message);
      throw err;
    }
  }, [refreshLeads]);

  const exportDashboardCsv = useCallback(async () => {
    setError(null);

    try {
      const csv = await exportLeadsCsv(filters);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'smart-leads-dashboard.csv';
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to export CSV';
      setError(message);
      throw err;
    }
  }, [filters]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo<AppContextValue>(() => ({
    theme,
    toggleTheme,
    user,
    token,
    isAuthenticated: Boolean(token && user),
    isLoading,
    error,
    filters,
    setFilters,
    leads,
    pagination,
    login,
    register,
    logout,
    refreshLeads,
    createLead,
    updateLead,
    deleteLead,
    exportDashboardCsv,
  }), [theme, toggleTheme, user, token, isLoading, error, filters, leads, pagination, login, register, logout, refreshLeads, createLead, updateLead, deleteLead, exportDashboardCsv]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppContextProvider');
  }

  return context;
}
