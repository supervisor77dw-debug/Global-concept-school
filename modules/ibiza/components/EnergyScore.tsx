import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

interface EnergyScoreProps {
    score: number;
}

const EnergyScore: React.FC<EnergyScoreProps> = ({ score }) => {
    const { t } = useLanguage();
    const percentage = Math.max(0, Math.min(100, score));
    const color = percentage > 80 ? 'bg-green-500' : percentage > 60 ? 'bg-yellow-500' : percentage > 40 ? 'bg-orange-500' : 'bg-red-500';

    return (
        <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700">
            <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-gray-300">{t('ibiza.profile.energy_score')}</h4>
                <span className={`font-bold text-xl ${color.replace('bg-', 'text-')}`}>{percentage}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div className={`${color} h-2.5 rounded-full`} style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

export default EnergyScore;
