import React, { useState, useMemo } from 'react';
import type { CityModule, BaliVideo, LibraryContent, BaliRitualCategory } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { PlayIcon, CheckCircleIcon } from './Icons';
import { useLanguage } from '../../contexts/LanguageContext';

interface BaliLibraryTabProps {
  module: CityModule;
}

const BaliLibraryTab: React.FC<BaliLibraryTabProps> = ({ module }) => {
  const { getProgress } = useProgress();
  const { t } = useLanguage();
  const progress = getProgress(module.id).baliProgress;

  const [filter, setFilter] = useState<BaliRitualCategory | 'all'>('all');

  const rituals = module.baliDetails?.rituals;
  const videos = module.baliDetails?.videos.items || [];
  const videoGroups = module.baliDetails?.videos.groups || [];

  const allRituals = useMemo(() => {
    if (!rituals) return [];
    return Object.values(rituals).flat();
  }, [rituals]);

  const filteredRituals = useMemo(() => {
    if (filter === 'all' || !rituals) return allRituals;
    return rituals[filter];
  }, [filter, rituals, allRituals]);
  
  const ritualFilters: { type: BaliRitualCategory | 'all', labelKey: string }[] = [
    { type: 'all', labelKey: 'bali.rituals.all' },
    { type: 'meditations', labelKey: 'bali.rituals.meditations' },
    { type: 'breathwork', labelKey: 'bali.rituals.breathwork' },
    { type: 'microYoga', labelKey: 'bali.rituals.microYoga' },
    { type: 'soundJourneys', labelKey: 'bali.rituals.soundJourneys' },
  ];

  const getWeekForVideo = (videoId: string): number => {
    const video = videos.find(v => v.id === videoId);
    return video?.week || 0;
  }

  return (
    <div className="animate-fade-in space-y-10">
      {/* Rituals Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">{t('bali.rituals.title')}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{t('bali.rituals.subtitle')}</p>

        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2 -mx-4 px-4">
          {ritualFilters.map(f => (
              <button
                  key={f.type}
                  onClick={() => setFilter(f.type)}
                  className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 whitespace-nowrap ${
                      filter === f.type
                      ? 'bg-amber-600 text-white'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-stone-100 dark:hover:bg-gray-600 border dark:border-gray-600'
                  }`}
              >
                  {t(f.labelKey)}
              </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredRituals.map(item => (
            <LibraryCard key={item.id} item={item} isCompleted={progress?.completedLibraryContentIds.includes(item.id) ?? false} />
          ))}
          {filteredRituals.length === 0 && <p className="text-gray-500 dark:text-gray-400 text-center py-8">{t('bali.rituals.empty')}</p>}
        </div>
      </div>

      {/* Videos Section */}
       <div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6">{t('bali.videos.title')}</h2>
        <div className="space-y-6">
          {videoGroups.map((group, weekIndex) => (
            <div key={weekIndex}>
              <h3 className="font-bold text-lg text-amber-600 dark:text-amber-400 mb-3">Week {weekIndex + 1}</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {videos.filter(v => v.week === weekIndex + 1).map(video => (
                   <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LibraryCard: React.FC<{ item: LibraryContent; isCompleted: boolean }> = ({ item, isCompleted }) => {
  const typeStyles = {
    meditation: { label: 'Meditation', color: 'text-purple-600 dark:text-purple-400' },
    breathing: { label: 'Breathwork', color: 'text-sky-600 dark:text-sky-400' },
    yoga: { label: 'Micro-Yoga', color: 'text-emerald-600 dark:text-emerald-400' },
    sound: { label: 'Sound Journey', color: 'text-indigo-600 dark:text-indigo-400'},
    'journaling-prompt': { label: 'Journaling', color: 'text-pink-600 dark:text-pink-400'},
    photo: { label: 'Photo', color: 'text-gray-500' },
    video: { label: 'Video', color: 'text-gray-500' },
    editing: { label: 'Editing', color: 'text-gray-500' },
  };
  
  return (
    <div className={`bg-white dark:bg-gray-700/50 rounded-lg shadow-sm border dark:border-gray-700 flex items-center p-4 transition-all duration-300 ${isCompleted ? 'opacity-70' : ''}`}>
      <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-stone-100 dark:bg-gray-600/50 flex items-center justify-center mr-4">
        <PlayIcon className="w-8 h-8 text-amber-500 dark:text-amber-400" />
      </div>
      <div className="flex-grow">
        <div className="flex justify-between items-start">
          <div>
            <p className={`text-xs font-bold uppercase tracking-wider ${typeStyles[item.type]?.color || 'text-gray-500'}`}>{typeStyles[item.type]?.label || item.type}</p>
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">{item.title}</h3>
          </div>
          {isCompleted && <CheckCircleIcon className="w-6 h-6 text-amber-500 dark:text-amber-400 flex-shrink-0" />}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.duration}</p>
      </div>
    </div>
  );
};

const VideoCard: React.FC<{ video: BaliVideo }> = ({ video }) => {
  return (
    <div className="bg-white dark:bg-gray-700/50 rounded-lg shadow-sm border dark:border-gray-700 flex items-center p-3">
       <div className="flex-shrink-0 w-12 h-12 rounded-md bg-stone-100 dark:bg-gray-600/50 flex items-center justify-center mr-4">
        <PlayIcon className="w-6 h-6 text-amber-500 dark:text-amber-400" />
      </div>
      <div>
        <h4 className="font-semibold text-gray-800 dark:text-gray-200 text-sm">{video.title}</h4>
      </div>
    </div>
  )
}


export default BaliLibraryTab;
