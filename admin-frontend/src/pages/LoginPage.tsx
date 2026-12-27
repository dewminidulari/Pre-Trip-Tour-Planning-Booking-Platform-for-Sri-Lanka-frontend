import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ADMIN_TOKEN_KEY, loginAdmin } from "../services/adminAuthApi";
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
      const data = await loginAdmin(email.trim(), password);
      const payload = data?.data ?? data;

      if (!payload?.token) {
        setError("Login succeeded, but no token was returned.");
        return;
      }

      localStorage.setItem(ADMIN_TOKEN_KEY, payload.token);
      localStorage.setItem("token", payload.token);
      localStorage.setItem("userRole", payload.role ?? "");
      localStorage.setItem("userName", payload.name ?? "");
      localStorage.setItem(
        "ceyloncompass_admin_user",
        JSON.stringify({
          id: payload.id,
          name: payload.name,
          email: payload.email,
          role: payload.role,
          approved: payload.approved,
          active: payload.active,
        }),
      );

      if (payload.role === "SUPER_ADMIN") {
        navigate("/admin/dashboard");
      } else if (payload.role === "HOTEL_MANAGER") {
        navigate("/admin/hotels");
      } else if (payload.role === "TRANSPORT_EMPLOYEE") {
        navigate("/admin/transport");
      } else if (payload.role === "ACTIVITY_MANAGER") {
        navigate("/admin/activities");
      } else {
        navigate("/home");
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const status = err.response?.status;
        const backendMsg = err.response?.data?.message;

        if (!err.response) {
          setError(
            "Cannot reach the server. Check that admin-side-service (8081) is running and CORS allows http://localhost:5173.",
          );
        } else if (status === 409) {
          setError(backendMsg || "Account is pending Super Admin approval.");
        } else if (status === 401 || status === 403) {
          localStorage.removeItem(ADMIN_TOKEN_KEY);
          localStorage.removeItem("token");
          setError(backendMsg || "Invalid email or password.");
        } else {
          setError(backendMsg || "Sign in failed. Please try again.");
        }
      } else {
        setError(
          "Cannot reach the server. Please ensure the backend is running.",
        );
      }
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
              Sign in with your account to access your Sri Lankan trip planner.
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
