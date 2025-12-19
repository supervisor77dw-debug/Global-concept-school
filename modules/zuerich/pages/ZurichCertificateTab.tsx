import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { flags } from '../flags';
import FinanceCrownAward from '../components/FinanceCrownAward';
import { CertificateIcon, ShareIcon } from '../Icons';

const ZurichCertificateTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).zuerichProgress;
    // For demo, we assume the module is passed to show the UI
    const isPassed = true; // progress?.quizCompleted;
    const hasCrown = progress?.level === 'Finance Crown';

    if (!isPassed) {
        return (
            <div className="text-center p-8 bg-gray-800/50 rounded-lg">
                <h3 className="text-2xl font-bold mb-2 text-white">Zertifikat gesperrt</h3>
                <p className="text-gray-400">Schließen Sie alle Aufgaben ab und bestehen Sie die Prüfung, um Ihr Zertifikat freizuschalten.</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in space-y-12 flex flex-col items-center">
            <div className="text-center">
                <CertificateIcon className="w-20 h-20 text-amber-300 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-white">{t('certificate.congratulations')}</h2>
                <p className="text-lg text-gray-300 mt-2">Sie haben das Modul erfolgreich abgeschlossen und den Titel</p>
                <p className="text-2xl font-bold text-amber-300 mt-1">"{t('zuerich.certificate.title')}"</p>
                <p className="text-gray-400 mt-2">erhalten.</p>
            </div>

            {flags.zuerich.awards && hasCrown && <FinanceCrownAward />}

            <div className="flex space-x-4">
                <button className="bg-amber-400 text-black font-bold py-3 px-6 rounded-lg hover:bg-amber-300 transition-colors">
                    {t('certificate.savePDF')}
                </button>
                <button className="bg-white/10 text-white border border-gray-600 font-bold py-3 px-6 rounded-lg hover:bg-white/20 transition-colors flex items-center space-x-2">
                    <ShareIcon className="w-5 h-5" />
                    <span>{t('zuerich.certificate.share')}</span>
                </button>
            </div>
        </div>
    );
};

export default ZurichCertificateTab;