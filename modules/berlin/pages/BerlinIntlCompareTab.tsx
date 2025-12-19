import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinIntlCompareTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.intlCompare.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.intlCompare.subtitle')}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <h3 className="font-bold text-white">{t('berlin_addon.intlCompare.de.title')}</h3>
                    <p className="text-sm text-gray-400 mt-2">{t('berlin_addon.intlCompare.de.text')}</p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <h3 className="font-bold text-white">{t('berlin_addon.intlCompare.ch.title')}</h3>
                    <p className="text-sm text-gray-400 mt-2">{t('berlin_addon.intlCompare.ch.text')}</p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <h3 className="font-bold text-white">{t('berlin_addon.intlCompare.ae.title')}</h3>
                    <p className="text-sm text-gray-400 mt-2">{t('berlin_addon.intlCompare.ae.text')}</p>
                </div>
            </div>
        </div>
    );
};

export default BerlinIntlCompareTab;