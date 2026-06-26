// src/pages/SmartAppointments.jsx
import React, { useState, useEffect } from "react";
import "../styles/appointments.css";

export default function SmartAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({ hospital: "", doctor: "", type: "", customType: "", date: "", time: "", notes: "", patient: "self" });
  const [role, setRole] = useState("patient");
  const [patients, setPatients] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [showAllSlots, setShowAllSlots] = useState(false);

  // Load from storage
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("wellnest:appointments") || "[]");
      if (Array.isArray(stored)) setAppointments(stored);

      const family = JSON.parse(localStorage.getItem("wellnest:familyMembers") || "[]");
      setPatients(family.map((m) => m.name));
    } catch {
      setAppointments([]);
      setPatients([]);
    }

    const session = JSON.parse(localStorage.getItem("wellnest:session") || "{}");
    if (session?.role) setRole(session.role);

    setHasLoaded(true);
  }, []);

  // simple hospital -> doctors map (inferred list)
  const hospitals = [
  { id: 'apollo', name: 'Apollo Hospitals', doctors: ['Amit Kumar', 'Sonal Mehta'], availability: { } },
  { id: 'aiims', name: 'AIIMS', doctors: ['Arjun Rao', 'Meera Iyer'], availability: { } },
  { id: 'apollo-sage', name: 'Apollo Sage Hospital', doctors: ['Kavita Bhatt', 'Manoj Nair'], availability: { } },
  { id: 'bansal', name: 'Bansal Hospital', doctors: ['Rakesh Bansal', 'Neelam Gupta'], availability: { } },
  { id: 'bhopal-memorial', name: 'Bhopal Memorial Hospital & Research Centre', doctors: ['Suresh Verma', 'Anjali Sharma'], availability: { } },
  { id: 'jnc', name: 'Jawaharlal Nehru Cancer Hospital and Research Centre', doctors: ['Priya Nair', 'Vikram Rao'], availability: { } },
  { id: 'siddhanta-redcross', name: 'Siddhanta Redcross Superspeciality Hospital', doctors: ['Siddharth Patil', 'Ritu Malhotra'], availability: { } },
  { id: 'fortis', name: 'Fortis Hospital', doctors: ['Neha Sharma', 'Karan Singh'], availability: { } },
  ];

  const appointmentTypes = [
    'General Medicine',
    'Cardiology',
    'Orthopedics',
    'Dermatology',
    'ENT',
    'Pediatrics',
    'Gynecology',
    'Psychiatry',
    'Neurology',
    'Ophthalmology',
    'Urology',
    'Other'
  ];

  // simplified: no recurrence options

  // Produce an expanded availability map for a hospital by merging static availability
  // with generated slots for the next N days so more dates/times appear.
  const getHospitalAvailability = (hospitalId, days = 3) => {
    const h = hospitals.find((x) => x.id === hospitalId);
    const base = h?.availability || {};
    const out = { ...base };
  // morning-focused times (about 7-8 options)
  const defaultTimes = ['07:00','07:30','08:00','08:30','09:00','09:30','10:00','10:30'];
    const today = new Date();
    for (let i = 0; i < days; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const key = `${yyyy}-${mm}-${dd}`;
      if (!out[key]) {
        out[key] = [...defaultTimes];
      } else {
        // merge and dedupe
        const merged = Array.from(new Set([...(out[key] || []), ...defaultTimes]));
        out[key] = merged;
      }
    }
    return out;
  };

  // Save to storage
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("wellnest:appointments", JSON.stringify(appointments));
    }
  }, [appointments, hasLoaded]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addAppointment = (e) => {
    e.preventDefault();
    const chosenType = form.type === 'Other' ? (form.customType || '') : form.type;
    if (!form.hospital || !form.doctor || !chosenType || !form.date || !form.time) return;

    setAppointments((prev) => [
      ...prev,
      {
        id: Date.now(),
        hospital: form.hospital,
        doctor: form.doctor,
        type: chosenType,
        date: form.date,
        time: form.time,
        notes: form.notes,
        patient: form.patient,
        status: "pending",
        charge: 500,
      },
    ]);

  setForm({ hospital: "", doctor: "", type: "", customType: "", date: "", time: "", notes: "", patient: "self" });
  };

  const cancelAppointment = (id) => {
    setAppointments((prev) => prev.filter((appt) => appt.id !== id));
  };

  const acceptAppointment = (id) => {
    setAppointments((prev) => prev.map((appt) => (appt.id === id ? { ...appt, status: "accepted" } : appt)));
  };

  const rejectAppointment = (id) => {
    setAppointments((prev) => prev.map((appt) => (appt.id === id ? { ...appt, status: "rejected" } : appt)));
  };

  return (
    <div className="appt-panel">
      {/* PATIENT VIEW */}
      {role === "patient" && (
        <>
          <div className="appt-card">
            <h2>Schedule Appointment</h2>
            <form className="appt-form" onSubmit={addAppointment}>
              <select name="patient" value={form.patient} onChange={handleChange} required>
                <option value="self">Self</option>
                {patients.map((p, i) => (
                  <option key={i} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              {/* Hospital selector */}
              <select name="hospital" value={form.hospital} onChange={handleChange} required>
                <option value="">Choose hospital</option>
                {hospitals.map((h) => (
                  <option key={h.id} value={h.id}>{h.name}</option>
                ))}
              </select>
              {/* Doctor selector - populated by selected hospital */}
              <select name="doctor" value={form.doctor} onChange={handleChange} required>
                <option value="">Choose doctor</option>
                {(hospitals.find(h => h.id === form.hospital)?.doctors || []).map((d, i) => (
                  <option key={i} value={d}>{d}</option>
                ))}
              </select>
              <select name="type" value={form.type} onChange={handleChange} required>
                <option value="">Choose appointment type</option>
                {appointmentTypes.map((t, i) => (
                  <option key={i} value={t}>{t}</option>
                ))}
              </select>
              {form.type === 'Other' && (
                <input type="text" name="customType" placeholder="Enter appointment type" value={form.customType || ''} onChange={handleChange} />
              )}
              {/* If hospital has availability, show selects; otherwise fallback to native inputs */}
              {hospitals.find(h => h.id === form.hospital) ? (
                (() => {
                  const avail = getHospitalAvailability(form.hospital, 14);
                  return (
                    <>
                      <select name="date" value={form.date} onChange={handleChange} required>
                        <option value="">Choose date</option>
                        {Object.keys(avail).map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                      <select name="time" value={form.time} onChange={handleChange} required disabled={!form.date}>
                        <option value="">Choose time</option>
                        {(avail[form.date] || []).map((t, i) => (
                          <option key={i} value={t}>{t}</option>
                        ))}
                      </select>
                    </>
                  );
                })()
              ) : (
                <>
                  <input type="date" name="date" value={form.date} onChange={handleChange} required />
                  <input type="time" name="time" value={form.time} onChange={handleChange} required />
                </>
              )}

              {/* Compact quick-pick slots under date/time (shows after hospital selected) */}
              {form.hospital && hospitals.find(h=>h.id===form.hospital) && (() => {
                const avail = getHospitalAvailability(form.hospital, 14);
                const all = Object.entries(avail).flatMap(([date, times]) => times.map((t) => ({ date, time: t })));
                const visible = showAllSlots ? all : all.slice(0, 4);
                return (
                  <div className="slot-compact">
                    {visible.map((s, i) => (
                      <button key={i} type="button" className="slot-btn" onClick={() => setForm(f => ({ ...f, date: s.date, time: s.time }))}>
                        {s.date} • {s.time}
                      </button>
                    ))}
                    {all.length > 4 && (
                      <button type="button" className="slot-more" onClick={() => setShowAllSlots(v => !v)}>{showAllSlots ? 'Less' : `More (${all.length - 4})`}</button>
                    )}
                  </div>
                );
              })()}

              <textarea name="notes" placeholder="Notes (optional)" value={form.notes} onChange={handleChange} rows="2" />
              <button type="submit" className="appt-btn primary">Add Appointment</button>
            </form>
          </div>

          <div className="appt-card">
            <h2>My Appointments</h2>
            {appointments.length === 0 ? (
              <p className="no-appts">No appointments scheduled yet.</p>
            ) : (
              <div className="appt-list">
                {appointments.map((appt) => (
                  <div key={appt.id} className="appt-item">
                    <div className="appt-left">
                      <div className="appt-time">{appt.date} at {appt.time}</div>
                      <div>
                        <strong>{appt.type}</strong>
                        <div className="appt-meta">Hospital: {hospitals.find(h => h.id === appt.hospital)?.name || appt.hospital}</div>
                        <div className="appt-meta">with Dr. {appt.doctor.replace(/^Dr\.\s*/i, '')}</div>
                        <div className="appt-meta">Patient: {appt.patient}</div>
                        {appt.recurrence && appt.recurrence.freq && appt.recurrence.freq !== 'none' && (
                          <div className="appt-meta">Repeats: {appt.recurrence.freq}{appt.recurrence.until ? ` until ${appt.recurrence.until}` : ''}</div>
                        )}
                        {appt.notes && <div className="appt-meta">📝 {appt.notes}</div>}
                        <div className="appt-meta">Status: {appt.status}</div>
                      </div>
                    </div>
                    <div className="appt-actions">
                      <button className="appt-btn danger" onClick={() => cancelAppointment(appt.id)}>Cancel</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          
        </>
      )}

      {/* DOCTOR VIEW */}
      {role === "doctor" && (
        <div className="appt-card">
          <h2>Incoming Appointment Requests</h2>
          {appointments.length === 0 ? (
            <p className="no-appts">No appointment requests yet.</p>
          ) : (
            <div className="appt-list">
              {appointments.map((appt) => (
                <div key={appt.id} className="appt-item">
                  <div className="appt-left">
                    <div className="appt-time">{appt.date} at {appt.time}</div>
                    <div>
                      <strong>{appt.type}</strong>
                      <div className="appt-meta">Requested by: {appt.patient}</div>
                      <div className="appt-meta">Doctor: Dr. {appt.doctor.replace(/^Dr\.\s*/i, '')}</div>
                      {appt.notes && <div className="appt-meta">📝 {appt.notes}</div>}
                      <div className="appt-meta">Status: {appt.status}</div>
                    </div>
                  </div>
                  <div className="appt-actions">
                    {appt.status === "pending" ? (
                      <>
                        <button className="appt-btn primary" onClick={() => acceptAppointment(appt.id)}>Accept</button>
                        <button className="appt-btn danger" onClick={() => rejectAppointment(appt.id)}>Reject</button>
                      </>
                    ) : (
                      <span className="appt-meta">Already {appt.status}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
