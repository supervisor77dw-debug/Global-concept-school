
import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import NewYorkOnboarding from './NewYorkOnboarding';
import NewYorkDashboardTab from './NewYorkDashboardTab';
import NewYorkConnectorMapTab from './NewYorkConnectorMapTab';
import NewYorkLabTab from './NewYorkLabTab';
import NewYorkAwardsTab from './NewYorkAwardsTab';
import NewYorkEventsTab from './NewYorkEventsTab';
import { DashboardIcon, ConnectorIcon, LabIcon, EventsIcon, AwardsIcon, ProfileIcon, ArrowLeftIcon, NewYorkLogoIcon } from './Icons';

interface NewYorkModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type NewYorkTab = 'dashboard' | 'connector' | 'lab' | 'events' | 'awards' | 'profile';

const NewYorkModuleView: React.FC<NewYorkModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<NewYorkTab>('dashboard');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).newYorkProgress;

  if (!progress?.onboardingComplete) {
    return <NewYorkOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: NewYorkTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'dashboard', icon: DashboardIcon, label: t('ny.tab.dashboard') },
    { id: 'connector', icon: ConnectorIcon, label: t('ny.tab.connector') },
    { id: 'lab', icon: LabIcon, label: t('ny.tab.lab') },
    { id: 'events', icon: EventsIcon, label: t('ny.tab.events') },
    { id: 'awards', icon: AwardsIcon, label: t('ny.tab.awards') },
    { id: 'profile', icon: ProfileIcon, label: t('ny.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
        case 'dashboard': return <NewYorkDashboardTab module={module} />;
        case 'connector': return <NewYorkConnectorMapTab module={module} />;
        case 'lab': return <NewYorkLabTab module={module} />;
        case 'awards': return <NewYorkAwardsTab module={module} />;
        case 'events': return <NewYorkEventsTab module={module} />;
        case 'profile': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Profile & Evidence Pack</h2><p className="text-gray-500">Coming soon.</p></div>;
        default: return <NewYorkDashboardTab module={module} />;
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-gray-900/50 backdrop-blur-xl border border-amber-400/20 rounded-2xl shadow-lg shadow-amber-500/10 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-amber-400/20">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-2 rounded-lg shadow-lg">
                <NewYorkLogoIcon className="h-8 w-8 text-black" />
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-400 bg-amber-500/20 px-2 py-0.5 rounded-full">FREEDOM TIER MODULE</span>
                <h1 className="text-3xl font-bold text-white tracking-tight">{module.theme}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6">
            {renderContent()}
          </div>
          <nav className="border-t border-amber-400/20 bg-black/30 sticky bottom-0">
            <div className="flex justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-amber-400' : 'text-gray-400 hover:text-amber-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-amber-400 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default NewYorkModuleView;