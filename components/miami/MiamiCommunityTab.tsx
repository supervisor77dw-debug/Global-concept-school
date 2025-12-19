import React from 'react';
import type { CityModule } from '../../types';

const MiamiCommunityTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Community Hub</h2>
            <p className="text-gray-400 mt-2">Engage with fellow creators, share your work, and get feedback. Coming soon!</p>
        </div>
    );
};

export default MiamiCommunityTab;
