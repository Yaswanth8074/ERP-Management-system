import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      const role = res.data.role;

      if (role === "Admin") navigate("/admin");
      else if (role === "Sales") navigate("/sales");
      else if (role === "Inventory") navigate("/inventory");

    } catch {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div className="login-container">

      <form className="login-box fade-in" onSubmit={handleLogin}>
        <h2>Welcome Back </h2>
        <p className="subtitle">Login to your ERP account</p>

        {error && <div className="error-msg">{error}</div>}

        <input
          type="email"
          placeholder="Email Address"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </span>
        </div>

        <button className="primary-btn full-width" disabled={loading}>
          {loading ? <Loader2 className="spin" size={18} /> : "Login"}
        </button>

        <p className="auth-footer">
          New user? <Link to="/signup">Signup</Link>
        </p>
      </form>

    </div>
  );
}