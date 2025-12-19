
import React, { useState, useEffect } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import BaliOnboarding from './BaliOnboarding';
import BaliHomeTab from './BaliHomeTab';
import BaliLibraryTab from './BaliLibraryTab';
import BaliJournalTab from './BaliJournalTab';
import BaliVisionBoardTab from './BaliVisionBoardTab';
import BaliProfileTab from './BaliProfileTab';
import BaliAssessmentTab from './BaliAssessmentTab';
import BaliCoachingTab from './BaliCoachingTab';
import BaliVoiceLabTab from './BaliVoiceLabTab'; // New Admin/Dev Tab
import { I18nText } from './common/I18nText';
import { HomeIcon, BookOpenIcon, PencilSquareIcon, PhotoIcon, UserCircleIcon, ArrowLeftIcon, AssessmentIcon, CoachingIcon, BeakerIcon } from './Icons';

interface BaliModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type BaliTab = 'home' | 'library' | 'journal' | 'vision' | 'assessment' | 'coaching' | 'profile' | 'voice_lab';

const BaliModuleView: React.FC<BaliModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<BaliTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).baliProgress;

  useEffect(() => {
    window.__baliAudit = [];
    return () => {
        if (window.__baliAudit && window.__baliAudit.length > 0) {
            console.group("=== Bali i18n Audit Report ===");
            console.table(window.__baliAudit);
            console.groupEnd();
        }
        delete window.__baliAudit;
    };
  }, []);

  if (!progress?.onboardingComplete) {
    return <BaliOnboarding module={module} />;
  }
  
  const tabs: { id: BaliTab; icon: React.FC<{className?: string}>; label: React.ReactNode, devOnly?: boolean }[] = [
    { id: 'home', icon: HomeIcon, label: <I18nText k='bali.tab.home' /> },
    { id: 'library', icon: BookOpenIcon, label: <I18nText k='bali.tab.library' /> },
    { id: 'journal', icon: PencilSquareIcon, label: <I18nText k='bali.tab.journal' /> },
    { id: 'vision', icon: PhotoIcon, label: <I18nText k='bali.tab.vision_board' /> },
    { id: 'assessment', icon: AssessmentIcon, label: <I18nText k='bali.tab.assessment' /> },
    { id: 'coaching', icon: CoachingIcon, label: <I18nText k='bali.tab.coaching' /> },
    { id: 'profile', icon: UserCircleIcon, label: <I18nText k='bali.tab.profile' /> },
    { id: 'voice_lab', icon: BeakerIcon, label: <I18nText k='bali.tab.voice_lab' />, devOnly: true },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <BaliHomeTab module={module} />;
      case 'library': return <BaliLibraryTab module={module} />;
      case 'journal': return <BaliJournalTab module={module} />;
      case 'vision': return <BaliVisionBoardTab module={module} />;
      case 'assessment': return <BaliAssessmentTab module={module} />;
      case 'coaching': return <BaliCoachingTab module={module} />;
      case 'profile': return <BaliProfileTab module={module} />;
      case 'voice_lab': return <BaliVoiceLabTab module={module} />;
      default: return <BaliHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-stone-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={onBack} className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          <I18nText k='module.backToMap' />
        </button>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200"><I18nText k='bali.core.title' /></h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 mt-1">{module.city}, {module.country}</p>
          </header>
          <div className="flex-grow p-6 overflow-y-auto">
            {renderContent()}
          </div>
          <nav className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 sticky bottom-0">
            <div className="flex justify-around">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-amber-600 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400'} ${tab.devOnly ? 'bg-red-500/10' : ''}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-amber-500 rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default BaliModuleView;
