import React, { useState } from 'react';
import type { CityModule } from '../../types';
import { useLanguage } from '../../contexts/LanguageContext';
import { ShutterIcon, FlipCameraIcon, TimerIcon, GridIcon, AeAfLockIcon, WbIcon, SunIcon, BulbIcon } from './Icons';

type CameraMode = 'self' | 'pmu' | 'room' | 'reel';

const KapstadtCameraTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { t } = useLanguage();
    const [mode, setMode] = useState<CameraMode>('self');
    const [isAeAfLocked, setIsAeAfLocked] = useState(false);
    const [wb, setWb] = useState<'auto' | 'daylight' | 'tungsten'>('auto');
    const [showWbOptions, setShowWbOptions] = useState(false);
    const [is50hz, setIs50hz] = useState(false);
    const [ev, setEv] = useState(0.0);

    const ModeButton: React.FC<{ current: CameraMode, target: CameraMode, label: string }> = ({ current, target, label }) => (
        <button
            onClick={() => setMode(target)}
            className={`px-4 py-1.5 text-sm font-bold rounded-full transition-colors duration-200 ${
                current === target ? 'bg-amber-500 text-black' : 'bg-gray-200 dark:bg-white/10 text-gray-700 dark:text-gray-300'
            }`}
        >
            {label}
        </button>
    );

    const handleWbSelect = (selection: 'auto' | 'daylight' | 'tungsten') => {
        setWb(selection);
        setShowWbOptions(false);
    };

    return (
        <div className="animate-fade-in h-full flex flex-col">
            <div className="flex justify-center space-x-2 mb-4">
                <ModeButton current={mode} target="self" label={t('kapstadt.camera.mode.self')} />
                <ModeButton current={mode} target="pmu" label={t('kapstadt.camera.mode.pmu')} />
                <ModeButton current={mode} target="room" label={t('kapstadt.camera.mode.room')} />
                <ModeButton current={mode} target="reel" label={t('kapstadt.camera.mode.reel')} />
            </div>

            <div className="relative flex-grow bg-black rounded-lg overflow-hidden border-2 border-gray-200 dark:border-white/10">
                {/* Viewfinder - in a real app, this would be the camera feed */}
                <div className="w-full h-full flex items-center justify-center">
                    <p className="text-gray-600">Camera Preview</p>
                </div>

                {/* Top Controls */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-start z-10">
                    {/* Left Pro Controls */}
                    <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full p-1">
                        <div className="relative">
                            <button
                                onClick={() => setShowWbOptions(!showWbOptions)}
                                className={`p-2 rounded-full text-white transition-colors ${wb !== 'auto' ? 'bg-amber-500/50' : 'hover:bg-white/20'}`}
                            >
                                <WbIcon className="w-6 h-6" />
                            </button>
                            {showWbOptions && (
                                <div className="absolute top-full mt-2 left-0 bg-black/60 backdrop-blur-sm rounded-lg p-1 space-y-1 w-36">
                                    <button onClick={() => handleWbSelect('daylight')} className="w-full flex items-center gap-2 text-white text-sm p-2 hover:bg-white/20 rounded-md"><SunIcon className="w-5 h-5"/> Daylight</button>
                                    <button onClick={() => handleWbSelect('tungsten')} className="w-full flex items-center gap-2 text-white text-sm p-2 hover:bg-white/20 rounded-md"><BulbIcon className="w-5 h-5"/> Tungsten</button>
                                </div>
                            )}
                        </div>
                        <button
                            onClick={() => setIsAeAfLocked(!isAeAfLocked)}
                            className={`p-2 rounded-full text-white transition-colors ${isAeAfLocked ? 'bg-amber-500/50' : 'hover:bg-white/20'}`}
                            title="AE/AF Lock"
                        >
                            <AeAfLockIcon className="w-6 h-6" />
                        </button>
                        <button
                            onClick={() => setIs50hz(!is50hz)}
                            className={`px-3 py-2 text-xs font-bold rounded-full text-white transition-colors ${is50hz ? 'bg-amber-500/50' : 'hover:bg-white/20'}`}
                            title="Anti-Flicker"
                        >
                            50Hz
                        </button>
                    </div>

                    {/* Right Utility Controls */}
                    <div className="flex flex-col space-y-2">
                        <button className="bg-black/40 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/20"><TimerIcon className="w-6 h-6" /></button>
                        <button className="bg-black/40 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/20"><GridIcon className="w-6 h-6" /></button>
                    </div>
                </div>
                
                {/* Pro Controls - Side Slider for EV */}
                <div className="absolute left-3 top-1/2 -translate-y-1/2 h-56 flex items-center group z-10">
                    <div className="relative h-full w-8 flex items-center justify-center">
                        <input
                            type="range"
                            min="-2.0"
                            max="2.0"
                            step="0.1"
                            value={ev}
                            onChange={(e) => setEv(parseFloat(e.target.value))}
                            className="w-48 h-1 bg-white/20 rounded-full appearance-none transform -rotate-90 origin-center accent-amber-500 cursor-pointer"
                        />
                    </div>
                    <div className="ml-2 p-2 bg-black/50 backdrop-blur-sm rounded-md text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        <p className="font-bold text-center">EV</p>
                        <p className="text-center">{ev.toFixed(1)}</p>
                        {(ev >= -0.7 && ev <= -0.3) && 
                            <p className="mt-1 text-amber-400 font-semibold text-center">Optimal</p>
                        }
                    </div>
                </div>
            </div>

            <div className="flex-shrink-0 pt-4 flex items-center justify-around">
                <div className="text-center text-xs text-gray-800 dark:text-white">
                    <p className="font-bold">4K 30</p>
                    <p className="text-gray-500 dark:text-gray-400">VIDEO</p>
                </div>

                <button className="p-2 border-4 border-gray-300 dark:border-white/20 rounded-full hover:border-gray-400 dark:hover:border-white/50">
                    <div className="w-16 h-16 bg-gray-800 dark:bg-white rounded-full flex items-center justify-center">
                        {mode === 'reel' && <div className="w-6 h-6 bg-red-500 rounded-full"></div>}
                    </div>
                </button>
                
                 <button className="bg-gray-200 dark:bg-white/10 backdrop-blur-sm rounded-full p-3 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-white/20">
                    <FlipCameraIcon className="w-7 h-7" />
                 </button>
            </div>
        </div>
    );
};

export default KapstadtCameraTab;