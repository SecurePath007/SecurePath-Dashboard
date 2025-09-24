import React, { useEffect, useState } from "react";
import FleetMap from "./FleetMap";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [vehicles, setVehicles] = useState([
    { id: 1, lat: 43.6532, lng: -79.3832, status: "OK", incident: false },
    { id: 2, lat: 43.7, lng: -79.4, status: "OK", incident: false },
  ]);

  const [alerts, setAlerts] = useState([]);

  // 🔗 Example backend ping (replace with your API later)
  useEffect(() => {
    fetch("https://can01.safelinks.protection.outlook.com/?url=http%3A%2F%2F127.0.0.1%3A5000%2Fapi%2Fhello&data=05%7C02%7Cgordon.cooper%40cardinalcouriers.com%7Ca4eb7144be6c4a8f8d2a08ddfb5452e0%7C63d07a085290467f908bd812490d88a3%7C0%7C0%7C638943061756708248%7CUnknown%7CTWFpbGZsb3d8eyJFbXB0eU1hcGkiOnRydWUsIlYiOiIwLjAuMDAwMCIsIlAiOiJXaW4zMiIsIkFOIjoiTWFpbCIsIldUIjoyfQ%3D%3D%7C0%7C%7C%7C&sdata=IMcl9KQq7LqTH8UfloCefRXmOGE8ydyLLGYBmeNIgDQ%3D&reserved=0")
      .then((res) => res.json())
      .then((data) => console.log("Backend says:", data.message))
      .catch((err) => console.error("API connection error:", err));
  }, []);

  // 🚨 Simulate incident after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const newAlert = { vehicleId: 1, type: "Collision warning" };
      setAlerts((prev) => [...prev, newAlert]);

      // Mark vehicle 1 as incident = true
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === newAlert.vehicleId ? { ...v, incident: true, status: "INCIDENT" } : v
        )
      );
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container mt-3">
      <h1>🚛 SecurePath Dashboard</h1>

      {/* Map */}
      <FleetMap vehicles={vehicles} />

      {/* Alerts */}
      <div className="mt-3">
        <h3>Alerts</h3>
        <ul>
          {alerts.map((a, idx) => (
            <li key={idx}>
              Vehicle {a.vehicleId}: {a.type}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;