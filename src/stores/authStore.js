import { create } from 'zustand';
import { signIn, signUp, signOut, getSession, getCurrentUser, onAuthStateChange } from '../services/supabase/auth';

export const useAuthStore = create((set, get) => ({
  user: null,
  session: null,
  loading: true,
  error: null,

  init: async () => {
    try {
      const session = await getSession();
      const user = session?.user || null;
      set({ user, session, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  subscribe: () => {
    return onAuthStateChange(async (event, session) => {
      const user = session?.user || null;
      set({ user, session });
    });
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const data = await signIn(email, password);
      set({ user: data.user, session: data.session, loading: false });
      return data;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  register: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const data = await signUp(email, password);
      set({ user: data.user, session: data.session, loading: false });
      return data;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  logout: async () => {
    set({ loading: true, error: null });
    try {
      await signOut();
      set({ user: null, session: null, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  clearError: () => set({ error: null }),
}));
