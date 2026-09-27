// src/components/common/DoshaCard.jsx
import React from 'react';

export const DoshaCard = ({ dosha, isSelected, onClick }) => {
  const baseClasses = "relative flex flex-col items-center p-6 rounded-xl shadow-md backdrop-blur-md transition-all duration-300 cursor-pointer group";
  const selectedClasses = "bg-white/70 border-ayuGreen/50 transform scale-105 shadow-glow-sm";
  const unselectedClasses = "bg-white/40 border-ayuBlue/20 hover:bg-white/50 hover:border-ayuGreen/30";

  return (
    <div
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      onClick={() => onClick(dosha.id)}
    >
      {}
      {isSelected && (
        <div className="absolute inset-0 rounded-xl pointer-events-none opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 rounded-xl shadow-glow-sm animate-pulse-glow"></div>
        </div>
      )}

      <div className={`relative z-10 ${dosha.colorClass}`}>
        {dosha.icon}
      </div>
      <h3 className={`text-2xl font-rajdhani font-bold mb-1 relative z-10 ${dosha.colorClass}`}>
        {dosha.name}
      </h3>
      <p className="text-ayuMidGray text-sm text-center relative z-10">{dosha.tagline}</p>
    </div>
  );
};
