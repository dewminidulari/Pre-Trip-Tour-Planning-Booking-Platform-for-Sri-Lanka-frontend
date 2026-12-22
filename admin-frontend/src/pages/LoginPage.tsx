import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Auth.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid email or password.");
        return;
      }

      // Save auth session
      localStorage.setItem("token", data.token);
      localStorage.setItem("userRole", data.role);
      localStorage.setItem("userName", data.name);

      // Role-based redirect
      if (data.role === "SUPER_ADMIN") {
        navigate("/admin/dashboard");
      } else if (data.role === "HOTEL_MANAGER") {
        navigate("/admin/hotels");
      } else if (data.role === "TRANSPORT_EMPLOYEE") {
        navigate("/admin/transport");
      } else if (data.role === "ACTIVITY_MANAGER") {
        navigate("/admin/activities");
      } else {
        navigate("/home");
      }
    } catch {
      setError(
        "Cannot reach the server. Please ensure the backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand-panel">
          <div className="auth-brand-header">
            <div className="auth-brand-logo">CC</div>
            <div>
              <h2>Ceylon Compass</h2>
              <span>PORTAL SIGN IN</span>
            </div>
          </div>

          <div className="auth-brand-copy">
            <h3>Welcome back to Ceylon Compass.</h3>
            <p>
              Sign in with your account to access your Sri Lankan trip planner,
              hotel portal, transport module, or management console.
            </p>
          </div>
        </div>

        <div className="auth-form-panel">
          <h4 className="auth-form-title">Sign In</h4>
          <p className="auth-form-subtitle">
            Enter your credentials to continue.
          </p>

          {error && <div className="auth-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label>Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@ceyloncompass.lk"
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="auth-links">
            <span>
              New traveler? <Link to="/signup">Create an account</Link>
            </span>
            <span>
              Ceylon Compass employee?{" "}
              <Link to="/employee/register">Register as an employee</Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
