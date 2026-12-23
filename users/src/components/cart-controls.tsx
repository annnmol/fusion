import { useSharedState } from '../store/useSharedStore'

export default function CartControls() {
  const sharedState = useSharedState((state) => state)
  if (!sharedState) return null
  const { cartCount, addToCart, removeFromCart } = sharedState

  return (
    <section className="users-cart" aria-labelledby="users-cart-heading">
      <div className="users-cart-summary">
        <h2 id="users-cart-heading">Shared cart</h2>
        <p className="users-cart-count" aria-live="polite"><strong>{cartCount}</strong> {cartCount === 1 ? 'item' : 'items'}</p>
      </div>
      <div className="users-cart-actions">
        <button type="button" disabled={cartCount === 0} onClick={removeFromCart}>
          <span aria-hidden="true">−</span> Remove
        </button>
        <button type="button" className="users-cart-add" onClick={addToCart}>
          <span aria-hidden="true">+</span> Add item
        </button>
      </div>
    </section>
  )
}
