import React from 'react';

interface InfoCardProps {
  title: string;
  value?: string | number;
  unit?: string;
  deviceStatus?: number;
  statusText?: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, value, unit, deviceStatus, statusText }) => {
  const renderStatus = () => {
    let colorClass = 'bg-gray-400';
    let borderColorClass = 'border-gray-500';
    let pulseClass = '';

    switch (deviceStatus) {
      case 2: // Charging
        colorClass = 'bg-green-500';
        borderColorClass = 'border-green-400';
        pulseClass = 'animate-pulse';
        break;
      case 1: // Online
        colorClass = 'bg-green-500';
        borderColorClass = 'border-green-400';
        break;
      case 0: // Offline
        colorClass = 'bg-red-500';
        borderColorClass = 'border-red-400';
        break;
      default:
        break;
    }

    return (
      <div className="flex items-center space-x-2 mt-1">
        <div className={`h-5 w-5 rounded-full border-2 p-0.5 ${borderColorClass} ${pulseClass}`}>
          <div className={`h-full w-full rounded-full ${colorClass}`} />
        </div>
        <span className="text-gray-800 text-lg">{statusText}</span>
      </div>
    );
  };

  return (
    <div className="bg-white p-3 sm:p-4 rounded-xl shadow-md border border-gray-200 flex flex-col justify-center h-24 sm:h-28">
      <p className="text-gray-500 text-sm font-medium mb-2">{title}</p>
      {deviceStatus !== undefined ? renderStatus() : (
        <p className="text-xl sm:text-2xl font-bold">
          <span className="text-gray-900">{value}</span>
          {unit && <span className="text-base sm:text-lg text-gray-600 ml-1">{unit}</span>}
        </p>
      )}
    </div>
  );
};