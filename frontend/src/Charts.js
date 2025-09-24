import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale
} from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, ArcElement, CategoryScale, LinearScale);

export default function Charts({ chartType }) {
  // Fleet Distribution (bar chart)
  const barData = {
    labels: ['Online', 'Offline', 'Maintenance'],
    datasets: [
      {
        label: 'Fleet Status',
        data: [8, 2, 2],
        backgroundColor: [
          '#198754', // Bootstrap green (success)
          '#ffc107', // Bootstrap yellow (warning)
          '#dc3545'  // Bootstrap red (danger)
        ]
      }
    ]
  };

  // Alerts Summary (pie chart)
  const pieData = {
    labels: ['Brake Override', 'Camera Obstructed', 'All Clear'],
    datasets: [
      {
        data: [3, 2, 7],
        backgroundColor: [
          '#dc3545', // red (danger)
          '#ffc107', // yellow (warning)
          '#198754'  // green (success)
        ],
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: 15,
          padding: 20
        }
      },
      title: {
        display: false
      }
    }
  };

  return (
    <div style={{ height: '300px' }}>
      {chartType === 'bar' && <Bar data={barData} options={options} />}
      {chartType === 'pie' && <Pie data={pieData} options={options} />}
    </div>
  );
}