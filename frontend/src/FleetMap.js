// src/FleetMap.js
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default icon issue
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

// Custom vehicle icons based on status
const createCustomIcon = (status) => {
  const color = status === 'Active' ? 'green' : status === 'Idle' ? 'orange' : 'blue';
  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color:${color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  });
};

function FleetMap() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/vehicles');
        const data = await response.json();
        setVehicles(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
        setLoading(false);
      }
    };

    fetchVehicles();
    
    // Refresh vehicle positions every 30 seconds
    const interval = setInterval(fetchVehicles, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="map-container">
        <h3 className="chart-title">Fleet Map</h3>
        <div style={{ height: "400px", display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Loading fleet data...
        </div>
      </div>
    );
  }

  return (
    <div className="map-container">
      <h3 className="chart-title">Fleet Map - Real-time Vehicle Locations</h3>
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
          {vehicles.map((vehicle) => (
            <Marker 
              key={vehicle.id} 
              position={[vehicle.lat, vehicle.lng]}
              icon={createCustomIcon(vehicle.status)}
            >
              <Popup>
                <div style={{ minWidth: "200px" }}>
                  <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>{vehicle.id}</h4>
                  <p style={{ margin: "5px 0" }}><strong>Status:</strong> {vehicle.status}</p>
                  <p style={{ margin: "5px 0" }}><strong>Driver:</strong> {vehicle.driver}</p>
                  <p style={{ margin: "5px 0" }}><strong>Route:</strong> {vehicle.route}</p>
                  <p style={{ margin: "5px 0" }}><strong>Speed:</strong> {vehicle.speed} km/h</p>
                  <p style={{ margin: "5px 0" }}><strong>Fuel:</strong> {vehicle.fuel}%</p>
                  <p style={{ margin: "5px 0", fontSize: "0.8em", color: "#666" }}>
                    Last update: {new Date(vehicle.lastUpdate).toLocaleTimeString()}
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default FleetMap;