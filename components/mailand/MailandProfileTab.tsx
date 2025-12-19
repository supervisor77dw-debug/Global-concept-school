import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { getBadges } from './common/badges';

interface MailandProfileTabProps {
  module: CityModule;
  onBack: () => void;
}

const MailandProfileTab: React.FC<MailandProfileTabProps> = ({ module, onBack }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id);
    const mailandProgress = progress.mailandProgress;

    const allBadges = getBadges();
    const earnedBadges = allBadges.filter(b => mailandProgress?.badges.includes(b.id));

    return (
        <div className="animate-fade-in space-y-10">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Milan Achievements</h2>
                <div className="p-6 bg-stone-100 dark:bg-gray-700/50 rounded-lg">
                    <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-4">Badges Earned</h3>
                    {earnedBadges.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                            {earnedBadges.map(badge => (
                                <div key={badge.id} className="bg-white dark:bg-gray-700 rounded-lg p-3 text-center shadow-sm">
                                    <badge.icon className="w-10 h-10 text-gray-700 dark:text-gray-300 mx-auto" />
                                    <p className="text-xs font-semibold mt-2 text-gray-600 dark:text-gray-300">{badge.title}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400 text-center py-4">No badges earned in Milan yet.</p>
                    )}
                </div>
            </div>
            
             <div>
                 <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Next Steps</h2>
                 <div className="p-6 bg-gray-800 dark:bg-gray-700 text-white rounded-lg">
                    <p className="dark:text-gray-300">Continue your journey with the Global Concept School. More modules coming soon!</p>
                 </div>
            </div>
        </div>
    );
};

export default MailandProfileTab;
