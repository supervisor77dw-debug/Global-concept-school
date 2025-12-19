import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { flags } from './sv/flags'; // Using new flags
import FrankfurtOnboarding from './FrankfurtOnboarding';
import FrankfurtHomeTab from './tabs/FrankfurtHomeTab';
import FrankfurtSubmodulesTab from './tabs/FrankfurtSubmodulesTab';
import FrankfurtCertificateTab from './tabs/FrankfurtCertificateTab';
import FrankfurtCockpitTab from './tabs/FrankfurtCockpitTab';
import { HomeIcon, SubmodulesIcon, ToolsIcon, CockpitIcon, AssignmentsIcon, CertificateIcon, LoungeIcon, ArrowLeftIcon, FrankfurtLogoIcon } from './Icons';

interface FrankfurtModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type FrankfurtTab = 'home' | 'submodules' | 'tools' | 'cockpit' | 'assignments' | 'certificate' | 'lounge';

const FrankfurtModuleView: React.FC<FrankfurtModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<FrankfurtTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).frankfurtProgress;

  if (!progress?.onboardingComplete) {
    return <FrankfurtOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: FrankfurtTab; icon: React.FC<{ className?: string }>; label: string, isFlagged?: boolean }[] = [
    { id: 'home', icon: HomeIcon, label: t('frankfurt.tabs.home') },
    { id: 'submodules', icon: SubmodulesIcon, label: t('frankfurt.tabs.submodules') },
    { id: 'tools', icon: ToolsIcon, label: t('frankfurt.tabs.tools') },
    { id: 'cockpit', icon: CockpitIcon, label: t('frankfurt.tabs.cockpit') },
    { id: 'assignments', icon: AssignmentsIcon, label: t('frankfurt.tabs.assignments') },
    { id: 'certificate', icon: CertificateIcon, label: t('frankfurt.tabs.certificate') },
    { id: 'lounge', icon: LoungeIcon, label: t('frankfurt.tabs.lounge'), isFlagged: flags.frankfurt.sv.vipClub },
  ];

  const visibleTabs = tabs.filter(tab => tab.isFlagged !== false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <FrankfurtHomeTab />;
      case 'submodules': return <FrankfurtSubmodulesTab />;
      case 'cockpit': return <FrankfurtCockpitTab />;
      case 'certificate': return <FrankfurtCertificateTab />;
      // Stubs for other tabs
      default: return <div className="text-center p-8"><h2 className="text-2xl font-bold">{tabs.find(t => t.id === activeTab)?.label}</h2><p className="text-gray-400">{t('module.comingSoon')}</p></div>;
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-gray-900/50 backdrop-blur-xl border border-amber-300/20 rounded-2xl shadow-lg shadow-amber-500/10 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-amber-300/20 bg-black/30">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-gray-700 to-black p-2 rounded-lg shadow-lg border border-gray-600">
                <FrankfurtLogoIcon className="h-8 w-8 text-amber-300" />
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full">{t('frankfurt.module.subtitle')}</span>
                <h1 className="text-3xl font-bold text-white tracking-tight">{module.theme}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6 overflow-y-auto">
            {renderContent()}
          </div>
          <nav className="border-t border-amber-300/20 bg-black/30 sticky bottom-0">
            <div className="flex justify-around">
              {visibleTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-amber-300' : 'text-gray-400 hover:text-amber-300'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-amber-300 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default FrankfurtModuleView;