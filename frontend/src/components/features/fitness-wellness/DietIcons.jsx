// src/components/features/fitness-wellness/DietIcons.jsx
import React from 'react';

const DietIcons = () => {
  const dietItems = [
    { name: 'Fruits', icon: '🍎', status: 'consumed' },
    { name: 'Vegetables', icon: '🥦', status: 'consumed' },
    { name: 'Water', icon: '💧', status: 'target' },
    { name: 'Grains', icon: '🍞', status: 'missed' },
    { name: 'Proteins', icon: '🍗', status: 'consumed' },
    { name: 'Dairy', icon: '🥛', status: 'skipped' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'consumed': return 'text-ayuGreen'; 
      case 'target': return 'text-ayuBlue';
      case 'missed': return 'text-red-500';
      case 'skipped': return 'text-gray-500';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-4">
      {dietItems.map((item, index) => (
        <div key={index} className="flex flex-col items-center p-4 rounded-lg bg-white/30 backdrop-blur-sm border border-gray-200/50 hover:border-ayuGreen/50 transition-colors duration-300">
          <span className={`text-4xl mb-2 ${getStatusColor(item.status)}`}>{item.icon}</span>
          <p className="text-ayuGrayText font-semibold text-center">{item.name}</p>
          <span className={`text-xs font-medium ${getStatusColor(item.status)}`}>
            {item.status === 'consumed' && 'Achieved'}
            {item.status === 'target' && 'On Track'}
            {item.status === 'missed' && 'Missed'}
            {item.status === 'skipped' && 'Skipped'}
          </span>
        </div>
      ))}
    </div>
  );
};

export default DietIcons;