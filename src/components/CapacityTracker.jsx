import React from 'react';

const CapacityTracker = ({ patients }) => {
  // Calculate capacity based on patients list
  const icuPatients = patients.filter(p => p.icu_required).length;
  const genPatients = patients.filter(p => !p.icu_required).length;

  const totalICU = 20;
  const totalGen = 50;

  const icuPercent = (icuPatients / totalICU) * 100;
  const genPercent = (genPatients / totalGen) * 100;

  return (
    <div style={styles.container}>
      <div className="panel" style={styles.card}>
        <div style={styles.header}>
          <h3>ICU Beds</h3>
          <span style={{ fontSize: '20px', fontWeight: '600', color: icuPercent > 80 ? 'var(--status-critical)' : 'var(--text-main)' }}>
            {icuPatients} / {totalICU}
          </span>
        </div>
        <div style={styles.barBg}>
          <div className="progress-bar-stripes" style={{ ...styles.barFill, width: `${Math.min(icuPercent, 100)}%`, backgroundColor: icuPercent > 80 ? 'var(--status-critical)' : '#3b82f6' }}></div>
        </div>
        <p style={styles.alertText}>
          {icuPercent > 80 ? '⚠️ Critical Capacity Reached' : 'Operating normally.'}
        </p>
      </div>

      <div className="panel" style={styles.card}>
        <div style={styles.header}>
          <h3>General Ward Beds</h3>
          <span style={{ fontSize: '20px', fontWeight: '600' }}>
            {genPatients} / {totalGen}
          </span>
        </div>
        <div style={styles.barBg}>
          <div className="progress-bar-stripes" style={{ ...styles.barFill, width: `${Math.min(genPercent, 100)}%`, backgroundColor: genPercent > 80 ? 'var(--status-warning)' : 'var(--status-safe)' }}></div>
        </div>
        <p style={styles.alertText}>
          {genPercent > 80 ? '⚠️ Near capacity' : 'Sufficient availability.'}
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  barBg: {
    width: '100%',
    height: '8px',
    backgroundColor: 'var(--border-light)',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  barFill: {
    height: '100%',
    transition: 'width 0.3s ease'
  },
  alertText: {
    fontSize: '12px',
    color: 'var(--text-muted)',
    margin: 0
  }
};

export default CapacityTracker;
