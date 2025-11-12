import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const updated = savedOrders.map((o) => ({
      ...o,
      status: o.status || "Pending",
    }));
    setOrders(updated);
  }, []);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const handleView = (order) => {
    localStorage.setItem("order", JSON.stringify(order));
    navigate("/order-success");
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      const updatedOrders = orders.filter((_, i) => i !== index);
      setOrders(updatedOrders);
    }
  };

  const toggleStatus = (index) => {
    const updatedOrders = [...orders];
    updatedOrders[index].status =
      updatedOrders[index].status === "Delivered" ? "Pending" : "Delivered";
    setOrders(updatedOrders);
  };

  if (orders.length === 0) {
    return <div className="orders-empty">No orders found.</div>;
  }

  return (
    <div className="orders-container">
      <h1 className="ms-5">Admin Orders Dashboard</h1>

      {/* Card layout for all devices */}
      <div className="orders-cards ms-5">
        {orders.map((order, index) => (
          <div className="order-card" key={index}>
            <div className="order-header">
              <h3>
                #{index + 1} — {order.customer?.name || "Unknown"}
              </h3>
              <span
                className={`status-badge ${
                  order.status === "Delivered" ? "delivered" : "pending"
                }`}
              >
                {order.status}
              </span>
            </div>

            <p>
              <strong>Email:</strong> {order.customer?.email || "N/A"}
            </p>
            <p>
              <strong>Date:</strong> {order.date || "N/A"}
            </p>
            <p>
              <strong>Payment:</strong> {order.customer?.payment || "N/A"}
            </p>
            <p>
              <strong>Total:</strong> ₹{order.total?.toFixed(2) || "0.00"}
            </p>

            <div className="order-actions">
              <button className="view-btn" onClick={() => handleView(order)}>
                View
              </button>
              <button className="status-btn" onClick={() => toggleStatus(index)}>
                {order.status === "Delivered"
                  ? "Mark Pending"
                  : "Mark Delivered"}
              </button>
              <button className="delete-btn" onClick={() => handleDelete(index)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
