import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';

interface MailandOnboardingProps {
  module: CityModule;
  onBack: () => void;
}

const MailandOnboarding: React.FC<MailandOnboardingProps> = ({ module, onBack }) => {
  const { getProgress, updateModuleProgress } = useProgress();

  const handleFinishOnboarding = () => {
    const progress = getProgress(module.id);
    updateModuleProgress(module.id, {
      mailandProgress: {
        ...(progress.mailandProgress || { looks: [], quizCompleted: false, badges: [] }),
        onboardingComplete: true,
      }
    });
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-gray-900 flex items-center justify-center p-4 animate-fade-in">
      <div className="text-center max-w-2xl mx-auto bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-xl">
        <img src="https://picsum.photos/seed/milan-welcome/1200/675" alt="Welcome to Milan" className="w-full h-auto object-cover rounded-lg mb-8" />
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">From Inner to Outer Presence</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mt-4">
          You've built a strong foundation in Bali. Now, in Milan, we'll translate that inner confidence into a powerful outer presence.
          This module is about style, elegance, and how you present yourself to the world.
        </p>
        <button onClick={handleFinishOnboarding} className="mt-8 bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 font-bold py-3 px-8 rounded-full text-lg hover:bg-black dark:hover:bg-white transition-transform hover:scale-105">
          Begin Milan Experience
        </button>
      </div>
    </div>
  );
};

export default MailandOnboarding;
