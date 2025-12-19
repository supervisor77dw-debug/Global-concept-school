
import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { WarsawLogoIcon } from './Icons';

interface WarsawOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const WarsawOnboarding: React.FC<WarsawOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            warsawProgress: {
                ...(progress.warsawProgress || { onboardingComplete: false, riteProgress: 0, labSubmissions: [], galaRSVP: false, badges: [] }),
                onboardingComplete: true,
            }
        });
    };
    
    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 animate-fade-in text-white">
           <div className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-xl border border-amber-400/20 rounded-3xl p-10 md:p-16 shadow-2xl shadow-amber-500/10 text-center">
                <WarsawLogoIcon className="w-24 h-24 text-amber-400 mx-auto mb-6" />
                <h1 className="text-4xl font-bold tracking-tight">The Diamond Cutter Principle</h1>
                <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">Welcome to Warsaw. This module is about applying ancient wisdom to modern business for unprecedented success. Are you ready to cut your diamond?</p>
                <button onClick={handleFinishOnboarding} className="mt-8 bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105">
                    Begin the Journey
                </button>
           </div>
        </div>
    );
};

export default WarsawOnboarding;
