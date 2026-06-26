// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Components
import Header from "./components/Header";
import Homepage from "./components/Homepage";

// Pages
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import PatientDashboard from "./pages/patientdashboard";

// Global styles
import "./styles/Header.css";
import "./styles/Homepage.css";
import "./styles/auth.css";
import "./styles/dashboard.css";
import "./styles/appointments.css";

// Wrapper so we can use useLocation
function AppContent() {
  const location = useLocation();

  // Hide header on dashboard, login, and signup routes
  const hideHeader =
    location.pathname.startsWith("/app") ||
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideHeader && <Header />}

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/app" element={<PatientDashboard />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
