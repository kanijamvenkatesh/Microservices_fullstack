import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

export default function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const [showQty, setShowQty] = useState(false);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!showQty) {
      setShowQty(true);
    } else {
      addToCart(product, qty);
      alert(`${product.name} added to cart!`);
      setShowQty(false);
      setQty(1);
    }
  };

  return (
    <div className="product-card">
      <img
        src={
          product.image
            ? `data:image/jpeg;base64,${product.image}`
            : "https://via.placeholder.com/200"
        }
        alt={product.name}
        className="product-image"
      />

      <h3>{product.name}</h3>
      <p className="price">₹ {product.price}</p>

      {/* Add to Cart / Quantity */}
      {!showQty ? (
        <button className="add-btn" onClick={handleAdd}>
          
          Add to Cart
        </button>
      ) : (
        <div className="qty-box">
          <button
            className="qty-btn"
            onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
          >
            −
          </button>

          <span className="qty-value">{qty}</span>

          <button className="qty-btn" onClick={() => setQty(qty + 1)}>
            +
          </button>

          <button
            className="add-btn"
            onClick={handleAdd}
            style={{ marginLeft: "20px",color:"red" }}
          >
            Add
          </button>
        </div>
      )}

    <button
  className="btn-buy-now"
  onClick={() =>
    navigate(`/payment/${product.id}`, {
      state: {
        product,
        orderData: {
          customerId: localStorage.getItem("userId"),
          productId: product.id,
          quantity: 1,
          price: product.price,
        },
      },
    })
  }
>
  Buy Now ⚡
</button>


    </div>
  );
}
