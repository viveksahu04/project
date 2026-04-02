import React from 'react';

const PatientList = ({ patients, onDischarge }) => {
  return (
    <div className="panel" style={{ overflowX: 'auto' }}>
      <h2 className="panel-title">Active Patient Census</h2>
      
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age / Triage</th>
            <th>Department & Doctor</th>
            <th>Symptoms</th>
            <th>Status Prediction</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p, i) => (
            <tr key={p.id}>
              <td style={{ fontWeight: 600, color: 'var(--primary-blue)' }}>#{p.id || (1000 + i)}</td>
              <td style={{ fontWeight: 500 }}>{p.name || `Patient ${i+1}`}</td>
              <td>
                <div style={{ marginBottom: '4px' }}>{p.age} yrs</div>
                <span className={`badge ${p.triagePriority <= 2 ? 'badge-red' : p.triagePriority === 3 ? 'badge-yellow' : 'badge-green'}`}>
                  Level {p.triagePriority || p.triage_priority}
                </span>
              </td>
              <td>
                <div style={{ fontWeight: 500 }}>{p.department || 'Emergency'}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.doctor_assigned || 'Dr. Unassigned'}</div>
              </td>
              <td style={{ maxWidth: '180px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {Array.isArray(p.symptoms) ? p.symptoms.join(', ') : p.symptoms}
              </td>
              <td>
                {p.icu_required ? (
                  <span className="badge badge-red">ICU (Est. {p.length_of_stay_days}d)</span>
                ) : (
                  <span className="badge badge-blue">Gen Ward (Est. {p.length_of_stay_days}d)</span>
                )}
              </td>
              <td>
                <button 
                  onClick={() => onDischarge(p.id)}
                  style={{ background: 'rgba(255,77,79,0.1)', color: '#ff4d4f', border: '1px solid rgba(255,77,79,0.2)', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer', fontWeight: '700', transition: 'all 0.2s', fontSize: '12px', textTransform: 'uppercase' }}
                  onMouseEnter={(e) => { e.target.style.background = '#ff4d4f'; e.target.style.color = '#fff'; }}
                  onMouseLeave={(e) => { e.target.style.background = 'rgba(255,77,79,0.1)'; e.target.style.color = '#ff4d4f'; }}
                >
                  Discharge
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientList;
