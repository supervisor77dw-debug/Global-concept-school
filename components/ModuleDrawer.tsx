import React from 'react';
import type { CityModule } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface ModuleDrawerProps {
    module: CityModule;
    isOpen: boolean;
    onClose: () => void;
    onOpenModule: () => void;
}

const ModuleDrawer: React.FC<ModuleDrawerProps> = ({ module, isOpen, onClose, onOpenModule }) => {
    const { t } = useLanguage();

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black/60 z-30 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>
            <div
                className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-800 shadow-2xl z-40 transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="drawer-title"
            >
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                        <h2 id="drawer-title" className="text-2xl font-semibold text-gray-800 dark:text-gray-200">{module.theme}</h2>
                        <button onClick={onClose} className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>

                    <div className="flex-grow p-6 overflow-y-auto">
                        <p className="text-amber-600 dark:text-amber-400 font-medium mb-4">{module.city}, {module.country}</p>
                        
                        <h3 className="font-semibold text-lg mb-3 text-gray-700 dark:text-gray-300">{t('drawer.learningGoals')}</h3>
                        <ul className="space-y-2 list-disc list-inside text-gray-600 dark:text-gray-400">
                            {module.learnGoals.length > 0 ? module.learnGoals.map((goal, index) => (
                                <li key={index}>{goal}</li>
                            )) : <li>{t('drawer.comingSoon')}</li>}
                        </ul>
                    </div>

                    <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                        <div className="flex space-x-4">
                            <button 
                                onClick={onOpenModule}
                                className="flex-1 bg-amber-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-amber-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                            >
                                {t('drawer.openModule')}
                            </button>
                             <button className="flex-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 font-bold py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500">
                                {t('drawer.save')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ModuleDrawer;
