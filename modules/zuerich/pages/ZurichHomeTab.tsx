import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import LuxuryFinanceMirror from '../components/LuxuryFinanceMirror';

const ZurichHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).zuerichProgress;

    return (
        <div className="space-y-10 animate-fade-in">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-white mb-2">{t('zuerich.home.mirrorTitle')}</h2>
                <p className="text-gray-400">Visualisiere deinen Fortschritt und dein finanzielles Wachstum.</p>
            </div>
            
            <div className="flex justify-center">
                <LuxuryFinanceMirror level={progress?.level || 'Bronze'} />
            </div>

            <div>
                <h3 className="text-xl font-bold text-white mb-4 text-center">Heutiger Finanz-Impuls</h3>
                 <div className="max-w-xl mx-auto bg-gray-800/50 border border-amber-300/10 rounded-lg p-6 text-center">
                    <p className="font-semibold text-amber-300">"Der beste Zeitpunkt, einen Baum zu pflanzen, war vor 20 Jahren. Der zweitbeste Zeitpunkt ist jetzt."</p>
                    <p className="text-gray-400 mt-2 text-sm">Deine Aufgabe heute: Richte einen Dauerauftrag ein, auch wenn es nur 1€ ist. Beginne die Gewohnheit.</p>
                 </div>
            </div>
        </div>
    );
};

export default ZurichHomeTab;