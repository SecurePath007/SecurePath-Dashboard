import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Circle, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon issue
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

// Custom vehicle icons based on violation status
const createVehicleIcon = (hasViolation, severity) => {
  let color = 'green';
  if (hasViolation) {
    color = severity === 'critical' ? 'red' : severity === 'high' ? 'orange' : 'yellow';
  }
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color:${color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

function GeoFenceMap() {
  const [geofences, setGeofences] = useState([]);
  const [vehicleStatus, setVehicleStatus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [geofencesResponse, vehicleStatusResponse] = await Promise.all([
          fetch('http://127.0.0.1:5000/api/geofences'),
          fetch('http://127.0.0.1:5000/api/vehicles/geofence-status')
        ]);
        
        const geofencesData = await geofencesResponse.json();
        const vehicleData = await vehicleStatusResponse.json();
        
        setGeofences(geofencesData);
        setVehicleStatus(vehicleData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching geo-fence data:', error);
        setLoading(false);
      }
    };

    fetchData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  const getGeofenceColor = (type) => {
    switch (type) {
      case 'school_zone':
        return '#ff6b6b'; // Red
      case 'residential':
        return '#4ecdc4'; // Teal
      case 'commercial':
        return '#45b7d1'; // Blue
      case 'warehouse':
        return '#96ceb4'; // Green
      case 'construction':
        return '#feca57'; // Orange
      default:
        return '#a55eea'; // Purple
    }
  };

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

  if (loading) {
    return (
      <div className="map-container">
        <h3 className="chart-title">Geo-Fenced Speed Zones</h3>
        <div style={{ height: "400px", display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Loading geo-fence data...
        </div>
      </div>
    );
  }

  return (
    <div className="map-container">
      <h3 className="chart-title">Geo-Fenced Speed Zones</h3>
      <div style={{ marginBottom: "15px", fontSize: "0.9rem", color: "#666" }}>
        <span style={{ display: "inline-block", marginRight: "15px" }}>
          🏫 School Zone
        </span>
        <span style={{ display: "inline-block", marginRight: "15px" }}>
          🏠 Residential
        </span>
        <span style={{ display: "inline-block", marginRight: "15px" }}>
          🏢 Commercial
        </span>
        <span style={{ display: "inline-block", marginRight: "15px" }}>
          🏭 Warehouse
        </span>
        <span style={{ display: "inline-block" }}>
          🚧 Construction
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
          
          {/* Render Geo-fence Circles */}
          {geofences.map((geofence) => (
            <Circle
              key={geofence.id}
              center={[geofence.center.lat, geofence.center.lng]}
              radius={geofence.radius}
              pathOptions={{
                color: getGeofenceColor(geofence.type),
                fillColor: getGeofenceColor(geofence.type),
                fillOpacity: 0.2,
                weight: 2,
                opacity: 0.8
              }}
            >
              <Popup>
                <div style={{ minWidth: "250px" }}>
                  <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
                    {getGeofenceTypeIcon(geofence.type)} {geofence.name}
                  </h4>
                  <p style={{ margin: "5px 0" }}>
                    <strong>Speed Limit:</strong> {geofence.defaultSpeedLimit} km/h
                  </p>
                  <p style={{ margin: "5px 0" }}>
                    <strong>Type:</strong> {geofence.type.replace('_', ' ').toUpperCase()}
                  </p>
                  <p style={{ margin: "5px 0" }}>
                    <strong>Radius:</strong> {geofence.radius} meters
                  </p>
                  <p style={{ margin: "5px 0", fontSize: "0.9em" }}>
                    {geofence.description}
                  </p>
                  {geofence.timeRestrictions && (
                    <div style={{ marginTop: "10px", padding: "8px", backgroundColor: "#f8f9fa", borderRadius: "4px" }}>
                      <strong>Active Hours:</strong><br />
                      {geofence.timeRestrictions.start} - {geofence.timeRestrictions.end}<br />
                      {geofence.timeRestrictions.days.join(', ')}
                    </div>
                  )}
                </div>
              </Popup>
            </Circle>
          ))}

          {/* Render Vehicle Markers */}
          {vehicleStatus.map((vehicle) => (
            <Marker 
              key={vehicle.vehicleId} 
              position={[vehicle.currentLocation.lat, vehicle.currentLocation.lng]}
              icon={createVehicleIcon(vehicle.speedViolation, vehicle.violationSeverity)}
            >
              <Popup>
                <div style={{ minWidth: "250px" }}>
                  <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
                    {vehicle.vehicleId}
                  </h4>
                  {vehicle.currentGeofence ? (
                    <>
                      <p style={{ margin: "5px 0" }}>
                        <strong>Current Zone:</strong> {getGeofenceTypeIcon(vehicle.currentGeofence.type)} {vehicle.currentGeofence.name}
                      </p>
                      <p style={{ margin: "5px 0" }}>
                        <strong>Speed Limit:</strong> {vehicle.currentGeofence.speedLimit} km/h
                      </p>
                      <p style={{ margin: "5px 0" }}>
                        <strong>Current Speed:</strong> {vehicle.currentSpeed} km/h
                      </p>
                      {vehicle.speedViolation ? (
                        <div style={{ 
                          marginTop: "10px", 
                          padding: "8px", 
                          backgroundColor: vehicle.violationSeverity === 'critical' ? "#ffebee" : "#fff3e0", 
                          borderRadius: "4px",
                          border: `2px solid ${vehicle.violationSeverity === 'critical' ? '#f44336' : '#ff9800'}`
                        }}>
                          <strong style={{ color: vehicle.violationSeverity === 'critical' ? '#f44336' : '#ff9800' }}>
                            ⚠️ SPEED VIOLATION
                          </strong>
                          <br />
                          Severity: {vehicle.violationSeverity.toUpperCase()}
                        </div>
                      ) : (
                        <div style={{ 
                          marginTop: "10px", 
                          padding: "8px", 
                          backgroundColor: "#e8f5e8", 
                          borderRadius: "4px",
                          border: "2px solid #4caf50"
                        }}>
                          <strong style={{ color: "#4caf50" }}>
                            ✅ Within Speed Limit
                          </strong>
                        </div>
                      )}
                    </>
                  ) : (
                    <p style={{ margin: "5px 0", color: "#666" }}>
                      Not in any geo-fenced area
                    </p>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default GeoFenceMap;
