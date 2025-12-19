import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinCoachingTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.coaching.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.coaching.subtitle')}</p>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <h3 className="font-bold text-amber-400">{t('berlin_addon.coaching.expertTitle')}</h3>
                <p className="text-gray-300 mt-2">{t('berlin_addon.coaching.description')}</p>
                <button className="mt-4 bg-purple-600 text-white font-bold py-2 px-4 rounded-lg">
                    {t('berlin_addon.coaching.cta')}
                </button>
            </div>
        </div>
    );
};

export default BerlinCoachingTab;