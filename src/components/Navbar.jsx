import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "1rem", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ fontWeight: "bold", textDecoration: "none" }}>
        Product Explorer
      </Link>
      <div>Cart ({totalItems})</div>
    </nav>
  );
}