import React, { useEffect, useState } from 'react';

function LensCleaningAlerts() {
  const [lensAlerts, setLensAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLensAlerts = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/alerts/lens-cleaning');
        const data = await response.json();
        setLensAlerts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching lens cleaning alerts:', error);
        setLoading(false);
      }
    };

    fetchLensAlerts();
    
    // Refresh lens alerts every 30 seconds
    const interval = setInterval(fetchLensAlerts, 30000);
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

  const getAlertTypeIcon = (alertType) => {
    switch (alertType) {
      case 'lens_cleaning_required':
        return '🧽';
      case 'lens_cleaning_delayed':
        return '⏰';
      default:
        return '📢';
    }
  };

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">Lens Cleaning Alerts</h2>
        <div>Loading lens cleaning alerts...</div>
      </div>
    );
  }

  return (
    <div className="alerts-container">
      <h2 className="chart-title">Lens Cleaning Alerts</h2>
      <p style={{ marginBottom: "20px", color: "#666", fontSize: "0.9rem" }}>
        Real-time monitoring of lens cleaning response times and maintenance alerts
      </p>

      {lensAlerts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666', backgroundColor: "#e8f5e8", borderRadius: "8px" }}>
          ✅ All lens cleaning systems operating within acceptable timeframes
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px" }}>
          {lensAlerts.map((alert) => (
            <div 
              key={alert.id} 
              style={{ 
                border: `2px solid ${getSeverityColor(alert.severity)}`,
                borderRadius: "12px",
                padding: "20px",
                backgroundColor: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
              }}
            >
              {/* Alert Header */}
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
                    {getAlertTypeIcon(alert.alertType)} {alert.vehicleId}
                  </h3>
                  <div style={{ color: "#666" }}>
                    <strong>Driver:</strong> {alert.driver}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ 
                    fontSize: "1.5rem", 
                    marginBottom: "5px" 
                  }}>
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div style={{ 
                    padding: "4px 12px", 
                    borderRadius: "6px", 
                    backgroundColor: getSeverityColor(alert.severity),
                    color: "white",
                    fontSize: "0.8rem",
                    fontWeight: "bold"
                  }}>
                    {alert.severity.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Alert Details */}
              <div style={{ marginBottom: "15px" }}>
                <div style={{ 
                  display: "grid", 
                  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
                  gap: "15px"
                }}>
                  <div style={{ 
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "6px"
                  }}>
                    <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "4px" }}>
                      Time Elapsed
                    </div>
                    <div style={{ 
                      fontSize: "1.2rem", 
                      fontWeight: "bold",
                      color: getSeverityColor(alert.severity)
                    }}>
                      {alert.timeElapsed} minutes
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "6px"
                  }}>
                    <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "4px" }}>
                      Threshold
                    </div>
                    <div style={{ 
                      fontSize: "1.2rem", 
                      fontWeight: "bold",
                      color: "#333"
                    }}>
                      {alert.threshold} minutes
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "6px"
                  }}>
                    <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "4px" }}>
                      Status
                    </div>
                    <div style={{ 
                      fontSize: "1rem", 
                      fontWeight: "bold",
                      color: alert.status === 'pending' ? '#dc3545' : '#28a745'
                    }}>
                      {alert.status.toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Alert Message */}
              <div style={{ 
                backgroundColor: "#fff3cd", 
                padding: "12px", 
                borderRadius: "6px",
                border: "1px solid #ffeaa7",
                marginBottom: "15px"
              }}>
                <div style={{ fontSize: "0.9rem", color: "#856404", fontWeight: "bold", marginBottom: "5px" }}>
                  Alert Message:
                </div>
                <div style={{ fontSize: "0.9rem", color: "#856404" }}>
                  {alert.message}
                </div>
              </div>

              {/* Location and Timestamp */}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                fontSize: "0.8rem", 
                color: "#999", 
                borderTop: "1px solid #eee",
                paddingTop: "10px"
              }}>
                <div>
                  <strong>Location:</strong> {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}
                </div>
                <div>
                  <strong>Triggered:</strong> {new Date(alert.triggeredAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LensCleaningAlerts;
