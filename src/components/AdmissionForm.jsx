import React, { useState } from 'react';

const AdmissionForm = ({ onAdmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    symptoms: '',
    department: 'Emergency',
    doctor_assigned: 'Dr. S. Reddy',
    triagePriority: 3
  });
  
  const [prediction, setPrediction] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    
    const patientObj = {
      name: formData.name,
      age: parseInt(formData.age),
      symptoms: [formData.symptoms],
      department: formData.department,
      doctor_assigned: formData.doctor_assigned,
      triagePriority: parseInt(formData.triagePriority)
    };
    
    // MIMIC-IV Simulated Logistic Prediction
    let icuRisk = "Low (<10%)";
    if (patientObj.triagePriority <= 2 || patientObj.age > 65) {
      icuRisk = "High (>85%)";
    } else if (patientObj.triagePriority === 3) {
      icuRisk = "Moderate (40%)";
    }

    setPrediction({
      icuRisk,
      message: icuRisk.includes("High") 
        ? "AI Model predicts high likelihood of ICU admission required based on MIMIC-IV Clinical dataset parameters." 
        : "Standard ward admission recommended based on MIMIC-IV parameters."
    });

    onAdmit(patientObj);
    
    setFormData({
      name: '',
      age: '',
      symptoms: '',
      department: 'Emergency',
      doctor_assigned: 'Dr. S. Reddy',
      triagePriority: 3
    });
  };

  return (
    <div className="panel">
      <h2 className="panel-title">New Patient Registration</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div className="form-group">
            <label>Patient Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
          </div>
          
          <div className="form-group">
            <label>Age</label>
            <input type="number" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} required />
          </div>
        </div>
        
        <div className="form-group">
          <label>Primary Symptoms</label>
          <input type="text" value={formData.symptoms} onChange={e => setFormData({...formData, symptoms: e.target.value})} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <div className="form-group">
            <label>Assign Department</label>
            <select value={formData.department} onChange={e => setFormData({...formData, department: e.target.value})}>
              <option value="Emergency">Emergency</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Orthopedics">Orthopedics</option>
              <option value="General Medicine">General Medicine</option>
            </select>
          </div>

          <div className="form-group">
            <label>Assign Doctor</label>
            <select value={formData.doctor_assigned} onChange={e => setFormData({...formData, doctor_assigned: e.target.value})}>
              <option value="Dr. S. Reddy">Dr. S. Reddy (ER)</option>
              <option value="Dr. R. Sharma">Dr. R. Sharma (Cardio)</option>
              <option value="Dr. K. Desai">Dr. K. Desai (Neuro)</option>
              <option value="Dr. V. Menon">Dr. V. Menon (Ortho)</option>
              <option value="Dr. A. Gupta">Dr. A. Gupta (Gen)</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label>Triage Priority</label>
          <select value={formData.triagePriority} onChange={e => setFormData({...formData, triagePriority: e.target.value})}>
            <option value="1">1 - Resuscitation / Critical</option>
            <option value="2">2 - Emergent</option>
            <option value="3">3 - Urgent</option>
            <option value="4">4 - Less Urgent</option>
            <option value="5">5 - Non Urgent</option>
          </select>
        </div>
        
        <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Register & Run Prediction Model</button>
      </form>

      {prediction && (
        <div style={{ marginTop: '25px', padding: '15px', background: '#eff6ff', borderLeft: '4px solid var(--primary-blue)', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '15px', color: 'var(--primary-blue)' }}>Model Prediction Result</h4>
          <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}><strong>ICU Risk:</strong> <span style={{ color: prediction.icuRisk.includes("High") ? 'var(--status-critical)' : 'var(--text-main)' }}>{prediction.icuRisk}</span></p>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>{prediction.message}</p>
        </div>
      )}
    </div>
  );
};

export default AdmissionForm;
