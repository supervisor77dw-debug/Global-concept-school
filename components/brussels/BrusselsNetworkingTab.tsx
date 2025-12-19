import React from 'react';
import type { CityModule } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { UsersIcon, VideoCameraIcon } from './Icons';

const BrusselsNetworkingTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();

    const rooms = [
        { id: 'pmu', title: t('brussels.circles.pmu'), members: 12, live: true },
        { id: 'business', title: t('brussels.circles.business'), members: 25, live: false },
        { id: 'social', title: t('brussels.circles.social'), members: 18, live: true },
    ];

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-2">{t('brussels.circles.title')}</h2>
            <p className="text-gray-400 mb-6">{t('brussels.circles.subtitle')}</p>
            
            <div className="space-y-4">
                {rooms.map(room => (
                    <div key={room.id} className="bg-gray-800/50 border border-blue-400/20 rounded-lg p-4 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-white">{room.title}</h3>
                            <div className="flex items-center text-sm text-gray-400 mt-1">
                                <UsersIcon className="w-4 h-4 mr-2"/>
                                {room.members} Members Online
                                {room.live && (
                                    <>
                                        <span className="mx-2">|</span>
                                        <span className="flex items-center text-green-400">
                                            <span className="w-2 h-2 bg-green-400 rounded-full mr-1.5 animate-pulse"></span>
                                            LIVE
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                        <button className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-500 transition-colors flex items-center space-x-2">
                            <VideoCameraIcon className="w-5 h-5"/>
                            <span>{t('brussels.circles.join')}</span>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BrusselsNetworkingTab;
