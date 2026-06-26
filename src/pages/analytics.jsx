// src/pages/Analytics.jsx
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import "../styles/analytics.css";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function Analytics() {
  const [metric, setMetric] = useState("bloodPressure");
  const [familyMembers, setFamilyMembers] = useState([]); // array of { id?, name, ... }
  const [selectedMember, setSelectedMember] = useState("self");

  // load family members from same key used across app and restore saved selection
  useEffect(() => {
    // Load family members (backwards-compatible: string[] or object[])
    let stored = [];
    try {
      stored = JSON.parse(localStorage.getItem("wellnest:familyMembers") || "[]");
    } catch {
      stored = [];
    }
    const members = Array.isArray(stored)
      ? stored.map((s, i) => (typeof s === "string" ? { id: `m_${i}`, name: s } : s))
      : [];
    setFamilyMembers(members);

    // restore last selected member if any (persisted under wellnest:selectedMember)
    const saved = localStorage.getItem("wellnest:selectedMember");
    if (saved) setSelectedMember(saved);
    else setSelectedMember("self");
  }, []);

  // persist selected member
  useEffect(() => {
    if (selectedMember) {
      localStorage.setItem("wellnest:selectedMember", selectedMember);
    }
  }, [selectedMember]);

  // sample data (kept as-is, you can later map by member)
  const data = {
    bloodPressure: [
      { date: "Aug 01", systolic: 122, diastolic: 80 },
      { date: "Aug 08", systolic: 120, diastolic: 78 },
      { date: "Aug 15", systolic: 118, diastolic: 77 },
      { date: "Aug 22", systolic: 121, diastolic: 79 },
      { date: "Aug 29", systolic: 119, diastolic: 76 },
    ],
    heartRate: [
      { date: "Aug 01", bpm: 75 },
      { date: "Aug 08", bpm: 73 },
      { date: "Aug 15", bpm: 72 },
      { date: "Aug 22", bpm: 74 },
      { date: "Aug 29", bpm: 71 },
    ],
    cholesterol: [
      { date: "Aug 01", value: 195 },
      { date: "Aug 08", value: 190 },
      { date: "Aug 15", value: 185 },
      { date: "Aug 22", value: 182 },
      { date: "Aug 29", value: 180 },
    ],
  };

  const latest = {
    bloodPressure: data.bloodPressure[data.bloodPressure.length - 1],
    heartRate: data.heartRate[data.heartRate.length - 1],
    cholesterol: data.cholesterol[data.cholesterol.length - 1],
  };

  // chart.js config
  const chartConfig = () => {
    if (metric === "bloodPressure") {
      return {
        labels: data.bloodPressure.map((d) => d.date),
        datasets: [
          {
            label: "Systolic",
            data: data.bloodPressure.map((d) => d.systolic),
            borderColor: "#4f6bff",
            backgroundColor: "rgba(79,107,255,0.2)",
            tension: 0.4,
            fill: true,
          },
          {
            label: "Diastolic",
            data: data.bloodPressure.map((d) => d.diastolic),
            borderColor: "#7aa0ff",
            backgroundColor: "rgba(122,160,255,0.2)",
            tension: 0.4,
            fill: true,
          },
        ],
      };
    }
    if (metric === "heartRate") {
      return {
        labels: data.heartRate.map((d) => d.date),
        datasets: [
          {
            label: "Heart Rate (bpm)",
            data: data.heartRate.map((d) => d.bpm),
            borderColor: "#4f6bff",
            backgroundColor: "rgba(79,107,255,0.2)",
            tension: 0.4,
            fill: true,
          },
        ],
      };
    }
    return {
      labels: data.cholesterol.map((d) => d.date),
      datasets: [
        {
          label: "Cholesterol (mg/dL)",
          data: data.cholesterol.map((d) => d.value),
          borderColor: "#4f6bff",
          backgroundColor: "rgba(79,107,255,0.2)",
          tension: 0.4,
          fill: true,
        },
      ],
    };
  };

  // member change handler
  const handleMemberChange = (e) => {
    setSelectedMember(e.target.value);
  };

  return (
    <div className="analytics-panel">
      {/* header with member selector */}
      <div className="analytics-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <h2>
          Health Analytics {selectedMember && selectedMember !== "self" ? `— ${selectedMember}` : ""}
        </h2>

        <select className="member-select" value={selectedMember} onChange={handleMemberChange}>
          <option value="self">Self</option>
          {familyMembers.length > 0 &&
            familyMembers.map((m, idx) => (
              <option key={m.id ?? idx} value={m.name}>
                {m.name}{m.age ? ` (${m.age})` : ""}
              </option>
            ))}
        </select>
      </div>

      {/* KPI row */}
      <div className="kpi-row">
        <div className="kpi-card">
          <div className="label">Blood Pressure</div>
          <div className="value">
            {latest.bloodPressure.systolic}/{latest.bloodPressure.diastolic}
          </div>
          <div className="trend">Stable</div>
        </div>
        <div className="kpi-card">
          <div className="label">Heart Rate</div>
          <div className="value">{latest.heartRate.bpm} bpm</div>
          <div className="trend">Normal</div>
        </div>
        <div className="kpi-card">
          <div className="label">Cholesterol</div>
          <div className="value">{latest.cholesterol.value} mg/dL</div>
          <div className="trend">Improving</div>
        </div>
        <div className="kpi-card">
          <div className="label">BMI</div>
          <div className="value">23.4</div>
          <div className="trend">Healthy</div>
        </div>
      </div>

      {/* Chart + Insights */}
      <div className="analytics-grid">
        <div className="chart-card">
          <div className="chart-title">
            <span className="title">History</span>
            <select
              className="metric-select"
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
            >
              <option value="bloodPressure">Blood Pressure</option>
              <option value="heartRate">Heart Rate</option>
              <option value="cholesterol">Cholesterol</option>
            </select>
          </div>
          <div className="chart-area">
            <Line data={chartConfig()} />
          </div>
        </div>

        {/* Insights */}
        <div className="insights-card">
          <h3>Insights</h3>
          <div className="insight">
            <span>BP within healthy range</span>
            <span className="sparkline" />
          </div>
          <div className="insight">
            <span>Heart rate stable</span>
            <span className="sparkline" />
          </div>
          <div className="insight">
            <span>Cholesterol trending down</span>
            <span className="sparkline" />
          </div>
        </div>
      </div>

      <p className="analysis-note">
        These analytics are based on your uploaded medical records and connected
        health devices.
      </p>
    </div>
  );
}
