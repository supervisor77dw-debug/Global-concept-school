import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { PlayIcon } from './Icons';

interface BaliOnboardingProps {
  module: CityModule;
}

const goalOptions = ["Boost Self-Worth", "Sharpen Focus", "Find Calmness", "Increase Energy", "Improve Sleep", "Build Resilience"];
const baselineQuestions = [
    { id: 'mood', q: 'How would you rate your general mood?' },
    { id: 'energy', q: 'How would you rate your energy levels?' },
    { id: 'sleep', q: 'How would you rate your sleep quality?' },
    { id: 'focus', q: 'How would you rate your ability to focus?' },
    { id: 'selfWorth', q: 'How would you rate your sense of self-worth?' },
];


const BaliOnboarding: React.FC<BaliOnboardingProps> = ({ module }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const [step, setStep] = useState(0);
    const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
    const [baselineAnswers, setBaselineAnswers] =useState<Record<string, number>>({});

    const handleToggleGoal = (goal: string) => {
        setSelectedGoals(prev => prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]);
    };
    
    const handleSetBaseline = (id: string, value: number) => {
        setBaselineAnswers(prev => ({ ...prev, [id]: value }));
    };
    
    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        const baliProgress = progress.baliProgress;
        if (!baliProgress) return;
        
        updateModuleProgress(module.id, {
            baliProgress: {
                ...baliProgress,
                onboardingComplete: true,
                goals: selectedGoals,
                baselineTest: baselineAnswers
            }
        });
    };

    const renderStep = () => {
        switch(step) {
            case 0: // Welcome
                return (
                    <div className="text-center">
                        <div className="relative aspect-video max-w-2xl mx-auto mb-8 rounded-xl overflow-hidden shadow-2xl">
                             <img src="https://picsum.photos/seed/bali-welcome/1200/675" alt="Welcome to Bali" className="w-full h-full object-cover" />
                             <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                               <button className="bg-white/30 backdrop-blur-sm text-white rounded-full p-4 hover:bg-white/50 transition-transform hover:scale-110">
                                   <PlayIcon className="w-12 h-12" />
                               </button>
                            </div>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">Welcome to Your Transformation</h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">This module is an exclusive journey of self-discovery. You are now part of the Global Concept School. Let's begin.</p>
                        <button onClick={() => setStep(1)} className="mt-8 bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-700 transition-transform hover:scale-105">Start Journey</button>
                    </div>
                );
            case 1: // Goal Definition
                return (
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">What do you want to achieve?</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">Select up to 3 goals. This helps personalize your journey.</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                            {goalOptions.map(goal => (
                                <button key={goal} onClick={() => handleToggleGoal(goal)} className={`p-4 border-2 rounded-lg font-semibold transition-colors ${selectedGoals.includes(goal) ? 'bg-amber-100 dark:bg-amber-500/20 border-amber-500 dark:border-amber-400 text-amber-800 dark:text-amber-200' : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 hover:border-amber-400 dark:hover:border-amber-400'}`}>
                                    {goal}
                                </button>
                            ))}
                        </div>
                         <button onClick={() => setStep(2)} disabled={selectedGoals.length === 0} className="mt-8 bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-700 transition-transform hover:scale-105 disabled:bg-gray-400 dark:disabled:bg-gray-600">Next</button>
                    </div>
                );
            case 2: // Baseline Test
                 return (
                    <div className="text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Let's set your baseline</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">This helps us track your progress. Be honest with yourself.</p>
                        <div className="space-y-6 mt-8 text-left">
                            {baselineQuestions.map(({id, q}) => (
                                <div key={id}>
                                    <label className="font-semibold text-gray-700 dark:text-gray-300">{q}</label>
                                    <div className="flex justify-between items-center mt-2 space-x-2">
                                        <span className="text-xs text-gray-500 dark:text-gray-400">Low</span>
                                        {[1,2,3,4,5].map(val => (
                                            <button key={val} onClick={() => handleSetBaseline(id, val)} className={`w-10 h-10 rounded-full border-2 transition-colors ${baselineAnswers[id] === val ? 'bg-amber-500 border-amber-600 text-white' : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 hover:border-amber-400 dark:hover:border-amber-400'}`}>
                                                {val}
                                            </button>
                                        ))}
                                        <span className="text-xs text-gray-500 dark:text-gray-400">High</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button onClick={handleFinishOnboarding} disabled={Object.keys(baselineAnswers).length < baselineQuestions.length} className="mt-8 bg-amber-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-700 transition-transform hover:scale-105 disabled:bg-gray-400 dark:disabled:bg-gray-600">Complete Setup & Enter Module</button>
                    </div>
                 );
        }
    }

    return (
        <div className="min-h-screen bg-stone-50 dark:bg-gray-900 flex items-center justify-center p-4 animate-fade-in">
           {renderStep()}
        </div>
    );
};

export default BaliOnboarding;
