
import React from 'react';
import type { CityModule } from '../../types';

const WarsawLabTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">The Alchemist's Lab</h2>
            <p className="text-gray-400 mt-2">Apply the principles and see the results. Content coming soon.</p>
        </div>
    );
};

export default WarsawLabTab;
