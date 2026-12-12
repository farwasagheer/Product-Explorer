import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { dispatch } = useCart();

  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1rem" }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <img
          src={product.thumbnail}
          alt={product.title}
          style={{ width: "100%", height: "160px", objectFit: "cover" }}
        />
        <h3>{product.title}</h3>
      </Link>
      <p>${product.price}</p>
      <p style={{ color: "#666", fontSize: "0.9rem" }}>{product.category}</p>
      <button onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}>
        Add to Cart
      </button>
    </div>
  );
}
