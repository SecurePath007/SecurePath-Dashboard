import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function HeatMap() {
  const [heatmapData, setHeatmapData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeatmapData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/heatmap');
        const data = await response.json();
        setHeatmapData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching heatmap data:', error);
        setLoading(false);
      }
    };

    fetchHeatmapData();
    
    // Refresh heatmap data every 5 minutes
    const interval = setInterval(fetchHeatmapData, 300000);
    return () => clearInterval(interval);
  }, []);

  const getRiskColor = (type) => {
    switch (type) {
      case 'critical_risk':
        return 'red';
      case 'high_risk':
        return 'orange';
      case 'medium_risk':
        return 'yellow';
      case 'low_risk':
        return 'green';
      default:
        return 'blue';
    }
  };

  const getRiskSize = (weight) => {
    // Scale circle size based on incident weight
    return Math.max(100, weight * 50);
  };

  if (loading) {
    return (
      <div className="map-container">
        <h3 className="chart-title">High-Risk Areas Heat Map</h3>
        <div style={{ height: "400px", display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Loading heat map data...
        </div>
      </div>
    );
  }

  return (
    <div className="map-container">
      <h3 className="chart-title">High-Risk Areas Heat Map</h3>
      <div style={{ marginBottom: "15px", fontSize: "0.9rem", color: "#666" }}>
        <span style={{ display: "inline-block", marginRight: "20px" }}>
          <span style={{ color: "red", fontWeight: "bold" }}>●</span> Critical Risk
        </span>
        <span style={{ display: "inline-block", marginRight: "20px" }}>
          <span style={{ color: "orange", fontWeight: "bold" }}>●</span> High Risk
        </span>
        <span style={{ display: "inline-block", marginRight: "20px" }}>
          <span style={{ color: "yellow", fontWeight: "bold" }}>●</span> Medium Risk
        </span>
        <span style={{ display: "inline-block" }}>
          <span style={{ color: "green", fontWeight: "bold" }}>●</span> Low Risk
        </span>
      </div>
      <div style={{ height: "400px", borderRadius: "10px", overflow: "hidden" }}>
        <MapContainer 
          center={[43.6532, -79.3832]} 
          zoom={11} 
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {heatmapData.map((point, index) => (
            <CircleMarker
              key={index}
              center={[point.lat, point.lng]}
              radius={Math.sqrt(getRiskSize(point.weight))}
              pathOptions={{
                fillColor: getRiskColor(point.type),
                color: getRiskColor(point.type),
                weight: 2,
                opacity: 0.8,
                fillOpacity: 0.6
              }}
            >
              <Popup>
                <div style={{ minWidth: "200px" }}>
                  <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
                    Risk Level: {point.type.replace('_', ' ').toUpperCase()}
                  </h4>
                  <p style={{ margin: "5px 0" }}>
                    <strong>Incident Weight:</strong> {point.weight}
                  </p>
                  <p style={{ margin: "5px 0" }}>
                    <strong>Coordinates:</strong> {point.lat.toFixed(4)}, {point.lng.toFixed(4)}
                  </p>
                  <p style={{ margin: "5px 0", fontSize: "0.9em", color: "#666" }}>
                    Based on brake override events, incidents, and speed violations
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default HeatMap;
