import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinBankSyncTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.bankSync.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.bankSync.subtitle')}</p>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <h3 className="font-bold text-amber-400">{t('berlin_addon.bankSync.secureTitle')}</h3>
                <p className="text-gray-300 mt-2">{t('berlin_addon.bankSync.description')}</p>
                 <div className="mt-4 p-4 bg-gray-900/50 rounded-md">
                    <p className="text-sm text-gray-500">{t('berlin_addon.bankSync.privacy')}</p>
                </div>
                <button className="mt-4 bg-blue-600 text-white font-bold py-2 px-4 rounded-lg">
                    {t('berlin_addon.bankSync.cta')}
                </button>
            </div>
        </div>
    );
};

export default BerlinBankSyncTab;