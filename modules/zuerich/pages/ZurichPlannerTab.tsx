import React from 'react';
import type { CityModule } from '../../../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import SmartSplittingSystem from '../components/SmartSplittingSystem';

const ZurichPlannerTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">{t('zuerich.planner.title')}</h2>
                <p className="text-gray-400 mt-1">{t('zuerich.planner.subtitle')}</p>
            </div>
            
            <SmartSplittingSystem />

        </div>
    );
};

export default ZurichPlannerTab;