import React, { useEffect, useState } from 'react';

function VehicleAlertReport() {
  const [alertReport, setAlertReport] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlertReport = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/alerts/vehicles');
        const data = await response.json();
        setAlertReport(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching alert report:', error);
        setLoading(false);
      }
    };

    fetchAlertReport();
    
    // Refresh alert report every 30 seconds
    const interval = setInterval(fetchAlertReport, 30000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return '🚨';
      case 'high':
        return '⚠️';
      case 'medium':
        return '🔶';
      case 'low':
        return 'ℹ️';
      default:
        return '📢';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return '#dc3545';
      case 'high':
        return '#fd7e14';
      case 'medium':
        return '#ffc107';
      case 'low':
        return '#17a2b8';
      default:
        return '#6c757d';
    }
  };

  const getExperienceLevelColor = (level) => {
    switch (level) {
      case 'senior':
        return '#28a745';
      case 'intermediate':
        return '#ffc107';
      case 'junior':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  };

  const getThresholdDisplayName = (threshold) => {
    switch (threshold) {
      case 'brakeOverrideThreshold':
        return 'Brake Override';
      case 'speedViolationThreshold':
        return 'Speed Violations';
      case 'incidentThreshold':
        return 'Incidents';
      case 'geofenceViolationThreshold':
        return 'Geo-Fence Violations';
      default:
        return threshold;
    }
  };

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">Vehicle Threshold Alert Report</h2>
        <div>Loading alert report...</div>
      </div>
    );
  }

  return (
    <div className="alerts-container">
      <h2 className="chart-title">Vehicle Threshold Alert Report</h2>
      <p style={{ marginBottom: "20px", color: "#666", fontSize: "0.9rem" }}>
        Vehicles that have exceeded their individual safety thresholds
      </p>

      {alertReport.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666', backgroundColor: "#e8f5e8", borderRadius: "8px" }}>
          ✅ All vehicles operating within their safety thresholds
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px" }}>
          {alertReport.map((vehicle) => (
            <div 
              key={vehicle.vehicleId} 
              style={{ 
                border: `2px solid ${getSeverityColor(vehicle.overallSeverity)}`,
                borderRadius: "12px",
                padding: "20px",
                backgroundColor: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
              }}
            >
              {/* Vehicle Header */}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                marginBottom: "15px",
                paddingBottom: "10px",
                borderBottom: "1px solid #eee"
              }}>
                <div>
                  <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>
                    {vehicle.vehicleId}
                  </h3>
                  <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                    <span style={{ color: "#666" }}>
                      <strong>Driver:</strong> {vehicle.driver}
                    </span>
                    <span 
                      style={{ 
                        padding: "4px 8px", 
                        borderRadius: "4px", 
                        backgroundColor: getExperienceLevelColor(vehicle.experienceLevel),
                        color: "white",
                        fontSize: "0.8rem",
                        fontWeight: "bold"
                      }}
                    >
                      {vehicle.experienceLevel.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ 
                    fontSize: "1.5rem", 
                    marginBottom: "5px" 
                  }}>
                    {getSeverityIcon(vehicle.overallSeverity)}
                  </div>
                  <div style={{ 
                    padding: "4px 12px", 
                    borderRadius: "6px", 
                    backgroundColor: getSeverityColor(vehicle.overallSeverity),
                    color: "white",
                    fontSize: "0.8rem",
                    fontWeight: "bold"
                  }}>
                    {vehicle.overallSeverity.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Breached Thresholds */}
              <div style={{ marginBottom: "15px" }}>
                <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
                  Breached Thresholds:
                </h4>
                <div style={{ display: "grid", gap: "8px" }}>
                  {vehicle.breachedThresholds.map((breach, index) => (
                    <div 
                      key={index}
                      style={{ 
                        display: "flex", 
                        justifyContent: "space-between", 
                        alignItems: "center",
                        padding: "10px",
                        backgroundColor: "#f8f9fa",
                        borderRadius: "6px",
                        borderLeft: `4px solid ${getSeverityColor(breach.severity)}`
                      }}
                    >
                      <div>
                        <strong>{getThresholdDisplayName(breach.threshold)}</strong>
                      </div>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <span style={{ color: "#666" }}>
                          {breach.current} / {breach.limit}
                        </span>
                        <span style={{ 
                          padding: "2px 6px", 
                          borderRadius: "4px", 
                          backgroundColor: getSeverityColor(breach.severity),
                          color: "white",
                          fontSize: "0.7rem"
                        }}>
                          {breach.severity.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div style={{ marginBottom: "15px" }}>
                <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
                  Recommendations:
                </h4>
                <ul style={{ margin: "0", paddingLeft: "20px" }}>
                  {vehicle.recommendations.map((recommendation, index) => (
                    <li key={index} style={{ marginBottom: "5px", color: "#666" }}>
                      {recommendation}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Last Breach Time */}
              <div style={{ 
                fontSize: "0.8rem", 
                color: "#999", 
                textAlign: "right",
                borderTop: "1px solid #eee",
                paddingTop: "10px"
              }}>
                Last breach: {new Date(vehicle.lastBreachTime).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VehicleAlertReport;
