import React, { useState } from 'react';
import './App.css';
import AdmissionForm from './components/AdmissionForm';
import PatientList from './components/PatientList';
import CapacityTracker from './components/CapacityTracker';
import dataset from './dataset.json';

function App() {
  const [patients, setPatients] = useState(dataset);
  
  const handleAdmit = (newPatient) => {
    // Prediction Logic based on dataset
    // High age and Triage Priority 1 or 2 often correlate to ICU need
    const probICU = newPatient.triagePriority <= 2 || newPatient.age > 65 ? true : false;
    
    const finalPatient = {
      ...newPatient,
      id: Math.floor(Math.random() * 10000),
      icu_required: probICU,
      length_of_stay_days: probICU ? Math.floor(Math.random() * 10) + 5 : Math.floor(Math.random() * 3) + 1
    };

    setPatients([finalPatient, ...patients]);
  };

  const handleDischarge = (id) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  return (
    <div className="dashboard-container">
      <header className="top-header">
        <h1>MedSys - Patient Admission Portal</h1>
        <div style={{ fontSize: '14px', opacity: 0.8 }}>Logged in as: Dr. Sharma</div>
      </header>

      <CapacityTracker patients={patients} />

      <div className="grid-layout">
        <AdmissionForm onAdmit={handleAdmit} />
        <PatientList patients={patients} onDischarge={handleDischarge} />
      </div>
    </div>
  );
}

export default App;
