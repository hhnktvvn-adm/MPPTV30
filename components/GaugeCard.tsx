import React from 'react';

interface GaugeCardProps {
  title: string;
  value: number;
  min?: number;
  max: number;
  unit: string;
  color: string;
}

export const GaugeCard: React.FC<GaugeCardProps> = ({ title, value, min = 0, max, unit, color }) => {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75; // 270 degrees arc

  const range = max - min;
  const valuePercentage = range > 0 ? (value - min) / range : 0;
  const clampedPercentage = Math.max(0, Math.min(1, valuePercentage));
  
  const strokeDashoffset = arcLength - clampedPercentage * arcLength;

  return (
    <div className="bg-white p-3 sm:p-4 rounded-xl shadow-md border border-gray-200 flex flex-col items-center justify-between h-48 sm:h-60">
      <h3 className="text-gray-500 text-sm font-medium text-center">{title}</h3>
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 flex items-center justify-center my-1">
        <svg className="w-full h-full" viewBox="0 0 200 200" style={{ transform: 'rotate(-225deg)' }}>
          {/* Background Arc */}
          <circle
            cx="100" cy="100" r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="12"
            strokeDasharray={arcLength}
            strokeLinecap="round"
          />
          {/* Foreground Arc */}
          <circle
            cx="100" cy="100" r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            strokeDasharray={arcLength}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`${color} transition-all duration-500 ease-in-out`}
          />
        </svg>
        <div className="absolute text-center">
          <p className="text-2xl sm:text-3xl font-bold text-gray-900">
            {value.toFixed(value % 1 === 0 ? 0 : 2)}
            <span className="text-base sm:text-lg text-gray-600 ml-1">{unit}</span>
          </p>
        </div>
      </div>
      <div className="flex justify-between w-full px-2 sm:px-6 text-xs text-gray-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
};