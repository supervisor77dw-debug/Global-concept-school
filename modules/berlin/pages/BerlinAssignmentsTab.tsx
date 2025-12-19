import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';

const BerlinAssignmentsTab: React.FC = () => {
    const { t } = useLanguage();

    const assignments = [
        t('berlin_addon.assignments.item1'),
        t('berlin_addon.assignments.item2'),
        t('berlin_addon.assignments.item3'),
    ];

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">{t('berlin_addon.assignments.title')}</h2>
            <p className="text-gray-400 mt-2 mb-6">{t('berlin_addon.assignments.subtitle')}</p>
            <div className="space-y-4">
                {assignments.map((task, index) => (
                    <div key={index} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 flex justify-between items-center">
                        <p className="text-gray-300">{task}</p>
                        <button className="text-sm bg-gray-700 text-white font-semibold py-1 px-3 rounded-full hover:bg-gray-600">
                            {t('berlin_addon.assignments.cta')}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BerlinAssignmentsTab;