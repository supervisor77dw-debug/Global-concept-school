import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import KapstadtOnboarding from './KapstadtOnboarding';
import KapstadtHomeTab from './KapstadtHomeTab';
import KapstadtLibraryTab from './KapstadtLibraryTab';
import KapstadtCameraTab from './KapstadtCameraTab';
import KapstadtEditingTab from './KapstadtEditingTab';
import KapstadtLookbookTab from './KapstadtLookbookTab';
import KapstadtProfileTab from './KapstadtProfileTab';
import { HomeIcon, LibraryIcon, CameraIcon, SparklesIcon, BookOpenIcon, UserCircleIcon, ArrowLeftIcon, KapstadtLogoIcon } from './Icons';

interface KapstadtModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type KapstadtTab = 'home' | 'library' | 'camera' | 'editing' | 'lookbook' | 'profile';

const KapstadtModuleView: React.FC<KapstadtModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<KapstadtTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).kapstadtProgress;

  if (!progress?.onboardingComplete) {
    return <KapstadtOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: KapstadtTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: t('kapstadt.tab.home') },
    { id: 'library', icon: LibraryIcon, label: t('kapstadt.tab.library') },
    { id: 'camera', icon: CameraIcon, label: t('kapstadt.tab.camera') },
    { id: 'editing', icon: SparklesIcon, label: t('kapstadt.tab.editing') },
    { id: 'lookbook', icon: BookOpenIcon, label: t('kapstadt.tab.lookbook') },
    { id: 'profile', icon: UserCircleIcon, label: t('kapstadt.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
        case 'home': return <KapstadtHomeTab module={module} />;
        case 'library': return <KapstadtLibraryTab module={module} />;
        case 'camera': return <KapstadtCameraTab module={module} />;
        case 'editing': return <KapstadtEditingTab module={module} />;
        case 'lookbook': return <KapstadtLookbookTab module={module} />;
        case 'profile': return <KapstadtProfileTab module={module} />;
        default: return <KapstadtHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-stone-50 dark:bg-black min-h-screen text-gray-800 dark:text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-white dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-amber-500/5 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg shadow-lg">
                <KapstadtLogoIcon className="h-8 w-8 text-black" />
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-white/10 px-2 py-0.5 rounded-full">16/19 - PRESTIGE CREATIVE SUITE</span>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{t('kapstadt.header.title')}</h1>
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
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-amber-600 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-amber-500 dark:bg-amber-400 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default KapstadtModuleView;
