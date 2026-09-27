// src/components/features/fitness-wellness/DailyChart.jsx
import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const DailyChart = ({ chartData }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#374151',
          font: {
            family: 'Inter',
          },
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#6b7280', 
          font: {
            family: 'Inter',
          },
        },
        border: {
          color: '#e0f7fa',
        }
      },
      y: {
        grid: {
          color: 'rgba(0, 212, 255, 0.1)', 
        },
        ticks: {
          color: '#6b7280', 
          font: {
            family: 'Inter',
          },
        },
        border: {
          color: '#e0f7fa',
        }
      },
    },
  };

  return (
    <div className="relative h-64 w-full"> 
      <Line data={chartData} options={options} />
    </div>
  );
};

export default DailyChart;