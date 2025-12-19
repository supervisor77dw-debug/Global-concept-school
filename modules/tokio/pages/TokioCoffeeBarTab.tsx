
import React from 'react';
import type { CityModule } from '../../../types';

const TokioCoffeeBarTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Prestige Coffee Bar</h2>
            <p className="text-gray-400 mt-2">Discover coffee rituals and biohacks for peak mental performance. Coming soon!</p>
        </div>
    );
};

export default TokioCoffeeBarTab;
