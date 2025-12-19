import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { FashionMeter } from './common/FashionMeter';
import { getBadges } from './common/badges';

const MailandHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id).mailandProgress;
    const allBadges = getBadges();

    const latestLook = progress?.looks?.[progress.looks.length - 1];
    const averageScore = progress && progress.looks.length > 0
        ? progress.looks.reduce((acc, look) => acc + look.score, 0) / progress.looks.length
        : 0;
        
    const earnedBadges = allBadges.filter(b => progress?.badges.includes(b.id));

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-stone-100 dark:bg-gray-700/50 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">Your Average Style Score</p>
                    <FashionMeter score={averageScore} />
                </div>
                <div className="bg-gray-800 dark:bg-gray-700 text-white rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-2 text-gray-200">Latest Feedback</h3>
                    {latestLook ? (
                        <>
                            <img src={latestLook.imageUrl} alt="latest look" className="w-full h-32 object-cover rounded-md mb-3" />
                            <p className="text-sm text-gray-300 dark:text-gray-400">"{latestLook.feedback}"</p>
                        </>
                    ) : (
                        <p className="text-gray-400">Submit your first look in the Camera tab to get feedback.</p>
                    )}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Your Milan Badges</h2>
                 {earnedBadges.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {earnedBadges.map(badge => (
                        <div key={badge.id} className="bg-stone-100 dark:bg-gray-700/50 rounded-lg p-4 text-center">
                            <badge.icon className="w-12 h-12 text-gray-700 dark:text-gray-300 mx-auto" />
                            <p className="text-xs font-semibold mt-2 text-gray-700 dark:text-gray-300">{badge.title}</p>
                        </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500 dark:text-gray-400">No badges earned in Milan yet.</p>
                )}
            </div>
        </div>
    );
};

export default MailandHomeTab;
