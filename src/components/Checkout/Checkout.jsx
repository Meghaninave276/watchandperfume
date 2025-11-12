import React, { useEffect, useState } from "react";
import "./Checkout.css";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const [cartItems, setCartItems] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    payment: "cod",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getGrandTotal = () =>
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.address) {
      alert("Please fill all required fields.");
      return;
    }

    const order = {
      id: Date.now(), // ✅ unique ID
      customer: {
        name: formData.name,
        email: formData.email,
        address: formData.address,
        payment: formData.payment,
      },
      items: cartItems,
      total: getGrandTotal(),
      date: new Date().toISOString(),
      status: "Pending",
    };

    // ✅ Save current order for confirmation page
    localStorage.setItem("order", JSON.stringify(order));

    // ✅ Save to full orders list
    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
    allOrders.push(order);
    localStorage.setItem("orders", JSON.stringify(allOrders));

    // ✅ Notify Analytics dashboard to update dynamically
    window.dispatchEvent(new Event("storage"));

    // ✅ Clear cart
    localStorage.removeItem("cart");

    alert("✅ Order placed successfully!");
    navigate("/order-success");
  };

  return (
    <div className="checkout-page">
      <h1 className="text-white text-center">Checkout</h1>
      <div className="checkout-container">
        <form className="checkout-form mt-3" onSubmit={handlePlaceOrder}>
          <h2 className="text-white">Billing Details</h2>

          <label>Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Address *</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          ></textarea>

          <label>Payment Method</label>
          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
          >
            <option value="cod">Cash on Delivery</option>
            <option value="card">Credit/Debit Card</option>
            <option value="upi">UPI</option>
          </select>

          <button type="submit" className="place-order-btn">
            Place Order
          </button>
        </form>

        <div className="order-summary mt-3">
          <h2 className="text-white">Order Summary</h2>
          {cartItems.length === 0 ? (
            <p>No items in cart.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th className="text-dark">Product</th>
                  <th className="text-dark">Qty</th>
                  <th className="text-dark">Total</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={index}>
                    <td>{item.title}</td>
                    <td>{item.quantity}</td>
                    {/* 💲 Changed here */}
                    <td>${item.price * item.quantity}</td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="2" style={{ fontWeight: "bold" }}>
                    Grand Total:
                  </td>
                  {/* 💲 Changed here too */}
                  <td style={{ fontWeight: "bold" }}>${getGrandTotal()}</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
