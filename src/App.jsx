// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Screen/Home/Home";
import Register from "./Registration/Register/Register";
import Login from "./components/Login/Login";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import OrderSuccess from "./components/Ordersuccess/Ordersuccess";
import AdminLayout from "./components/Adminpanel/AdminLayout/AdminLayout";
import Dashboard from "./components/Adminpanel/Dashboard/Dashboard";
import Orders from "./components/Adminpanel/Orders/Orders"; // ✅ Added
import "./App.css";
import Users from "./components/Adminpanel/Users/Users";
import Analytics from "./components/Adminpanel/Analytics/Analytics";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />

        {/* ✅ Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="users" element={<Users/>} />
          <Route path="analytics" element={<Analytics/>} />
        </Route>

        {/* 404 Fallback */}
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
