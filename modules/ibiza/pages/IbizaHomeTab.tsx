import React, { useState, useEffect } from 'react';
import type { CityModule } from '../../../types';
import type { IbizaSetting, IbizaWorkout } from '../types';
import { useProgress } from '../../../contexts/ProgressContext';
import { useLanguage } from '../../../contexts/LanguageContext';
import { getDailyWorkout } from '../services/planner';
import WorkoutCard from '../components/WorkoutCard';

const IbizaHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).ibizaProgress;
    const [dailyChoice, setDailyChoice] = useState<IbizaSetting | null>(progress?.dailyChoice || null);
    const [workout, setWorkout] = useState<IbizaWorkout | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (dailyChoice && progress?.preferences) {
            setIsLoading(true);
            getDailyWorkout({ ...progress.preferences, settingToday: dailyChoice })
                .then(newWorkout => {
                    setWorkout(newWorkout);
                })
                .catch(err => console.error("Failed to get daily workout:", err))
                .finally(() => setIsLoading(false));
        } else {
            setIsLoading(false);
        }
    }, [dailyChoice, progress?.preferences]);

    const handleSelectChoice = (setting: IbizaSetting) => {
        setDailyChoice(setting);
        if(progress) {
             updateModuleProgress(module.id, {
                ibizaProgress: {
                    ...progress,
                    dailyChoice: setting,
                }
            });
        }
    };
    
    if (!progress) return null;

    if (!dailyChoice) {
        return <DailyChoiceSelector onSelect={handleSelectChoice} />;
    }
    
    if (isLoading) {
        return <p className="text-gray-400 text-center">Loading your personalized workout...</p>;
    }

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">{t('ibiza.home.title')}</h2>
            {workout ? (
                <WorkoutCard workout={workout} />
            ) : (
                <p className="text-gray-400">Could not find a suitable workout for today. Please try again later.</p>
            )}
        </div>
    );
};

const DailyChoiceSelector: React.FC<{onSelect: (setting: IbizaSetting) => void}> = ({ onSelect }) => {
    const { t } = useLanguage();

    const settings: { id: IbizaSetting, label: string }[] = [
        { id: 'home', label: t('ibiza.daily_choice.setting.home')},
        { id: 'home_equipment', label: t('ibiza.daily_choice.setting.home_equipment')},
        { id: 'office', label: t('ibiza.daily_choice.setting.office')},
        { id: 'pilates_yoga', label: t('ibiza.daily_choice.setting.pilates_yoga')},
        { id: 'gym', label: t('ibiza.daily_choice.setting.gym')},
        { id: 'outdoor', label: t('ibiza.daily_choice.setting.outdoor')}
    ];

    const [selected, setSelected] = useState<IbizaSetting | null>(null);

    return (
        <div className="text-center p-6 bg-gray-800/50 border border-cyan-400/20 rounded-lg">
            <h2 className="text-3xl font-bold tracking-tight">{t('ibiza.daily_choice.title')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 my-8">
                {settings.map(s => (
                    <button 
                        key={s.id} 
                        onClick={() => setSelected(s.id)}
                        className={`p-4 border-2 rounded-lg font-semibold transition-colors ${selected === s.id ? 'bg-cyan-400/20 border-cyan-400 text-white' : 'border-gray-700 hover:border-cyan-400/50 text-gray-300'}`}>
                        {s.label}
                    </button>
                ))}
            </div>
            <button
                onClick={() => selected && onSelect(selected)}
                disabled={!selected}
                className="bg-cyan-500 text-black font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-400 disabled:opacity-50"
            >
                {t('ibiza.daily_choice.cta')}
            </button>
        </div>
    );
}

export default IbizaHomeTab;