
import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { Diamond } from './common/Diamond';

const WarsawDashboardTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id).warsawProgress;

    return (
        <div className="space-y-8 animate-fade-in text-center">
            <h2 className="text-2xl font-bold text-white">Your Diamond's Journey</h2>
            <p className="text-gray-400">Track your progress through the Diamond Cutter principles.</p>
            <div className="flex justify-center">
                <Diamond isFilled={true} />
            </div>
            <div className="text-amber-400 font-semibold">
                Current Step: The Rite of Passage
            </div>
        </div>
    );
};

export default WarsawDashboardTab;
