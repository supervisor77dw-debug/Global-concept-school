
import React from 'react';
import type { CityModule } from '../../../types';

const TokioScannerTab: React.FC<{ module: CityModule }> = ({ module }) => {
    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-white">Longevity Scanner</h2>
            <p className="text-gray-400 mt-2">Scan food barcodes to get an instant analysis and health grade. Coming soon!</p>
        </div>
    );
};

export default TokioScannerTab;
