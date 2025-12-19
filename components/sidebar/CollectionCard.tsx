
import React from 'react';
import { useProgress } from '../../contexts/ProgressContext';
import { useModules } from '../../hooks/useModules';
import { useLanguage } from '../../contexts/LanguageContext';

const CollectionCard: React.FC = () => {
  const { getProgress } = useProgress();
  const { modules } = useModules();
  const { t } = useLanguage();
  
  const completedCount = modules.filter(m => getProgress(m.id).passed).length;
  const totalCount = modules.length;
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="bg-gray-100 dark:bg-gray-700/50 rounded-lg p-4">
      <h3 className="font-semibold text-sm text-gray-700 dark:text-gray-300">{t('sidebar.collectionCard.title')}</h3>
      <div className="flex justify-between items-center mt-2">
        <span className="text-xs text-gray-500 dark:text-gray-400">{t('sidebar.collectionCard.completed', { count: String(completedCount), total: String(totalCount) })}</span>
        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{Math.round(progressPercentage)}%</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5 mt-1">
        <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
      </div>
    </div>
  );
};

export default CollectionCard;
