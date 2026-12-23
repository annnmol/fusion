import { useSyncExternalStore } from 'react'
import { sharedStore } from '../store/sharedSlice'

export default function CartControls() {
  const count = useSyncExternalStore(sharedStore.subscribe, () => sharedStore.getState().cartCount)

  return (
    <section className="home-cart" aria-labelledby="cart-heading">
      <div className="cart-summary">
        <h2 id="cart-heading">Shared cart</h2>
        <p className="cart-count" aria-live="polite"><strong>{count}</strong> {count === 1 ? 'item' : 'items'}</p>
      </div>
      <div className="cart-actions">
        <button type="button" disabled={count === 0} onClick={() => sharedStore.getState().removeFromCart()}>
          <span aria-hidden="true">−</span> Remove
        </button>
        <button type="button" className="cart-add" onClick={() => sharedStore.getState().addToCart()}>
          <span aria-hidden="true">+</span> Add item
        </button>
      </div>
    </section>
  )
}
