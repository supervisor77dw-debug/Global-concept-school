import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { UploadIcon, SparklesIcon, CheckCircleIcon } from './Icons';

interface KapstadtOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const KapstadtOnboarding: React.FC<KapstadtOnboardingProps> = ({ module, onBack }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();
    const [step, setStep] = useState(0);
    const [selfie, setSelfie] = useState<string | null>(null);
    const [workPhoto, setWorkPhoto] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [goal, setGoal] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'selfie' | 'work') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (type === 'selfie') setSelfie(event.target?.result as string);
                else setWorkPhoto(event.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleAnalyze = () => {
        setIsAnalyzing(true);
        setTimeout(() => {
            setIsAnalyzing(false);
            setStep(2);
        }, 2000);
    };

    const handleFinishOnboarding = () => {
        const progress = getProgress(module.id);
        updateModuleProgress(module.id, {
            kapstadtProgress: {
                ...(progress.kapstadtProgress || { onboardingComplete: false, goals: [], baselinePhotos: {}, mediaAssets: [], assignments: {}, quizCompleted: false, badges: [] }),
                onboardingComplete: true,
                goals: goal ? [goal] : [],
                baselinePhotos: { selfie, work: workPhoto },
            }
        });
    };
    
    const renderStep = () => {
        switch(step) {
            case 0: // Welcome
                return (
                    <div className="text-center">
                        <div className="w-24 h-24 bg-gradient-to-b from-gray-100 to-gray-300 dark:from-black dark:to-gray-800 border-2 border-amber-400/50 rounded-full mx-auto flex items-center justify-center shadow-2xl shadow-amber-500/10 mb-6 animate-fade-in">
                           <div className="w-20 h-20 rounded-full bg-white dark:bg-black flex items-center justify-center">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 animate-pulse"></div>
                           </div>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-800 dark:text-white tracking-tight">{t('kapstadt.onboarding.welcome.title')}</h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-xl mx-auto">{t('kapstadt.onboarding.welcome.subtitle')}</p>
                        <button onClick={() => setStep(1)} className="mt-8 bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105">
                            {t('kapstadt.onboarding.welcome.cta')}
                        </button>
                    </div>
                );
            case 1: // Baseline Test
                return (
                     <div className="w-full max-w-3xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{t('kapstadt.onboarding.baseline.title')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">{t('kapstadt.onboarding.baseline.subtitle')}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                            <ImageUploader title={t('kapstadt.onboarding.baseline.selfie')} image={selfie} onFileChange={(e) => handleFileChange(e, 'selfie')} />
                            <ImageUploader title={t('kapstadt.onboarding.baseline.work')} image={workPhoto} onFileChange={(e) => handleFileChange(e, 'work')} />
                        </div>
                        <button onClick={handleAnalyze} disabled={!selfie || !workPhoto || isAnalyzing} className="mt-8 bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:text-gray-400 flex items-center mx-auto">
                           {isAnalyzing ? "Analyzing..." : <> <SparklesIcon className="w-5 h-5 mr-2" /> {t('kapstadt.onboarding.baseline.cta')} </>}
                        </button>
                    </div>
                );
            case 2: // Goal Definition
                const goals = [
                    t('kapstadt.onboarding.goals.option1'),
                    t('kapstadt.onboarding.goals.option2'),
                    t('kapstadt.onboarding.goals.option3')
                ];
                return (
                     <div className="w-full max-w-2xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{t('kapstadt.onboarding.goals.title')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">{t('kapstadt.onboarding.goals.subtitle')}</p>
                        <div className="flex flex-col space-y-4 mt-8">
                            {goals.map(g => (
                                <button key={g} onClick={() => setGoal(g)} className={`p-4 border-2 rounded-lg font-semibold text-lg transition-colors text-left flex items-center justify-between ${goal === g ? 'bg-amber-100 dark:bg-amber-400/20 border-amber-500 dark:border-amber-400 text-amber-800 dark:text-white' : 'bg-white/5 border-gray-200 dark:border-white/10 hover:border-amber-400 dark:hover:border-amber-400/50 text-gray-700 dark:text-gray-300'}`}>
                                    <span>{g}</span>
                                    {goal === g && <CheckCircleIcon className="w-6 h-6 text-amber-500 dark:text-amber-400" />}
                                </button>
                            ))}
                        </div>
                        <button onClick={() => setStep(3)} disabled={!goal} className="mt-8 bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105 disabled:bg-gray-400 dark:disabled:bg-gray-600">
                            {t('kapstadt.onboarding.goals.cta')}
                        </button>
                    </div>
                );
            case 3: // Roadmap
                return (
                     <div className="w-full max-w-2xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight">{t('kapstadt.onboarding.roadmap.title')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2">{t('kapstadt.onboarding.roadmap.subtitle')}</p>
                        {/* Simplified roadmap view */}
                        <div className="mt-8 p-6 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg text-left">
                            <p className="font-bold text-amber-600 dark:text-amber-400">Recommended Start:</p>
                            <p className="text-xl text-gray-800 dark:text-white font-semibold">{goal}</p>
                            <p className="text-gray-600 dark:text-gray-400">You will start with tutorials focused on your chosen goal in the Library.</p>
                        </div>
                        <button onClick={handleFinishOnboarding} className="mt-8 bg-amber-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-transform hover:scale-105">
                           {t('kapstadt.onboarding.roadmap.cta')}
                        </button>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-stone-50 dark:bg-black flex items-center justify-center p-4 animate-fade-in">
           <div className="w-full bg-white dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl p-10 shadow-2xl">
                {renderStep()}
           </div>
        </div>
    );
};

const ImageUploader: React.FC<{title: string, image: string | null, onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({ title, image, onFileChange }) => (
    <div className="bg-gray-100 dark:bg-white/5 p-4 rounded-lg border border-gray-200 dark:border-white/10">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-3">{title}</h3>
        <label htmlFor={`upload-${title}`} className="cursor-pointer">
            <div className="aspect-square bg-gray-200 dark:bg-black/20 rounded-md flex items-center justify-center text-gray-500 border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-amber-400 transition-colors">
                {image ? (
                    <img src={image} alt="upload preview" className="w-full h-full object-cover rounded-md" />
                ) : (
                    <div className="text-center">
                        <UploadIcon className="w-8 h-8 mx-auto"/>
                        <p className="text-sm mt-1">Click to upload</p>
                    </div>
                )}
            </div>
        </label>
        <input id={`upload-${title}`} type="file" accept="image/*" className="sr-only" onChange={onFileChange} />
    </div>
);


export default KapstadtOnboarding;
