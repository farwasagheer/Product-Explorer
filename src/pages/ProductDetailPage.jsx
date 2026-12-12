import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { cart, dispatch } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchProductDetail() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) {
          throw new Error("Product not found.");
        }
        const data = await res.json();
        if (active) {
          setProduct(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load product details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchProductDetail();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <p style={{ padding: "1rem" }}>Loading product details...</p>;
  if (error) {
    return (
      <div style={{ padding: "1rem" }}>
        <p style={{ color: "red" }}>Error: {error}</p>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }
  if (!product) return null;

  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div style={{ padding: "1rem" }}>
      <Link to="/">← Back to Products</Link>
      <h2>{product.title}</h2>
      <img src={product.thumbnail} alt={product.title} width="260" />
      <p>{product.description}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Brand:</strong> {product.brand || "N/A"}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Rating:</strong> {product.rating}</p>

      {!cartItem ? (
        <button onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}>
          Add to Cart
        </button>
      ) : (
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <button
            onClick={() =>
              dispatch({
                type: "UPDATE_QUANTITY",
                payload: { id: product.id, quantity: cartItem.quantity - 1 },
              })
            }
          >
            -
          </button>
          <span>{cartItem.quantity}</span>
          <button
            onClick={() =>
              dispatch({
                type: "UPDATE_QUANTITY",
                payload: { id: product.id, quantity: cartItem.quantity + 1 },
              })
            }
          >
            +
          </button>
          <button
            onClick={() => dispatch({ type: "REMOVE_ITEM", payload: product.id })}
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}
