import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinAmazusTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.amazus.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.amazus.subtitle')}</p>
            <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                <p className="text-gray-300">{t('berlin_addon.amazus.description')}</p>
                <div className="mt-4 flex space-x-4">
                    <a href="#" className="text-amber-400 hover:underline">{t('berlin_addon.amazus.link1')}</a>
                    <a href="#" className="text-amber-400 hover:underline">{t('berlin_addon.amazus.link2')}</a>
                </div>
            </div>
        </div>
    );
};

export default BerlinAmazusTab;