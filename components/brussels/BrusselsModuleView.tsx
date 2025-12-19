import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import BrusselsOnboarding from './BrusselsOnboarding';
import BrusselsHomeTab from './BrusselsHomeTab';
import BrusselsNetworkingTab from './BrusselsNetworkingTab';
import BrusselsAiSuiteTab from './BrusselsAiSuiteTab';
import { PassportIcon, UsersIcon, SparklesIcon, CalendarIcon, DocumentTextIcon, UserCircleIcon, ArrowLeftIcon, BrusselsLogoIcon } from './Icons';

interface BrusselsModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type BrusselsTab = 'passport' | 'circles' | 'ai_suite' | 'events' | 'assignments' | 'profile';

const BrusselsModuleView: React.FC<BrusselsModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<BrusselsTab>('passport');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).brusselsProgress;

  if (!progress?.onboardingComplete) {
    return <BrusselsOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: BrusselsTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'passport', icon: PassportIcon, label: t('brussels.tab.passport') },
    { id: 'circles', icon: UsersIcon, label: t('brussels.tab.circles') },
    { id: 'ai_suite', icon: SparklesIcon, label: t('brussels.tab.ai_suite') },
    { id: 'events', icon: CalendarIcon, label: t('brussels.tab.events') },
    { id: 'assignments', icon: DocumentTextIcon, label: t('brussels.tab.assignments') },
    { id: 'profile', icon: UserCircleIcon, label: t('brussels.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
        case 'passport': return <BrusselsHomeTab module={module} />;
        case 'circles': return <BrusselsNetworkingTab module={module} />;
        case 'ai_suite': return <BrusselsAiSuiteTab module={module} />;
        // Placeholders for other tabs
        case 'events': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Events</h2><p className="text-gray-500">Coming soon.</p></div>;
        case 'assignments': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Assignments</h2><p className="text-gray-500">Coming soon.</p></div>;
        case 'profile': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Profile</h2><p className="text-gray-500">Coming soon.</p></div>;
        default: return <BrusselsHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-gray-800/50 backdrop-blur-xl border border-blue-400/20 rounded-2xl shadow-lg shadow-blue-500/10 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-blue-400/20">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-2 rounded-lg shadow-lg">
                <BrusselsLogoIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold text-blue-400 bg-blue-500/20 px-2 py-0.5 rounded-full">ELITE TIER MODULE</span>
                <h1 className="text-3xl font-bold text-white tracking-tight">{t('brussels.header.title')}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6">
            {renderContent()}
          </div>
          <nav className="border-t border-blue-400/20 bg-gray-900/30 sticky bottom-0">
            <div className="flex justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-blue-400' : 'text-gray-400 hover:text-blue-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-blue-400 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default BrusselsModuleView;
