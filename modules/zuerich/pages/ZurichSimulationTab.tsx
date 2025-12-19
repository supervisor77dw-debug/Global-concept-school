import React from 'react';
import type { CityModule } from '../../../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import FinanceSimulationTool from '../components/FinanceSimulationTool';

const ZurichSimulationTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    return (
        <div className="animate-fade-in space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">{t('zuerich.simulation.title')}</h2>
                <p className="text-gray-400 mt-1">{t('zuerich.simulation.subtitle')}</p>
            </div>
            
            <FinanceSimulationTool />

        </div>
    );
};

export default ZurichSimulationTab;