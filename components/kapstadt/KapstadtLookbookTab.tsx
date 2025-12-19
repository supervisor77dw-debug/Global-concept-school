import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { DownloadIcon, SparklesIcon } from './Icons';

const KapstadtLookbookTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id).kapstadtProgress;
    const mediaAssets = progress?.mediaAssets || [];

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">My Lookbook</h2>
                    <p className="text-gray-600 dark:text-gray-400">Your personal gallery and portfolio builder.</p>
                </div>
                <button className="flex items-center bg-amber-500 text-black font-bold py-2 px-4 rounded-lg hover:bg-amber-400 transition-colors">
                    <DownloadIcon className="w-5 h-5 mr-2" /> Export as PDF
                </button>
            </div>
            {mediaAssets.length > 0 ? (
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {mediaAssets.slice().reverse().map(asset => (
                        <div key={asset.id} className="relative group aspect-square">
                            <img src={asset.url} alt="Lookbook asset" className="w-full h-full object-cover rounded-md shadow-md" />
                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-center p-2">
                                <p className="text-xs font-bold uppercase text-amber-400">{asset.mode}</p>
                                <p className="text-xs text-gray-300">{new Date(asset.createdAt).toLocaleDateString()}</p>
                            </div>
                             {asset.isEdited && (
                                <div className="absolute top-2 right-2 bg-amber-500 text-black p-1 rounded-full shadow-lg" title="Edited">
                                    <SparklesIcon className="w-4 h-4" />
                                </div>
                            )}
                        </div>
                    ))}
                 </div>
            ) : (
                <div className="text-center py-24 border-2 border-dashed border-gray-300 dark:border-white/10 rounded-lg">
                    <h3 className="text-xl font-semibold text-gray-500 dark:text-gray-400">Your Lookbook is Empty</h3>
                    <p className="text-gray-500 dark:text-gray-500 mt-2">Start creating in the Camera tab to add to your collection.</p>
                </div>
            )}
        </div>
    );
};

export default KapstadtLookbookTab;
