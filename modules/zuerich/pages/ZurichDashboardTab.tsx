import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import KpiDisplay from '../components/KpiDisplay';

const ZurichDashboardTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).zuerichProgress;

    const kpis = progress?.kpis || { cashflow: 1250, savingsRate: 15, reserves: 5500, investRate: 10 };

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">{t('zuerich.dashboard.title')}</h2>
                <p className="text-gray-400 mt-1">{t('zuerich.dashboard.subtitle')}</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiDisplay
                    label={t('zuerich.kpi.cashflow')}
                    value={kpis.cashflow}
                    format="currency"
                    change={12.5}
                />
                <KpiDisplay
                    label={t('zuerich.kpi.savingsRate')}
                    value={kpis.savingsRate}
                    format="percentage"
                    change={2}
                />
                <KpiDisplay
                    label={t('zuerich.kpi.reserves')}
                    value={kpis.reserves}
                    format="currency"
                    change={-5.1}
                />
                 <KpiDisplay
                    label={t('zuerich.kpi.investRate')}
                    value={kpis.investRate}
                    format="percentage"
                    change={1}
                />
            </div>

            <div className="bg-gray-800/50 border border-amber-300/10 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-amber-300 mb-2">Finanz-Zusammenfassung</h3>
                <p className="text-gray-400">Hier wird eine KI-generierte Zusammenfassung Ihrer finanziellen Gesundheit angezeigt, basierend auf Ihren KPIs. (Stub)</p>
                 <div className="mt-4 p-4 bg-gray-900/50 rounded-md">
                    <p className="text-sm text-gray-500">DSGVO-Hinweis: Alle angezeigten Daten basieren auf Ihren manuellen Eingaben. Die App hat keinen Zugriff auf Ihre Bankkonten.</p>
                </div>
            </div>
        </div>
    );
};

export default ZurichDashboardTab;