
import React from 'react';
import type { CityModule } from '../../../types';

const TokioMealComposerTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">AI Meal Composer</h2>
            <p className="text-gray-400 mt-2">Generate personalized meal plans based on your goals. Coming soon!</p>
        </div>
    );
};

export default TokioMealComposerTab;
