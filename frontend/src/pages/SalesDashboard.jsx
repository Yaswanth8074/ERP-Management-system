import { useEffect, useState } from "react";
import axios from "axios";
import CountUp from "react-countup";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import "../styles/dashboard.css";

const COLORS = ["#22c55e", "#f97316", "#ef4444"];

export default function SalesDashboard() {
  const token = localStorage.getItem("token");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:5000/api/orders", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setOrders(res.data);
    setLoading(false);
  };

  const totalRevenue = orders.reduce((a, b) => a + Number(b.total), 0);
  const completed = orders.filter(o => o.status === "Completed").length;
  const pending = orders.filter(o => o.status === "Pending").length;
  const cancelled = orders.filter(o => o.status === "Cancelled").length;

  const monthlyData = [
    { month: "Jan", revenue: 10000 },
    { month: "Feb", revenue: 15000 },
    { month: "Mar", revenue: 18000 },
    { month: "Apr", revenue: 22000 },
    { month: "May", revenue: 20000 }
  ];

  const pieData = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending },
    { name: "Cancelled", value: cancelled }
  ];

  if (loading) return <div className="dashboard">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Sales Dashboard</h2>

      {/* KPI CARDS */}
      <div className="dashboard-cards">

        <div className="stat-card green">
          <h3>Total Revenue</h3>
          <p>₹<CountUp end={totalRevenue} duration={1.5} /></p>
        </div>

        <div className="stat-card blue">
          <h3>Total Orders</h3>
          <p><CountUp end={orders.length} duration={1.5} /></p>
        </div>

        <div className="stat-card orange">
          <h3>Completed Orders</h3>
          <p><CountUp end={completed} duration={1.5} /></p>
        </div>

      </div>

      {/* CHARTS */}
      <div className="charts-container">

        {/* Revenue Trend */}
        <div className="chart-box">
          <h3>Monthly Sales Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#22c55e"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status Pie */}
        <div className="chart-box">
          <h3>Order Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={100} label>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* RECENT ORDERS */}
      <div className="dashboard-table">
        <h3>Recent Orders</h3>
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.slice(-5).map(order => (
              <tr key={order._id}>
                <td>{order.customer}</td>
                <td>{order.product?.name}</td>
                <td>₹{order.total}</td>
                <td>
                  <span className={`badge badge-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}