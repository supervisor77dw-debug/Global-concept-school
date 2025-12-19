import React, { useState } from 'react';
import type { CityModule } from '../../../types';
import type { IbizaLevel, IbizaGoal, IbizaPlanPrefs } from '../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { IbizaLogoIcon, CheckCircleIcon } from '../Icons';

interface IbizaOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const IbizaOnboarding: React.FC<IbizaOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();
    const [step, setStep] = useState(0);

    const [level, setLevel] = useState<IbizaLevel | null>(null);
    const [goals, setGoals] = useState<IbizaGoal[]>([]);

    const handleToggleGoal = (goal: IbizaGoal) => {
        setGoals(prev => prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]);
    };

    const handleFinishOnboarding = () => {
        if (!level || goals.length === 0) return;

        const prefs: IbizaPlanPrefs = { level, goals };
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            ibizaProgress: {
                ...(progress.ibizaProgress!),
                onboardingComplete: true,
                preferences: prefs,
            }
        });
    };

    const levels: { id: IbizaLevel; label: string }[] = [
        { id: 'beginner', label: t('ibiza.onboarding.step2.beginner') },
        { id: 'intermediate', label: t('ibiza.onboarding.step2.intermediate') },
        { id: 'advanced', label: t('ibiza.onboarding.step2.advanced') },
    ];

    const goalOptions: { id: IbizaGoal; label: string }[] = [
        { id: 'fat_loss', label: t('ibiza.onboarding.step3.goal.fat_loss') },
        { id: 'posture', label: t('ibiza.onboarding.step3.goal.posture') },
        { id: 'energy', label: t('ibiza.onboarding.step3.goal.energy') },
        { id: 'youthful', label: t('ibiza.onboarding.step3.goal.youthful') },
    ];
    
    const renderStep = () => {
        switch(step) {
            case 0: // Welcome
                return (
                    <div className="text-center">
                        <IbizaLogoIcon className="w-24 h-24 text-cyan-400 mx-auto mb-6" />
                        <h1 className="text-4xl font-bold tracking-tight">{t('ibiza.onboarding.step1.title')}</h1>
                        <p className="text-lg text-gray-400 mt-4 max-w-xl mx-auto">{t('ibiza.onboarding.step1.subtitle')}</p>
                        <button onClick={() => setStep(1)} className="mt-8 bg-cyan-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-400 transition-transform hover:scale-105">
                            {t('ibiza.onboarding.step1.cta')}
                        </button>
                    </div>
                );
            case 1: // Level
                return (
                     <div className="w-full max-w-md mx-auto text-center">
                        <h2 className="text-3xl font-bold tracking-tight">{t('ibiza.onboarding.step2.title')}</h2>
                        <div className="flex flex-col space-y-4 mt-8">
                            {levels.map(l => (
                                <button key={l.id} onClick={() => setLevel(l.id)} className={`p-4 border-2 rounded-lg font-semibold text-lg transition-colors ${level === l.id ? 'bg-cyan-400/20 border-cyan-400 text-white' : 'border-gray-700 hover:border-cyan-400/50 text-gray-300'}`}>
                                    {l.label}
                                </button>
                            ))}
                        </div>
                        <button onClick={() => setStep(2)} disabled={!level} className="mt-8 bg-cyan-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-400 disabled:opacity-50">
                            {t('ibiza.onboarding.cta.next')}
                        </button>
                    </div>
                );
            case 2: // Goals
                return (
                     <div className="w-full max-w-xl mx-auto text-center">
                        <h2 className="text-3xl font-bold tracking-tight">{t('ibiza.onboarding.step3.title')}</h2>
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            {goalOptions.map(g => (
                                <button key={g.id} onClick={() => handleToggleGoal(g.id)} className={`p-4 border-2 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center ${goals.includes(g.id) ? 'bg-cyan-400/20 border-cyan-400 text-white' : 'border-gray-700 hover:border-cyan-400/50 text-gray-300'}`}>
                                    {g.label}
                                    {goals.includes(g.id) && <CheckCircleIcon className="w-6 h-6 ml-3 text-cyan-400" />}
                                </button>
                            ))}
                        </div>
                        <button onClick={handleFinishOnboarding} disabled={goals.length === 0} className="mt-8 bg-cyan-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-400 disabled:opacity-50">
                           {t('ibiza.onboarding.cta.finish')}
                        </button>
                    </div>
                );
        }
    }

    return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 animate-fade-in text-white">
           <div className="w-full max-w-4xl bg-gray-800/30 backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-10 md:p-16 shadow-2xl shadow-cyan-500/10">
                {renderStep()}
           </div>
        </div>
    );
};

export default IbizaOnboarding;
