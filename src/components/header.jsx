// src/components/Header.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Header.css";

// Import the logo
import WellnestLogo from "../assets/Wellnest.svg";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`wn-header ${scrolled ? "scrolled" : ""}`}>
      <div className="wn-header-inner container">
        {/* Brand / Logo */}
        <a href="#home" className="wn-brand">
          <img
            src={WellnestLogo}
            alt="Wellnest Logo"
            className="wn-logo-img"
          />
        </a>

        {/* Navigation */}
        <nav className="wn-nav">
          <a href="#home" className="wn-nav-item">
            Home
          </a>
          <a href="#services" className="wn-nav-item">
            Services
          </a>
          <a href="#about" className="wn-nav-item">
            About
          </a>
          <a href="#contact" className="wn-nav-item">
            Contact
          </a>
        </nav>

        {/* Actions */}
        <div className="wn-utilities">
          <Link to="/login" className="wn-action ghost">
            Log in
          </Link>
          <Link to="/signup" className="wn-cta">
            Get Started
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className={`wn-hamburger ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="wn-mobile">
          <div className="wn-mobile-nav container">
            <a
              href="#home"
              className="wn-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="wn-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#services"
              className="wn-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#contact"
              className="wn-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
            <Link
              to="/signup"
              className="wn-mobile-cta"
              onClick={() => setMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
