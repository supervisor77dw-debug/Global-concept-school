import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { BrusselsLogoIcon } from './Icons';

interface BrusselsOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const BrusselsOnboarding: React.FC<BrusselsOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            brusselsProgress: {
                ...(progress.brusselsProgress || { onboardingComplete: false, passportProgress: 0, assignments: {} as any, networkingCallsAttended: 0, eventApplications: [], badges: [] }),
                onboardingComplete: true,
            }
        });
    };
    
    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 animate-fade-in">
           <div className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-xl border border-blue-400/20 rounded-3xl p-10 md:p-16 shadow-2xl shadow-blue-500/10 text-center">
                <div className="w-24 h-24 bg-gradient-to-b from-gray-900 to-gray-800 border-2 border-blue-400/50 rounded-full mx-auto flex items-center justify-center shadow-2xl shadow-blue-500/10 mb-6">
                    <BrusselsLogoIcon className="w-12 h-12 text-blue-400" />
                </div>
                <h1 className="text-4xl font-bold text-white tracking-tight">{t('brussels.onboarding.welcome.title')}</h1>
                <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">{t('brussels.onboarding.welcome.subtitle')}</p>
                <button onClick={handleFinishOnboarding} className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-500 transition-transform hover:scale-105">
                    {t('brussels.onboarding.welcome.cta')}
                </button>
           </div>
        </div>
    );
};

export default BrusselsOnboarding;
