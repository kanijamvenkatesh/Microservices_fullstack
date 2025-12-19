import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { getOrdersByCustomerApi } from "../api/orderApi";
import "../styles/orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  // ✅ FIX 1: use correct key
  const customerId = localStorage.getItem("customerId");

  useEffect(() => {
    if (!customerId) {
      console.log("❌ customerId missing");
      return;
    }

    getOrdersByCustomerApi(customerId)
      .then((res) => {
        console.log("✅ Orders:", res.data);
        setOrders(res.data);
      })
      .catch((err) => console.error(err));
  }, [customerId]);

  return (
    <div>
      <Header />

      <div className="orders-container">
        <h2 className="orders-title">Your Orders</h2>

        {orders.length === 0 ? (
          <p className="no-orders">No orders found.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.orderId}>
              <div className="order-row">
                <span className="label">Order ID:</span> {order.orderId}
              </div>

              <div className="order-row">
                <span className="label">Product:</span> {order.productName}
              </div>

              <div className="order-row">
                <span className="label">Quantity:</span> {order.quantity}
              </div>

              <div className="order-row">
                <span className="label">Price:</span> ₹{order.price}
              </div>

              <div className="order-row">
                <span className="label">Customer ID:</span> {order.customerId}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
