import { create } from 'zustand';
import api from '../api/axios';

export const useAuthStore = create((set) => ({
  user: null,
  isCheckingAuth: true,
  isLoading: false,
  error: null,

  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const { data } = await api.get('/auth/me');
      set({ user: data.user || data, isCheckingAuth: false });
    } catch {
      set({ user: null, isCheckingAuth: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      set({ user: data.user || data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || 'Invalid email or password',
        isLoading: false,
      });
      return false;
    }
  },

  register: async (full_name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/auth/register', { full_name, email, password });
      set({ user: data.user || data, isLoading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || 'Registration failed',
        isLoading: false,
      });
      return false;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      set({ user: null });
    }
  },

  clearError: () => set({ error: null }),
}));