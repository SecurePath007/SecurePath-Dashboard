import React, { useEffect, useState } from 'react';

function DashboardMetrics() {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/dashboard/metrics');
        const data = await response.json();
        setMetrics(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching metrics:', error);
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="metrics-grid">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="metric-card">
            <div className="metric-title">Loading...</div>
            <div className="metric-value">--</div>
          </div>
        ))}
      </div>
    );
  }

  if (!metrics) {
    return <div>Failed to load metrics</div>;
  }

  return (
    <div className="metrics-grid">
      <div className="metric-card success">
        <div className="metric-title">Total Vehicles</div>
        <div className="metric-value">{metrics.totalVehicles}</div>
        <div className="metric-unit">units</div>
      </div>
      
      <div className="metric-card info">
        <div className="metric-title">Vehicles with Safety Systems</div>
        <div className="metric-value">{metrics.vehiclesWithSafety}</div>
        <div className="metric-unit">units</div>
      </div>
      
      <div className="metric-card critical">
        <div className="metric-title">Brake Override Events</div>
        <div className="metric-value">{metrics.brakeOverrideEvents}</div>
        <div className="metric-unit">events</div>
      </div>
      
      <div className="metric-card warning">
        <div className="metric-title">Automatic Braking Events</div>
        <div className="metric-value">{metrics.automaticBrakingEvents}</div>
        <div className="metric-unit">events</div>
      </div>
      
      <div className="metric-card critical">
        <div className="metric-title">Incidents with Person</div>
        <div className="metric-value">{metrics.incidentsWithPerson}</div>
        <div className="metric-unit">incidents</div>
      </div>
      
      <div className="metric-card warning">
        <div className="metric-title">Speed Violations</div>
        <div className="metric-value">{metrics.speedViolations}</div>
        <div className="metric-unit">violations</div>
      </div>
      
      <div className="metric-card critical">
        <div className="metric-title">Geo-Fence Violations</div>
        <div className="metric-value">{metrics.geofenceViolations}</div>
        <div className="metric-unit">violations</div>
      </div>
      
      <div className="metric-card warning">
        <div className="metric-title">Threshold Breaches</div>
        <div className="metric-value">{metrics.thresholdBreaches}</div>
        <div className="metric-unit">breaches</div>
      </div>
    </div>
  );
}

export default DashboardMetrics;
