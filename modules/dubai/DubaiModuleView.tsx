
import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import DubaiOnboarding from './pages/DubaiOnboarding';
import DubaiHomeTab from './pages/DubaiHomeTab';
import DubaiPeopleTab from './pages/DubaiPeopleTab';
import DubaiLeadershipTab from './pages/DubaiLeadershipTab';
import DubaiSystemsTab from './pages/DubaiSystemsTab';
import DubaiGrowthTab from './pages/DubaiGrowthTab';
import DubaiFinanceTab from './pages/DubaiFinanceTab';
import DubaiAssignmentsTab from './pages/DubaiAssignmentsTab';
import DubaiCertificateTab from './pages/DubaiCertificateTab';
import { HomeIcon, PeopleIcon, LeadershipIcon, SystemsIcon, GrowthIcon, FinanceIcon, AssignmentsIcon, CertificateIcon, ArrowLeftIcon, DubaiLogoIcon } from './Icons';

interface DubaiModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type DubaiTab = 'home' | 'people' | 'leadership' | 'systems' | 'growth' | 'finance' | 'assignments' | 'certificate';

const DubaiModuleView: React.FC<DubaiModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<DubaiTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).dubaiProgress;

  if (!progress?.onboardingComplete) {
    return <DubaiOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: DubaiTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: t('dubai.tab.home') },
    { id: 'people', icon: PeopleIcon, label: t('dubai.tab.people') },
    { id: 'leadership', icon: LeadershipIcon, label: t('dubai.tab.leadership') },
    { id: 'systems', icon: SystemsIcon, label: t('dubai.tab.systems') },
    { id: 'growth', icon: GrowthIcon, label: t('dubai.tab.growth') },
    { id: 'finance', icon: FinanceIcon, label: t('dubai.tab.finance') },
    { id: 'assignments', icon: AssignmentsIcon, label: t('dubai.tab.assignments') },
    { id: 'certificate', icon: CertificateIcon, label: t('dubai.tab.certificate') },
  ];

  const renderContent = () => {
    switch (activeTab) {
        case 'home': return <DubaiHomeTab module={module} />;
        case 'people': return <DubaiPeopleTab module={module} />;
        case 'leadership': return <DubaiLeadershipTab module={module} />;
        case 'systems': return <DubaiSystemsTab module={module} />;
        case 'growth': return <DubaiGrowthTab module={module} />;
        case 'finance': return <DubaiFinanceTab module={module} />;
        case 'assignments': return <DubaiAssignmentsTab module={module} />;
        case 'certificate': return <DubaiCertificateTab module={module} />;
        default: return <DubaiHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
         <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-gray-900/50 backdrop-blur-xl border border-blue-400/20 rounded-2xl shadow-lg shadow-blue-500/10 overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-blue-400/20">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-gray-600 to-gray-800 p-2 rounded-lg shadow-lg border border-gray-500">
                <DubaiLogoIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold text-blue-400 bg-blue-500/20 px-2 py-0.5 rounded-full">BUSINESS SCALING MODULE</span>
                <h1 className="text-3xl font-bold text-white tracking-tight">{module.theme}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6 overflow-y-auto">
            {renderContent()}
          </div>
          <nav className="border-t border-blue-400/20 bg-black/30 sticky bottom-0">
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

export default DubaiModuleView;
