import React, { useState, useEffect } from "react";
import { PATIENTS, Patient } from "../data/patients";

export default function PatientPage() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [allowMinistry, setAllowMinistry] = useState(false);
  const [allowClinicians, setAllowClinicians] = useState(true);

  useEffect(() => {
    const healthId = localStorage.getItem("loggedInHealthId");
    if (healthId) {
      const found = PATIENTS.find((p) => p.healthId === healthId);
      if (found) setPatient(found);
    }
  }, []);

  if (!patient) {
    return <p>No patient found. Please log in.</p>;
  }

  return (
    <div style={{ padding: 20 }}>
      {/* Patient Details */}
      <div style={{ display: "flex", gap: 16, background: "#fff", padding: 18, borderRadius: 6, marginBottom: 20 }}>
        <img src={patient.photoUrl} alt="Patient" style={{ width: 96, height: 96, borderRadius: 6 }} />
        <div>
          <h2>{patient.name}</h2>
          <p><b>Health ID:</b> {patient.healthId}</p>
          <p><b>Age:</b> {patient.age} | <b>Gender:</b> {patient.gender} | <b>Blood Group:</b> {patient.bloodGroup}</p>
          <p><b>Address:</b> {patient.address}</p>
        </div>
      </div>

      {/* Diagnoses */}
      <h3>My Diagnosis :</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
        {patient.diagnoses.map((d, i) => (
          <div key={i} style={{ background: "#fff", padding: 12, borderRadius: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <b>{d.namasteCode}</b><span>{d.date}</span>
            </div>
            <p>{d.description}</p>
            <small>{d.icd11}</small>
            <p><b>{d.equivalent}</b></p>
          </div>
        ))}
      </div>

      {/* Consent */}
      <h3 style={{ marginTop: 20 }}>Consent Controls</h3>
      <div style={{ background: "#fff", padding: 12, borderRadius: 6 }}>
        <label>
          <input type="checkbox" checked={allowMinistry} onChange={(e) => setAllowMinistry(e.target.checked)} /> Allow Ministry to access anonymized health data
        </label><br />
        <label>
          <input type="checkbox" checked={allowClinicians} onChange={(e) => setAllowClinicians(e.target.checked)} /> Allow clinicians to view my diagnosis history
        </label>
      </div>
    </div>
  );
}
