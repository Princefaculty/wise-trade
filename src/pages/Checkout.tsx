import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function Checkout() {
  const { cart, totalItems, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <section>
        <h1>Checkout</h1>
        <p>No items to checkout.</p>
        <Link to="/products">Back to products</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Checkout</h1>
      <p>Total items: {totalItems}</p>
      <p>Total price: ${totalPrice.toFixed(2)}</p>
      <button type="button" onClick={clearCart}>
        Place Order
      </button>
    </section>
  );
}
