
import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { TokioLogoIcon } from '../Icons';

interface TokioOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const TokioOnboarding: React.FC<TokioOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            tokioProgress: {
                ...(progress.tokioProgress!),
                onboardingComplete: true,
            }
        });
    };
    
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 animate-fade-in text-white">
           <div className="w-full max-w-2xl bg-gray-900/50 backdrop-blur-xl border border-red-400/20 rounded-3xl p-10 md:p-16 shadow-2xl shadow-red-500/10 text-center">
                <TokioLogoIcon className="w-24 h-24 text-red-500 mx-auto mb-6" />
                <h1 className="text-4xl font-bold tracking-tight">Biohacking & Longevity</h1>
                <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">Welcome to Tokio. Unlock your body's full potential through data-driven nutrition and cutting-edge science. Your journey to peak performance starts now.</p>
                <button onClick={handleFinishOnboarding} className="mt-8 bg-red-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-500 transition-transform hover:scale-105">
                    Begin Bio-Optimization
                </button>
           </div>
        </div>
    );
};

export default TokioOnboarding;
