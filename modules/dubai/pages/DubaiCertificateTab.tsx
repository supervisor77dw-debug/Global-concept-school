
import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { flags } from '../flags';
import EliteCard from '../components/EliteCard';
import { CertificateIcon, ShareIcon } from '../Icons';

const DubaiCertificateTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    // For demo, we assume the module is passed to show the UI
    const isPassed = true; // progress?.passed || false; 

    if (!isPassed) {
        return (
            <div className="text-center p-8 bg-gray-800/50 rounded-lg">
                <h3 className="text-2xl font-bold mb-2 text-white">Zertifikat gesperrt</h3>
                <p className="text-gray-400">Schließen Sie alle Lektionen ab und bestehen Sie die Prüfung, um Ihr Zertifikat freizuschalten.</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in space-y-12 flex flex-col items-center">
            <div className="text-center">
                <CertificateIcon className="w-20 h-20 text-blue-400 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-white">{t('certificate.congratulations')}</h2>
                <p className="text-lg text-gray-300 mt-2">Sie haben das Modul erfolgreich abgeschlossen und den Titel</p>
                <p className="text-2xl font-bold text-blue-400 mt-1">"{t('dubai.certificate.title')}"</p>
                <p className="text-gray-400 mt-2">erhalten.</p>
            </div>

            {flags.dubai.eliteCard && <EliteCard />}

            <div className="flex space-x-4">
                <button className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-500 transition-colors">
                    {t('certificate.savePDF')}
                </button>
                <button className="bg-white/10 text-white border border-gray-600 font-bold py-3 px-6 rounded-lg hover:bg-white/20 transition-colors flex items-center space-x-2">
                    <ShareIcon className="w-5 h-5" />
                    <span>{t('dubai.certificate.share')}</span>
                </button>
            </div>

            {flags.dubai.physicalGoodie && (
                <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-dashed border-gray-700">
                    <h4 className="font-semibold text-blue-300">Exklusives Goodie</h4>
                    <p className="text-sm text-gray-400 mt-1">Als Absolvent erhalten Sie ein exklusives physisches Goodie. Wir werden Sie per E-Mail kontaktieren, um die Versanddetails zu bestätigen.</p>
                </div>
            )}
        </div>
    );
};

export default DubaiCertificateTab;
