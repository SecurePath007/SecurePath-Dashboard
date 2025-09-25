import React, { useEffect, useState } from 'react';

function SystemHealth() {
  const [systemHealth, setSystemHealth] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSystemHealth = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/vehicles/system-health');
        const data = await response.json();
        setSystemHealth(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching system health:', error);
        setLoading(false);
      }
    };

    fetchSystemHealth();
    
    // Refresh system health every 2 minutes
    const interval = setInterval(fetchSystemHealth, 120000);
    return () => clearInterval(interval);
  }, []);

  const getHealthColor = (health) => {
    if (health >= 90) return '#28a745';
    if (health >= 80) return '#ffc107';
    if (health >= 70) return '#fd7e14';
    if (health >= 60) return '#dc3545';
    return '#6f42c1';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent':
        return '🟢';
      case 'good':
        return '🟡';
      case 'fair':
        return '🟠';
      case 'poor':
        return '🔴';
      default:
        return '⚪';
    }
  };

  const getSystemIcon = (systemName) => {
    switch (systemName) {
      case 'backingCamera':
        return '📹';
      case 'automaticBraking':
        return '🛑';
      case 'speedRestriction':
        return '⚡';
      case 'lensCleaning':
        return '🧽';
      case 'brakeOverride':
        return '🔧';
      default:
        return '⚙️';
    }
  };

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">System Health Monitoring</h2>
        <div>Loading system health data...</div>
      </div>
    );
  }

  return (
    <div className="alerts-container">
      <h2 className="chart-title">System Health Monitoring</h2>
      <p style={{ marginBottom: "20px", color: "#666", fontSize: "0.9rem" }}>
        Real-time health status of all vehicle safety systems
      </p>

      <div style={{ display: "grid", gap: "25px" }}>
        {systemHealth.map((vehicle) => (
          <div 
            key={vehicle.vehicleId} 
            style={{ 
              border: `2px solid ${getHealthColor(vehicle.overallHealth)}`,
              borderRadius: "15px",
              padding: "25px",
              backgroundColor: "#fff",
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)"
            }}
          >
            {/* Vehicle Header */}
            <div style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              marginBottom: "20px",
              paddingBottom: "15px",
              borderBottom: "2px solid #eee"
            }}>
              <div>
                <h3 style={{ margin: "0 0 8px 0", color: "#333", fontSize: "1.4rem" }}>
                  {vehicle.vehicleId}
                </h3>
                <div style={{ color: "#666" }}>
                  <strong>Driver:</strong> {vehicle.driver}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ 
                  fontSize: "2.5rem", 
                  marginBottom: "8px",
                  color: getHealthColor(vehicle.overallHealth)
                }}>
                  {vehicle.overallHealth}%
                </div>
                <div style={{ 
                  fontSize: "1rem",
                  fontWeight: "bold",
                  color: getHealthColor(vehicle.overallHealth)
                }}>
                  Overall Health
                </div>
              </div>
            </div>

            {/* Systems Grid */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
              gap: "15px"
            }}>
              {Object.entries(vehicle.systems).map(([systemName, systemData]) => (
                <div 
                  key={systemName}
                  style={{ 
                    padding: "15px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "10px",
                    borderLeft: `4px solid ${getHealthColor(systemData.health)}`
                  }}
                >
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    marginBottom: "10px"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "1.2rem" }}>
                        {getSystemIcon(systemName)}
                      </span>
                      <h4 style={{ margin: "0", fontSize: "0.9rem", color: "#333" }}>
                        {systemName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </h4>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                      <span style={{ fontSize: "0.8rem" }}>
                        {getStatusIcon(systemData.status)}
                      </span>
                      <span style={{ 
                        fontSize: "0.9rem",
                        fontWeight: "bold",
                        color: getHealthColor(systemData.health)
                      }}>
                        {systemData.health}%
                      </span>
                    </div>
                  </div>
                  
                  <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "8px" }}>
                    <strong>Status:</strong> {systemData.status}
                  </div>
                  
                  <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "8px" }}>
                    <strong>Last Maintenance:</strong> {systemData.lastMaintenance}
                  </div>
                  
                  {systemData.issues && systemData.issues.length > 0 && (
                    <div style={{ 
                      backgroundColor: "#fff3cd", 
                      padding: "8px", 
                      borderRadius: "6px",
                      border: "1px solid #ffeaa7"
                    }}>
                      <div style={{ fontSize: "0.8rem", color: "#856404", fontWeight: "bold", marginBottom: "4px" }}>
                        ⚠️ Issues:
                      </div>
                      <ul style={{ margin: "0", paddingLeft: "15px", fontSize: "0.75rem", color: "#856404" }}>
                        {systemData.issues.map((issue, index) => (
                          <li key={index}>{issue}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SystemHealth;
