// src/pages/DashboardLayout.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
import Logo from "../assets/Wellnest (1).svg"; // ✅ import the SVG logo

export default function DashboardLayout({ tabs = [] }) {
  const [active, setActive] = useState(tabs.length ? tabs[0].id : null);
  const nav = useNavigate();

  const ActiveComponent =
    (tabs.find((t) => t.id === active) || {}).component || null;

  function handleLogout() {
    localStorage.removeItem("wellnest:session");
    nav("/"); // 🔹 redirect to homepage instead of login
  }

  function FallbackIcon({ label = "" }) {
    return (
      <div className="fallback-icon" aria-hidden>
        {label ? label.charAt(0).toUpperCase() : "•"}
      </div>
    );
  }

  return (
    <div className="dashboard-root" role="application" aria-label="WellNest dashboard">
      {/* Global header (top bar) */}
      <header className="dashboard-header">
        <div className="header-left">
          {/* ✅ Only the logo now */}
          <img src={Logo} alt="WellNest" className="header-logo" />
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="billing-btn" onClick={() => setActive('bill')} title="Billing" aria-label="Billing">Billing</button>
          <button
            className="logout-btn"
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Body below header */}
      <div className="dashboard-body">
        {/* Sidebar */}
        <aside
          className="dashboard-sidebar"
          aria-label="Primary navigation"
          tabIndex="0"
        >
          <nav className="sidebar-nav" role="navigation" aria-label="Main">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`sidebar-tab ${active === tab.id ? "active" : ""}`}
                onClick={() => setActive(tab.id)}
                title={tab.label}
                aria-current={active === tab.id ? "page" : undefined}
              >
                <span className="tab-icon" aria-hidden>
                  {tab.icon ? tab.icon : <FallbackIcon label={tab.label} />}
                </span>

                <span className="tab-label">
                  <span className="tab-title">{tab.label}</span>
                  {tab.meta && <span className="tab-meta">{tab.meta}</span>}
                </span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="dashboard-main" role="main">
          <div className="dashboard-main-inner">
            {ActiveComponent ? (
              <ActiveComponent />
            ) : (
              <div className="empty-state">Select a tab</div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
