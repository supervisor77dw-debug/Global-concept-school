import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { flags } from './flags';
import BerlinOnboarding from './pages/BerlinOnboarding';
import BerlinBootcampTab from './pages/BerlinBootcampTab';
import BerlinCockpitTab from './pages/BerlinCockpitTab';
import BerlinPricingTab from './pages/BerlinPricingTab';
import BerlinKassenTab from './pages/BerlinKassenTab';
import BerlinConnectWizardTab from './pages/BerlinConnectWizardTab';
import BerlinCertificateTab from './pages/BerlinCertificateTab';
// Addon Imports
import BerlinFundingTab from './pages/BerlinFundingTab';
import BerlinBankSyncTab from './pages/BerlinBankSyncTab';
import BerlinInvoiceDesignerTab from './pages/BerlinInvoiceDesignerTab';
import BerlinAmazusTab from './pages/BerlinAmazusTab';
import BerlinIntlCompareTab from './pages/BerlinIntlCompareTab';
import BerlinChecklistsTab from './pages/BerlinChecklistsTab';
import BerlinCoachingTab from './pages/BerlinCoachingTab';
import BerlinAssignmentsTab from './pages/BerlinAssignmentsTab';

import { 
    BootcampIcon, CockpitIcon, PricingIcon, KasseIcon, ConnectIcon, CertificateIcon, ArrowLeftIcon, BerlinLogoIcon,
    FundingIcon, BankSyncIcon, InvoiceDesignerIcon, AmazusIcon, IntlCompareIcon, ChecklistsIcon, CoachingIcon, AssignmentsIcon 
} from './Icons';

interface BerlinModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type BerlinTab = 'bootcamp' | 'cockpit' | 'pricing' | 'kasse' | 'connect' | 'assignments' | 'certificate' | 'funding' | 'bankSync' | 'invoiceDesigner' | 'amazus' | 'intlCompare' | 'checklists' | 'coaching';

const BerlinModuleView: React.FC<BerlinModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<BerlinTab>('bootcamp');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).berlinProgress;

  if (!progress?.onboardingComplete) {
    return <BerlinOnboarding module={module} onBack={onBack} />;
  }

  const addonFlags = flags.berlin.addon;

  const tabs: { id: BerlinTab; icon: React.FC<{className?: string}>; label: string, isFlagged?: boolean }[] = [
    { id: 'bootcamp', icon: BootcampIcon, label: t('berlin_addon.tabs.bootcamp') },
    { id: 'cockpit', icon: CockpitIcon, label: t('berlin_addon.tabs.cockpit') },
    { id: 'pricing', icon: PricingIcon, label: t('berlin_addon.tabs.pricing') },
    { id: 'kasse', icon: KasseIcon, label: t('berlin_addon.tabs.kasse') },
    { id: 'connect', icon: ConnectIcon, label: t('berlin_addon.tabs.connect') },
    { id: 'assignments', icon: AssignmentsIcon, label: t('berlin_addon.tabs.assignments') },
    // Addon Tabs
    { id: 'funding', icon: FundingIcon, label: t('berlin_addon.tabs.funding'), isFlagged: addonFlags.funding },
    { id: 'bankSync', icon: BankSyncIcon, label: t('berlin_addon.tabs.bankSync'), isFlagged: addonFlags.bankSync },
    { id: 'invoiceDesigner', icon: InvoiceDesignerIcon, label: t('berlin_addon.tabs.invoiceDesigner'), isFlagged: addonFlags.invoiceDesigner },
    { id: 'amazus', icon: AmazusIcon, label: t('berlin_addon.tabs.amazus'), isFlagged: addonFlags.amazus },
    { id: 'intlCompare', icon: IntlCompareIcon, label: t('berlin_addon.tabs.intlCompare'), isFlagged: addonFlags.intlCompare },
    { id: 'checklists', icon: ChecklistsIcon, label: t('berlin_addon.tabs.checklists'), isFlagged: addonFlags.checklists },
    { id: 'coaching', icon: CoachingIcon, label: t('berlin_addon.tabs.coaching'), isFlagged: addonFlags.coaching },
    // End Addon Tabs
    { id: 'certificate', icon: CertificateIcon, label: t('berlin_addon.tabs.certificate') },
  ];

  const visibleTabs = tabs.filter(tab => tab.isFlagged !== false);

  const renderContent = () => {
    switch (activeTab) {
      case 'bootcamp': return <BerlinBootcampTab />;
      case 'cockpit': return <BerlinCockpitTab />;
      case 'pricing': return <BerlinPricingTab />;
      case 'kasse': return <BerlinKassenTab />;
      case 'connect': return <BerlinConnectWizardTab />;
      case 'assignments': return <BerlinAssignmentsTab />;
      case 'certificate': return <BerlinCertificateTab module={module} />;
      // Addon Tabs
      case 'funding': return <BerlinFundingTab />;
      case 'bankSync': return <BerlinBankSyncTab />;
      case 'invoiceDesigner': return <BerlinInvoiceDesignerTab />;
      case 'amazus': return <BerlinAmazusTab />;
      case 'intlCompare': return <BerlinIntlCompareTab />;
      case 'checklists': return <BerlinChecklistsTab />;
      case 'coaching': return <BerlinCoachingTab />;
      default: return <div className="text-center p-8"><h2 className="text-2xl font-bold">{tabs.find(t => t.id === activeTab)?.label}</h2><p>Coming Soon</p></div>;
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={onBack} className="flex items-center text-sm text-gray-400 hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2" /> {t('module.backToMap')}
        </button>
        <div className="bg-gray-800/50 backdrop-blur-xl border border-gray-600 rounded-2xl shadow-lg min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-gray-700">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-gray-600 to-gray-800 p-2 rounded-lg shadow-lg">
                <BerlinLogoIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="text-xs font-semibold text-gray-400 bg-gray-700 px-2 py-0.5 rounded-full">FOUNDATION MODULE</span>
                <h1 className="text-3xl font-bold tracking-tight">{module.theme}</h1>
              </div>
            </div>
          </header>
          <div className="flex-grow p-6 overflow-y-auto">{renderContent()}</div>
          <nav className="border-t border-gray-700 bg-gray-900/30 sticky bottom-0">
            <div className="flex justify-around overflow-x-auto">
              {visibleTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as BerlinTab)}
                  className={`flex flex-col items-center justify-center flex-shrink-0 w-24 py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span className="truncate">{tab.label}</span>
                   {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-white rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default BerlinModuleView;