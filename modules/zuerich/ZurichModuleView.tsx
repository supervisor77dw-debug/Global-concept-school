import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { flags } from './flags';
import ZurichOnboarding from './pages/ZurichOnboarding';
import ZurichHomeTab from './pages/ZurichHomeTab';
import ZurichDashboardTab from './pages/ZurichDashboardTab';
import ZurichPlannerTab from './pages/ZurichPlannerTab';
import ZurichSimulationTab from './pages/ZurichSimulationTab';
import ZurichCertificateTab from './pages/ZurichCertificateTab';
import { HomeIcon, DashboardIcon, PlannerIcon, SimulationIcon, RitualsIcon, AssignmentsIcon, CertificateIcon, ClubIcon, ArrowLeftIcon, ZurichLogoIcon } from './Icons';

interface ZurichModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type ZurichTab = 'home' | 'dashboard' | 'planner' | 'simulation' | 'rituals' | 'assignments' | 'certificate' | 'club';

const ZurichModuleView: React.FC<ZurichModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<ZurichTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).zuerichProgress;

  if (!progress?.onboardingComplete) {
    return <ZurichOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: ZurichTab; icon: React.FC<{className?: string}>; label: string, isFlagged?: boolean }[] = [
    { id: 'home', icon: HomeIcon, label: t('zuerich.tab.home') },
    { id: 'dashboard', icon: DashboardIcon, label: t('zuerich.tab.dashboard') },
    { id: 'planner', icon: PlannerIcon, label: t('zuerich.tab.planner') },
    { id: 'simulation', icon: SimulationIcon, label: t('zuerich.tab.simulation') },
    { id: 'rituals', icon: RitualsIcon, label: t('zuerich.tab.rituals') },
    { id: 'assignments', icon: AssignmentsIcon, label: t('zuerich.tab.assignments') },
    { id: 'certificate', icon: CertificateIcon, label: t('zuerich.tab.certificate') },
    { id: 'club', icon: ClubIcon, label: t('zuerich.tab.club'), isFlagged: flags.zuerich.networking },
  ];

  const visibleTabs = tabs.filter(tab => tab.isFlagged !== false);

  const renderContent = () => {
    switch (activeTab) {
        case 'home': return <ZurichHomeTab module={module} />;
        case 'dashboard': return <ZurichDashboardTab module={module} />;
        case 'planner': return <ZurichPlannerTab module={module} />;
        case 'simulation': return <ZurichSimulationTab module={module} />;
        case 'certificate': return <ZurichCertificateTab module={module} />;
        
        // Placeholders
        case 'rituals': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Luxury Finance Rituals</h2><p className="text-gray-400">Coming soon.</p></div>;
        case 'assignments': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Assignments</h2><p className="text-gray-400">Coming soon.</p></div>;
        case 'club': return <div className="text-center p-8"><h2 className="text-2xl font-bold">Elite Wealth Circle</h2><p className="text-gray-400">Coming soon.</p></div>;

        default: return <ZurichHomeTab module={module} />;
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
          <header className="p-6 border-b border-amber-300/20">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-gray-700 to-black p-2 rounded-lg shadow-lg border border-gray-600">
                <ZurichLogoIcon className="h-8 w-8 text-amber-300" />
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full">FINANCE EXCELLENCE MODULE</span>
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

export default ZurichModuleView;