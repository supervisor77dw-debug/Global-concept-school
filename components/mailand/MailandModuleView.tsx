import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import MailandLockedView from './MailandLockedView';
import MailandOnboarding from './MailandOnboarding';
import MailandHomeTab from './MailandHomeTab';
import MailandCameraTab from './MailandCameraTab';
import MailandLookbookTab from './MailandLookbookTab';
import MailandQuizTab from './MailandQuizTab';
import MailandProfileTab from './MailandProfileTab';
import { HomeIcon, CameraIcon, BookOpenIcon, AcademicCapIcon, UserCircleIcon, ArrowLeftIcon } from './Icons';

interface MailandModuleViewProps {
  module: CityModule;
  onBack: () => void;
}

type MailandTab = 'home' | 'camera' | 'lookbook' | 'quiz' | 'profile';

const MailandModuleView: React.FC<MailandModuleViewProps> = ({ module, onBack }) => {
  const [activeTab, setActiveTab] = useState<MailandTab>('home');
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  
  const baliProgress = getProgress('bali');
  const mailandProgress = getProgress('mailand').mailandProgress;

  if (!baliProgress.passed) {
    return <MailandLockedView onBack={onBack} />;
  }

  if (!mailandProgress?.onboardingComplete) {
    return <MailandOnboarding module={module} onBack={onBack} />;
  }

  const tabs: { id: MailandTab; icon: React.FC<{className?: string}>; label: string }[] = [
    { id: 'home', icon: HomeIcon, label: t('mailand.tab.home') },
    { id: 'camera', icon: CameraIcon, label: t('mailand.tab.camera') },
    { id: 'lookbook', icon: BookOpenIcon, label: t('mailand.tab.lookbook') },
    { id: 'quiz', icon: AcademicCapIcon, label: t('mailand.tab.quiz') },
    { id: 'profile', icon: UserCircleIcon, label: t('mailand.tab.profile') },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <MailandHomeTab module={module} />;
      case 'camera': return <MailandCameraTab module={module} />;
      case 'lookbook': return <MailandLookbookTab module={module} />;
      case 'quiz': return <MailandQuizTab module={module} />;
      case 'profile': return <MailandProfileTab module={module} onBack={onBack} />;
      default: return <MailandHomeTab module={module} />;
    }
  };

  return (
    <div className="bg-stone-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button onClick={onBack} className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-6 group">
          <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          {t('module.backToMap')}
        </button>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden min-h-[calc(100vh-150px)] flex flex-col">
          <header className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{module.theme}</h1>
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
                  className={`flex flex-col items-center justify-center w-full py-3 text-xs font-medium transition-colors duration-200 group relative ${activeTab === tab.id ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white'}`}
                >
                  <tab.icon className="w-6 h-6 mb-1" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && <div className="absolute bottom-0 h-1 w-8 bg-gray-800 dark:bg-white rounded-full"></div>}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default MailandModuleView;
