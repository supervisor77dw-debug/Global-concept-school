
import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Diamond } from './common/Diamond';

const WarsawDashboardTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).warsawProgress;

    return (
        <div className="space-y-8 animate-fade-in text-center">
            <h2 className="text-2xl font-bold text-white">{t('warsaw.dashboard.title')}</h2>
            <p className="text-gray-400">{t('warsaw.dashboard.subtitle')}</p>
            <div className="flex justify-center">
                <Diamond isFilled={true} />
            </div>
            <div className="text-amber-400 font-semibold">
                {t('warsaw.dashboard.currentStep')}
            </div>
        </div>
    );
};

export default WarsawDashboardTab;
