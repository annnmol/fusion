import { useEffect } from 'react';
import { useSharedStore, type SharedStore } from '../store/useSharedStore';

export function useConnectSharedStore(sharedStore?: SharedStore) {
  useEffect(() => {
    if (!sharedStore) return;

    useSharedStore.setState({ sharedStore });
    return () => useSharedStore.setState({ sharedStore: null });
  }, [sharedStore]);
}
