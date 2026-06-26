// src/pages/PatientRecords.jsx
import React, { useState, useEffect } from "react";
import "../styles/records.css";

export default function PatientRecords() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ date: "", type: "", notes: "", file: null, patient: "self" });
  const [role, setRole] = useState("patient");
  const [patients, setPatients] = useState(["self"]);
  const [selectedPatient, setSelectedPatient] = useState("self"); // for dropdown filter
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load records + family members
  useEffect(() => {
    try {
      const storedRecords = JSON.parse(localStorage.getItem("wellnest:records") || "[]");
      if (Array.isArray(storedRecords)) setRecords(storedRecords);

      const family = JSON.parse(localStorage.getItem("wellnest:familyMembers") || "[]");
      const names = ["self", ...family.map((m) => m.name)];
      setPatients(names);
      setSelectedPatient("self");
    } catch {
      setRecords([]);
      setPatients(["self"]);
    }

    const session = localStorage.getItem("wellnest:session");
    if (session) {
      try {
        const parsed = JSON.parse(session);
        if (parsed.role) setRole(parsed.role);
      } catch {}
    }

    setHasLoaded(true);
  }, []);

  // Save records
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("wellnest:records", JSON.stringify(records));
    }
  }, [records, hasLoaded]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleFile(e) {
    setForm({ ...form, file: e.target.files[0] });
  }

  function addRecord(e) {
    e.preventDefault();
    if (!form.date || !form.type) return;

    setRecords((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: form.date,
        type: form.type,
        notes: form.notes,
        file: form.file,
        patient: role === "doctor" ? form.patient : selectedPatient,
      },
    ]);

    setForm({ date: "", type: "", notes: "", file: null, patient: "self" });
  }

  function deleteRecord(id) {
    setRecords((prev) => prev.filter((r) => r.id !== id));
  }

  // Filter records by selected patient
  const filteredRecords = records.filter((r) => r.patient === selectedPatient);

  return (
    <div className="records-panel">
      <div className="record-card">
        <h2>{role === "doctor" ? "Upload Patient Report" : "Upload / Add Record"}</h2>
        <form className="record-upload" onSubmit={addRecord}>
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
          <input
            type="text"
            name="type"
            placeholder={role === "doctor" ? "Report Type (e.g. Prescription)" : "Record Type (e.g. MRI Scan)"}
            value={form.type}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="notes"
            placeholder={role === "doctor" ? "Doctor's Notes (optional)" : "Notes (optional)"}
            value={form.notes}
            onChange={handleChange}
          />

          {/* Dropdown for doctor or patient */}
          {(role === "doctor" || role === "patient") && (
            <select
              name={role === "doctor" ? "patient" : "selectedPatient"}
              value={role === "doctor" ? form.patient : selectedPatient}
              onChange={(e) =>
                role === "doctor" ? handleChange(e) : setSelectedPatient(e.target.value)
              }
              className="patient-select"
            >
              {patients.map((p, i) => (
                <option key={i} value={p}>
                  {p === "self" ? "Self" : p}
                </option>
              ))}
            </select>
          )}

          {/* File upload */}
          <input type="file" onChange={handleFile} accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" />

          <button type="submit" className="record-btn primary">
            {role === "doctor" ? "Upload" : "Add"}
          </button>
        </form>
      </div>

      <div className="record-card">
        <h2>
          {role === "doctor" ? "Patient Records" : "Records for " + (selectedPatient === "self" ? "Self" : selectedPatient)}
        </h2>
        <div className="record-list">
          {filteredRecords.length === 0 ? (
            <p className="file-meta">No records found.</p>
          ) : (
            filteredRecords.map((r) => (
              <div key={r.id} className="record-item">
                <div className="record-left">
                  <div className="record-badge">#{r.id}</div>
                  <div>
                    <div>
                      <strong>{r.type}</strong>
                    </div>
                    <div className="file-meta">Date: {r.date}</div>
                    {r.notes && <div className="file-meta">📝 {r.notes}</div>}
                    {role === "doctor" && r.patient !== "self" && (
                      <div className="file-meta">👤 Patient: {r.patient}</div>
                    )}
                    {r.file && (
                      <div className="file-meta">
                        📎 <a href="#" onClick={(e) => e.preventDefault()}>{r.file.name}</a>
                      </div>
                    )}
                  </div>
                </div>
                <div className="record-actions">
                  <button className="record-btn danger" onClick={() => deleteRecord(r.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
