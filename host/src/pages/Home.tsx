import CartControls from '../components/cart-controls'
import Quotes from '../components/quotes'

export default function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to the Home Page</h1>
      <p>Module origin: {new URL(import.meta.url).origin}</p>
      <CartControls />
      <Quotes />
    </div>
  )
}
