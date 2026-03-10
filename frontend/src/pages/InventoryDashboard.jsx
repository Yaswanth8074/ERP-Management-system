import { useEffect, useState } from "react";
import axios from "axios";
import CountUp from "react-countup";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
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

export default function InventoryDashboard() {
  const token = localStorage.getItem("token");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
    const interval = setInterval(fetchProducts, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= CALCULATIONS ================= */
  const totalProducts = products.length;
  const totalStock = products.reduce((a, b) => a + Number(b.stock), 0);
  const lowStock = products.filter(p => p.stock > 0 && p.stock < 5).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  const barData = products.slice(0, 6).map(p => ({
    name: p.name,
    stock: p.stock
  }));

  const pieData = [
    { name: "In Stock", value: products.filter(p => p.stock > 5).length },
    { name: "Low Stock", value: lowStock },
    { name: "Out of Stock", value: outOfStock }
  ];

  if (loading) return <div className="dashboard">Loading...</div>;

  return (
    <div className="dashboard">
      <h2>Inventory Dashboard</h2>

      {/* KPI CARDS */}
      <div className="dashboard-cards">

        <div className="stat-card blue">
          <h3>Total Products</h3>
          <p><CountUp end={totalProducts} duration={1.5} /></p>
        </div>

        <div className="stat-card green">
          <h3>Total Stock Units</h3>
          <p><CountUp end={totalStock} duration={1.5} /></p>
        </div>

        <div className="stat-card orange">
          <h3>Low Stock Items</h3>
          <p><CountUp end={lowStock} duration={1.5} /></p>
        </div>

      </div>

      {/* CHARTS */}
      <div className="charts-container">

        {/* Stock Bar Chart */}
        <div className="chart-box">
          <h3>Top Product Stock Levels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="stock"
                fill="#4f46e5"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stock Distribution */}
        <div className="chart-box">
          <h3>Stock Distribution</h3>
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

      {/* LOW STOCK TABLE */}
      <div className="dashboard-table">
        <h3>Low Stock Alerts</h3>
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Stock</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {products
              .filter(p => p.stock < 5)
              .map(product => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.stock}</td>
                  <td>
                    {product.stock === 0 ? (
                      <span className="badge badge-cancelled">
                        Out of Stock
                      </span>
                    ) : (
                      <span className="badge badge-pending">
                        Low Stock
                      </span>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}