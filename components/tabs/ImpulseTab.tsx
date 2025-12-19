import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface ImpulseTabProps {
  module: CityModule;
}

const ImpulseTab: React.FC<ImpulseTabProps> = ({ module }) => {
  const { getProgress, updateModuleProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id);

  const handleToggleImpulse = (impulseId: number) => {
    const newImpulsesDone = progress.impulsesDone.includes(impulseId)
      ? progress.impulsesDone.filter(id => id !== impulseId)
      : [...progress.impulsesDone, impulseId];
    updateModuleProgress(module.id, { impulsesDone: newImpulsesDone });
  };

  if (module.impulses.length === 0) {
    return <p className="text-gray-500 dark:text-gray-400">{t('impulses.notAvailable')}</p>;
  }

  return (
    <div>
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">{t('impulses.title')}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">{t('impulses.description')}</p>
      <div className="space-y-4">
        {module.impulses.map(impulse => {
          const isDone = progress.impulsesDone.includes(impulse.id);
          return (
            <div
              key={impulse.id}
              onClick={() => handleToggleImpulse(impulse.id)}
              className={`p-4 rounded-lg flex items-center cursor-pointer transition-all duration-300 ${isDone ? 'bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20' : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 border-gray-200 dark:border-gray-600'} border`}
            >
              <div className={`w-6 h-6 rounded-md flex-shrink-0 mr-4 flex items-center justify-center border-2 ${isDone ? 'bg-amber-500 border-amber-500' : 'border-gray-300 dark:border-gray-500'}`}>
                {isDone && <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
              </div>
              <span className={`flex-grow ${isDone ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-700 dark:text-gray-300'}`}>
                {impulse.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ImpulseTab;
