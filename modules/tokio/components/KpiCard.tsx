
import React from 'react';

interface KpiCardProps {
    label: string;
    value: string | number;
    icon: React.FC<{className?: string}>;
    progress: number;
    color: 'blue' | 'purple' | 'green';
}

const colorClasses = {
    blue: {
        iconBg: 'bg-blue-500/10',
        iconText: 'text-blue-400',
        progressBg: 'bg-blue-500',
    },
    purple: {
        iconBg: 'bg-purple-500/10',
        iconText: 'text-purple-400',
        progressBg: 'bg-purple-500',
    },
    green: {
        iconBg: 'bg-green-500/10',
        iconText: 'text-green-400',
        progressBg: 'bg-green-500',
    }
}

const KpiCard: React.FC<KpiCardProps> = ({ label, value, icon: Icon, progress, color }) => {
    const classes = colorClasses[color];

    return (
        <div className="bg-gray-800/50 border border-white/10 rounded-lg p-5">
            <div className="flex items-center">
                <div className={`p-2 ${classes.iconBg} rounded-full mr-4`}>
                    <Icon className={`w-6 h-6 ${classes.iconText}`} />
                </div>
                <div>
                    <p className="text-sm text-gray-400">{label}</p>
                    <p className="text-2xl font-bold text-white">{value}</p>
                </div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-1.5 mt-4">
                <div className={`${classes.progressBg} h-1.5 rounded-full`} style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
};

export default KpiCard;
