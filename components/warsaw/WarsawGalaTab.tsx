
import React from 'react';
import type { CityModule } from '../../types';

const WarsawGalaTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">The Diamond Gala</h2>
            <p className="text-gray-400 mt-2">Celebrate your success. Content coming soon.</p>
        </div>
    );
};

export default WarsawGalaTab;
