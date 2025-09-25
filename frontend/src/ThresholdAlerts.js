import React, { useEffect, useState } from 'react';

function ThresholdAlerts() {
  const [thresholdAlerts, setThresholdAlerts] = useState([]);
  const [thresholds, setThresholds] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alertsResponse, thresholdsResponse] = await Promise.all([
          fetch('http://127.0.0.1:5000/api/alerts/thresholds'),
          fetch('http://127.0.0.1:5000/api/thresholds')
        ]);
        
        const alertsData = await alertsResponse.json();
        const thresholdsData = await thresholdsResponse.json();
        
        setThresholdAlerts(alertsData);
        setThresholds(thresholdsData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching threshold data:', error);
        setLoading(false);
      }
    };

    fetchData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const getAlertIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return '🚨';
      case 'high':
        return '⚠️';
      case 'medium':
        return '🔶';
      default:
        return 'ℹ️';
    }
  };

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">Threshold Monitoring & Alerts</h2>
        <div>Loading threshold data...</div>
      </div>
    );
  }

  return (
    <div className="alerts-container">
      <h2 className="chart-title">Threshold Monitoring & Alerts</h2>
      
      {/* Threshold Configuration Display */}
      {thresholds && (
        <div style={{ marginBottom: "20px", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "8px" }}>
          <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>Current Thresholds</h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" }}>
            <div><strong>Brake Override:</strong> {thresholds.brakeOverrideThreshold}/day</div>
            <div><strong>Speed Violations:</strong> {thresholds.speedViolationThreshold}/day</div>
            <div><strong>Incidents:</strong> {thresholds.incidentThreshold}/day</div>
          </div>
        </div>
      )}

      {/* Alert Contacts */}
      {thresholds && thresholds.alertContacts && (
        <div style={{ marginBottom: "20px", padding: "15px", backgroundColor: "#e3f2fd", borderRadius: "8px" }}>
          <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>Alert Contacts</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
            {thresholds.alertContacts.map((contact, index) => (
              <div key={index} style={{ fontSize: "0.9rem" }}>
                <strong>{contact.name}</strong><br />
                {contact.email}<br />
                {contact.phone}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Threshold Alerts */}
      <h4 style={{ margin: "20px 0 10px 0", color: "#333" }}>Active Threshold Breaches</h4>
      {thresholdAlerts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px', color: '#666', backgroundColor: "#e8f5e8", borderRadius: "8px" }}>
          ✅ All thresholds within acceptable limits
        </div>
      ) : (
        thresholdAlerts.map((alert) => (
          <div key={alert.id} className={`alert-item ${alert.severity}`}>
            <div className="alert-message">
              {getAlertIcon(alert.severity)} <strong>{alert.message}</strong>
            </div>
            <div style={{ marginTop: "8px", fontSize: "0.9rem" }}>
              <div><strong>Threshold:</strong> {alert.threshold}</div>
              <div><strong>Current Value:</strong> {alert.currentValue} | <strong>Limit:</strong> {alert.thresholdValue}</div>
              <div><strong>Notified:</strong> {alert.notifiedContacts.join(', ')}</div>
            </div>
            <div className="alert-timestamp">
              {new Date(alert.timestamp).toLocaleString()}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ThresholdAlerts;
