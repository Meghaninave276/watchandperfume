import React, { useEffect, useState } from "react";
import "./OrderSuccess.css";
import { useNavigate } from "react-router-dom";

export default function OrderSuccess() {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrder = JSON.parse(localStorage.getItem("order"));
    if (savedOrder) {
      setOrder(savedOrder);
    } else {
      alert("No order found!");
      navigate("/");
    }
  }, [navigate]);

  if (!order) return null;

  const grandTotal = order.total;

  return (
    <div className="order-success-container">
      <h1>Thank You! Your Order Has Been Placed ✅</h1>

      <div className="customer-info">
        <h2>Customer Information</h2>
        <p>
          <strong>Name:</strong> {order.customer?.name}
        </p>
        <p>
          <strong>Email:</strong> {order.customer?.email}
        </p>
        <p>
          <strong>Address:</strong> {order.customer?.address}
        </p>
        <p>
          <strong>Payment Method:</strong> {order.customer?.payment}
        </p>
        <p>
          <strong>Date:</strong> {order.date}
        </p>
      </div>

      <div className="order-summary">
        <h2>Order Summary</h2>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price ($)</th>
              <th>Total ($)</th>
            </tr>
          </thead>
          <tbody>
            {order.items?.map((item, index) => (
              <tr key={index}>
                <td>{item.title}</td>
                <td>{item.quantity}</td>
                <td>{item.price.toFixed(2)}</td>
                <td>{(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="total">Grand Total: ${grandTotal?.toFixed(2)}</div>
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button className="btn-home" onClick={() => navigate("/")}>
          Continue to Shopping
        </button>
      </div>
    </div>
  );
}
