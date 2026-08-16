import { create } from 'zustand';
import type { UserProfile } from '../../types';
import { clearAuthStorage, getAccessToken, getRefreshToken, setAccessToken, setRefreshToken } from '../../lib/storage';

interface AuthState {
  user: UserProfile | null;
  accessToken: string | null;
  refreshToken: string | null;
  hydrated: boolean;
  setSession: (user: UserProfile, accessToken: string, refreshToken: string) => void;
  setUser: (user: UserProfile) => void;
  setHydrated: (hydrated: boolean) => void;
  simulateExpiry: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: getAccessToken(),
  refreshToken: getRefreshToken(),
  hydrated: false,

  setSession: (user, accessToken, refreshToken) => {
    setAccessToken(accessToken);
    setRefreshToken(refreshToken);
    set({ user, accessToken, refreshToken, hydrated: true });
  },

  setUser: (user) => set({ user }),
  setHydrated: (hydrated) => set({ hydrated }),

  simulateExpiry: () => {
    setAccessToken('expired-demo-token');
    set({ accessToken: 'expired-demo-token' });
  },

  logout: () => {
    clearAuthStorage();
    set({ user: null, accessToken: null, refreshToken: null, hydrated: true });
  },
}));
