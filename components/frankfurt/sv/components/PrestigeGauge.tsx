import React from 'react';

interface PrestigeGaugeProps {
    score: number;
}

const PrestigeGauge: React.FC<PrestigeGaugeProps> = ({ score }) => {
    const percentage = Math.max(0, Math.min(100, score));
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
                    stroke="url(#prestigeGoldGradient)"
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeDasharray={circumference + ' ' + circumference}
                    style={{ strokeDashoffset }}
                    strokeLinecap="round"
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    className="transition-all duration-1000 ease-in-out"
                />
                <defs>
                    <linearGradient id="prestigeGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#FDE047' }} />
                        <stop offset="100%" style={{ stopColor: '#FBBF24' }} />
                    </linearGradient>
                </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-white" style={{filter: 'drop-shadow(0 0 5px rgba(251, 191, 36, 0.5))'}}>{Math.round(percentage)}</span>
            </div>
        </div>
    );
};

export default PrestigeGauge;