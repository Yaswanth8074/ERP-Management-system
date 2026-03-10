import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "../styles/dashboard.css";

// import "../styles.css";

const data = [
  { name: "Products", value: 120 },
  { name: "Orders", value: 80 },
  { name: "Customers", value: 60 },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <h2 className="dashboard-title">ERP Dashboard</h2>

      {/* Stat Cards */}
      <div className="dashboard-cards">
        <div className="stat-card blue">
          <h3>Products</h3>
          <p>120</p>
        </div>

        <div className="stat-card green">
          <h3>Orders</h3>
          <p>80</p>
        </div>

        <div className="stat-card orange">
          <h3>Customers</h3>
          <p>60</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="chart-box">
        <h3>Business Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#4f46e5" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
