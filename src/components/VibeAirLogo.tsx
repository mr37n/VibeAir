import React from 'react';

interface VibeAirLogoProps {
  className?: string;
  size?: number | string;
}

export function VibeAirLogo({ className = '', size = '100%' }: VibeAirLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="vibeair-wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      
      {/* Dashed outer boundary circle */}
      <circle
        cx="50"
        cy="50"
        r="38"
        stroke="#475569"
        strokeWidth="3.5"
        strokeDasharray="5, 3.5"
        fill="none"
      />
      
      {/* Central multi-color flow wave */}
      <path
        d="M 20 50 C 32 32, 43 32, 50 50 C 57 68, 68 68, 80 50"
        stroke="url(#vibeair-wave-gradient)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Compass markers/ticks on top */}
      {/* Top Tick */}
      <line
        x1="50"
        y1="18"
        x2="50"
        y2="30"
        stroke="#475569"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      
      {/* Bottom Tick */}
      <line
        x1="50"
        y1="70"
        x2="50"
        y2="82"
        stroke="#475569"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      
      {/* Left Tick */}
      <line
        x1="20"
        y1="50"
        x2="32"
        y2="50"
        stroke="#475569"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      
      {/* Right Tick */}
      <line
        x1="68"
        y1="50"
        x2="80"
        y2="50"
        stroke="#475569"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default VibeAirLogo;
