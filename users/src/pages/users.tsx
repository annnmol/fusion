import CartControls from "../components/cart-controls";
import { useConnectSharedStore } from "../hooks/useConnectSharedStore";
import { useSharedState, type SharedStore } from "../store/useSharedStore";

interface UsersProps {
  sharedStore?: SharedStore;
}

export default function Users({ sharedStore }: UsersProps) {
  useConnectSharedStore(sharedStore);
  const email = useSharedState((state) => state.user?.email);

  return (
    <main>
      <h1>Users</h1>
      <p>This is the users page.</p>
      <p>Module origin: {new URL(import.meta.url).origin}</p>
      {sharedStore && <p>Host origin: {window.location.origin}</p>}
      {email && <p>Signed in as {email}</p>}
      <CartControls />
    </main>
  );
}
