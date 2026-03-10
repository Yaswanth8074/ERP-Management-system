import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import Landing from "./pages/Landing";   // ✅ NEW
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import AdminDashboard from "./pages/AdminDashboard";
import SalesDashboard from "./pages/SalesDashboard";
import InventoryDashboard from "./pages/InventoryDashboard";

import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";

// ✅ Role-Based Protected Route
const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) return <Navigate to="/login" />;

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/login" />;
  }

  return children;
};

// ✅ Layout with Sidebar
const Layout = ({ children }) => (
  <>
    <Sidebar />
    <div style={{ marginLeft: "240px", padding: "20px" }}>
      {children}
    </div>
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Landing />} />   {/* ✅ Landing Page */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* SALES DASHBOARD */}
        <Route
          path="/sales"
          element={
            <ProtectedRoute allowedRoles={["Sales"]}>
              <Layout>
                <SalesDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* INVENTORY DASHBOARD */}
        <Route
          path="/inventory"
          element={
            <ProtectedRoute allowedRoles={["Inventory"]}>
              <Layout>
                <InventoryDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Inventory"]}>
              <Layout>
                <Products />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* CUSTOMERS */}
        <Route
          path="/customers"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Sales"]}>
              <Layout>
                <Customers />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* ORDERS */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Sales"]}>
              <Layout>
                <Orders />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* 404 PAGE */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;