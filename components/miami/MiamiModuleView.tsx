import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import MiamiOnboarding from './MiamiOnboarding';
import MiamiHomeTab from './MiamiHomeTab';
import MiamiPlannerTab from './MiamiPlannerTab';
import MiamiLibraryTab from './MiamiLibraryTab';
import MiamiCreateTab from './MiamiCreateTab';
import MiamiCommunityTab from './MiamiCommunityTab';
import MiamiProfileTab from './MiamiProfileTab';
import { HomeIcon, PlannerIcon, LibraryIcon, CreateIcon, CommunityIcon, ProfileIcon, ArrowLeftIcon, MiamiLogoIcon } from './Icons';

interface MiamiModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type MiamiTab = 'home' | 'planner' | 'library' | 'create' | 'community' | 'profile';

const MiamiModuleView: React.FC<MiamiModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<MiamiTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).miamiProgress;

  if (!progress?.onboardingComplete) {
    return <MiamiOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: MiamiTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: t('miami.tab.home') },
    { id: 'planner', icon: PlannerIcon, label: t('miami.tab.planner') },
    { id: 'library', icon: LibraryIcon, label: t('miami.tab.library') },
    { id: 'create', icon: CreateIcon, label: t('miami.tab.create') },
    { id: 'community', icon: CommunityIcon, label: t('miami.tab.community') },
    { id: 'profile', icon: ProfileIcon, label: t('miami.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
        case 'home': return <MiamiHomeTab module={module} />;
        case 'planner': return <MiamiPlannerTab module={module} />;
        case 'library': return <MiamiLibraryTab module={module} />;
        case 'create': return <MiamiCreateTab module={module} />;
        case 'community': return <MiamiCommunityTab module={module} />;
        case 'profile': return <MiamiProfileTab module={module} />;
        default: return <MiamiHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-gray-800/50 backdrop-blur-xl border border-pink-400/20 rounded-2xl shadow-lg shadow-pink-500/10 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-pink-400/20">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-2 rounded-lg shadow-lg">
                <MiamiLogoIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold text-pink-400 bg-pink-500/20 px-2 py-0.5 rounded-full">SOCIAL MEDIA MODULE</span>
                <h1 className="text-3xl font-bold text-white tracking-tight">{module.theme}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6">
            {renderContent()}
          </div>
          <nav className="border-t border-pink-400/20 bg-gray-900/30 sticky bottom-0">
            <div className="flex justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-pink-400' : 'text-gray-400 hover:text-pink-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-pink-400 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default MiamiModuleView;