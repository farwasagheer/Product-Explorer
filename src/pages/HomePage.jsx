import { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    let active = true;

    async function loadData() {
      setLoading(true);
      setError("");
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch("https://dummyjson.com/products?limit=100"),
          fetch("https://dummyjson.com/products/category-list"),
        ]);

        if (!prodRes.ok || !catRes.ok) {
          throw new Error("Failed to fetch products from API.");
        }

        const prodData = await prodRes.json();
        const catData = await catRes.json();

        if (active) {
          setProducts(prodData.products || []);
          setCategories(Array.isArray(catData) ? catData : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Something went wrong while loading products.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Products</h1>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading products...</p>}
      {!loading && error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!loading && !error && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "1rem",
          }}
        >
          {filteredProducts.length === 0 ? (
            <p>No products match your search or filter.</p>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      )}
    </div>
  );
}