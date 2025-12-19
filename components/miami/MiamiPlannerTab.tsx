import React from 'react';
import type { CityModule } from '../../types';

const MiamiPlannerTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Content Planner</h2>
            <p className="text-gray-400 mt-2">Plan your weekly social media content here. Coming soon!</p>
        </div>
    );
};

export default MiamiPlannerTab;
