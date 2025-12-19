import React from 'react';
import { useProgress } from '../../../../contexts/ProgressContext';
import { useLanguage } from '../../../../contexts/LanguageContext';
import type { LoyaltyTier } from '../types';

const DigitalLoyaltyCard: React.FC = () => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress('frankfurt').frankfurtProgress;
    
    const loyalty = progress?.sv?.loyalty ?? { points: 125, tier: 'classic', streakDays: 3 };

    const tierStyles: Record<LoyaltyTier, { bg: string, text: string, border: string }> = {
        classic: { bg: 'bg-gray-700', text: 'text-gray-300', border: 'border-gray-600' },
        vip: { bg: 'bg-slate-500', text: 'text-slate-200', border: 'border-slate-400' },
        diamond: { bg: 'bg-amber-400', text: 'text-black', border: 'border-amber-300' },
    };
    
    const currentStyle = tierStyles[loyalty.tier];

    return (
        <div className={`p-4 rounded-lg border ${currentStyle.border} ${currentStyle.bg}`}>
            <div className="flex justify-between items-center">
                <div>
                    <p className={`text-sm font-bold uppercase ${currentStyle.text}`}>
                        {t(`frankfurt.service.loyalty.level.${loyalty.tier}`)}
                    </p>
                    <p className={`text-2xl font-bold ${currentStyle.text}`}>{loyalty.points} Punkte</p>
                </div>
                <p className={`text-sm font-semibold ${currentStyle.text}`}>
                    Streak: {loyalty.streakDays} Tage 🔥
                </p>
            </div>
            {/* Progress bar could be added here */}
        </div>
    );
};

export default DigitalLoyaltyCard;