
import React from 'react';
import type { CityModule } from '../../types';

const WarsawTheRiteTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">The Rite of Passage</h2>
            <p className="text-gray-400 mt-2">This is where your journey begins. Content coming soon.</p>
        </div>
    );
};

export default WarsawTheRiteTab;
