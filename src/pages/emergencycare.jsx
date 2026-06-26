// src/pages/EmergencyCare.jsx
import React, { useState, useEffect } from "react";
import "../styles/emergency.css";

export default function EmergencyCare() {
  // helper to produce a price in the requested range
  const priceInRange = (min = 3500, max = 10000) => Math.floor(Math.random() * (max - min + 1)) + min;
  const bedsCountInRange = (min = 8, max = 41) => Math.floor(Math.random() * (max - min + 1)) + min;

  const [beds, setBeds] = useState([
  { id: 1, hospital: "Apollo Sage Hospital", available: true, price: priceInRange(), bedsAvailable: bedsCountInRange() },
  { id: 2, hospital: "Jawaharlal Nehru Cancer Hospital", available: false, price: priceInRange(), bedsAvailable: bedsCountInRange() },
  { id: 3, hospital: "Narmada Trauma Centre", available: true, price: priceInRange(), bedsAvailable: bedsCountInRange() },
  { id: 4, hospital: "Bansal Hospital", available: true, price: priceInRange(), bedsAvailable: bedsCountInRange() },
  { id: 5, hospital: "AIIMS Hospital", available: false, price: priceInRange(), bedsAvailable: bedsCountInRange() },
  { id: 6, hospital: "City Hospital", available: true, price: priceInRange(), bedsAvailable: bedsCountInRange() },
  ]);

  const [booked, setBooked] = useState([]);

  // restore bookings from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('wellnest:bookings');
      if (raw) setBooked(JSON.parse(raw));
    } catch (e) {
      // ignore
    }
  }, []);

  const bookBed = (id) => {
  // Prevent user from booking more than one bed
  if (booked.length > 0) return;

  const bed = beds.find((b) => b.id === id);
  if (!bed || !bed.available) return;

    // decrement available beds for that hospital
    const updatedBeds = beds.map((b) => {
      if (b.id !== id) return b;
      const nextCount = Math.max(0, (b.bedsAvailable || 0) - 1);
      return {
        ...b,
        bedsAvailable: nextCount,
        available: nextCount > 0,
      };
    });

    const bookedItem = { ...bed, bookedAt: new Date() };
    const nextBooked = [...booked, bookedItem];
    setBooked(nextBooked);
    setBeds(updatedBeds);
    try { localStorage.setItem('wellnest:bookings', JSON.stringify(nextBooked)); } catch (e) {}
  };

  const cancelBooking = (id) => {
    const remaining = booked.filter((b) => b.id !== id);
    // restore bed counts for the cancelled hospital
    const restoredBeds = beds.map((b) => {
      if (b.id !== id) return b;
      return { ...b, bedsAvailable: (b.bedsAvailable || 0) + 1, available: true };
    });
    setBooked(remaining);
    setBeds(restoredBeds);
    try { localStorage.setItem('wellnest:bookings', JSON.stringify(remaining)); } catch (e) {}
  };

  return (
    <div className="emergency-panel">
      <h2>Emergency Bed Availability</h2>

      <div className="emergency-card">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">Hospitals Near You</h3>
            <div className="panel-sub">Select a hospital and book a bed instantly</div>
          </div>
        </div>

        <div className="emergency-list">
          {beds.map((b) => (
            <div key={b.id} className={`emer-item ${b.available ? "status-available" : "status-unavailable"}`}>
              <div className="emer-left">
                <div className="emer-left-row">
                  <div>
                    <div className="emer-name">{b.hospital}</div>
                    <div className="emer-meta">
                      <span className={b.available ? "status-available" : "status-unavailable"}>
                        {b.available ? `Beds Available • ${b.bedsAvailable}` : "No Beds Available"}
                      </span>
                      <span className="price-tag">₹{b.price}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="emer-actions">
                {b.available ? (
                  booked.length === 0 ? (
                    <button className="emer-btn" onClick={() => bookBed(b.id)}>
                      Book Bed Now • ₹{b.price}
                    </button>
                  ) : (
                    <span className="emer-meta">Booking limit reached</span>
                  )
                ) : (
                  <span className="emer-meta">Not Available</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {booked.length > 0 && (
        <div className="emergency-card">
          <h3>Your Emergency Bookings</h3>
          <ul className="emergency-list">
            {booked.map((b) => (
                <li key={b.id} className="emer-item status-available">
                  <div className="emer-left">
                    <div className="emer-name">{b.hospital}</div>
                    <div className="emer-meta">✔ Booked • <span className="price-tag">₹{b.price}</span></div>
                  </div>
                  <div className="emer-actions">
                    <button className="emer-btn ghost" onClick={() => cancelBooking(b.id)}>Cancel</button>
                  </div>
                </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
