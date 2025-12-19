import React from 'react';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { CertificateIcon, LockIcon } from '../Icons';

const FrankfurtCertificateTab: React.FC = () => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress('frankfurt').frankfurtProgress;
    const isUnlocked = progress?.keyState.hasGoldKey ?? false;

    // Placeholder data for personalization
    const holderName = "Your Name";
    const issueYear = new Date().getFullYear();

    if (!isUnlocked) {
        return (
            <div className="text-center p-8 bg-gray-800/50 rounded-lg flex flex-col items-center">
                <LockIcon className="w-12 h-12 text-gray-500 mb-4" />
                <h3 className="text-2xl font-bold mb-2 text-white">{t('certificate.lockedTitle')}</h3>
                <p className="text-gray-400">{t('certificate.lockedDescription')}</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in space-y-8 flex flex-col items-center">
            <div className="text-center">
                <div className="mx-auto mb-4" style={{filter: 'drop-shadow(0 0 10px #fcd34d)'}}>
                    <CertificateIcon className="w-20 h-20 text-amber-300" />
                </div>
                <h2 className="text-3xl font-bold text-white">{t('certificate.congratulations')}</h2>
                <p className="text-lg text-gray-300 mt-2">{t('frankfurt.certificate.body')}</p>
                <p className="text-2xl font-bold text-amber-300 mt-1">"{t('frankfurt.certificate.title')}"</p>
                
                <div className="mt-4 text-sm text-gray-400 space-y-1">
                    <p>{t('frankfurt.certificate.holderName', { name: holderName })}</p>
                    <p>{t('frankfurt.certificate.issueYear', { year: String(issueYear) })}</p>
                </div>
            </div>

            <div className="flex space-x-4">
                <button className="bg-amber-400 text-black font-bold py-3 px-6 rounded-lg hover:bg-amber-300 transition-colors">
                    {t('certificate.savePDF')}
                </button>
                <button className="bg-white/10 text-white border border-gray-600 font-bold py-3 px-6 rounded-lg hover:bg-white/20 transition-colors">
                    {t('certificate.addToWallet')}
                </button>
            </div>
        </div>
    );
};

export default FrankfurtCertificateTab;