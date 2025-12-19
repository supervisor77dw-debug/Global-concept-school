import React, { useState, useMemo } from 'react';
import type { CityModule, LibraryContent, LibraryContentType } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { PlayIcon, CheckCircleIcon } from './Icons';

interface KapstadtLibraryTabProps {
  module: CityModule;
}

const KapstadtLibraryTab: React.FC<KapstadtLibraryTabProps> = ({ module }) => {
    const [filter, setFilter] = useState<'all' | 'photo' | 'video' | 'editing'>('all');
    const libraryContent = module.kapstadtDetails?.libraryContent || [];

    const filteredContent = useMemo(() => {
        if (filter === 'all') return libraryContent;
        return libraryContent.filter(item => item.type === filter);
    }, [filter, libraryContent]);

    const FilterButton: React.FC<{ type: 'all' | 'photo' | 'video' | 'editing'; label: string; }> = ({ type, label }) => (
        <button
            onClick={() => setFilter(type)}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 whitespace-nowrap ${
                filter === type
                ? 'bg-amber-500 text-black'
                : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/20'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Tutorial Library</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Learn the skills to elevate your content to prestige level.</p>

            <div className="flex space-x-2 mb-8 overflow-x-auto pb-2 -mx-4 px-4">
                <FilterButton type="all" label="All" />
                <FilterButton type="photo" label="Photography" />
                <FilterButton type="video" label="Videography" />
                <FilterButton type="editing" label="Editing" />
            </div>

            <div className="space-y-4">
                {filteredContent.map(item => (
                    <LibraryCard key={item.id} item={item} isCompleted={false} />
                ))}
            </div>
        </div>
    );
};

const LibraryCard: React.FC<{ item: LibraryContent; isCompleted: boolean }> = ({ item, isCompleted }) => {
    const typeStyles: Record<LibraryContentType, { label: string; color: string; }> = {
        photo: { label: 'Photography', color: 'text-sky-600 dark:text-sky-400' },
        video: { label: 'Videography', color: 'text-purple-600 dark:text-purple-400' },
        editing: { label: 'Editing', color: 'text-emerald-600 dark:text-emerald-400' },
        meditation: { label: 'Meditation', color: 'text-indigo-600 dark:text-indigo-400' },
        breathing: { label: 'Breathing', color: 'text-teal-600 dark:text-teal-400' },
        yoga: { label: 'Yoga', color: 'text-rose-600 dark:text-rose-400' },
        'journaling-prompt': { label: 'Journaling', color: 'text-pink-600 dark:text-pink-400' },
        sound: { label: 'Sound Journey', color: 'text-indigo-600 dark:text-indigo-400' },
    };

    return (
        <div className={`bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg flex items-center p-4 transition-all duration-300 ${isCompleted ? 'opacity-60' : ''}`}>
            <div className="flex-shrink-0 w-16 h-16 rounded-lg bg-gray-200 dark:bg-black/20 flex items-center justify-center mr-4">
                <PlayIcon className="w-8 h-8 text-amber-500 dark:text-amber-400" />
            </div>
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <p className={`text-xs font-bold uppercase tracking-wider ${typeStyles[item.type].color}`}>{typeStyles[item.type].label}</p>
                        <h3 className="font-semibold text-gray-800 dark:text-white">{item.title}</h3>
                    </div>
                    {isCompleted && <CheckCircleIcon className="w-6 h-6 text-amber-500 dark:text-amber-400 flex-shrink-0" />}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.duration}</p>
            </div>
        </div>
    );
};

export default KapstadtLibraryTab;
