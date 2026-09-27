// src/components/common/Card.jsx
import React from 'react';

export const Card = ({ title, children, icon, className = '', onClick }) => { 
  return (
    <div 
      className={`card-medical group ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      <div className="flex items-start mb-4">
        {icon && (
          <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-gradient-to-br from-primary-50 to-emerald-50/50 border border-primary-100/80 rounded-xl mr-4 group-hover:scale-105 group-hover:border-primary-300 transition-all duration-300">
            <span className="text-2xl">{icon}</span>
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-800 group-hover:text-primary-700 transition-colors">
            {title}
          </h3>
        </div>
      </div>
      <div className="text-slate-600">
        {children}
      </div>
    </div>
  );
};

export const MedicalCard = ({ title, children, icon, className = '', status, onClick }) => {
  const statusColors = {
    active: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    pending: 'bg-amber-50 text-amber-700 border border-amber-200',
    urgent: 'bg-rose-50 text-rose-700 border border-rose-200',
    normal: 'bg-primary-50 text-primary-700 border border-primary-200',
  };

  return (
    <div 
      className={`card-health group ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start">
          {icon && (
            <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-emerald-50 border border-emerald-100 rounded-xl mr-3 group-hover:scale-105 transition-all duration-300">
              <span className="text-xl">{icon}</span>
            </div>
          )}
          <h3 className="text-lg font-bold text-slate-800 group-hover:text-health-700 transition-colors">
            {title}
          </h3>
        </div>
        {status && (
          <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full capitalize ${statusColors[status] || statusColors.normal}`}>
            {status}
          </span>
        )}
      </div>
      <div className="text-slate-600 text-sm">
        {children}
      </div>
    </div>
  );
};

export const AyurvedaCard = ({ title, children, icon, doshaType, className = '' }) => {
  const doshaColors = {
    vata: 'from-cyan-400/20 to-teal-500/20 border-cyan-200',
    pitta: 'from-amber-400/20 to-rose-500/20 border-amber-200', 
    kapha: 'from-emerald-400/20 to-teal-600/20 border-emerald-200',
    yoga: 'from-emerald-400/20 to-teal-600/20 border-teal-200',
  };

  return (
    <div className={`relative p-6 rounded-card shadow-card bg-white/90 backdrop-blur-md border border-slate-200/80 hover:border-primary-300 hover:shadow-card-hover transition-all duration-300 overflow-hidden group ${className}`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${doshaColors[doshaType] || 'from-primary-200/20 to-health-200/20'} rounded-bl-full pointer-events-none transition-all duration-300 group-hover:scale-110`}></div>
      
      <div className="flex items-center mb-4 relative z-10">
        {icon && (
          <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mr-3 shadow-xs">
            <span className="text-2xl">{icon}</span>
          </div>
        )}
        <h3 className="text-2xl font-bold text-slate-800 group-hover:text-primary-700 transition-colors">{title}</h3>
      </div>
      
      <div className="text-slate-600 relative z-10">
        {children}
      </div>
    </div>
  );
};