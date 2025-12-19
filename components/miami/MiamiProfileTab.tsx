import React from 'react';
import type { CityModule } from '../../types';

const MiamiProfileTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Your Profile</h2>
            <p className="text-gray-400 mt-2">Track your progress, view your badges, and see your portfolio. Coming soon!</p>
        </div>
    );
};

export default MiamiProfileTab;
