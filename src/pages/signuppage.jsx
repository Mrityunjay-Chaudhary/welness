// src/pages/Signup.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

// ✅ Background image
import BgImg from "../assets/WhatsApp Image 2025-09-07 at 00.18.10_3c6dd18c.jpg";

/* LocalStorage helpers */
const LS_USERS = "wellnest:users";
function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now()}`;
}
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

/* Password strength hint */
function passwordStrength(pw = "") {
  if (
    pw.length >= 12 &&
    /[A-Z]/.test(pw) &&
    /[0-9]/.test(pw) &&
    /[^A-Za-z0-9]/.test(pw)
  ) {
    return { score: 3, label: "Strong" };
  }
  if (
    pw.length >= 8 &&
    ((/[A-Z]/.test(pw) && /[0-9]/.test(pw)) ||
      (/[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw)))
  ) {
    return { score: 2, label: "Good" };
  }
  if (pw.length >= 6) return { score: 1, label: "Weak" };
  return { score: 0, label: "Very weak" };
}

export default function Signup() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [pwHint, setPwHint] = useState({ score: 0, label: "Very weak" });

  useEffect(() => {
    setPwHint(passwordStrength(password));
  }, [password]);

  const submit = (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!name.trim() || !email.trim() || !password) {
      return setError("Please fill all fields.");
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return setError("Please enter a valid email address.");
    }
    if (password.length < 6) {
      return setError("Password should be at least 6 characters.");
    }

    const list = loadLS(LS_USERS, []);
    if (list.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return setError("Email already registered. Please log in or use another email.");
    }

    const newUser = {
      id: uid("user"),
      name: name.trim(),
      email: email.trim(),
      password,
      role,
      family: [{ id: uid("patient"), name: name.trim(), relation: "self" }],
    };

    list.push(newUser);
    saveLS(LS_USERS, list);

    sessionStorage.setItem("wellnest:signup-msg", "Signup successful — please log in.");
    setInfo("Signup successful — redirecting to login...");

    setTimeout(() => {
      nav("/login");
    }, 800);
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
        <div className="auth-card" role="region" aria-labelledby="signup-heading">
          <h2 id="signup-heading">Create your account</h2>
          <p className="small">
            Join WellNest to securely manage appointments, records and insights.
          </p>

          {error && (
            <div className="auth-note error" role="alert" aria-live="assertive">
              {error}
            </div>
          )}
          {info && (
            <div className="auth-note success" role="status" aria-live="polite">
              {info}
            </div>
          )}

          <form className="auth-form" onSubmit={submit} noValidate>
            <label>
              <div className="field-label">Full name</div>
              <input
                className="input"
                name="name"
                aria-required="true"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
              />
            </label>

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
                  placeholder="At least 6 characters"
                  autoComplete="new-password"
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

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 8,
                }}
              >
                <div className={`pw-strength pw-${pwHint.score}`} aria-hidden>
                  <span />
                  <span />
                  <span />
                </div>
                <div className="small" aria-live="polite">
                  {pwHint.label}
                </div>
              </div>
            </label>

            <label>
              <div className="field-label">Role</div>
              <select
                className="input"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                aria-required="true"
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor (Hospital)</option>
                <option value="admin">Admin (Hospital)</option>
              </select>
            </label>

            <div className="auth-actions" style={{ marginTop: 8 }}>
              <button type="submit" className="btn btn-primary" aria-label="Sign up">
                Create account
              </button>

              <Link to="/login" className="btn btn-link" style={{ alignSelf: "center" }}>
                Already have an account?
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
