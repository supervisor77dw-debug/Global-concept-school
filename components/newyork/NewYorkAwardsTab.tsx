
import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { getBadges } from './badges';
import { StatueOfFreedom } from './common/StatueOfFreedom';

// Mock data for the Wall of Freedom
const wallOfFreedomData = [
    { name: 'Isabella Rossi', level: 'Freedom Icon', connections: 78 },
    { name: 'Chloé Dubois', level: 'Freedom Icon', connections: 65 },
    { name: 'Sofia Petrova', level: 'Platinum', connections: 45 },
    { name: 'Ava Chen', level: 'Platinum', connections: 39 },
    { name: 'Olivia Schmidt', level: 'Gold', connections: 22 },
];

const NewYorkAwardsTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();
    const { getProgress } = useProgress();
    const progress = getProgress(module.id).newYorkProgress;
    const allBadges = getBadges();

    const currentUserData = {
        name: 'You',
        level: progress?.connectorLevel || 'Bronze',
        connections: progress?.connectionsMade.length || 0,
    };
    
    const leaderboard = [...wallOfFreedomData, currentUserData].sort((a, b) => b.connections - a.connections);

    return (
        <div className="animate-fade-in space-y-12">
            {/* Top Section: Statue of Freedom */}
            <div className="flex flex-col items-center text-center">
                 <h2 className="text-3xl font-bold text-white mb-4">{t('ny.awards.title')}</h2>
                <p className="text-gray-400 mb-8 max-w-lg">{t('ny.awards.subtitle')}</p>
                <StatueOfFreedom isUnlocked={progress?.awardUnlocked || false} />
            </div>

            {/* Badges Section */}
            <div>
                <h3 className="text-2xl font-bold text-white mb-4 text-center">{t('ny.awards.badges.title')}</h3>
                {allBadges.length > 0 ? (
                    <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                    {allBadges.map(badge => {
                        const hasBadge = progress?.badges.includes(badge.id);
                        return (
                             <div key={badge.id} className="relative group flex justify-center">
                                <div 
                                    className={`bg-gray-800/50 border rounded-lg p-4 text-center transition-all duration-300 w-full ${hasBadge ? 'border-amber-400/50' : 'border-gray-700 opacity-50'}`}
                                >
                                    <badge.icon className={`w-12 h-12 mx-auto ${hasBadge ? 'text-amber-400' : 'text-gray-500'}`} />
                                    <p className={`text-xs font-semibold mt-2 ${hasBadge ? 'text-white' : 'text-gray-400'}`}>
                                        {t(`ny.awards.badges.${badge.id}`)}
                                    </p>
                                </div>
                                {/* Tooltip */}
                                <div className="absolute bottom-full mb-2 w-48 p-2 bg-gray-900 border border-gray-700 rounded-md shadow-lg text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                                    <p className="text-white font-bold text-sm">{t(`ny.awards.badges.${badge.id}`)}</p>
                                    <p className="text-gray-400 text-xs mt-1">{t(`ny.awards.badges.${badge.id}.desc`)}</p>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-gray-900"></div>
                                </div>
                            </div>
                        );
                    })}
                    </div>
                ) : (
                     <p className="text-center text-gray-500">{t('ny.awards.noBadges')}</p>
                )}
            </div>
            
            {/* Wall of Freedom Section */}
            <div>
                 <h3 className="text-2xl font-bold text-white mb-4 text-center">{t('ny.awards.wallOfFreedom.title')}</h3>
                 <p className="text-center text-gray-400 mb-6">{t('ny.awards.wallOfFreedom.subtitle')}</p>
                 <div className="max-w-2xl mx-auto bg-gray-800/50 border border-amber-400/10 rounded-lg">
                    <div className="grid grid-cols-4 px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider border-b border-gray-700">
                        <span>{t('ny.awards.wallOfFreedom.rank')}</span>
                        <span className="col-span-2">{t('ny.awards.wallOfFreedom.connector')}</span>
                        <span className="text-right">{t('ny.awards.wallOfFreedom.connections')}</span>
                    </div>
                    <div className="space-y-1 p-2">
                        {leaderboard.map((user, index) => (
                            <div key={index} className={`grid grid-cols-4 items-center p-2 rounded-md ${user.name === 'You' ? 'bg-amber-500/10' : ''}`}>
                                <span className="font-bold text-lg text-gray-300">{index + 1}</span>
                                <div className="col-span-2">
                                    <p className={`font-semibold ${user.name === 'You' ? 'text-amber-400' : 'text-white'}`}>{user.name}</p>
                                    <p className="text-xs text-gray-400">{user.level}</p>
                                </div>
                                <span className="text-right font-bold text-lg text-gray-300">{user.connections}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewYorkAwardsTab;
