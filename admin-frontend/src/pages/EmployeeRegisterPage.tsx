import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../css/Auth.css";

type EmployeeRole = "HOTEL_MANAGER" | "TRANSPORT_MANAGER";

export default function EmployeeRegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<EmployeeRole>("HOTEL_MANAGER");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/employee-register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, role }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Employee registration failed.");
        return;
      }

      setSuccess(
        "Registration submitted! Your account is pending Super Admin approval.",
      );
      setName("");
      setEmail("");
      setPassword("");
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
              <span>EMPLOYEE ONBOARDING</span>
            </div>
          </div>

          <div className="auth-brand-copy">
            <h3>Join the Ceylon Compass Team.</h3>
            <p>
              Register your employee account for hotel, transport, or activity
              management. Once verified by a Super Admin, you can sign in to
              your dashboard.
            </p>
          </div>

          <div className="auth-role-badges">
            <span className="auth-role-pill">Hotel Manager</span>
            <span className="auth-role-pill">Transport Employee</span>
          </div>
        </div>

        <div className="auth-form-panel">
          <h4 className="auth-form-title">Employee Registration</h4>
          <p className="auth-form-subtitle">
            Accounts require Super Admin approval before first sign-in.
          </p>

          {error && <div className="auth-error">{error}</div>}
          {success && <div className="auth-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>

            <div className="auth-field">
              <label>Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="employee@ceyloncompass.lk"
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </div>

            <div className="auth-field">
              <label>Employee Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as EmployeeRole)}
              >
                <option value="HOTEL_MANAGER">Hotel Manager</option>
                <option value="TRANSPORT_EMPLOYEE">Transport Employee</option>
                <option value="ACTIVITY_MANAGER">Activity Manager</option>
              </select>
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Registration"}
            </button>
          </form>

          <div className="auth-links">
            <span>
              Already approved? <Link to="/login">Sign in here</Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
