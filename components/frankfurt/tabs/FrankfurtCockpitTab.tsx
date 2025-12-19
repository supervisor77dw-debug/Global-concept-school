import React from 'react';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { flags } from '../sv/flags';
import PrestigeGauge from '../sv/components/PrestigeGauge';

const FrankfurtCockpitTab: React.FC = () => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress('frankfurt').frankfurtProgress;

    const kpiIndex = progress?.sv?.kpiIndex.score ?? 78; // Mock value

    return (
        <div className="animate-fade-in space-y-10">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-white tracking-tight">{t('frankfurt.cockpit.title')}</h2>
                <p className="text-gray-400 mt-1">{t('frankfurt.cockpit.subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {/* Prestige KPI Index */}
                {flags.frankfurt.sv.kpiPrestigeIndex && (
                    <div className="md:col-span-1 flex flex-col items-center">
                        <PrestigeGauge score={kpiIndex} />
                        <h3 className="text-xl font-bold text-white mt-4">{t('frankfurt.cockpit.kpiIndex.title')}</h3>
                        <p className="text-sm text-gray-400 text-center mt-1">{t('frankfurt.cockpit.kpiIndex.tooltip')}</p>
                    </div>
                )}

                {/* Other Info & Actions */}
                <div className="md:col-span-2 space-y-6">
                    {/* White-Glove Service */}
                    {flags.frankfurt.sv.kpiWhiteGlove && (
                        <div className="bg-gray-800/50 p-6 rounded-lg border border-amber-300/10">
                            <h4 className="text-lg font-semibold text-amber-300">{t('frankfurt.cockpit.whiteGlove.title')}</h4>
                            <p className="text-gray-400 mt-2">{t('frankfurt.cockpit.whiteGlove.description')}</p>
                            <button className="mt-4 bg-amber-400/20 text-amber-300 font-bold py-2 px-4 rounded-lg hover:bg-amber-400/30">
                                {t('frankfurt.cockpit.whiteGlove.cta')}
                            </button>
                        </div>
                    )}

                    {/* Micro-Lessons */}
                    <div className="bg-gray-800/50 p-6 rounded-lg">
                        <h4 className="text-lg font-semibold text-gray-300">{t('frankfurt.cockpit.lessons.title')}</h4>
                        <div className="flex flex-wrap gap-2 mt-3">
                            <button className="text-xs bg-gray-700 text-gray-300 py-1 px-3 rounded-full hover:bg-gray-600">{t('frankfurt.cockpit.lessons.learnNumbers')}</button>
                            <button className="text-xs bg-gray-700 text-gray-300 py-1 px-3 rounded-full hover:bg-gray-600">{t('frankfurt.cockpit.lessons.improveKPIs')}</button>
                        </div>
                    </div>
                    {/* Reports */}
                    <div className="bg-gray-800/50 p-6 rounded-lg">
                        <h4 className="text-lg font-semibold text-gray-300">{t('frankfurt.cockpit.reports.title')}</h4>
                        <button className="mt-3 bg-white/10 text-white font-bold py-2 px-4 rounded-lg hover:bg-white/20">
                            {t('frankfurt.cockpit.reports.cta')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FrankfurtCockpitTab;