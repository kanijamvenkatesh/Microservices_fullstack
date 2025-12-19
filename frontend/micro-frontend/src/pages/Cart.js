import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";

export default function Cart() {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const goToPayment = () => {
    const customerId = localStorage.getItem("userId");

    if (!customerId) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    navigate("/payment", {
      state: {
        orderData: {
          customerId: Number(customerId),
          items: cart.map(item => ({
            productId: item.id,
            price: item.price,
            quantity: item.quantity || 1
          }))
        }
      }
    });
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <p>Qty: {item.quantity || 1}</p>
          <p>Subtotal: ₹{item.price * (item.quantity || 1)}</p>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}

      <h2>Total: ₹{total}</h2>

      <button className="checkout-btn" onClick={goToPayment}>
        Buy Now ❤️
      </button>
&nbsp;&nbsp;&nbsp;
      <button className="home-btn" onClick={() => navigate("/home")}>
  continue Shopping
</button>

    </div>
  );
}
