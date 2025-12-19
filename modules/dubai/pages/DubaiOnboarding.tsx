
import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { DubaiLogoIcon } from '../Icons';

interface DubaiOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const DubaiOnboarding: React.FC<DubaiOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            dubaiProgress: {
                ...(progress.dubaiProgress!),
                onboardingComplete: true,
            }
        });
    };
    
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 animate-fade-in text-white">
           <div className="w-full max-w-2xl bg-gray-900/50 backdrop-blur-xl border border-blue-400/20 rounded-3xl p-10 md:p-16 shadow-2xl shadow-blue-500/10 text-center">
                <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg animate-pulse"></div>
                    <DubaiLogoIcon className="relative w-24 h-24 text-white" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight">{t('dubai.onboarding.title')}</h1>
                <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">{t('dubai.onboarding.subtitle')}</p>
                <button onClick={handleFinishOnboarding} className="mt-8 bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-blue-500 transition-transform hover:scale-105 shadow-lg shadow-blue-500/20">
                    {t('dubai.onboarding.cta')}
                </button>
           </div>
        </div>
    );
};

export default DubaiOnboarding;
