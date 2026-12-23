import { createStore } from 'zustand/vanilla'
import { useAuthStore } from './useAuthStore'

interface SharedSlice {
  readonly user: { readonly email: string } | null
  readonly accessToken: string | null
  readonly cartCount: number
  addToCart: () => void
  removeFromCart: () => void
}

function getSharedSession() {
  const session = useAuthStore.getState().session
  const email = session?.user?.email
  return {
    user: email ? { email } : null,
    accessToken: session?.accessToken ?? null,
  }
}

const store = createStore<SharedSlice>((set) => ({
  ...getSharedSession(),
  cartCount: 5,
  addToCart: () => set(({ cartCount }) => ({ cartCount: cartCount + 1 })),
  removeFromCart: () => set((state) =>
    state.cartCount > 0 ? { cartCount: state.cartCount - 1 } : state,
  ),
}))

const unsubscribe = useAuthStore.subscribe((state, previous) => {
  if (state.session !== previous.session) {
    store.setState(getSharedSession())
  }
})

import.meta.hot?.dispose(unsubscribe)

export const sharedStore = {
  getState: store.getState,
  subscribe: store.subscribe,
}
