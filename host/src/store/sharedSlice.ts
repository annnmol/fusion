import { createStore } from 'zustand/vanilla'
import { useAuthStore } from './useAuthStore'

interface SharedSlice {
  readonly user: { readonly email: string } | null
  readonly cartCount: number
  addToCart: () => void
  removeFromCart: () => void
}

function getSharedUser() {
  const email = useAuthStore.getState().session?.user?.email
  return email ? { email } : null
}

const store = createStore<SharedSlice>((set) => ({
  user: getSharedUser(),
  cartCount: 5,
  addToCart: () => set(({ cartCount }) => ({ cartCount: cartCount + 1 })),
  removeFromCart: () => set((state) =>
    state.cartCount > 0 ? { cartCount: state.cartCount - 1 } : state,
  ),
}))

const unsubscribe = useAuthStore.subscribe((state, previous) => {
  if (state.session?.user?.email !== previous.session?.user?.email) {
    store.setState({ user: getSharedUser() })
  }
})

import.meta.hot?.dispose(unsubscribe)

export const sharedStore = {
  getState: store.getState,
  subscribe: store.subscribe,
}
