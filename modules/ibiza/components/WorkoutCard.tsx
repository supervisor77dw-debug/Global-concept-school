import React from 'react';
import type { IbizaWorkout } from '../types';
import { useLanguage } from '../../../contexts/LanguageContext';
import { flags } from '../flags';
import MusicPicker from './MusicPicker';
import Slowdown from './Slowdown';
import { PlayIcon, CheckCircleIcon } from '../Icons';

interface WorkoutCardProps {
    workout: IbizaWorkout;
}

const WorkoutCard: React.FC<WorkoutCardProps> = ({ workout }) => {
    const { t } = useLanguage();
    
    const categoryTextMap = {
        energy: t('ibiza.home.category.energy'),
        elegance: t('ibiza.home.category.elegance'),
        stress_release: t('ibiza.home.category.stress_release'),
    };

    return (
        <div className="bg-gray-800/50 border border-cyan-400/20 rounded-lg shadow-lg overflow-hidden">
            <div className="relative aspect-video">
                <img src={`https://picsum.photos/seed/${workout.id}/800/450`} alt={workout.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button className="bg-white/20 backdrop-blur-sm text-white rounded-full p-4 hover:bg-white/40 transition-transform hover:scale-110">
                        <PlayIcon className="w-12 h-12" />
                    </button>
                </div>
                <div className="absolute top-4 left-4 bg-black/50 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                    {workout.durationMin} MIN
                </div>
            </div>
            <div className="p-6">
                <p className="font-bold text-cyan-400 uppercase text-sm">{categoryTextMap[workout.category]}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{workout.title}</h3>
                
                {/* Music Integration */}
                <div className="mt-6">
                    <MusicPicker tags={workout.musicTags} />
                </div>
                
                {/* Slowdown Ritual */}
                <div className="mt-6">
                    <Slowdown />
                </div>

                <button className="mt-8 w-full bg-cyan-500 text-black font-bold py-3 px-4 rounded-lg hover:bg-cyan-400 transition-colors flex items-center justify-center space-x-2">
                    <CheckCircleIcon className="w-6 h-6" />
                    <span>Mark as Complete</span>
                </button>

                {/* Bonus Feature via Flag */}
                {flags.ibiza.shop && (
                    <div className="mt-4 text-center">
                        <a href="#" className="text-sm text-gray-400 hover:text-white">Shop the Prestige-Paris Training Line</a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkoutCard;
