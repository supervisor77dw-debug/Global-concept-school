import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinChecklistsTab: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.checklists.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.checklists.subtitle')}</p>
            <ul className="space-y-2">
                <li><a href="#" className="text-amber-400 hover:underline">{t('berlin_addon.checklists.item1')}</a></li>
                <li><a href="#" className="text-amber-400 hover:underline">{t('berlin_addon.checklists.item2')}</a></li>
                <li><a href="#" className="text-amber-400 hover:underline">{t('berlin_addon.checklists.item3')}</a></li>
            </ul>
        </div>
    );
};

export default BerlinChecklistsTab;