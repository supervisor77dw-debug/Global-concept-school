
import React from 'react';

interface StatueOfFreedomProps {
  isUnlocked: boolean;
}

export const StatueOfFreedom: React.FC<StatueOfFreedomProps> = ({ isUnlocked }) => {
  return (
    <div className={`relative w-48 h-64 transition-all duration-1000 ${isUnlocked ? 'animate-pulse' : ''}`}>
      <div
        className={`absolute inset-0 transition-all duration-1000`}
        style={{
          filter: isUnlocked
            ? 'drop-shadow(0 0 15px #FBBF24) drop-shadow(0 0 30px #F59E0B)'
            : 'drop-shadow(0 0 5px rgba(0,0,0,0.5))',
        }}
      >
        {/* Base */}
        <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-16 bg-gradient-to-t from-gray-600 to-gray-500 dark:from-gray-700 dark:to-gray-600 rounded-t-sm transition-colors duration-1000 ${isUnlocked ? '!from-yellow-800 !to-amber-600' : ''}`} style={{ perspective: '100px' }}>
             <div className="absolute inset-x-2 top-2 h-12 bg-gray-500 dark:bg-gray-600" style={{ transform: 'rotateX(10deg)' }}></div>
        </div>
        
        {/* Body */}
        <div className={`absolute bottom-16 left-1/2 -translate-x-1/2 w-8 h-32 bg-gradient-to-t from-gray-500 to-gray-400 dark:from-gray-600 dark:to-gray-500 rounded-t-sm transition-colors duration-1000 ${isUnlocked ? '!from-yellow-700 !to-amber-500' : ''}`}></div>

        {/* Arm */}
        <div className={`absolute top-4 right-8 w-4 h-24 bg-gradient-to-t from-gray-500 to-gray-400 dark:from-gray-600 dark:to-gray-500 rounded-sm transition-colors duration-1000 ${isUnlocked ? '!from-yellow-700 !to-amber-500' : ''}`} style={{ transform: 'rotate(-30deg)' }}></div>
        
        {/* Torch */}
        <div className={`absolute -top-2 right-1 w-6 h-6 rounded-full transition-all duration-1000 ${isUnlocked ? 'bg-amber-400' : 'bg-gray-400 dark:bg-gray-500'}`}>
            {isUnlocked && <div className="absolute inset-0 rounded-full bg-white animate-ping opacity-50"></div>}
        </div>
      </div>
    </div>
  );
};
