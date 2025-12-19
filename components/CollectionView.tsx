
import React from 'react';
import { useModules } from '../hooks/useModules';
import { useProgress } from '../contexts/ProgressContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { ModuleId } from '../types';

interface CollectionViewProps {
    onOpenModule: (moduleId: ModuleId) => void;
}

const CollectionView: React.FC<CollectionViewProps> = ({ onOpenModule }) => {
    const { t } = useLanguage();
    const { modules } = useModules();
    const { getProgress } = useProgress();

    const completedModules = modules.filter(m => getProgress(m.id).passed);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-2">{t('collection.title')}</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">{t('collection.subtitle')}</p>

            {completedModules.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {completedModules.map(module => (
                        <div key={module.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
                            <img src={module.overview.heroImage} alt={module.theme} className="w-full h-48 object-cover"/>
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">{module.theme}</h2>
                                <p className="text-amber-600 dark:text-amber-400 font-medium mt-1">{module.city}, {module.country}</p>
                                <p className="text-gray-600 dark:text-gray-400 mt-4 text-sm">You have successfully completed this module and earned your certificate.</p>
                                <button
                                    onClick={() => onOpenModule(module.id)}
                                    className="mt-6 w-full bg-amber-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-amber-700 transition-colors"
                                >
                                    {t('collection.reviewModule')}
                                </button>
                            </div>
                        </div>
                    ))}
                 </div>
            ) : (
                <div className="text-center py-16 px-6 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">{t('collection.emptyTitle')}</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto">{t('collection.emptyDescription')}</p>
                </div>
            )}
        </div>
    );
};

export default CollectionView;
