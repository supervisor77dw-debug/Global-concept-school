import React from 'react';

interface ProgressRingProps {
  percentage: number;
  label: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({ percentage, label }) => {
  const radius = 30;
  const stroke = 4;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <svg
        height={radius * 2}
        width={radius * 2}
        className="-rotate-90"
      >
        <circle
          stroke="#e5e7eb"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#f59e0b" // amber-500
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="transition-all duration-500 ease-in-out"
        />
         <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dy=".3em"
          className="text-sm font-bold fill-current text-gray-700 rotate-90 origin-center"
        >
          {`${Math.round(percentage)}%`}
        </text>
      </svg>
      <span className="text-xs font-semibold text-gray-600 mt-1">{label}</span>
    </div>
  );
};
