import React from 'react';
import type { CityModule } from '../../types';
import { useProgress } from '../../contexts/ProgressContext';
import { AnalyticsChart } from './common/AnalyticsChart';

const MiamiHomeTab: React.FC<{ module: CityModule }> = ({ module }) => {
    const { getProgress } = useProgress();
    const progress = getProgress(module.id).miamiProgress;

    return (
        <div className="space-y-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Social Media Dashboard</h2>
            <div className="bg-gray-800/50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-pink-400 mb-4">Growth Analytics</h3>
                <AnalyticsChart />
            </div>
            <p className="text-gray-400">Welcome to the Miami module. Plan your content, learn new skills, create posts, and engage with the community.</p>
        </div>
    );
};

export default MiamiHomeTab;
