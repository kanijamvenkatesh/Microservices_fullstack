import React, { useEffect, useState } from "react";
import { getAllProductsApi } from "../api/productApi";
import ProductCard from "./ProductCard";
import "../styles/home.css";

export default function ProductGrid({ searchQuery }) {   // ⬅ ADD THIS
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProductsApi()
      .then((res) => {
        console.log("Products:", res.data);
        setProducts(res.data || []);
      })
      .catch((err) => console.error(err));
  }, []);

  // ⬅ FILTER LOGIC (ADDED ONLY THIS BLOCK)
  const filteredProducts = products.filter((p) =>
    !searchQuery
      ? true
      : p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredProducts.length === 0) {
    return <h2 style={{ textAlign: "center", marginTop: "40px" }}>No Products Found</h2>;
  }

  return (
    <div className="product-grid">
      {filteredProducts.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
