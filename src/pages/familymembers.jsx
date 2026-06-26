// src/pages/FamilyMembers.jsx
import React, { useState, useEffect } from "react";
import "../styles/family.css";

export default function FamilyMembers() {
  const [members, setMembers] = useState([]);
  const [newMember, setNewMember] = useState({ name: "", relation: "", age: "" });
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("wellnest:familyMembers") || "[]");
      if (Array.isArray(stored)) {
        setMembers(stored);
      }
    } catch {
      setMembers([]);
    }
    setHasLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("wellnest:familyMembers", JSON.stringify(members));
    }
  }, [members, hasLoaded]);

  const addMember = (e) => {
    e.preventDefault();
    if (!newMember.name || !newMember.relation || !newMember.age) return;
    setMembers([...members, { id: Date.now(), ...newMember }]);
    setNewMember({ name: "", relation: "", age: "" });
  };

  return (
    <div className="family-container">
      <h2>Family Members</h2>

      <form onSubmit={addMember} className="family-form">
        <input
          type="text"
          placeholder="Name"
          value={newMember.name}
          onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Relation"
          value={newMember.relation}
          onChange={(e) => setNewMember({ ...newMember, relation: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={newMember.age}
          onChange={(e) => setNewMember({ ...newMember, age: e.target.value })}
          required
        />
        <button type="submit">Add Member</button>
      </form>

      <ul className="family-list">
        {members.map((m) => (
          <li key={m.id} className="family-item">
            <p>
              <strong>{m.name}</strong> ({m.relation}) - {m.age} yrs
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
