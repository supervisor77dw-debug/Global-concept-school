import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import IbizaOnboarding from './pages/IbizaOnboarding';
import IbizaHomeTab from './pages/IbizaHomeTab';
import IbizaProfileTab from './pages/IbizaProfileTab';
import { HomeIcon, LibraryIcon, CameraIcon, LookbookIcon, ProfileIcon, ArrowLeftIcon, IbizaLogoIcon } from './Icons';

interface IbizaModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type IbizaTab = 'home' | 'library' | 'camera' | 'lookbook' | 'profile';

const IbizaModuleView: React.FC<IbizaModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<IbizaTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).ibizaProgress;

  if (!progress?.onboardingComplete) {
    return <IbizaOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: IbizaTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: t('ibiza.tab.home') },
    { id: 'library', icon: LibraryIcon, label: t('ibiza.tab.library') },
    { id: 'camera', icon: CameraIcon, label: t('ibiza.tab.camera') },
    { id: 'lookbook', icon: LookbookIcon, label: t('ibiza.tab.lookbook') },
    { id: 'profile', icon: ProfileIcon, label: t('ibiza.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
        case 'home': return <IbizaHomeTab module={module} />;
        case 'profile': return <IbizaProfileTab module={module} />;
        // Placeholders for other tabs
        case 'library': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Library</h2><p className="text-gray-400">Coming soon.</p></div>;
        case 'camera': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Camera</h2><p className="text-gray-400">Coming soon.</p></div>;
        case 'lookbook': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Lookbook</h2><p className="text-gray-400">Coming soon.</p></div>;
        default: return <IbizaHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white" style={{background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'}}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-gray-800/30 backdrop-blur-xl border border-cyan-400/20 rounded-2xl shadow-lg shadow-cyan-500/10 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-cyan-400/20">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-cyan-400 to-cyan-600 p-2 rounded-lg shadow-lg">
                <IbizaLogoIcon className="h-8 w-8 text-black" />
              </div>
              <div>
                <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/20 px-2 py-0.5 rounded-full">PRESTIGE BODY MODULE</span>
                <h1 className="text-3xl font-bold text-white tracking-tight">{t('ibiza.module.title')}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6">
            {renderContent()}
          </div>
          <nav className="border-t border-cyan-400/20 bg-gray-900/30 sticky bottom-0">
            <div className="flex justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-cyan-400 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default IbizaModuleView;
