import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  user: { id: number; name: string; email: string } | null;
  login: (token: string, user: { id: number; name: string; email: string }) => void;
  logout: () => void;
  isAuthenticated: () => boolean; // isAuthenticated is now a getter
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({ // get is added here to access current state
      token: null,
      user: null,
      login: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
      isAuthenticated: () => !!get().token && !!get().user, // Calculate based on token and user
    }),
    {
      name: 'auth-storage', // unique name
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
      partialize: (state) => ({ token: state.token, user: state.user }), // Only persist token and user
    }
  )
);