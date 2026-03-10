import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <>
      <Sidebar />

      <div style={{ marginLeft: "240px" }}>
        <Navbar />

        <div className="page-container">
          {children}
        </div>
      </div>
    </>
  );
}