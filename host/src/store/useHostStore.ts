import { create } from 'zustand'

type HostApp = 'feed' | 'users'

interface HostStore {
  sidebarCollapsed: boolean
  lastVisitedApp: HostApp | null
  setSidebarCollapsed: (collapsed: boolean) => void
  setLastVisitedApp: (app: HostApp | null) => void
}

export const useHostStore = create<HostStore>((set) => ({
  sidebarCollapsed: false,
  lastVisitedApp: null,
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  setLastVisitedApp: (lastVisitedApp) => set({ lastVisitedApp }),
}))
