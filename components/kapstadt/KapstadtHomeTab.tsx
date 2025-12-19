import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { CreativeLicenseRing } from './common/CreativeLicenseRing';
import { PlayIcon } from './Icons';

const KapstadtHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const { t } = useLanguage();
    const progress = getProgress(module.id).kapstadtProgress;

    // Dummy progress calculation
    const calculateProgress = () => {
        if (!progress) return 0;
        const totalAssignments = 5; // e.g., self, work, rooms, reels, edits
        const completed = Object.values(progress.assignments).filter(s => s === 'passed').length;
        return (completed / totalAssignments) * 100;
    };
    const overallProgress = calculateProgress();

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Creative License Progress</p>
                    <CreativeLicenseRing percentage={overallProgress} />
                </div>
                <div className="md:col-span-2 bg-gradient-to-br from-amber-500 to-amber-600 text-black rounded-xl p-6 flex flex-col justify-center">
                    <h3 className="font-bold text-lg mb-2">Prestige Impulse</h3>
                     <p className="text-sm">Today's Focus: Master the Rule of Thirds for dynamic PMU shots. Use the grid in the camera module!</p>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Your Roadmap</h2>
                <div className="bg-gray-100 dark:bg-white/5 p-4 rounded-lg border border-gray-200 dark:border-white/10">
                    <p className="font-semibold text-amber-600 dark:text-amber-400">Current Focus: {progress?.goals[0] || 'Getting Started'}</p>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">Complete the tutorials in the Library to advance.</p>
                </div>
            </div>

             <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Featured Tutorial</h2>
                 <div className="bg-gray-100 dark:bg-white/5 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-white/10">
                    <div className="relative aspect-video">
                        <img src="https://picsum.photos/seed/tutorial-feat/800/450" alt="Featured Tutorial" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                           <button className="bg-white/20 backdrop-blur-sm text-white rounded-full p-4 hover:bg-white/40 transition-transform hover:scale-110">
                               <PlayIcon className="w-8 h-8" />
                           </button>
                        </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-lg text-gray-800 dark:text-white">Fundamentals of Composition</h3>
                      <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">Learn the foundational rules of creating visually stunning images.</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default KapstadtHomeTab;
