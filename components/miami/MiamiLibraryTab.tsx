import React from 'react';
import type { CityModule } from '../../types';

const MiamiLibraryTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Resource Library</h2>
            <p className="text-gray-400 mt-2">Find tutorials on content creation, branding, and social media strategy. Coming soon!</p>
        </div>
    );
};

export default MiamiLibraryTab;
