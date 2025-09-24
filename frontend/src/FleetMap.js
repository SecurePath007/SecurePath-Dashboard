import React from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import { HeatmapLayer } from "react-leaflet-heatmap-layer-v3";
import "leaflet/dist/leaflet.css";

// Example vehicle data with incident flags
const vehicles = [
  { id: 1, lat: 43.6532, lng: -79.3832, incident: true },   // Downtown Toronto
  { id: 2, lat: 43.7, lng: -79.4, incident: false }         // North Toronto
];

// Example heatmap incident data
const incidentPoints = [
  { lat: 43.6532, lng: -79.3832, intensity: 1.0 },  // High intensity
  { lat: 43.7, lng: -79.4, intensity: 0.8 }         // Medium intensity
];

function FleetMap() {
  return (
    <div style={{ height: "500px", width: "100%" }}>
      <MapContainer
        center={[43.6532, -79.3832]}   // Toronto
        zoom={12}
        style={{ height: "100%", width: "100%" }}
      >
        {/* Base map tiles */}
        <TileLayer
          attribution='&copy; <a href="https://can01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fwww.openstreetmap.org%2F&data=05%7C02%7Cgordon.cooper%40cardinalcouriers.com%7Ccb20e84da9104092216308ddfb56c2b1%7C63d07a085290467f908bd812490d88a3%7C0%7C0%7C638943072242461142%7CUnknown%7CTWFpbGZsb3d8eyJFbXB0eU1hcGkiOnRydWUsIlYiOiIwLjAuMDAwMCIsIlAiOiJXaW4zMiIsIkFOIjoiTWFpbCIsIldUIjoyfQ%3D%3D%7C0%7C%7C%7C&sdata=fJSVTKUIh1OY3WnY%2FkjzaBTAQU1%2Fygxk7cL4JQz3Ecc%3D&reserved=0">OpenStreetMap</a>'
          url="[https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png]https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Vehicle markers */}
        {vehicles.map((v) => (
          <Marker key={v.id} position={[v.lat, v.lng]}>
            <Popup>
              Vehicle {v.id} <br />
              {v.incident ? "⚠️ Incident Reported" : "✅ No Issues"}
            </Popup>
            {v.incident && (
              <Circle
                center={[v.lat, v.lng]}
                radius={300}   // Red circle radius in meters
                pathOptions={{ color: "red" }}
              />
            )}
          </Marker>
        ))}

        {/* Heatmap overlay */}
        <HeatmapLayer
          fitBoundsOnLoad
          fitBoundsOnUpdate
          points={incidentPoints}
          longitudeExtractor={(m) => m.lng}
          latitudeExtractor={(m) => m.lat}
          intensityExtractor={(m) => m.intensity}
        />
      </MapContainer>
    </div>
  );
}

export default FleetMap;