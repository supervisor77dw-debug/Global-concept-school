import React, { useState, useMemo } from 'react';
import type { CityModule } from '../types';
import { useProgress } from '../contexts/ProgressContext';
import { useLanguage } from '../contexts/LanguageContext';

// Import tab content components
import OverviewTab from './tabs/OverviewTab';
import ImpulseTab from './tabs/ImpulseTab';
import RitualTab from './tabs/RitualTab';
import HomeworkTab from './tabs/HomeworkTab';
import QuizTab from './tabs/QuizTab';
import CertificateTab from './tabs/CertificateTab';


interface ModuleViewProps {
    module: CityModule;
    onBack: () => void;
}

type TabKey = 'overview' | 'impulses' | 'rituals' | 'homework' | 'quiz' | 'certificate';

const DefaultModuleView: React.FC<ModuleViewProps> = ({ module, onBack }) => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState<TabKey>('overview');
    const { getProgress } = useProgress();
    const progress = getProgress(module.id);

    const isCertificateUnlocked = useMemo(() => progress.passed === true, [progress]);

    const tabs: { key: TabKey, label: string }[] = [
        { key: 'overview', label: t('tabs.overview') },
        { key: 'impulses', label: t('tabs.impulses') },
        { key: 'rituals', label: t('tabs.rituals') },
        { key: 'homework', label: t('tabs.homework') },
        { key: 'quiz', label: t('tabs.quiz') },
        { key: 'certificate', label: t('tabs.certificate') }
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case 'overview':
                return <OverviewTab module={module} />;
            case 'impulses':
                return <ImpulseTab module={module} />;
            case 'rituals':
                 return <RitualTab module={module} />;
            case 'homework':
                return <HomeworkTab module={module} />;
            case 'quiz':
                return <QuizTab module={module} />;
            case 'certificate':
                return <CertificateTab module={module} isUnlocked={isCertificateUnlocked} />;
            default:
                return null;
        }
    };
    
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button onClick={onBack} className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 mb-6 group">
                <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                {t('module.backToMap')}
            </button>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-8 border-b border-gray-200 dark:border-gray-700">
                    <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">{module.theme}</h1>
                    <p className="text-xl text-amber-600 dark:text-amber-400 mt-2">{module.city}, {module.country}</p>
                </div>

                <div className="border-b border-gray-200 dark:border-gray-700">
                    <nav className="-mb-px flex space-x-6 overflow-x-auto px-8" aria-label="Tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                disabled={tab.key === 'certificate' && !isCertificateUnlocked}
                                className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-300
                                    ${activeTab === tab.key 
                                        ? 'border-amber-500 text-amber-600 dark:text-amber-400' 
                                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-500'}
                                    ${tab.key === 'certificate' && !isCertificateUnlocked ? 'opacity-50 cursor-not-allowed' : ''}
                                `}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>
                
                <div className="p-8">
                    {renderTabContent()}
                </div>
            </div>
        </div>
    );
};

export default DefaultModuleView;
