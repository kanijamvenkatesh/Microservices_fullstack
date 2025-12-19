import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { createOrderApi } from "../api/orderApi";
import Header from "../components/Header";

export default function PaymentPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [orderData, setOrderData] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    if (!state?.orderData) return;

    let normalizedOrder;

    // ✅ CASE 1: Cart checkout
    if (Array.isArray(state.orderData.items)) {
      normalizedOrder = state.orderData;
    }
    // ✅ CASE 2: Buy Now
    else {
      normalizedOrder = {
        customerId: state.orderData.customerId,
        items: [
          {
            productId: state.orderData.productId,
            price: state.orderData.price,
            quantity: state.orderData.quantity || 1
          }
        ]
      };
    }

    setOrderData(normalizedOrder);

    const calculatedTotal = normalizedOrder.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    setTotal(calculatedTotal);
  }, [state]);

  if (!orderData) {
    return (
      <>
        <Header />
        <h2 style={{ textAlign: "center", color: "red" }}>
          ❌ No payment information found
        </h2>
      </>
    );
  }

  const completePayment = (type) => {
    createOrderApi(orderData)
      .then(() => {
        alert(`Payment Successful via ${type}`);
        navigate("/orders");
      })
      .catch(err => console.error(err));
  };

  return (
    <>
      <Header />

      {/* 🔹 CENTERED PAYMENT CARD */}
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "420px",
            padding: "30px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            background: "#fff"
          }}
        >
          <h2 style={{ marginBottom: "15px" }}>
            Choose Payment Method
          </h2>

          <p style={{ fontSize: "18px", marginBottom: "45px" }}>
            <b>Total Amount:</b> ₹{total}
          </p>

          {/* 🔹 BUTTONS */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "25px"
            }}
          >
            <button
              style={{
                background: "#2b8a3e",
                color: "white",
                padding: "14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontSize: "16px"
              }}
              onClick={() => completePayment("COD")}
            >
              Cash on Delivery
            </button>

            <button
              style={{
                background: "#1976d2",
                color: "white",
                padding: "14px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontSize: "16px"
              }}
              onClick={() =>
                navigate("/card-payment", {
                  state: { orderData, total }
                })
              }
            >
              Pay with Card (Dummy)
            </button>

            <button
              onClick={() => navigate("/cart")}
              style={{
                padding: "12px",
                background: "#555",
                color: "#fff",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                fontSize: "15px"
              }}
            >
              Back to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
