import React, { useEffect, useState } from 'react';

function RiskThresholdSettings() {
  const [thresholds, setThresholds] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  useEffect(() => {
    const fetchThresholds = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/risk-thresholds');
        const data = await response.json();
        setThresholds(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching risk thresholds:', error);
        setLoading(false);
      }
    };

    fetchThresholds();
  }, []);

  const handleSave = async () => {
    try {
      const response = await fetch('http://127.0.0.1:5000/api/risk-thresholds', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(thresholds),
      });
      
      if (response.ok) {
        setSaveStatus('success');
        setEditing(false);
        setTimeout(() => setSaveStatus(null), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch (error) {
      console.error('Error saving thresholds:', error);
      setSaveStatus('error');
    }
  };

  const handleThresholdChange = (category, level, field, value) => {
    setThresholds(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [level]: {
          ...prev[category][level],
          [field]: value
        }
      }
    }));
  };

  const getRiskLevelIcon = (level) => {
    switch (level) {
      case 'critical_risk':
        return '🚨';
      case 'high_risk':
        return '⚠️';
      case 'medium_risk':
        return '🔶';
      case 'low_risk':
        return '✅';
      default:
        return '📊';
    }
  };

  const getGradeIcon = (grade) => {
    switch (grade) {
      case 'gradeA':
        return '🟢';
      case 'gradeB':
        return '🟡';
      case 'gradeC':
        return '🟠';
      case 'gradeD':
        return '🔴';
      case 'gradeF':
        return '⚫';
      default:
        return '📊';
    }
  };

  const getSystemHealthIcon = (level) => {
    switch (level) {
      case 'excellent':
        return '🟢';
      case 'good':
        return '🟡';
      case 'fair':
        return '🟠';
      case 'poor':
        return '🔴';
      default:
        return '📊';
    }
  };

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">Risk Threshold Settings</h2>
        <div>Loading threshold settings...</div>
      </div>
    );
  }

  return (
    <div className="alerts-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 className="chart-title">Risk Threshold Settings</h2>
        <div style={{ display: "flex", gap: "10px" }}>
          {editing ? (
            <>
              <button 
                onClick={handleSave}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#28a745",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Save Changes
              </button>
              <button 
                onClick={() => setEditing(false)}
                style={{
                  padding: "8px 16px",
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <button 
              onClick={() => setEditing(true)}
              style={{
                padding: "8px 16px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Edit Thresholds
            </button>
          )}
        </div>
      </div>

      {saveStatus && (
        <div style={{
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "6px",
          backgroundColor: saveStatus === 'success' ? "#d4edda" : "#f8d7da",
          color: saveStatus === 'success' ? "#155724" : "#721c24",
          border: `1px solid ${saveStatus === 'success' ? "#c3e6cb" : "#f5c6cb"}`
        }}>
          {saveStatus === 'success' ? '✅ Thresholds saved successfully!' : '❌ Error saving thresholds'}
        </div>
      )}

      <div style={{ display: "grid", gap: "25px" }}>
        {/* Heat Map Risk Levels */}
        <div style={{ 
          border: "2px solid #e9ecef", 
          borderRadius: "12px", 
          padding: "20px",
          backgroundColor: "#fff"
        }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#333" }}>
            🗺️ Heat Map Risk Levels
          </h3>
          <div style={{ display: "grid", gap: "15px" }}>
            {Object.entries(thresholds.heatmapRiskLevels).map(([level, config]) => (
              <div key={level} style={{ 
                display: "grid", 
                gridTemplateColumns: "1fr 1fr 1fr 1fr", 
                gap: "15px", 
                alignItems: "center",
                padding: "10px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "1.2rem" }}>{getRiskLevelIcon(level)}</span>
                  <span style={{ fontWeight: "bold", textTransform: "capitalize" }}>
                    {level.replace('_', ' ')}
                  </span>
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Min Incidents:</label>
                  <input
                    type="number"
                    value={config.minIncidents || ''}
                    onChange={(e) => handleThresholdChange('heatmapRiskLevels', level, 'minIncidents', parseInt(e.target.value))}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Max Incidents:</label>
                  <input
                    type="number"
                    value={config.maxIncidents || ''}
                    onChange={(e) => handleThresholdChange('heatmapRiskLevels', level, 'maxIncidents', parseInt(e.target.value))}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Color:</label>
                  <input
                    type="color"
                    value={config.color}
                    onChange={(e) => handleThresholdChange('heatmapRiskLevels', level, 'color', e.target.value)}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      height: "30px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver Assessment Thresholds */}
        <div style={{ 
          border: "2px solid #e9ecef", 
          borderRadius: "12px", 
          padding: "20px",
          backgroundColor: "#fff"
        }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#333" }}>
            👨‍💼 Driver Assessment Thresholds
          </h3>
          <div style={{ display: "grid", gap: "15px" }}>
            {Object.entries(thresholds.driverAssessmentThresholds).map(([grade, config]) => (
              <div key={grade} style={{ 
                display: "grid", 
                gridTemplateColumns: "1fr 1fr 1fr", 
                gap: "15px", 
                alignItems: "center",
                padding: "10px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "1.2rem" }}>{getGradeIcon(grade)}</span>
                  <span style={{ fontWeight: "bold", textTransform: "uppercase" }}>
                    {grade.replace('grade', 'Grade ')}
                  </span>
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Min Score:</label>
                  <input
                    type="number"
                    value={config.minScore || ''}
                    onChange={(e) => handleThresholdChange('driverAssessmentThresholds', grade, 'minScore', parseInt(e.target.value))}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Max Score:</label>
                  <input
                    type="number"
                    value={config.maxScore || ''}
                    onChange={(e) => handleThresholdChange('driverAssessmentThresholds', grade, 'maxScore', parseInt(e.target.value))}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Health Thresholds */}
        <div style={{ 
          border: "2px solid #e9ecef", 
          borderRadius: "12px", 
          padding: "20px",
          backgroundColor: "#fff"
        }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#333" }}>
            ⚙️ System Health Thresholds
          </h3>
          <div style={{ display: "grid", gap: "15px" }}>
            {Object.entries(thresholds.systemHealthThresholds).map(([level, config]) => (
              <div key={level} style={{ 
                display: "grid", 
                gridTemplateColumns: "1fr 1fr 1fr 1fr", 
                gap: "15px", 
                alignItems: "center",
                padding: "10px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "1.2rem" }}>{getSystemHealthIcon(level)}</span>
                  <span style={{ fontWeight: "bold", textTransform: "capitalize" }}>
                    {level}
                  </span>
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Min Health:</label>
                  <input
                    type="number"
                    value={config.minHealth || ''}
                    onChange={(e) => handleThresholdChange('systemHealthThresholds', level, 'minHealth', parseInt(e.target.value))}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Max Health:</label>
                  <input
                    type="number"
                    value={config.maxHealth || ''}
                    onChange={(e) => handleThresholdChange('systemHealthThresholds', level, 'maxHealth', parseInt(e.target.value))}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Color:</label>
                  <input
                    type="color"
                    value={config.color}
                    onChange={(e) => handleThresholdChange('systemHealthThresholds', level, 'color', e.target.value)}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      height: "30px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lens Cleaning Thresholds */}
        <div style={{ 
          border: "2px solid #e9ecef", 
          borderRadius: "12px", 
          padding: "20px",
          backgroundColor: "#fff"
        }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#333" }}>
            🧽 Lens Cleaning Thresholds
          </h3>
          <div style={{ display: "grid", gap: "15px" }}>
            {Object.entries(thresholds.lensCleaningThresholds).map(([level, config]) => (
              <div key={level} style={{ 
                display: "grid", 
                gridTemplateColumns: "1fr 1fr 1fr", 
                gap: "15px", 
                alignItems: "center",
                padding: "10px",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "1.2rem" }}>🧽</span>
                  <span style={{ fontWeight: "bold", textTransform: "capitalize" }}>
                    {level}
                  </span>
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Max Minutes:</label>
                  <input
                    type="number"
                    value={config.maxMinutes}
                    onChange={(e) => handleThresholdChange('lensCleaningThresholds', level, 'maxMinutes', parseInt(e.target.value))}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", color: "#666" }}>Severity:</label>
                  <select
                    value={config.severity}
                    onChange={(e) => handleThresholdChange('lensCleaningThresholds', level, 'severity', e.target.value)}
                    disabled={!editing}
                    style={{
                      width: "100%",
                      padding: "5px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: editing ? "#fff" : "#f8f9fa"
                    }}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RiskThresholdSettings;
