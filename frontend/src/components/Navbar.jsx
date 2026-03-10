export default function Navbar() {
  const role = localStorage.getItem("role");

  return (
    <div style={{
      height: "60px",
      background: "white",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px"
    }}>
      <h3>ERP Management System</h3>
      <div>
        <span style={{ fontWeight: "500" }}>
          Role: {role}
        </span>
      </div>
    </div>
  );
}