import { Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, Users, ShoppingCart, LogOut } from "lucide-react";
import { useState } from "react";
import "../styles/sidebar.css";

export default function Sidebar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <h2>ERP</h2>
        <button onClick={() => setCollapsed(!collapsed)}>☰</button>
      </div>

      <nav>
       {/* DASHBOARD LINK FOR ALL ROLES */}

{role === "Admin" && (
  <Link to="/admin">
    <LayoutDashboard size={18} />
    <span>Dashboard</span>
  </Link>
)}

{role === "Sales" && (
  <Link to="/sales">
    <LayoutDashboard size={18} />
    <span>Dashboard</span>
  </Link>
)}

{role === "Inventory" && (
  <Link to="/inventory">
    <LayoutDashboard size={18} />
    <span>Dashboard</span>
  </Link>
)}

        {(role === "Admin" || role === "Inventory") && (
          <Link to="/products">
            <Package size={18} />
            <span>Products</span>
          </Link>
        )}

        {(role === "Admin" || role === "Sales") && (
          <Link to="/customers">
            <Users size={18} />
            <span>Customers</span>
          </Link>
        )}

        {(role === "Admin" || role === "Sales") && (
          <Link to="/orders">
            <ShoppingCart size={18} />
            <span>Orders</span>
          </Link>
        )}
      </nav>

      <button className="logout-btn" onClick={logout}>
        <LogOut size={18} /> Logout
      </button>
    </div>
  );
}