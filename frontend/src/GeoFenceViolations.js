import React, { useEffect, useState } from 'react';

function GeoFenceViolations() {
  const [violations, setViolations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchViolations = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/geofence-violations');
        const data = await response.json();
        setViolations(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching geo-fence violations:', error);
        setLoading(false);
      }
    };

    fetchViolations();
    
    // Refresh violations every 30 seconds
    const interval = setInterval(fetchViolations, 30000);
    return () => clearInterval(interval);
  }, []);

  const getGeofenceTypeIcon = (type) => {
    switch (type) {
      case 'school_zone':
        return '🏫';
      case 'residential':
        return '🏠';
      case 'commercial':
        return '🏢';
      case 'warehouse':
        return '🏭';
      case 'construction':
        return '🚧';
      default:
        return '📍';
    }
  };

  const getGeofenceTypeColor = (type) => {
    switch (type) {
      case 'school_zone':
        return '#dc3545'; // Red - Critical
      case 'residential':
        return '#4ecdc4'; // Teal - Important
      case 'commercial':
        return '#45b7d1'; // Blue - High traffic
      case 'warehouse':
        return '#96ceb4'; // Green - Controlled
      case 'construction':
        return '#feca57'; // Orange - Dangerous
      default:
        return '#6c757d'; // Gray - Unknown
    }
  };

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

  const getViolationSeverity = (percentage) => {
    if (percentage >= 100) return 'critical';
    if (percentage >= 50) return 'high';
    if (percentage >= 20) return 'medium';
    return 'low';
  };

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">Geo-Fence Speed Violations</h2>
        <div>Loading geo-fence violations...</div>
      </div>
    );
  }

  return (
    <div className="alerts-container">
      <h2 className="chart-title">Geo-Fence Speed Violations</h2>
      <p style={{ marginBottom: "20px", color: "#666", fontSize: "0.9rem" }}>
        Detailed speed violations within geo-fenced areas with area-specific color coding
      </p>

      {violations.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666', backgroundColor: "#e8f5e8", borderRadius: "8px" }}>
          ✅ No geo-fence speed violations detected
        </div>
      ) : (
        <div style={{ display: "grid", gap: "20px" }}>
          {violations.map((violation) => (
            <div 
              key={violation.id} 
              style={{ 
                border: `3px solid ${getGeofenceTypeColor(violation.geofenceType)}`,
                borderRadius: "12px",
                padding: "20px",
                backgroundColor: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                position: "relative"
              }}
            >
              {/* Geo-Fence Type Badge */}
              <div style={{
                position: "absolute",
                top: "-10px",
                left: "20px",
                backgroundColor: getGeofenceTypeColor(violation.geofenceType),
                color: "white",
                padding: "5px 12px",
                borderRadius: "15px",
                fontSize: "0.8rem",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                gap: "5px"
              }}>
                {getGeofenceTypeIcon(violation.geofenceType)}
                {violation.geofenceType.replace('_', ' ').toUpperCase()}
              </div>

              {/* Violation Header */}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                marginBottom: "15px",
                paddingBottom: "10px",
                borderBottom: "1px solid #eee",
                marginTop: "10px"
              }}>
                <div>
                  <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>
                    {violation.vehicleId}
                  </h3>
                  <div style={{ color: "#666" }}>
                    <strong>Driver:</strong> {violation.driver}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ 
                    fontSize: "1.5rem", 
                    marginBottom: "5px" 
                  }}>
                    {getSeverityIcon(violation.severity)}
                  </div>
                  <div style={{ 
                    padding: "4px 12px", 
                    borderRadius: "6px", 
                    backgroundColor: getSeverityColor(violation.severity),
                    color: "white",
                    fontSize: "0.8rem",
                    fontWeight: "bold"
                  }}>
                    {violation.severity.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Speed Violation Details */}
              <div style={{ marginBottom: "15px" }}>
                <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
                  Speed Violation Details:
                </h4>
                <div style={{ 
                  display: "grid", 
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", 
                  gap: "15px"
                }}>
                  <div style={{ 
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "6px",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "4px" }}>
                      Speed Limit
                    </div>
                    <div style={{ 
                      fontSize: "1.2rem", 
                      fontWeight: "bold",
                      color: "#28a745"
                    }}>
                      {violation.speedLimit} km/h
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "6px",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "4px" }}>
                      Actual Speed
                    </div>
                    <div style={{ 
                      fontSize: "1.2rem", 
                      fontWeight: "bold",
                      color: getSeverityColor(violation.severity)
                    }}>
                      {violation.actualSpeed} km/h
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "6px",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "4px" }}>
                      Over Speed
                    </div>
                    <div style={{ 
                      fontSize: "1.2rem", 
                      fontWeight: "bold",
                      color: "#dc3545"
                    }}>
                      +{violation.speedViolation} km/h
                    </div>
                  </div>
                  
                  <div style={{ 
                    padding: "10px",
                    backgroundColor: "#f8f9fa",
                    borderRadius: "6px",
                    textAlign: "center"
                  }}>
                    <div style={{ fontSize: "0.8rem", color: "#666", marginBottom: "4px" }}>
                      Violation %
                    </div>
                    <div style={{ 
                      fontSize: "1.2rem", 
                      fontWeight: "bold",
                      color: getSeverityColor(getViolationSeverity(violation.violationPercentage))
                    }}>
                      {violation.violationPercentage.toFixed(1)}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Geo-Fence Information */}
              <div style={{ 
                backgroundColor: "#e3f2fd", 
                padding: "12px", 
                borderRadius: "6px",
                border: "1px solid #bbdefb",
                marginBottom: "15px"
              }}>
                <div style={{ fontSize: "0.9rem", color: "#1976d2", fontWeight: "bold", marginBottom: "5px" }}>
                  🗺️ Geo-Fence Zone:
                </div>
                <div style={{ fontSize: "0.9rem", color: "#1976d2" }}>
                  {violation.geofenceName}
                </div>
                <div style={{ fontSize: "0.8rem", color: "#666", marginTop: "5px" }}>
                  {violation.violationType}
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
                  <strong>Location:</strong> {violation.location.lat.toFixed(4)}, {violation.location.lng.toFixed(4)}
                </div>
                <div>
                  <strong>Time:</strong> {new Date(violation.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GeoFenceViolations;
