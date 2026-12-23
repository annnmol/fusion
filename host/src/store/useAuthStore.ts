import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface SessionUser {
  id: string
  email: string
  name?: string
}

interface AuthStore {
  user: SessionUser | null
  setSession: (user: SessionUser) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      setSession: ({ id, email, name }) => set({ user: { id, email, name } }),
      clearSession: () => set({ user: null }),
    }),
    {
      name: 'fusion-host-auth',
      version: 1,
      migrate: (stored) => ({ user: (stored as Partial<AuthStore> | null)?.user ?? null }),
    },
  ),
)
