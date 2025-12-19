import React, { useState } from 'react';
import type { CityModule, JournalEntry } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { DocumentPlusIcon, MicrophoneIcon, VideoCameraIcon } from './Icons';

interface BaliJournalTabProps {
  module: CityModule;
}

const BaliJournalTab: React.FC<BaliJournalTabProps> = ({ module }) => {
  const { getProgress, updateModuleProgress } = useProgress();
  const progress = getProgress(module.id).baliProgress;
  const [newEntryText, setNewEntryText] = useState('');
  
  const handleAddEntry = (type: 'text' | 'audio' | 'video') => {
    if (!progress || (type === 'text' && !newEntryText.trim())) return;

    const newEntry: JournalEntry = {
      id: new Date().toISOString(),
      date: new Date().toISOString(),
      type,
      content: type === 'text' ? newEntryText : `Simulated ${type} recording from ${new Date().toLocaleString()}`,
    };
    
    updateModuleProgress(module.id, {
      baliProgress: {
        ...progress,
        journalEntries: [newEntry, ...(progress.journalEntries || [])],
      },
    });
    
    if (type === 'text') setNewEntryText('');
  };

  const journalEntries = progress?.journalEntries || [];

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Your Private Journal</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">A safe space for your thoughts, reflections, and homework assignments.</p>

      <div className="bg-white dark:bg-gray-700/50 p-4 rounded-lg shadow-sm border dark:border-gray-700 mb-8">
        <textarea
          rows={5}
          className="w-full p-2 border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md focus:ring-amber-500 focus:border-amber-500 text-gray-800 dark:text-gray-200"
          placeholder="What's on your mind today?"
          value={newEntryText}
          onChange={(e) => setNewEntryText(e.target.value)}
        />
        <div className="flex justify-between items-center mt-2">
          <div className="flex space-x-2">
            <button onClick={() => handleAddEntry('audio')} className="p-2 text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-100 dark:hover:bg-gray-600 rounded-full"><MicrophoneIcon className="w-5 h-5" /></button>
            <button onClick={() => handleAddEntry('video')} className="p-2 text-gray-500 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-100 dark:hover:bg-gray-600 rounded-full"><VideoCameraIcon className="w-5 h-5" /></button>
          </div>
          <button 
            onClick={() => handleAddEntry('text')}
            disabled={!newEntryText.trim()}
            className="bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-amber-700 transition-colors disabled:bg-gray-400 dark:disabled:bg-gray-600">
            Add Entry
          </button>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">Past Entries</h3>
      <div className="space-y-4">
        {journalEntries.length > 0 ? (
          journalEntries.map(entry => (
            <div key={entry.id} className="bg-white dark:bg-gray-700/50 p-4 rounded-lg shadow-sm border dark:border-gray-700">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">
                {new Date(entry.date).toLocaleString()}
              </p>
              <div className="flex items-start space-x-3">
                 <div className="flex-shrink-0 mt-1">
                  {entry.type === 'text' && <DocumentPlusIcon className="w-5 h-5 text-gray-400 dark:text-gray-500" />}
                  {entry.type === 'audio' && <MicrophoneIcon className="w-5 h-5 text-gray-400 dark:text-gray-500" />}
                  {entry.type === 'video' && <VideoCameraIcon className="w-5 h-5 text-gray-400 dark:text-gray-500" />}
                 </div>
                 <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{entry.content}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">Your journal is empty. Add your first entry above!</p>
        )}
      </div>
    </div>
  );
};

export default BaliJournalTab;
