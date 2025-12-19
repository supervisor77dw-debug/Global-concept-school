
import React from 'react';

interface BurjProgressBarProps {
  percentage: number;
}

const BurjProgressBar: React.FC<BurjProgressBarProps> = ({ percentage }) => {
  const height = 280;
  const fillHeight = (percentage / 100) * height;

  return (
    <div className="relative" style={{ width: 100, height: height }}>
      {/* Background Structure */}
      <svg className="absolute inset-0 text-gray-700" fill="none" viewBox="0 0 100 280" stroke="currentColor" strokeWidth={2}>
        <path d="M50 279V10m0 0L30 30m20-20l20 20M50 80L20 100m30-20l30 20M50 150l-40 25m40-25l40 25" />
      </svg>
      
      {/* Fill/Progress Structure */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden" style={{ height: `${fillHeight}px` }}>
        <svg className="absolute bottom-0 text-blue-400" fill="none" viewBox="0 0 100 280" stroke="currentColor" strokeWidth={3} style={{filter: 'drop-shadow(0 0 5px rgba(59, 130, 246, 0.8))'}}>
             <path d="M50 279V10m0 0L30 30m20-20l20 20M50 80L20 100m30-20l30 20M50 150l-40 25m40-25l40 25" />
        </svg>
      </div>

      <div className="absolute -right-12 top-1/2 -translate-y-1/2 bg-gray-800/50 border border-blue-400/20 p-2 rounded-lg text-center">
        <div className="text-2xl font-bold text-white">{Math.round(percentage)}%</div>
        <div className="text-xs text-blue-400">COMPLETE</div>
      </div>
    </div>
  );
};

export default BurjProgressBar;
