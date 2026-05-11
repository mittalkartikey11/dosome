import { create } from 'zustand';
import {
  getSessions,
  getSessionById,
  createSession as createSessionDb,
} from '../services/supabase/database';

export const useSessionStore = create((set, get) => ({
  sessions: [],
  currentSession: null,
  loading: false,
  error: null,

  loadSessions: async (userId) => {
    set({ loading: true, error: null });
    try {
      const sessions = await getSessions(userId);
      set({ sessions, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  selectSession: async (sessionId) => {
    set({ loading: true, error: null });
    try {
      const session = await getSessionById(sessionId);
      set({ currentSession: session, loading: false });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  createSession: async (userId, title) => {
    set({ loading: true, error: null });
    try {
      const newSession = await createSessionDb(userId, title);
      set((state) => ({
        sessions: [newSession, ...state.sessions],
        currentSession: newSession,
        loading: false,
      }));
      return newSession;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  clearCurrentSession: () => set({ currentSession: null }),

  setError: (error) => set({ error }),
}));
