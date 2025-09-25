import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from "chart.js";

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

function VehicleChart() {
  const [performanceData, setPerformanceData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSafetyData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/vehicles/safety');
        const data = await response.json();
        setPerformanceData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching safety data:', error);
        setLoading(false);
      }
    };

    fetchSafetyData();
    
    // Refresh data every 60 seconds
    const interval = setInterval(fetchSafetyData, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading || !performanceData) {
    return (
      <div className="chart-container">
        <h3 className="chart-title">Vehicle Safety Performance</h3>
        <div style={{ textAlign: 'center', padding: '50px' }}>
          Loading safety data...
        </div>
      </div>
    );
  }

  const data = {
    labels: performanceData.map(vehicle => vehicle.vehicleId),
    datasets: [
      {
        label: "Backing Incidents",
        data: performanceData.map(vehicle => vehicle.backingIncidents),
        backgroundColor: "rgba(220, 53, 69, 0.8)",
        borderColor: "rgba(220, 53, 69, 1)",
        borderWidth: 1,
      },
      {
        label: "Automatic Braking Events",
        data: performanceData.map(vehicle => vehicle.automaticBrakingEvents),
        backgroundColor: "rgba(255, 193, 7, 0.8)",
        borderColor: "rgba(255, 193, 7, 1)",
        borderWidth: 1,
      },
      {
        label: "Speed Violations",
        data: performanceData.map(vehicle => vehicle.speedViolations),
        backgroundColor: "rgba(108, 117, 125, 0.8)",
        borderColor: "rgba(108, 117, 125, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: "top",
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">Vehicle Safety Events</h3>
      <div style={{ height: "300px" }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}

export default VehicleChart;
