import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinFundingTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.funding.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.funding.subtitle')}</p>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <p className="text-gray-300">{t('berlin_addon.funding.description')}</p>
                <button className="mt-4 bg-amber-500 text-black font-bold py-2 px-4 rounded-lg">
                    {t('berlin_addon.funding.cta')}
                </button>
            </div>
        </div>
    );
};

export default BerlinFundingTab;