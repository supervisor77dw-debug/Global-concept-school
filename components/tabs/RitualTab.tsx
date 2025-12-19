import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface RitualTabProps {
  module: CityModule;
}

const RitualTab: React.FC<RitualTabProps> = ({ module }) => {
  const { getProgress, updateModuleProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id);

  const handleUpdateRitual = (ritualId: number, increment: boolean) => {
    const currentCount = progress.ritualsDone[ritualId] || 0;
    const newCount = increment ? Math.min(currentCount + 1, module.rituals.find(r => r.id === ritualId)?.total || 0) : Math.max(0, currentCount - 1);
    
    const newRitualsDone = {
      ...progress.ritualsDone,
      [ritualId]: newCount,
    };
    updateModuleProgress(module.id, { ritualsDone: newRitualsDone });
  };
  
  if (module.rituals.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">{t('rituals.notAvailable')}</p>;
  }

  return (
    <div>
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">{t('rituals.title')}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">{t('rituals.description')}</p>
      <div className="space-y-6">
        {module.rituals.map(ritual => {
          const count = progress.ritualsDone[ritual.id] || 0;
          const percentage = (count / ritual.total) * 100;

          return (
            <div key={ritual.id} className="bg-white dark:bg-gray-700/50 p-5 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium text-gray-700 dark:text-gray-300">{ritual.text}</span>
                <span className="text-sm font-semibold text-amber-600 dark:text-amber-400">{count} / {ritual.total}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5 mb-4">
                <div className="bg-amber-500 h-2.5 rounded-full" style={{ width: `${percentage}%` }}></div>
              </div>
              <div className="flex justify-end space-x-2">
                <button onClick={() => handleUpdateRitual(ritual.id, false)} className="px-3 py-1 text-lg font-bold bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">-</button>
                <button onClick={() => handleUpdateRitual(ritual.id, true)} className="px-3 py-1 text-lg font-bold bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">+</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RitualTab;
