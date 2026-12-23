import { useSyncExternalStore } from 'react'
import { sharedStore } from '../store/sharedSlice'

export default function CartControls() {
  const count = useSyncExternalStore(sharedStore.subscribe, () => sharedStore.getState().cartCount)

  return (
    <section aria-label="Cart">
      <p aria-live="polite">Cart count: {count}</p>
      <div className="cart-actions">
        <button type="button" onClick={() => sharedStore.getState().addToCart()}>
          Add to cart
        </button>
        <button type="button" disabled={count === 0} onClick={() => sharedStore.getState().removeFromCart()}>
          Remove from cart
        </button>
      </div>
    </section>
  )
}
