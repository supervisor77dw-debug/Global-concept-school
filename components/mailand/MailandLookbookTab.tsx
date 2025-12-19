import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { FashionMeter } from './common/FashionMeter';

const MailandLookbookTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id).mailandProgress;
    const looks = progress?.looks || [];

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Your Lookbook</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">A collection of all your submitted outfits and the feedback you've received.</p>
            {looks.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {looks.slice().reverse().map(look => (
                        <div key={look.id} className="bg-white dark:bg-gray-700/50 rounded-lg shadow-sm border dark:border-gray-700 overflow-hidden">
                            <img src={look.imageUrl} alt="Submitted look" className="w-full h-64 object-cover" />
                            <div className="p-4">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-semibold text-gray-700 dark:text-gray-300">Style Score</h3>
                                    <FashionMeter score={look.score} size="sm" />
                                </div>
                                <p className="text-sm text-gray-600 dark:text-gray-400 italic">"{look.feedback}"</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-gray-500 dark:text-gray-400 text-center py-16">Your lookbook is empty. Submit your first outfit in the Camera tab!</p>
            )}
        </div>
    );
};

export default MailandLookbookTab;
