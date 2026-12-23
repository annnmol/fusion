import { useSharedState } from '../store/useSharedStore';

export default function CartControls() {
  const sharedState = useSharedState((state) => state);
  if (!sharedState) return null;
  const { cartCount, addToCart, removeFromCart } = sharedState;

  return (
    <>
      <p aria-live="polite">Cart count: {cartCount}</p>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
        <button type="button" onClick={addToCart}>
          Add to cart
        </button>
        <button type="button" disabled={cartCount === 0} onClick={removeFromCart}>
          Remove from cart
        </button>
      </div>
    </>
  );
}
