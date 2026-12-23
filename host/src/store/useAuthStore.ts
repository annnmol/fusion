import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface SessionUser {
  id: string
  email: string
  username?: string
  firstName?: string
  lastName?: string
  name?: string
}

interface AuthSession {
  user: SessionUser | null
  accessToken: string
  refreshToken?: string
}

interface AuthStore {
  session: AuthSession | null
  setSession: (session: AuthSession) => void
  clearSession: () => void
}

export const selectIsSignedIn = ({ session }: AuthStore) =>
  Boolean(session?.user?.email && session.accessToken)

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      session: null,
      setSession: (session) => set({ session }),
      clearSession: () => set({ session: null }),
    }),
    {
      name: 'fusion-host-auth',
      version: 1,
      migrate: (stored) => {
        const { session } = (stored ?? {}) as Partial<AuthStore>
        return { session: session?.accessToken ? session : null }
      },
    },
  ),
)
