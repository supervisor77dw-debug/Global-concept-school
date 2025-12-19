import React from 'react';

interface FashionMeterProps {
  score: number;
  size?: 'sm' | 'lg';
}

export const FashionMeter: React.FC<FashionMeterProps> = ({ score, size = 'lg' }) => {
    const percentage = Math.max(0, Math.min(100, score));
    const color = percentage > 80 ? 'bg-green-500' : percentage > 60 ? 'bg-yellow-500' : percentage > 40 ? 'bg-orange-500' : 'bg-red-500';
    const textColor = percentage > 80 ? 'text-green-500 dark:text-green-400' : percentage > 60 ? 'text-yellow-500 dark:text-yellow-400' : percentage > 40 ? 'text-orange-500 dark:text-orange-400' : 'text-red-500 dark:text-red-400';


    if (size === 'sm') {
        return (
            <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
                </div>
                <span className="font-bold text-sm text-gray-700 dark:text-gray-300">{Math.round(percentage)}</span>
            </div>
        );
    }

    return (
        <div className="relative w-32 h-32">
            <svg className="w-full h-full" viewBox="0 0 36 36">
                <path
                    className="text-gray-200 dark:text-gray-600"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                    className={textColor}
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray={`${percentage}, 100`}
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-800 dark:text-gray-200">{Math.round(percentage)}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">SCORE</span>
            </div>
        </div>
    );
};
