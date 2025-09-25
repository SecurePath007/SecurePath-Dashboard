import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement } from "chart.js";

ChartJS.register(Title, Tooltip, Legend, LineElement, CategoryScale, LinearScale, PointElement);

function Charts() {
  const [routeData, setRouteData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSafetyData = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5000/api/analytics/safety');
        const data = await response.json();
        setRouteData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching safety data:', error);
        setLoading(false);
      }
    };

    fetchSafetyData();
    
    // Refresh data every 5 minutes
    const interval = setInterval(fetchSafetyData, 300000);
    return () => clearInterval(interval);
  }, []);

  if (loading || !routeData) {
    return (
      <div className="chart-container">
        <h3 className="chart-title">Weekly Safety Analytics</h3>
        <div style={{ textAlign: 'center', padding: '50px' }}>
          Loading safety data...
        </div>
      </div>
    );
  }

  const data = {
    labels: routeData.labels,
    datasets: [
      {
        label: "Backing Incidents",
        data: routeData.backingIncidents,
        borderColor: "rgba(220, 53, 69, 1)",
        backgroundColor: "rgba(220, 53, 69, 0.1)",
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointBackgroundColor: "rgba(220, 53, 69, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
      },
      {
        label: "Automatic Braking Events",
        data: routeData.automaticBraking,
        borderColor: "rgba(255, 193, 7, 1)",
        backgroundColor: "rgba(255, 193, 7, 0.1)",
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointBackgroundColor: "rgba(255, 193, 7, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
      },
      {
        label: "Speed Violations",
        data: routeData.speedViolations,
        borderColor: "rgba(108, 117, 125, 1)",
        backgroundColor: "rgba(108, 117, 125, 0.1)",
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointBackgroundColor: "rgba(108, 117, 125, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
      },
      {
        label: "Brake Override Events",
        data: routeData.brakeOverrideEvents,
        borderColor: "rgba(220, 53, 69, 1)",
        backgroundColor: "rgba(220, 53, 69, 0.1)",
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointBackgroundColor: "rgba(220, 53, 69, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
      },
      {
        label: "Incidents with Person",
        data: routeData.incidentsWithPerson,
        borderColor: "rgba(255, 0, 0, 1)",
        backgroundColor: "rgba(255, 0, 0, 0.1)",
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointBackgroundColor: "rgba(255, 0, 0, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
      },
      {
        label: "Geo-Fence Violations",
        data: routeData.geofenceViolations,
        borderColor: "rgba(156, 39, 176, 1)",
        backgroundColor: "rgba(156, 39, 176, 0.1)",
        borderWidth: 3,
        fill: false,
        tension: 0.4,
        pointBackgroundColor: "rgba(156, 39, 176, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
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
        ticks: {
          callback: function(value) {
            return value + ' events';
          }
        }
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: 'index',
    },
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">Weekly Safety Trends</h3>
      <div style={{ height: "300px" }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default Charts;
