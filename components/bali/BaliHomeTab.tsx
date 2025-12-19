

import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { I18nText } from './common/I18nText';
import { useLanguage } from '../../contexts/LanguageContext';

interface BaliHomeTabProps {
  module: CityModule;
}

const PhaseRoadmap: React.FC<{ completedDays: number; totalDays: number; model4D: string[] }> = ({ completedDays, totalDays, model4D }) => {
    const { t } = useLanguage();
    const phases = [
        { name: t(model4D[0]), icon: '💧' },
        { name: t(model4D[1]), icon: '🔥' },
        { name: t(model4D[2]), icon: '💨' },
        { name: t(model4D[3]), icon: '🌍' },
    ];
    const progress = (completedDays / totalDays) * 100;

    return (
        <div className="bg-stone-100 dark:bg-gray-700/50 rounded-xl p-6">
            <div className="flex justify-between items-center mb-4">
                {phases.map((phase, index) => (
                    <div key={index} className="flex flex-col items-center text-center w-1/4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl transition-all duration-500 ${progress >= (index * 25) ? 'bg-amber-500 text-white' : 'bg-gray-200 dark:bg-gray-600 text-gray-500'}`}>
                           {phase.icon}
                        </div>
                        <p className="text-xs font-semibold mt-2 text-gray-600 dark:text-gray-300">{phase.name}</p>
                    </div>
                ))}
            </div>
             <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
              </div>
        </div>
    );
};

const BaliHomeTab: React.FC<BaliHomeTabProps> = ({ module }) => {
  const { getProgress, updateModuleProgress } = useProgress();
  const progress = getProgress(module.id).baliProgress;

  const handleCompleteImpulse = (day: number) => {
    if (!progress) return;
    const today = new Date().toISOString().split('T')[0];
    let newStreak = progress.streak;

    if (progress.lastImpulseDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        newStreak = progress.lastImpulseDate === yesterday.toISOString().split('T')[0] ? progress.streak + 1 : 1;
    }
    
    const newCompletedDays = progress.completedImpulseDays.includes(day)
      ? progress.completedImpulseDays
      : [...progress.completedImpulseDays, day];

    updateModuleProgress(module.id, {
      baliProgress: {
        ...progress,
        completedImpulseDays: newCompletedDays,
        streak: newStreak,
        lastImpulseDate: today
      }
    });
  };

  const todayImpulseDay = (progress?.completedImpulseDays.length || 0) + 1;
  const dailyImpulse = module.baliDetails?.dailyImpulses.find(i => i.day === todayImpulseDay);
  
  if (!progress || !module.baliDetails?.core) return <div>Loading...</div>;

  return (
    <div className="space-y-8 animate-fade-in">
        <PhaseRoadmap completedDays={progress.completedImpulseDays.length} totalDays={module.baliDetails?.timeline.days || 30} model4D={module.baliDetails.core.model4D} />

        {/* Daily Impulse */}
        {dailyImpulse ? (
            <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4"><I18nText k='bali.dailyImpulse.title' /> (Day {dailyImpulse.day})</h2>
            <div className="bg-white dark:bg-gray-700/50 rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                <p className="text-lg italic text-gray-600 dark:text-gray-400">"{dailyImpulse.quote}"</p>
                <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-500/10 rounded-lg">
                    <p className="font-semibold text-amber-800 dark:text-amber-300"><I18nText k='bali.dailyImpulse.task' />:</p>
                    <p className="text-amber-700 dark:text-amber-400">{dailyImpulse.microTask}</p>
                </div>
                <button 
                    onClick={() => handleCompleteImpulse(dailyImpulse.day)}
                    disabled={progress.completedImpulseDays.includes(dailyImpulse.day)}
                    className="mt-4 w-full bg-amber-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-amber-700 transition-colors duration-300 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed">
                    {progress.completedImpulseDays.includes(dailyImpulse.day) ? <I18nText k='bali.dailyImpulse.completed' /> : <I18nText k='bali.dailyImpulse.complete' />}
                </button>
                </div>
            </div>
            </div>
        ) : (
            <div className="text-center p-8 bg-amber-50 dark:bg-amber-500/10 rounded-lg">
                <h2 className="text-2xl font-bold text-amber-800 dark:text-amber-200"><I18nText k='certificate.congratulations' /></h2>
                <p className="text-amber-700 dark:text-amber-300 mt-2"><I18nText k='bali.dailyImpulse.allDone' /></p>
            </div>
        )}

        {/* Core Themes */}
        <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4"><I18nText k="bali.core.themes.title" /></h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {module.baliDetails.core.themes12.map(themeKey => (
                    <div key={themeKey} className="bg-stone-100 dark:bg-gray-700/50 p-3 rounded-lg text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
                       <I18nText k={`bali.core.themes.${themeKey}`} />
                    </div>
                ))}
            </div>
        </div>

        {/* Production Hints */}
        {module.baliDetails.production && (
            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4"><I18nText k="bali.production.title" /></h2>
                <div className="bg-stone-100 dark:bg-gray-700/50 p-4 rounded-lg text-sm text-gray-600 dark:text-gray-400 space-y-2">
                    <p><strong>Aura:</strong> {module.baliDetails.production.aura}</p>
                    <p><strong>Palette:</strong> {module.baliDetails.production.palette.join(', ')}</p>
                    <p><strong>Voice Prompt:</strong> {module.baliDetails.production.voice}</p>
                </div>
            </div>
        )}

        {/* Social & Journal */}
         <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4"><I18nText k="bali.social.title" /></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-stone-100 dark:bg-gray-700/50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-700 dark:text-gray-300"><I18nText k="bali.social.dailyDrop.title" /></h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400"><I18nText k="bali.social.dailyDrop.desc" /></p>
                    <button className="text-sm font-bold text-amber-600 dark:text-amber-400 mt-2"><I18nText k="bali.social.share" /></button>
                </div>
                 <div className="bg-stone-100 dark:bg-gray-700/50 p-4 rounded-lg">
                    <h3 className="font-bold text-gray-700 dark:text-gray-300"><I18nText k="bali.journal.successBook.title" /></h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400"><I18nText k="bali.journal.successBook.desc" /></p>
                </div>
            </div>
        </div>

    </div>
  );
};

export default BaliHomeTab;
