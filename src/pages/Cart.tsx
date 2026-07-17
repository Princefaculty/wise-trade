import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function Cart() {
  const {
    cart,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section>
        <h1>Cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Go to products</Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Cart</h1>
      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div>
              <h3>{item.title}</h3>
              <p>${item.price.toFixed(2)}</p>
              <div className="quantity-buttons">
                <button type="button" onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => increaseQuantity(item.id)}>
                  +
                </button>
                <button type="button" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2>Total: ${totalPrice.toFixed(2)}</h2>
      <button type="button" onClick={clearCart}>
        Clear Cart
      </button>
      <Link className="checkout-link" to="/checkout">
        Go to Checkout
      </Link>
    </section>
  );
}
