
import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import TokioOnboarding from './pages/TokioOnboarding';
import TokioHomeTab from './pages/TokioHomeTab';
import TokioMealComposerTab from './pages/TokioMealComposerTab';
import TokioScannerTab from './pages/TokioScannerTab';
import TokioCoffeeBarTab from './pages/TokioCoffeeBarTab';
import { HomeIcon, MealComposerIcon, ScannerIcon, CoffeeIcon, ProfileIcon, ArrowLeftIcon, TokioLogoIcon } from './Icons';

interface TokioModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type TokioTab = 'home' | 'composer' | 'scanner' | 'coffee' | 'profile';

const TokioModuleView: React.FC<TokioModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<TokioTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).tokioProgress;

  if (!progress?.onboardingComplete) {
    return <TokioOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: TokioTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: t('tokio.tab.dashboard') },
    { id: 'composer', icon: MealComposerIcon, label: t('tokio.tab.composer') },
    { id: 'scanner', icon: ScannerIcon, label: t('tokio.tab.scanner') },
    { id: 'coffee', icon: CoffeeIcon, label: t('tokio.tab.coffee') },
    { id: 'profile', icon: ProfileIcon, label: t('tokio.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
        case 'home': return <TokioHomeTab module={module} />;
        case 'composer': return <TokioMealComposerTab module={module} />;
        case 'scanner': return <TokioScannerTab module={module} />;
        case 'coffee': return <TokioCoffeeBarTab module={module} />;
        case 'profile': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Profile</h2><p>Coming Soon</p></div>
        default: return <TokioHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-black min-h-screen text-gray-800 dark:text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-white dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-red-500/5 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-red-500 to-red-700 p-2 rounded-lg shadow-lg">
                <TokioLogoIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold text-red-500 dark:text-red-400 bg-red-100 dark:bg-white/10 px-2 py-0.5 rounded-full">BIOHACKING MODULE</span>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{module.theme}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6">
            {renderContent()}
          </div>
          <nav className="border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/30 sticky bottom-0">
            <div className="flex justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-red-500 dark:text-red-400' : 'text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-red-500 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default TokioModuleView;