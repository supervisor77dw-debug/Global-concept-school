import React, { useState } from 'react';
import type { CityModule, Homework } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface HomeworkTabProps {
  module: CityModule;
}

const HomeworkTab: React.FC<HomeworkTabProps> = ({ module }) => {
  const { getProgress, updateModuleProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id);

  const [homework, setHomework] = useState<Homework>(progress.homework);
  const [isSaved, setIsSaved] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // FIX: Used spread syntax to convert FileList to an array for correct type inference.
      const fileNames = [...e.target.files].map(file => file.name);
      setHomework(prev => ({ ...prev, files: [...(prev.files || []), ...fileNames] }));
    }
  };

  const handleSave = () => {
    updateModuleProgress(module.id, { homework });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div>
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">{t('homework.title')}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6">{t('homework.description')}</p>

      <div className="space-y-6">
        <div>
          <label htmlFor="homework-text" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('homework.notesLabel')}</label>
          <textarea
            id="homework-text"
            rows={8}
            className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg focus:ring-amber-500 focus:border-amber-500"
            placeholder={t('homework.notesPlaceholder')}
            value={homework.text}
            onChange={(e) => setHomework(prev => ({ ...prev, text: e.target.value }))}
          />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('homework.filesLabel')}</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                    <div className="flex text-sm text-gray-600 dark:text-gray-400"><label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-amber-600 dark:text-amber-400 hover:text-amber-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-amber-500"><span>{t('homework.uploadFile')}</span><input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleFileChange}/></label><p className="pl-1">{t('homework.dragAndDrop')}</p></div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">{t('homework.fileTypes')}</p>
                </div>
            </div>
            {homework.files && homework.files.length > 0 && (
                <ul className="mt-4 list-disc list-inside text-sm text-gray-600 dark:text-gray-400">
                    {homework.files.map((file, index) => <li key={index}>{file}</li>)}
                </ul>
            )}
        </div>
        
        <div className="flex items-center">
            <input
                id="complete-checkbox"
                type="checkbox"
                className="h-4 w-4 text-amber-600 border-gray-300 dark:border-gray-600 rounded focus:ring-amber-500"
                checked={homework.complete}
                onChange={(e) => setHomework(prev => ({...prev, complete: e.target.checked}))}
            />
            <label htmlFor="complete-checkbox" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                {t('homework.confirm')}
            </label>
        </div>

        <button onClick={handleSave} className="w-full bg-amber-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-amber-700 transition-colors duration-300 relative">
          {isSaved ? t('homework.saved') : t('homework.saveProgress')}
        </button>
      </div>
    </div>
  );
};

export default HomeworkTab;
