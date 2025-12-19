import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { BerlinLogoIcon } from '../Icons';

interface BerlinOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const BerlinOnboarding: React.FC<BerlinOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            berlinProgress: {
                ...(progress.berlinProgress!),
                onboardingComplete: true,
            }
        });
    };
    
    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 animate-fade-in text-white">
           <div className="w-full max-w-2xl bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-3xl p-10 md:p-16 shadow-2xl text-center">
                <BerlinLogoIcon className="w-24 h-24 text-white mx-auto mb-6" />
                <h1 className="text-4xl font-bold tracking-tight">Business Foundation</h1>
                <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">Welcome to Berlin. Lay the groundwork for your successful beauty business in the German market.</p>
                <button onClick={handleFinishOnboarding} className="mt-8 bg-white text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-transform hover:scale-105">
                    Start Building
                </button>
           </div>
        </div>
    );
};

export default BerlinOnboarding;
