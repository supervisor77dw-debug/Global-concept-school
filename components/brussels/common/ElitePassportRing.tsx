import React from 'react';

interface ElitePassportRingProps {
  percentage: number;
}

export const ElitePassportRing: React.FC<ElitePassportRingProps> = ({ percentage }) => {
  const radius = 80;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: radius * 2, height: radius * 2 }}>
        <svg
            height={radius * 2}
            width={radius * 2}
            className="-rotate-90"
        >
            <circle
                stroke="currentColor"
                className="text-gray-700"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
            />
            <circle
                stroke="url(#passportGradient)"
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
                <linearGradient id="passportGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#60A5FA' }} /> 
                    <stop offset="100%" style={{ stopColor: '#3B82F6' }} />
                </linearGradient>
            </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-white">{`${Math.round(percentage)}%`}</span>
            <span className="text-sm text-gray-400 tracking-widest uppercase">Complete</span>
        </div>
    </div>
  );
};
