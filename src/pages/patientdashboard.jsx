// src/pages/PatientDashboard.jsx
import React from "react";
import DashboardLayout from "./DashboardLayout";

// Tabs (pages)
import SmartAppointments from "./SmartAppointments";
import PatientRecords from "./PatientRecords";
import Analytics from "./Analytics";
import EmergencyCare from "./EmergencyCare";
import FamilyMembers from "./FamilyMembers";
import Bill from "./bill";

export default function PatientDashboard() {
  const tabs = [
    { id: "appointments", label: "Smart Appointments", component: SmartAppointments },
    { id: "records", label: "Patient Records", component: PatientRecords },
    { id: "analytics", label: "Analytics", component: Analytics },
    { id: "emergency", label: "Emergency Care", component: EmergencyCare },
    { id: "family", label: "Family Members", component: FamilyMembers },
  { id: "bill", label: "Billing", component: Bill },
  ];

  return <DashboardLayout tabs={tabs} />;
}
