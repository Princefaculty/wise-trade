import type { Product } from "../types";
import { useCart } from "../contexts/CartContext";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p>${product.price.toFixed(2)}</p>
      <button type="button" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
