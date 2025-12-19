import React from 'react';
import type { CityModule } from '../../types';

const MiamiCreateTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Create Post</h2>
            <p className="text-gray-400 mt-2">Use AI to generate captions, find hashtags, and create stunning visuals. Coming soon!</p>
        </div>
    );
};

export default MiamiCreateTab;
