
import React from 'react';
import type { CityModule } from '../../types';

import { useLanguage } from '../../contexts/LanguageContext';

const WarsawGalaTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('warsaw.gala.title')}</h2>
            <p className="text-gray-400 mt-2">{t('module.comingSoon')}</p>
        </div>
    );
};

export default WarsawGalaTab;
