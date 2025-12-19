import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createOrderApi } from "../api/orderApi";
import Header from "../components/Header";

export default function CardPaymentPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const orderData = state?.orderData;
  const total = state?.total;

  const [card, setCard] = useState({
    cardNumber: "",
    name: "",
    expiry: "",
    cvv: ""
  });

  if (!orderData) {
    return (
      <>
        <Header />
        <h2 style={{ textAlign: "center", color: "red" }}>
          ❌ No card payment data found
        </h2>
      </>
    );
  }

  const handleChange = (e) => {
    setCard({ ...card, [e.target.name]: e.target.value });
  };

  const payNow = () => {
    if (!card.cardNumber || !card.name || !card.expiry || !card.cvv) {
      alert("Please enter all card details");
      return;
    }

    // 🔥 Dummy payment success
    createOrderApi(orderData)
      .then(() => {
        alert("✅ Payment Successful via Card");
        navigate("/orders");
      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <Header />

      <div
        style={{
          padding: "30px",
          maxWidth: "400px",
          margin: "auto"
        }}
      >
        <h2>Card Payment</h2>

        <p>
          <b>Total Amount:</b> ₹{total}
        </p>

        <input
          name="cardNumber"
          placeholder="Card Number"
          className="input-box"
          onChange={handleChange}
        />

        <input
          name="name"
          placeholder="Card Holder Name"
          className="input-box"
          onChange={handleChange}
        />

        <input
          name="expiry"
          placeholder="MM/YY"
          className="input-box"
          onChange={handleChange}
        />

        <input
          name="cvv"
          placeholder="CVV"
          type="password"
          className="input-box"
          onChange={handleChange}
        />

        {/* 🔹 BUTTONS SECTION */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "15px",
            marginTop: "20px"
          }}
        >
          <button
            className="login-btn"
            style={{ width: "100%" }}
            onClick={payNow}
          >
            Pay ₹{total}
          </button>

          <button
            onClick={() => navigate(-1)}
            style={{
              padding: "10px 30px",
              background: "#555",
              color: "#fff",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}

