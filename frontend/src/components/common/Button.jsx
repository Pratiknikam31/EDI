// src/components/common/Button.jsx 
import React from 'react';

export const PrimaryButton = ({ children, className = '', ...props }) => (
  <button
    className={`btn-primary ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const SecondaryButton = ({ children, className = '', ...props }) => (
  <button
    className={`btn-secondary ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const SuccessButton = ({ children, className = '', ...props }) => (
  <button
    className={`btn-success ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const OutlineButton = ({ children, className = '', ...props }) => (
  <button
    className={`btn-outline ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const AyurvedaButton = ({ children, className = '', ...props }) => (
  <button
    className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-primary-600 via-teal-600 to-health-600 text-white font-semibold shadow-button hover:shadow-glow-sm transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 ${className}`}
    {...props}
  >
    {children}
  </button>
);