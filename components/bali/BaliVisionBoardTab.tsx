import React, { useState } from 'react';
import type { CityModule, VisionBoardImage } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { ShareModal } from './common/ShareModal';
import { ArrowUpTrayIcon, SparklesIcon, ShareIcon, XMarkIcon } from './Icons';

interface BaliVisionBoardTabProps {
  module: CityModule;
}

const BaliVisionBoardTab: React.FC<BaliVisionBoardTabProps> = ({ module }) => {
  const { getProgress, updateModuleProgress } = useProgress();
  const progress = getProgress(module.id).baliProgress;
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const images = progress?.visionBoard.images || [];

  const handleAddImage = (isAi: boolean) => {
    if (!progress) return;

    if (isAi) {
      setIsGenerating(true);
      setTimeout(() => {
        const newImage: VisionBoardImage = {
          id: `ai-${new Date().getTime()}`,
          url: `https://picsum.photos/seed/${Math.random()}/400`,
          isAi: true,
        };
        updateModuleProgress(module.id, {
          baliProgress: {
            ...progress,
            visionBoard: { images: [...images, newImage] },
          },
        });
        setIsGenerating(false);
      }, 1500);
    } else {
       // In a real app, this would open a file dialog
       const newImage: VisionBoardImage = {
        id: `user-${new Date().getTime()}`,
        url: `https://picsum.photos/seed/user${Math.random()}/400`,
        isAi: false,
      };
      updateModuleProgress(module.id, {
        baliProgress: {
          ...progress,
          visionBoard: { images: [...images, newImage] },
        },
      });
    }
  };

  const handleRemoveImage = (id: string) => {
    if (!progress) return;
    updateModuleProgress(module.id, {
      baliProgress: {
        ...progress,
        visionBoard: { images: images.filter(img => img.id !== id) },
      },
    });
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">My Vision Board</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">Visualize your future for 1, 2, 5, and 10 years. Upload or generate with AI.</p>
          </div>
          <button onClick={() => setIsShareModalOpen(true)} className="flex items-center bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
              <ShareIcon className="w-5 h-5 mr-2" /> Share
          </button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 border-4 border-amber-300 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-500/10 rounded-lg shadow-inner">
        {images.map(image => (
          <div key={image.id} className="relative group aspect-square">
            <img src={image.url} alt="Vision board" className="w-full h-full object-cover rounded-md shadow-md" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button onClick={() => handleRemoveImage(image.id)} className="text-white bg-black/50 rounded-full p-1">
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
            {image.isAi && (
              <div className="absolute bottom-1 right-1 bg-amber-500 text-white p-1 rounded-full">
                <SparklesIcon className="w-3 h-3" />
              </div>
            )}
          </div>
        ))}
        {/* Action Buttons */}
        <div className="col-span-1 aspect-square flex flex-col items-center justify-center bg-stone-200/50 dark:bg-gray-700/50 rounded-md border-2 border-dashed border-gray-300 dark:border-gray-600 space-y-2">
            <button onClick={() => handleAddImage(false)} className="flex flex-col items-center text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors p-2">
                <ArrowUpTrayIcon className="w-8 h-8"/>
                <span className="text-xs font-semibold mt-1">Upload</span>
            </button>
        </div>
        <div className="col-span-1 aspect-square flex flex-col items-center justify-center bg-stone-200/50 dark:bg-gray-700/50 rounded-md border-2 border-dashed border-gray-300 dark:border-gray-600 space-y-2">
            <button onClick={() => handleAddImage(true)} disabled={isGenerating} className="flex flex-col items-center text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors p-2 disabled:opacity-50 disabled:cursor-wait">
                <SparklesIcon className="w-8 h-8"/>
                <span className="text-xs font-semibold mt-1">{isGenerating ? 'Generating...' : 'Use AI'}</span>
            </button>
        </div>
      </div>
      {isShareModalOpen && (
         <ShareModal
            title="Share Your Vision"
            onClose={() => setIsShareModalOpen(false)}
        >
            <div className="p-4 border-4 border-amber-300 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-500/10 rounded-lg shadow-inner grid grid-cols-3 gap-2">
                {images.slice(0, 9).map((image, i) => (
                    <div key={i} className="aspect-square">
                        <img src={image.url} alt="Vision thumbnail" className="w-full h-full object-cover rounded-sm" />
                    </div>
                ))}
            </div>
            <div className="mt-4 text-center">
                <h3 className="font-bold text-gray-800 dark:text-gray-200">My Prestige Paris Vision</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">#GlobalConceptSchool #BaliMindset</p>
            </div>
        </ShareModal>
      )}
    </div>
  );
};

export default BaliVisionBoardTab;
