import { sendEvent } from '../events';
import { useConnectSharedStore } from '../hooks/useConnectSharedStore';
import { useSharedState, type SharedStore } from '../store/useSharedStore';

export default function FeedPage({ sharedStore }: { sharedStore?: SharedStore }) {
  useConnectSharedStore(sharedStore);
  const email = useSharedState((state) => state.user?.email);

  return (
    <main>
      <h1>Feed</h1>
      <p>This is the feed page.</p>
      <p>Module origin: {new URL(import.meta.url).origin}</p>
      {sharedStore && <p>Host origin: {window.location.origin}</p>}
      {email && <p>Signed in as {email}</p>}
      {sharedStore && (
        <button type="button" onClick={() => sendEvent('fusion:view-user')}>
          View user
        </button>
      )}
    </main>
  );
}
