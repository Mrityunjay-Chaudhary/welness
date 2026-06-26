// src/pages/Login.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

// ✅ Import background image
import BgImg from "../assets/WhatsApp Image 2025-09-07 at 00.18.10_3c6dd18c.jpg";

const LS_USERS = "wellnest:users";
const LS_SESSION = "wellnest:session";

function loadLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function saveLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const msg = sessionStorage.getItem("wellnest:signup-msg");
    if (msg) {
      setInfo(msg);
      sessionStorage.removeItem("wellnest:signup-msg");
    }
  }, []);

  const submit = (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!email.trim() || !password) {
      return setError("Please enter email and password.");
    }

    const users = loadLS(LS_USERS, []);
    const user = users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );

    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    // ✅ set session with role
    const activePatientId =
      (user.family && user.family[0] && user.family[0].id) || user.id;

    const session = {
      userId: user.id,
      role: user.role || "patient",
      activePatientId,
    };

    saveLS(LS_SESSION, session);

    nav("/app"); // success → dashboard
  };

  return (
    <div
      className="auth-wrap"
      style={{
        backgroundImage: `url(${BgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      {/* Overlay box */}
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.9)",
          borderRadius: "12px",
          padding: "2rem",
          maxWidth: 420,
          width: "100%",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        }}
      >
        <div className="auth-card" role="region" aria-labelledby="login-heading">
          <h2 id="login-heading">Log in</h2>
          <p className="small">
            Enter your credentials to access your WellNest account.
          </p>

          {info && (
            <div className="auth-note success" role="status" aria-live="polite">
              {info}
            </div>
          )}
          {error && (
            <div className="auth-note error" role="alert" aria-live="assertive">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={submit} noValidate>
            <label>
              <div className="field-label">Email</div>
              <input
                className="input"
                name="email"
                type="email"
                aria-required="true"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="username"
              />
            </label>

            <label>
              <div className="field-label">Password</div>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  className="input"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  aria-required="true"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="btn btn-ghost"
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((v) => !v)}
                  title={showPassword ? "Hide password" : "Show password"}
                  style={{ minWidth: 44 }}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>

            <div className="auth-actions">
              <button type="submit" className="btn btn-primary" aria-label="Login">
                Login
              </button>
              <Link
                to="/signup"
                className="btn btn-link"
                style={{ alignSelf: "center" }}
              >
                Sign up
              </Link>
            </div>
          </form>

          <div className="auth-help" style={{ marginTop: 12 }}>
            Forgot password?
          </div>
        </div>
      </div>
    </div>
  );
}
