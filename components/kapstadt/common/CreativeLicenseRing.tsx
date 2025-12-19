import React from 'react';

interface CreativeLicenseRingProps {
  percentage: number;
}

export const CreativeLicenseRing: React.FC<CreativeLicenseRingProps> = ({ percentage }) => {
  const radius = 50;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative w-32 h-32">
        <svg
            height={radius * 2}
            width={radius * 2}
            className="-rotate-90"
        >
            <circle
            stroke="currentColor"
            className="text-gray-300 dark:text-gray-700"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            />
            <circle
            stroke="url(#goldGradient)"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + ' ' + circumference}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-700 ease-in-out"
            />
            <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#FBBF24', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#F59E0B', stopOpacity: 1 }} />
                </linearGradient>
            </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800 dark:text-white">{`${Math.round(percentage)}%`}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 tracking-widest">LICENSE</span>
        </div>
    </div>
  );
};
