
import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { NewYorkLogoIcon } from './Icons';

interface NewYorkOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const NewYorkOnboarding: React.FC<NewYorkOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            newYorkProgress: {
                ...(progress.newYorkProgress || { 
                    onboardingComplete: false,
                    connectorLevel: 'Bronze',
                    connectionsMade: [],
                    introsSent: 0,
                    pitchesPracticed: [],
                    evidencePack: { submitted: false },
                    badges: [],
                    awardUnlocked: false
                }),
                onboardingComplete: true,
            }
        });
    };
    
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 animate-fade-in text-white">
           <div className="w-full max-w-3xl text-center">
                <div className="relative mb-8">
                    <img src="https://picsum.photos/seed/ny-skyline/1200/600" alt="New York Skyline" className="w-full h-auto object-cover rounded-2xl shadow-2xl shadow-black/50 opacity-50" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-black via-transparent to-black">
                        <NewYorkLogoIcon className="w-24 h-24 text-amber-400 drop-shadow-lg" />
                        <h1 className="text-5xl font-bold tracking-tight mt-4" style={{textShadow: '0 2px 10px rgba(0,0,0,0.8)'}}>{t('ny.onboarding.welcome.title')}</h1>
                        <p className="text-xl text-gray-300 mt-2" style={{textShadow: '0 1px 5px rgba(0,0,0,0.8)'}}>{t('ny.onboarding.welcome.subtitle')}</p>
                    </div>
                </div>

                <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">{t('ny.onboarding.welcome.subtitle')}</p>
                <button onClick={handleFinishOnboarding} className="mt-8 bg-amber-500 text-black font-bold py-3 px-10 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105 shadow-lg shadow-amber-500/20">
                    {t('ny.onboarding.welcome.cta')}
                </button>
           </div>
        </div>
    );
};

export default NewYorkOnboarding;
