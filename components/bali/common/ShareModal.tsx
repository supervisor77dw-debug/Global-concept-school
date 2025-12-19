import React from 'react';
import { XMarkIcon } from '../Icons';

interface ShareModalProps {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}

export const ShareModal: React.FC<ShareModalProps> = ({ title, onClose, children }) => {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in-fast" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 dark:text-gray-200">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <XMarkIcon className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>
        <div className="p-6 bg-stone-50 dark:bg-gray-900">
           {/* This is the white and gold frame for the content */}
           <div className="bg-white dark:bg-gray-800 p-2 border-2 border-amber-300 dark:border-amber-500/50 shadow-lg">
             {children}
           </div>
        </div>
        <div className="p-4">
            <p className="text-sm font-semibold text-center text-gray-600 dark:text-gray-400 mb-3">Share on</p>
            <div className="flex justify-center space-x-4">
                {/* In a real app these would trigger sharing intents */}
                <button className="font-semibold text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400">Instagram</button>
                <button className="font-semibold text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400">LinkedIn</button>
                <button className="font-semibold text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400">TikTok</button>
            </div>
        </div>
      </div>
    </div>
  );
};
