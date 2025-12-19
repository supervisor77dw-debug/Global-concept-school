import React from 'react';
import KpiCard from '../components/KpiCard';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { flags } from '../flags';

const BerlinCockpitTab: React.FC = () => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress('berlin').berlinProgress;
    const addonEnabled = flags.berlin.addon.funding; // Use one flag to represent addon installation

    return (
        <div className="space-y-8 animate-fade-in">
             <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Business Cockpit</h2>
                <div className="flex justify-between items-end">
                    <p className="text-gray-400 mt-1">Your business KPIs at a glance.</p>
                    {addonEnabled && progress?.addon && (
                        <div className="text-right">
                             <p className="text-sm font-bold text-amber-400">{t('berlin_addon.cockpit.levelTitle')}</p>
                             <p className="text-lg font-bold text-white">{progress.addon.level}</p>
                        </div>
                    )}
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard label="Umsatz (Monat)" value="€ 4,850" change={5.2} />
                <KpiCard label="Neukunden" value="12" change={-2} />
                <KpiCard label="Gewinnmarge" value="35%" change={1.5} />
                {addonEnabled && (
                    <KpiCard label={t('berlin_addon.cockpit.fundingPotential')} value="€ 25.000" change={100} />
                )}
            </div>
            {addonEnabled && (
                <div>
                    <h3 className="text-xl font-bold text-white mb-3">{t('berlin_addon.cockpit.scenarioTitle')}</h3>
                    <div className="p-6 bg-gray-800/50 border border-gray-700 rounded-lg">
                        <p className="text-gray-300">{t('berlin_addon.cockpit.scenarioText')}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BerlinCockpitTab;