import React from 'react';
import { ArrowLeftIcon, LockClosedIcon } from './Icons';

interface MailandLockedViewProps {
  onBack: () => void;
}

const MailandLockedView: React.FC<MailandLockedViewProps> = ({ onBack }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={onBack} className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-amber-700 dark:hover:text-amber-400 mb-6 group">
        <ArrowLeftIcon className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" />
        Back to Global Map
      </button>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex flex-col items-center justify-center text-center p-12 min-h-[60vh]">
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-full mb-6">
          <LockClosedIcon className="w-12 h-12 text-gray-400 dark:text-gray-500" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">Module Locked</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mt-2 max-w-md">
          To unlock the "Elegance, Style & Presence" module in Milan, you must first complete the "Mindset, Self-Worth & Vision" module in Bali.
        </p>
        <button
          onClick={onBack} // Or navigate to Bali module
          className="mt-8 bg-amber-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-amber-700 transition-colors"
        >
          Return to Bali Module
        </button>
      </div>
    </div>
  );
};

export default MailandLockedView;
