import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { ElitePassportRing } from './common/ElitePassportRing';

const BrusselsHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).brusselsProgress;

    const progressPercentage = progress?.passportProgress || 0;
    
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">{t('brussels.passport.title')}</h2>
                <p className="text-gray-400">{t('brussels.passport.status')}</p>
            </div>
            
            <div className="flex justify-center">
                <ElitePassportRing percentage={progressPercentage} />
            </div>

            <div className="text-center">
                <p className="text-blue-400 font-semibold">{t('brussels.passport.milestone', { milestone: t('brussels.passport.milestone.complete_profile') })}</p>
            </div>

            <div>
                <h3 className="text-xl font-bold text-white mb-4">{t('brussels.passport.newsfeed')}</h3>
                <div className="bg-gray-800/50 border border-blue-400/10 rounded-lg p-4 space-y-3">
                    {/* Placeholder news items */}
                    <div className="text-sm">
                        <p className="font-semibold text-blue-300">New Partnership Announcement</p>
                        <p className="text-gray-400">Global Concept School partners with a leading beauty tech firm.</p>
                    </div>
                     <div className="text-sm">
                        <p className="font-semibold text-blue-300">Alumni Spotlight: Maria S.</p>
                        <p className="text-gray-400">Read about Maria's journey to opening three studios after certification.</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default BrusselsHomeTab;
