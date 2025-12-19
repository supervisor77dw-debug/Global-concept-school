
import React from 'react';
import type { CityModule } from '../../../types';
import { useProgress } from '../../../contexts/ProgressContext';
import KpiCard from '../components/KpiCard';
import { WaterIcon, SleepIcon, FocusIcon } from '../Icons';

const TokioHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id).tokioProgress;

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold text-white tracking-tight">Dashboard</h2>
                <p className="text-gray-400 mt-1">Your daily bio-performance overview.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KpiCard
                    icon={WaterIcon}
                    label="Water Intake"
                    value={`${progress?.dailyWaterIntake || 0} / 2500 ml`}
                    progress={(progress?.dailyWaterIntake || 0) / 2500 * 100}
                    color="blue"
                />
                <KpiCard
                    icon={SleepIcon}
                    label="Sleep Quality"
                    value="82%"
                    progress={82}
                    color="purple"
                />
                <KpiCard
                    icon={FocusIcon}
                    label="Focus Score"
                    value="91"
                    progress={91}
                    color="green"
                />
            </div>

            <div>
                 <h3 className="text-xl font-bold text-white mb-3">Today's Protocol</h3>
                 <div className="bg-gray-800/50 border border-white/10 rounded-lg p-6">
                    <p className="text-gray-300">Log your meals and scan products to track your progress.</p>
                 </div>
            </div>
        </div>
    );
};

export default TokioHomeTab;
