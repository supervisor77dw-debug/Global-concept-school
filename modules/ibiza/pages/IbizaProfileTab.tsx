import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import CertificateTab from '../../../components/tabs/CertificateTab';
import EnergyScore from '../components/EnergyScore';
import PostureAnalyzer from '../components/PostureAnalyzer';

const IbizaProfileTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id);
    const ibizaProgress = progress.ibizaProgress;

    if (!ibizaProgress) return null;

    return (
        <div className="animate-fade-in space-y-10">
            {/* Tracking & Analyzer */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Tracking & Analyzer</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <EnergyScore score={ibizaProgress.energyScore} />
                    <PostureAnalyzer score={ibizaProgress.postureScore} />
                </div>
            </div>

             {/* Hausaufgaben */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Hausaufgaben</h2>
                <div className="p-6 bg-gray-800/50 border border-cyan-400/20 rounded-lg">
                    <p className="text-gray-400">Lade 3x pro Woche ein Session-Video und deine Vorher/Nachher-Haltungsfotos hoch.</p>
                    <button className="mt-4 bg-cyan-500/20 text-cyan-300 font-bold py-2 px-4 rounded-lg hover:bg-cyan-500/30">
                        {t('ibiza.profile.upload_cta')}
                    </button>
                </div>
            </div>

            {/* Certificate */}
            <div>
                 <h2 className="text-2xl font-bold text-white mb-4">Module Certificate</h2>
                 <div className="p-6 bg-gray-800/50 border border-cyan-400/20 rounded-lg">
                    <CertificateTab module={module} isUnlocked={progress.passed ?? false} />
                 </div>
            </div>
        </div>
    );
};

export default IbizaProfileTab;
