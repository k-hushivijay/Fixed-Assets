import React, { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import "../styles/Login.css";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.username === "admin" && form.password === "admin") {
      onLogin();
    } else {
      setError("Invalid username or password");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-title">HCG</h1>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <FaUser className="input-icon" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" className="login-button">Sign In</button>

          <div className="links">
            <a href="#" className="forgot">Forgot password?</a>
            <span className="divider">|</span>
            <a href="#" className="register"> Register</a>
          </div>
        </form>
      </div>
    </div>
  );
}
