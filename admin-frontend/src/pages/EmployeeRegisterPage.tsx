import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { registerEmployee } from "../services/adminAuthApi";
import "../css/Auth.css";

type EmployeeRole = "HOTEL_MANAGER" | "TRANSPORT_EMPLOYEE" | "ACTIVITY_MANAGER";

export default function EmployeeRegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
      const data = await registerEmployee({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        role,
      });

      setSuccess(
        data?.message ||
          "Registration submitted! Your account is pending Super Admin approval.",
      );
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message || "Employee registration failed.",
        );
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
        </div>

        <div className="auth-form-panel">
          <h4 className="auth-form-title">Employee Registration</h4>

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
              <label>Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+94771234567"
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
