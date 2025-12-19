import React from 'react';

interface KpiDisplayProps {
    label: string;
    value: number;
    format: 'currency' | 'percentage';
    change: number;
}

const KpiDisplay: React.FC<KpiDisplayProps> = ({ label, value, format, change }) => {
    
    const formattedValue = format === 'currency'
        ? value.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0, maximumFractionDigits: 0 })
        : `${value}%`;
    
    const isPositive = change >= 0;
    
    return (
        <div className="bg-gray-800/50 border border-white/10 rounded-lg p-6 flex flex-col justify-between">
            <div>
                <p className="text-sm text-gray-400">{label}</p>
                <p className="text-4xl font-bold text-white mt-2">{formattedValue}</p>
            </div>
            <div className={`mt-4 text-sm font-semibold flex items-center ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? '▲' : '▼'} {Math.abs(change)}%
                <span className="text-gray-500 ml-2">vs. last month</span>
            </div>
        </div>
    );
};

export default KpiDisplay;