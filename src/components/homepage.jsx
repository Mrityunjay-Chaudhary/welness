// src/components/Homepage.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/homepage.css";

// Replace these imports with the images you have in src/assets
import HeroImg from "../assets/IMG-20250904-WA0001.jpg";
import SmartImg from "../assets/WhatsApp Image 2025-09-04 at 01.48.23_dacc8a20.jpg";
import FamilyImg from "../assets/IMG-20250904-WA0002.jpg";
import AnalyticsImg from "../assets/IMG-20250904-WA0003.jpg";
import EmergencyImg from "../assets/IMG-20250904-WA0004.jpg";

export default function Homepage() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const heroImgRef = useRef(null);

  function onHeroLoad() {
    setHeroLoaded(true);
  }

  // Intersection observers for reveal + scroll spy
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main[id], section[id]"));
    const navLinks = Array.from(
      document.querySelectorAll(
        '.wn-nav a[href^="#"], .wn-mobile-link[href^="#"]'
      )
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.12 }
    );

    const ratios = {};
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("id");
          if (!id) return;
          ratios[id] = entry.intersectionRatio;
        });

        let bestId = null;
        let bestRatio = 0;
        Object.entries(ratios).forEach(([id, r]) => {
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        });

        if (bestId && bestRatio > 0.12) {
          navLinks.forEach((link) =>
            link.classList.toggle("active", link.hash === `#${bestId}`)
          );
        } else {
          navLinks.forEach((link) => link.classList.remove("active"));
        }
      },
      { threshold: [0, 0.12, 0.25, 0.5, 0.75], rootMargin: "-22% 0% -22% 0%" }
    );

    sections.forEach((s) => {
      revealObserver.observe(s);
      spyObserver.observe(s);
      ratios[s.getAttribute("id")] = 0;
    });

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
    };
  }, []);

  function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      alert("Please fill name, email and message.");
      return;
    }
    form.reset();
    alert("Thanks — we received your message. We'll reply shortly.");
  }

  return (
    <div className="homepage-root">
      {/* HERO */}
      <main id="home" className="hp-hero-full" role="main" aria-labelledby="hp-heading">
        <div className="hp-hero-overlay">
          <h1 id="hp-heading" className="hp-title">
            Making Health <span className="hp-accent">Care Better</span> Together.
          </h1>

          <p className="hp-sub">
            Book smart appointments, manage family records securely, and receive clear analytics —
            everything you need to make informed care decisions.
          </p>

          <div className="hp-ctas">
            <Link to="/signup" className="btn btn-primary">
              Get Started
            </Link>
            <a href="#services" className="btn btn-outline">
              View Services
            </a>
          </div>
        </div>

        <img
          ref={heroImgRef}
          src={HeroImg}
          alt="Doctor helping patient — WellNest preview"
          onLoad={onHeroLoad}
          className={`hp-hero-bg ${heroLoaded ? "is-visible" : ""}`}
        />
      </main>

      {/* SERVICES STRIP */}
      <section id="services" className="services-strip container" aria-label="Services preview">
        <div className="services-inner">
          <article className="service-card">
            <div className="service-icon">🗓</div>
            <h3>Smart Appointments</h3>
            <p>Suggests optimal times, automated reminders and easy rescheduling.</p>
            <a href="#smart" className="link-small">
              Learn more →
            </a>
          </article>

          <article className="service-card">
            <div className="service-icon">🔐</div>
            <h3>Family Records</h3>
            <p>Encrypted, shareable medical records for families under one account.</p>
            <a href="#family" className="link-small">
              Learn more →
            </a>
          </article>

          <article className="service-card">
            <div className="service-icon">📊</div>
            <h3>Analytics</h3>
            <p>Visual trends and clear insights from routine health checks.</p>
            <a href="#analytics" className="link-small">
              Learn more →
            </a>
          </article>
        </div>
      </section>

      {/* FEATURES */}
      <section id="smart" className="feature-panel container">
        <div className="feature-panel-inner">
          <div className="fp-left">
            <div className="fp-kicker">Smart Appointments</div>
            <h2 className="fp-title">Schedule, reschedule and get reminders</h2>
            <p className="fp-desc">
              The Smart Appointments flow suggests optimal times, sends reminders, and allows quick
              rescheduling or cancellations so you never miss a checkup.
            </p>
            <div className="fp-actions">
              <a href="#family" className="btn btn-primary">
                Next: Family Records
              </a>
            </div>
          </div>
          <div className="fp-right">
            <div className="fp-card">
              <img src={SmartImg} alt="Smart appointment scheduling" />
            </div>
          </div>
        </div>
      </section>

      <section id="family" className="feature-panel container">
        <div className="feature-panel-inner reverse">
          <div className="fp-left">
            <div className="fp-kicker">Family Records</div>
            <h2 className="fp-title">Encrypted records for loved ones</h2>
            <p className="fp-desc">
              Store and view encrypted medical documents for multiple family members under one
              account.
            </p>
            <div className="fp-actions">
              <a href="#analytics" className="btn btn-primary">
                Next: Analytics
              </a>
            </div>
          </div>
          <div className="fp-right">
            <div className="fp-card">
              <img src={FamilyImg} alt="Family medical records preview" />
            </div>
          </div>
        </div>
      </section>

      <section id="analytics" className="feature-panel container">
        <div className="feature-panel-inner">
          <div className="fp-left">
            <div className="fp-kicker">Analytics</div>
            <h2 className="fp-title">Insights from routine checkups</h2>
            <p className="fp-desc">
              Visualize trends (BP, glucose, weight) and receive clear insights to spot early
              changes.
            </p>
            <div className="fp-actions">
              <a href="#emergency" className="btn btn-primary">
                Next: Emergency Care
              </a>
            </div>
          </div>
          <div className="fp-right">
            <div className="fp-card">
              <img src={AnalyticsImg} alt="Health analytics dashboard" />
            </div>
          </div>
        </div>
      </section>

      <section id="emergency" className="feature-panel container">
        <div className="feature-panel-inner reverse">
          <div className="fp-left">
            <div className="fp-kicker">Emergency Care</div>
            <h2 className="fp-title">One-tap SOS & quick access</h2>
            <p className="fp-desc">
              One-tap SOS, saved emergency contacts and nearest hospital details so help reaches you
              faster when it matters most.
            </p>
          </div>
          <div className="fp-right">
            <div className="fp-card">
              <img src={EmergencyImg} alt="Emergency quick actions preview" />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="hp-about container">
        <div className="about-grid">
          <div className="about-media">
            <div className="about-card">
              <img src={HeroImg} alt="Care team" />
            </div>
          </div>

          <div className="about-body">
            <h2 className="section-title">About WellNest</h2>
            <p className="about-lead">Making healthcare easier and safer for families.</p>
            <p>
              WellNest is built around security and ease-of-use. We help families coordinate care,
              share essential documents, and make smarter decisions using privacy-preserving
              analytics.
            </p>

            <div className="values">
              <div className="value">
                <strong>Patient-first</strong>
                <p>Design decisions focused on clarity and trust.</p>
              </div>
              <div className="value">
                <strong>Secure by design</strong>
                <p>Client-side encryption and clear sharing controls.</p>
              </div>
              <div className="value">
                <strong>Actionable insights</strong>
                <p>Analytics that help families spot trends and act early.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="hp-contact container">
        <div className="contact-grid">
          <div className="contact-panel">
            <h2 className="section-title">Get in touch</h2>
            <p className="about-body">
              Questions? Need a demo? Fill the form and we'll get right back.
            </p>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                <span className="sr-only">Name</span>
                <input name="name" type="text" placeholder="Your name" required />
              </label>

              <label>
                <span className="sr-only">Email</span>
                <input name="email" type="email" placeholder="you@domain.com" required />
              </label>

              <label>
                <span className="sr-only">Message</span>
                <textarea name="message" rows="5" placeholder="How can we help?" required />
              </label>

              <div style={{ display: "flex", gap: 12 }}>
                <button type="submit" className="btn btn-primary">
                  Send Message
                </button>
                <a href="mailto:hello@wellnest.example" className="btn btn-outline">
                  Email Us
                </a>
              </div>
            </form>
          </div>

          {/* MAP INTEGRATION */}
          <div className="contact-map">
            <iframe
              title="WellNest Office Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d29364.061839859638!2d76.86062079999999!3d23.078502399999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1757184850712!5m2!1sen!2sin"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
        </div>
        </div>
      </section>

      <div style={{ height: 40 }} />
    </div>
  );
}
