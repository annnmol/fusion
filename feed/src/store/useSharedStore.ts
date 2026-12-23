import { useSyncExternalStore } from 'react';
import { create } from 'zustand';

interface SharedState {
  readonly user: { readonly email: string } | null;
  readonly accessToken: string | null;
  readonly cartCount: number;
  addToCart: () => void;
  removeFromCart: () => void;
}

export interface SharedStore {
  getState: () => SharedState;
  subscribe: (listener: () => void) => () => void;
}

interface SharedStoreConnection {
  sharedStore: SharedStore | null;
}

export const useSharedStore = create<SharedStoreConnection>(() => ({ sharedStore: null }));

const subscribeToNothing = () => () => {};

export function useSharedState<T>(select: (state: SharedState) => T) {
  const store = useSharedStore((state) => state.sharedStore);

  return useSyncExternalStore(
    store?.subscribe ?? subscribeToNothing,
    () => store && select(store.getState()),
  );
}
