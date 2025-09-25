import React, { useEffect, useState } from 'react';

function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/alerts');
        const data = await response.json();
        setAlerts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching alerts:', error);
        setLoading(false);
      }
    };

    fetchAlerts();
    
    // Refresh alerts every 30 seconds
    const interval = setInterval(fetchAlerts, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="alerts-container">
        <h2 className="chart-title">System Alerts</h2>
        <div>Loading alerts...</div>
      </div>
    );
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical':
        return '🚨';
      case 'warning':
        return '⚠️';
      case 'info':
        return 'ℹ️';
      default:
        return '📢';
    }
  };

  return (
    <div className="alerts-container">
      <h2 className="chart-title">System Alerts</h2>
      {alerts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
          No active alerts
        </div>
      ) : (
        alerts.map((alert) => (
          <div key={alert.id} className={`alert-item ${alert.type}`}>
            <div className="alert-message">
              {getAlertIcon(alert.type)} {alert.message}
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

export default AlertsPanel;
