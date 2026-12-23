import CartControls from '../components/cart-controls'
import Quotes from '../components/quotes'

export default function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to the Home Page</h1>
      <CartControls />
      <Quotes />
    </div>
  )
}
