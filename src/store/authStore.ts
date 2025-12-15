import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  loginWithSSO: (provider: 'google' | 'github' | 'apple') => Promise<void>;
  logout: () => void;
}

const sampleUser: User = {
  id: '1',
  username: 'fashionista',
  email: 'user@example.com',
  profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  createdAt: new Date().toISOString(),
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        set({ user: sampleUser, isAuthenticated: true });
      },
      signup: async (username: string, email: string, password: string) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const newUser: User = {
          id: Date.now().toString(),
          username,
          email,
          createdAt: new Date().toISOString(),
        };
        set({ user: newUser, isAuthenticated: true });
      },
      loginWithSSO: async (provider: 'google' | 'github' | 'apple') => {
        await new Promise(resolve => setTimeout(resolve, 800));
        const ssoUser: User = {
          id: Date.now().toString(),
          username: `${provider}_user`,
          email: `user@${provider}.com`,
          profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
          createdAt: new Date().toISOString(),
        };
        set({ user: ssoUser, isAuthenticated: true });
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
