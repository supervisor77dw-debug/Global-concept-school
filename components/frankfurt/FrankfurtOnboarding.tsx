
import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { FrankfurtLogoIcon } from './Icons';

interface FrankfurtOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const FrankfurtOnboarding: React.FC<FrankfurtOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            frankfurtProgress: {
                ...(progress.frankfurtProgress!),
                onboardingComplete: true,
            }
        });
    };
    
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 animate-fade-in text-white">
           <div className="w-full max-w-2xl bg-gray-900/50 backdrop-blur-xl border border-amber-300/20 rounded-3xl p-10 md:p-16 shadow-2xl shadow-amber-500/10 text-center">
                <FrankfurtLogoIcon className="w-24 h-24 text-amber-300 mx-auto mb-6" />
                <h1 className="text-4xl font-bold tracking-tight">{t('frankfurt.onboarding.title')}</h1>
                <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">{t('frankfurt.onboarding.subtitle')}</p>
                <button onClick={handleFinishOnboarding} className="mt-8 bg-amber-400 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-300 transition-transform hover:scale-105">
                    {t('frankfurt.onboarding.cta')}
                </button>
           </div>
        </div>
    );
};

export default FrankfurtOnboarding;
