const InstitutionPortal = () => {
  return (
    <div className="institution-portal">
      <h1>Institution Portal</h1>
      <p>Aggregate stats across all students (anonymized).</p>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Average Wellness (Week)</h3>
          <p>75 / 100</p>
        </div>
        <div className="stat-card">
          <h3>High Stress Flags</h3>
          <p>🚨 12 Students</p>
        </div>
      </div>
    </div>
  );
};

export default InstitutionPortal;
