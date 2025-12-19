import React from 'react';

interface KpiCardProps {
    label: string;
    value: string | number;
    change: number;
}

const KpiCard: React.FC<KpiCardProps> = ({ label, value, change }) => {
    const isPositive = change >= 0;
    return (
        <div className="bg-gray-800/50 border border-white/10 rounded-lg p-5">
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-3xl font-bold text-white mt-2">{value}</p>
            <p className={`mt-2 text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? '▲' : '▼'} {Math.abs(change)}% vs. Vormonat
            </p>
        </div>
    );
};

export default KpiCard;
