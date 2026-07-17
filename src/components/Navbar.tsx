import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <h2>WISE TRADE</h2>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
        <Link to="/checkout">Checkout</Link>
      </div>
    </nav>
  );
}
