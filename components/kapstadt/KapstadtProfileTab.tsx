import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { getBadges } from './common/badges';
import CertificateTab from '../tabs/CertificateTab';

const KapstadtProfileTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id);
    const kapstadtProgress = progress.kapstadtProgress;

    const allBadges = getBadges();
    const earnedBadges = allBadges.filter(b => kapstadtProgress?.badges.includes(b.id));

    const assignments = [
        { id: 'photos', label: '20 Photos' },
        { id: 'edits', label: '10 Edits' },
        { id: 'reels', label: '6 Reels' },
        { id: 'portfolio', label: '1 Portfolio PDF' },
    ];

    return (
        <div className="animate-fade-in space-y-10">
            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Your Assignments</h2>
                <div className="space-y-3">
                    {assignments.map(item => {
                        const status = kapstadtProgress?.assignments[item.id];
                        return (
                            <div key={item.id} className="bg-gray-50 dark:bg-white/5 p-4 rounded-lg flex justify-between items-center border border-gray-200 dark:border-white/10">
                                <span className="font-semibold text-gray-700 dark:text-gray-300">{item.label}</span>
                                <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                                    status === 'passed' ? 'bg-green-500/20 text-green-500 dark:text-green-400' :
                                    status === 'in_review' ? 'bg-yellow-500/20 text-yellow-500 dark:text-yellow-400' :
                                    status === 'submitted' ? 'bg-blue-500/20 text-blue-500 dark:text-blue-400' :
                                    'bg-gray-500/20 text-gray-500 dark:text-gray-400'
                                }`}>
                                    {status ? status.replace('_', ' ') : 'Not Submitted'}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Badges Earned</h2>
                <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-lg border border-gray-200 dark:border-white/10">
                    {earnedBadges.length > 0 ? (
                         <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
                            {earnedBadges.map(badge => (
                                <div key={badge.id} className="bg-white dark:bg-black/20 rounded-lg p-3 text-center">
                                    <badge.icon className="w-10 h-10 text-amber-500 dark:text-amber-400 mx-auto" />
                                    <p className="text-xs font-semibold mt-2 text-gray-600 dark:text-gray-300">{badge.title}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400 text-center py-4">No badges earned yet. Keep creating!</p>
                    )}
                </div>
            </div>

             <div>
                 <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Module Certificate</h2>
                 <div className="p-6 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/10">
                    {/* Reusing default certificate tab, but could be customized for Kapstadt */}
                    <CertificateTab module={module} isUnlocked={progress.passed ?? false} />
                 </div>
            </div>
        </div>
    );
};

export default KapstadtProfileTab;
