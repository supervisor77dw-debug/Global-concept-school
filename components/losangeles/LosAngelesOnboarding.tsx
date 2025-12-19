import React, { useState } from 'react';
import type { CityModule, Archetype } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { VisionaryIcon, MaverickIcon, LuminaryIcon, IconIcon } from './Icons';

interface LosAngelesOnboardingProps {
  module: CityModule;
}

const ArchetypeCard: React.FC<{
    title: string;
    description: string;
    icon: React.FC<{className?: string}>;
    isSelected: boolean;
    onSelect: () => void;
}> = ({ title, description, icon: Icon, isSelected, onSelect }) => {
    return (
        <button
            onClick={onSelect}
            className={`p-6 border-2 rounded-2xl text-left transition-all duration-300 w-full flex items-center space-x-4
                ${isSelected 
                    ? 'bg-amber-400/20 border-amber-400 shadow-lg shadow-amber-500/10' 
                    : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 hover:border-amber-400/50 hover:bg-white dark:hover:bg-gray-800'
                }`}
        >
            <div className={`flex-shrink-0 p-3 rounded-full ${isSelected ? 'bg-amber-400 text-black' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                <Icon className="w-8 h-8" />
            </div>
            <div>
                <h3 className={`font-bold text-xl ${isSelected ? 'text-amber-600 dark:text-amber-300' : 'text-gray-800 dark:text-gray-200'}`}>{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
            </div>
        </button>
    );
};


const LosAngelesOnboarding: React.FC<LosAngelesOnboardingProps> = ({ module }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();
    const [step, setStep] = useState(0);
    const [selectedArchetype, setSelectedArchetype] = useState<Archetype | null>(null);

    const archetypes: { id: Archetype; title: string; desc: string; icon: React.FC<{className?: string}> }[] = [
        { id: 'The Visionary', title: t('la.onboarding.archetype.visionary.title'), desc: t('la.onboarding.archetype.visionary.desc'), icon: VisionaryIcon },
        { id: 'The Maverick', title: t('la.onboarding.archetype.maverick.title'), desc: t('la.onboarding.archetype.maverick.desc'), icon: MaverickIcon },
        { id: 'The Luminary', title: t('la.onboarding.archetype.luminary.title'), desc: t('la.onboarding.archetype.luminary.desc'), icon: LuminaryIcon },
        { id: 'The Icon', title: t('la.onboarding.archetype.icon.title'), desc: t('la.onboarding.archetype.icon.desc'), icon: IconIcon },
    ];
    
    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            losAngelesProgress: {
                ...(progress.losAngelesProgress || { onboardingComplete: false, archetype: null, scripts: [], visionMovies: [], awards: [], badges: [] }),
                onboardingComplete: true,
                archetype: selectedArchetype,
            }
        });
    };

    const renderStep = () => {
        switch(step) {
            case 0: // Welcome
                return (
                    <div className="text-center">
                        <img src="https://picsum.photos/seed/la-onboarding/800/450" alt="Hollywood" className="w-full h-auto object-cover rounded-2xl mb-8 shadow-2xl shadow-black/30"/>
                        <h1 className="text-4xl font-bold text-gray-800 dark:text-white tracking-tight">{t('la.onboarding.welcome.title')}</h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-xl mx-auto">{t('la.onboarding.welcome.subtitle')}</p>
                        <button onClick={() => setStep(1)} className="mt-8 bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105">
                            {t('la.onboarding.welcome.cta')}
                        </button>
                    </div>
                );
            case 1: // Archetype Selection
                 return (
                    <div className="w-full max-w-2xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{t('la.onboarding.archetype.title')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2 mb-8">{t('la.onboarding.archetype.subtitle')}</p>
                        <div className="space-y-4">
                            {archetypes.map(arch => (
                                <ArchetypeCard
                                    key={arch.id}
                                    title={arch.title}
                                    description={arch.desc}
                                    icon={arch.icon}
                                    isSelected={selectedArchetype === arch.id}
                                    onSelect={() => setSelectedArchetype(arch.id)}
                                />
                            ))}
                        </div>
                        <button onClick={handleFinishOnboarding} disabled={!selectedArchetype} className="mt-8 bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105 disabled:bg-gray-400 dark:disabled:bg-gray-700 disabled:text-gray-500">
                            {t('la.onboarding.archetype.cta')}
                        </button>
                    </div>
                );
        }
    }

    return (
        <div className="min-h-screen bg-stone-50 dark:bg-black flex items-center justify-center p-4 animate-fade-in">
           <div className="w-full max-w-4xl bg-white dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-3xl p-10 md:p-16 shadow-2xl">
                {renderStep()}
           </div>
        </div>
    );
};

export default LosAngelesOnboarding;
