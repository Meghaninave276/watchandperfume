import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import "./Analytics.css";

export default function Analytics() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("Monthly");

useEffect(() => {
  const fetchData = async () => {
 try {
  const [ordersRes, usersRes, watchesRes, perfumesRes] = await Promise.all([
    axios.get("http://localhost:3000/orders"),
    axios.get("http://localhost:3000/users"),
    axios.get("http://localhost:3000/watchlist"),
    axios.get("http://localhost:3000/Perfumelist"),
  ]);

  const apiOrders = ordersRes.data || [];
  const localOrders = JSON.parse(localStorage.getItem("orders")) || [];

  // 🧠 Merge both sources (avoid duplicates by id)
  const combinedOrders = [
    ...apiOrders,
    ...localOrders.filter(
      (localOrder) => !apiOrders.some((apiOrder) => apiOrder.id === localOrder.id)
    ),
  ];

  setOrders(combinedOrders);
  setUsers(usersRes.data || []);
  setProducts([...(watchesRes.data || []), ...(perfumesRes.data || [])]);
} catch (error) {
  console.warn("⚠️ Falling back to localStorage orders");
  const localOrders = JSON.parse(localStorage.getItem("orders")) || [];
  setOrders(localOrders);
}

  };

  fetchData();

  // ✅ Re-fetch on storage update (triggered by Checkout)
  const handleStorageChange = () => {
    const updatedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(updatedOrders);
  };

  window.addEventListener("storage", handleStorageChange);

  // Auto-refresh every 5s (still keeps axios sync if backend is available)
  const interval = setInterval(fetchData, 5000);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    clearInterval(interval);
  };
}, []);


  // ✅ Compute analytics
  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + (o.total || 0), 0),
    [orders]
  );

  const totalOrders = orders.length;
  const totalCustomers = users.length;
  const totalProducts = products.length;

  // ✅ Prepare sales trend (by month, week, year)
  const getWeekNumber = (date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
    const week1 = new Date(d.getFullYear(), 0, 4);
    return (
      1 +
      Math.round(
        ((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7
      )
    );
  };

  const salesData = useMemo(() => {
    const grouped = {};

    orders.forEach((order) => {
      const date = new Date(order.date);
      if (isNaN(date)) return;
      let key;

      if (filter === "Weekly") key = `W${getWeekNumber(date)} ${date.getFullYear()}`;
      else if (filter === "Yearly") key = `${date.getFullYear()}`;
      else key = date.toLocaleString("default", { month: "short", year: "numeric" });

      grouped[key] = (grouped[key] || 0) + order.total;
    });

    return Object.entries(grouped)
      .map(([name, sales]) => ({ name, sales }))
      .sort((a, b) => new Date(a.name) - new Date(b.name));
  }, [orders, filter]);

  // ✅ Top 5 products dynamically
  const topProducts = useMemo(() => {
    const counts = {};
    orders.forEach((order) => {
      order.items?.forEach((item) => {
        counts[item.title] = (counts[item.title] || 0) + item.quantity;
      });
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [orders]);

  const COLORS = ["#4F46E5", "#22C55E", "#F59E0B", "#EF4444", "#3B82F6"];

  return (
    <div className="analytics-container ">
      <h1 className="dashboard-title">Admin Analytics Dashboard</h1>

      {/* ✅ Summary Section */}
      <div className="summary-cards ms-sm-5">
        <div className="card revenue">
          <h2>${totalRevenue.toLocaleString()}</h2>
          <p>Total Revenue</p>
        </div>
        <div className="card orders">
          <h2>{totalOrders}</h2>
          <p>Total Orders</p>
        </div>
        <div className="card customers">
          <h2>{totalCustomers}</h2>
          <p>Total Customers</p>
        </div>
        <div className="card products">
          <h2>{totalProducts}</h2>
          <p>Total Products</p>
        </div>
      </div>

      {/* ✅ Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <div className="chart-header">
            <h2>Sales Overview</h2>
            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>Weekly</option>
              <option>Monthly</option>
              <option>Yearly</option>
            </select>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#555" />
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis stroke="#aaa" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#3B82F6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card pie">
          <h2>Top 5 Products</h2>
          {topProducts.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={topProducts}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {topProducts.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p>No product data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
