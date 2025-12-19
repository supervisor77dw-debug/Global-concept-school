import React, { useState, useRef, useEffect } from 'react';
import type { CityModule, MediaAsset } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { PhotoIcon, VideoCameraIcon, TrimIcon, TextIcon, SparklesIcon } from './Icons';

const KapstadtEditingTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress, updateModuleProgress } = useProgress();
    const progress = getProgress(module.id).kapstadtProgress;
    const mediaAssets = progress?.mediaAssets || [];
    const [activeEditor, setActiveEditor] = useState<'photo' | 'video'>('photo');
    const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);

    const videoRef = useRef<HTMLVideoElement>(null);
    const [videoDuration, setVideoDuration] = useState(0);
    const [trimStart, setTrimStart] = useState(0);
    const [trimEnd, setTrimEnd] = useState(0);
    const [textOverlay, setTextOverlay] = useState({ text: '', color: '#FFFFFF' });
    const [activeFilter, setActiveFilter] = useState('');

    const photoAssets = mediaAssets.filter(m => m.type === 'photo');
    const videoAssets = mediaAssets.filter(m => m.type === 'video');
    
    useEffect(() => {
        const currentList = activeEditor === 'photo' ? photoAssets : videoAssets;
        setSelectedAsset(currentList.length > 0 ? currentList[0] : null);
    }, [activeEditor, mediaAssets.length]);

    useEffect(() => {
        setTextOverlay({ text: '', color: '#FFFFFF' });
        setActiveFilter('');
        if (videoRef.current) {
            videoRef.current.style.filter = 'none';
        }
    }, [selectedAsset]);

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            const duration = videoRef.current.duration;
            setVideoDuration(duration);
            setTrimStart(0);
            setTrimEnd(duration);
        }
    };
    
    const handleExport = () => {
        if (!selectedAsset || !progress) return;

        const newAsset: MediaAsset = {
            id: `edited-${new Date().getTime()}`,
            url: selectedAsset.url,
            type: selectedAsset.type,
            mode: selectedAsset.mode,
            createdAt: new Date().toISOString(),
            isEdited: true,
        };

        updateModuleProgress(module.id, {
            kapstadtProgress: {
                ...progress,
                mediaAssets: [...mediaAssets, newAsset]
            }
        });
        setSelectedAsset(newAsset);
    };

    const presets = [
        { name: 'Porcelain', style: 'brightness(1.1) contrast(0.9) saturate(0)' },
        { name: 'Champagne', style: 'sepia(0.25) brightness(1.05) saturate(1.1)' },
        { name: 'Neutral Clean', style: 'contrast(1.1) saturate(1.1)' },
        { name: 'B&W Classic', style: 'grayscale(1)' },
    ];
    
    return (
        <div className="animate-fade-in h-full flex flex-col md:flex-row md:space-x-6">
            {/* Media Gallery & Controls */}
            <div className="w-full md:w-2/3 h-full flex flex-col">
                <div className="flex space-x-2 mb-4">
                    <button onClick={() => setActiveEditor('photo')} className={`flex items-center space-x-2 px-4 py-2 text-sm font-bold rounded-full ${activeEditor === 'photo' ? 'bg-amber-500 text-black' : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300'}`}>
                        <PhotoIcon className="w-5 h-5" /> <span>Prestige Photo</span>
                    </button>
                    <button onClick={() => setActiveEditor('video')} className={`flex items-center space-x-2 px-4 py-2 text-sm font-bold rounded-full ${activeEditor === 'video' ? 'bg-amber-500 text-black' : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300'}`}>
                        <VideoCameraIcon className="w-5 h-5" /> <span>Prestige Motion</span>
                    </button>
                </div>
                
                <div className="relative flex-grow bg-gray-200 dark:bg-black rounded-lg border-2 border-gray-200 dark:border-white/10 flex items-center justify-center overflow-hidden">
                    {selectedAsset ? (
                        activeEditor === 'photo' ? (
                             <img src={selectedAsset.url} alt="Selected asset" className="max-h-full max-w-full object-contain" style={{ filter: activeFilter }} />
                        ) : (
                            <>
                                <video
                                    ref={videoRef}
                                    key={selectedAsset.id}
                                    src={selectedAsset.url}
                                    controls
                                    className="max-h-full max-w-full object-contain"
                                    onLoadedMetadata={handleLoadedMetadata}
                                    style={{ filter: activeFilter }}
                                />
                                {textOverlay.text && (
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <p className="text-4xl font-bold" style={{ color: textOverlay.color, textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}>
                                            {textOverlay.text}
                                        </p>
                                    </div>
                                )}
                            </>
                        )
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400">Select a media asset to edit</p>
                    )}
                </div>
                <div className="flex-shrink-0 pt-4 flex items-center justify-center space-x-4">
                   <button className="bg-gray-200 dark:bg-white/10 text-gray-800 dark:text-white font-bold py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-white/20">Reset</button>
                   <button onClick={handleExport} disabled={!selectedAsset} className="bg-amber-500 text-black font-bold py-2 px-6 rounded-lg hover:bg-amber-400 disabled:opacity-50">Export</button>
                </div>
            </div>

            {/* Tools Panel */}
            <div className="w-full md:w-1/3 mt-6 md:mt-0">
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
                    {activeEditor === 'photo' ? 'Photo Library & Presets' : 'Video Library & Tools'}
                </h3>
                <div className="bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-4 h-[calc(100%-2.5rem)] overflow-y-auto">
                    <h4 className="font-semibold text-amber-600 dark:text-amber-400 text-sm mb-2">My Media</h4>
                    <div className="grid grid-cols-3 gap-2 mb-6">
                        {(activeEditor === 'photo' ? photoAssets : videoAssets).map(asset => (
                             <button key={asset.id} onClick={() => setSelectedAsset(asset)} className={`aspect-square rounded-md overflow-hidden border-2 relative ${selectedAsset?.id === asset.id ? 'border-amber-500 dark:border-amber-400' : 'border-transparent'}`}>
                                <img src={asset.url} alt={asset.id} className="w-full h-full object-cover"/>
                                {asset.isEdited && <SparklesIcon className="absolute bottom-1 right-1 w-4 h-4 text-white bg-amber-500 p-0.5 rounded-full"/>}
                            </button>
                        ))}
                    </div>
                    {selectedAsset && (activeEditor === 'photo' ? (
                        <>
                             <h4 className="font-semibold text-amber-600 dark:text-amber-400 text-sm mb-2">Presets</h4>
                             <div className="space-y-2">
                                {presets.map(p => (
                                    <button key={p.name} onClick={() => setActiveFilter(p.style)} className="w-full text-left bg-white dark:bg-black/20 p-3 rounded-md hover:bg-gray-200 dark:hover:bg-black/40 text-gray-700 dark:text-gray-300">{p.name}</button>
                                ))}
                            </div>
                        </>
                    ) : (
                         <div className="space-y-4">
                            <div>
                                <h4 className="font-semibold text-amber-600 dark:text-amber-400 text-sm mb-2 flex items-center"><TrimIcon className="w-4 h-4 mr-2"/> Trim</h4>
                                <div className="space-y-1 text-xs text-gray-700 dark:text-gray-300">
                                    <div>
                                        <label>Start: {trimStart.toFixed(1)}s</label>
                                        <input type="range" min="0" max={videoDuration} value={trimStart} step="0.1" onChange={e => setTrimStart(parseFloat(e.target.value))} className="w-full h-1 accent-amber-500"/>
                                    </div>
                                    <div>
                                        <label>End: {trimEnd.toFixed(1)}s</label>
                                        <input type="range" min={trimStart} max={videoDuration} value={trimEnd} step="0.1" onChange={e => setTrimEnd(parseFloat(e.target.value))} className="w-full h-1 accent-amber-500"/>
                                    </div>
                                </div>
                            </div>
                             <div>
                                <h4 className="font-semibold text-amber-600 dark:text-amber-400 text-sm mb-2 flex items-center"><TextIcon className="w-4 h-4 mr-2"/> Text Overlay</h4>
                                <div className="flex items-center space-x-2">
                                    <input type="text" placeholder="Add text..." value={textOverlay.text} onChange={e => setTextOverlay({...textOverlay, text: e.target.value})} className="flex-grow bg-white dark:bg-black/20 p-2 rounded-md border border-gray-300 dark:border-white/20"/>
                                    <input type="color" value={textOverlay.color} onChange={e => setTextOverlay({...textOverlay, color: e.target.value})} className="w-8 h-8 p-0 border-none rounded-md bg-transparent cursor-pointer"/>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-amber-600 dark:text-amber-400 text-sm mb-2 flex items-center"><SparklesIcon className="w-4 h-4 mr-2"/> Filters</h4>
                                <div className="grid grid-cols-3 gap-2">
                                    {presets.map(p => (
                                        <button key={p.name} onClick={() => setActiveFilter(p.style)} className="aspect-square bg-gray-300 dark:bg-black/20 rounded-md text-xs text-center font-semibold text-white p-1 flex items-end justify-center" style={{backgroundImage: `url(https://picsum.photos/seed/filter-${p.name}/100)`, backgroundSize: 'cover', filter: p.style}}>
                                            <span className="bg-black/50 p-1 rounded">{p.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default KapstadtEditingTab;
