import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';

interface MiamiOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const MiamiOnboarding: React.FC<MiamiOnboardingProps> = ({ module, onBack }) => {
  const { getProgress, updateModuleProgress } = useProgress();

  const handleFinishOnboarding = () => {
    const progress = getProgress(module.id);
    updateModuleProgress(module.id, {
      miamiProgress: {
        ...(progress.miamiProgress || { planner: [], libraryCompleted: [], posts: [], communityEngagementScore: 0, badges: [] }),
        onboardingComplete: true,
      }
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 animate-fade-in text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Welcome to Miami</h1>
        <p className="mt-4 text-lg">Social Media & Content Creation</p>
        <button onClick={handleFinishOnboarding} className="mt-8 bg-pink-500 text-white font-bold py-3 px-8 rounded-full">
          Start Module
        </button>
      </div>
    </div>
  );
};

export default MiamiOnboarding;
