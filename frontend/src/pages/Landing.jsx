import { Link } from "react-router-dom";
import "../styles/landing.css";

export default function Landing() {
  return (
    <div className="landing">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <h1 className="fade-in">
            Smart ERP Management Platform
          </h1>
          <p className="fade-in delay">
            Manage Products, Customers, Orders & Inventory with ease.
            Built for modern businesses.
          </p>

          <div className="hero-buttons fade-in delay2">
            <Link to="/login" className="primary-btn">
              Login
            </Link>
            <Link to="/signup" className="secondary-btn">
              Sign Up
            </Link>
          </div>
        </div>

        <div className="hero-right fade-in delay3">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
            alt="ERP Dashboard"
          />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features">
        <div className="feature-card slide-up">
          <img
            src="https://images.unsplash.com/photo-1581091870627-3c1f4a9c2d2b"
            alt="Inventory"
          />
          <h3>Inventory Control</h3>
          <p>Real-time stock management & low-stock alerts.</p>
        </div>

        <div className="feature-card slide-up delay">
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4"
            alt="Orders"
          />
          <h3>Order Tracking</h3>
          <p>Manage sales & purchase orders efficiently.</p>
        </div>

        <div className="feature-card slide-up delay2">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df"
            alt="Analytics"
          />
          <h3>Business Analytics</h3>
          <p>Powerful dashboard with charts & reports.</p>
        </div>
      </section>
    </div>
  );
}